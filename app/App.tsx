import React, { useEffect, useState } from 'react';
import { AppState, Platform, Text, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { atualizarAvisos } from './src/avisos';
import { pedirGuardaPermanente } from './src/logic/guardaPermanente';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from '@expo-google-fonts/inter';
import { Rubik_600SemiBold } from '@expo-google-fonts/rubik';
import { Navegacao } from './src/navigation';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { lerConfig, salvarConfig } from './src/db';
import { cor, fonte } from './src/theme/tokens';

// Base de toda fonte do app: Inter regular (DESIGN.md seção 3); título em Rubik 600.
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

type Abertura = 'carregando' | 'onboarding' | 'app';

export default function App() {
  const [fontesProntas] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
    Rubik_600SemiBold, // título (DESIGN.md V2, seção 3)
  });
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

  if (!fontesProntas || abertura === 'carregando') {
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
