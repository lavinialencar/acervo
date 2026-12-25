import React, { useEffect, useState } from 'react';
import { AppState, Platform, Text, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { atualizarAvisos } from './src/avisos';
import { pedirGuardaPermanente } from './src/logic/guardaPermanente';
import { abrirSemInternet } from './src/logic/semInternet';
import { ouvirPedidoDeInstalar } from './src/logic/telaDeInicio';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { FONTES_DO_APP } from './src/theme/fontesDoApp';
import { Navegacao } from './src/navigation';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { lerConfig, salvarConfig } from './src/db';
import { cor, fonte } from './src/theme/tokens';

// Base de toda fonte do app: Inter regular (DESIGN.md seção 3); título em DM Sans 700.
// Peso maior (semi-negrito, negrito, extra-negrito) sobrescreve por estilo.
(Text as any).defaultProps = (Text as any).defaultProps || {};
(Text as any).defaultProps.style = [{ fontFamily: fonte.regular }, (Text as any).defaultProps.style];

// Aviso de prazo que chega com o app aberto aparece como faixa, sem som.
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

// No navegador: guarda o app pra abrir sem internet e fica com o pedido de
// instalar, que chega uma vez só (src/logic/semInternet.ts e telaDeInicio.ts).
abrirSemInternet();
ouvirPedidoDeInstalar();

type Abertura = 'carregando' | 'onboarding' | 'app';

export default function App() {
  // Inter no texto e DM Sans 700 no título (DESIGN.md V2, seção 3); no navegador, em WOFF2 (src/theme/fontesDoApp.web.ts).
  // Fonte que falhou não segura a abertura: sem este erro, uma só que não chegasse deixava a tela em branco pra sempre.
  const [fontesProntas, fonteComErro] = useFonts(FONTES_DO_APP);
  const [abertura, setAbertura] = useState<Abertura>('carregando');

  useEffect(() => {
    lerConfig('onboarding_visto').then((visto) => {
      setAbertura(visto ? 'app' : 'onboarding');
    });
  }, []);

  // Reagenda os avisos ao abrir e sempre que o app volta pra frente: cobre
  // pendência que mudou por sync e aviso que o sistema descartou.
  useEffect(() => {
    if (abertura !== 'app') return;
    atualizarAvisos();
    pedirGuardaPermanente();
    const inscricao = AppState.addEventListener('change', (estado) => {
      if (estado === 'active') atualizarAvisos();
    });
    return () => inscricao.remove();
  }, [abertura]);

  if ((!fontesProntas && !fonteComErro) || abertura === 'carregando') {
    return <View style={{ flex: 1, backgroundColor: cor.papel }} />;
  }

  if (abertura === 'onboarding') {
    return (
      <SafeAreaProvider>
        <StatusBar style="auto" />
        <OnboardingScreen
          onConcluir={() => {
            salvarConfig('onboarding_visto', '1');
            setAbertura('app');
          }}
        />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Navegacao />
    </SafeAreaProvider>
  );
}
