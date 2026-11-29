import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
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
import { Navegacao } from './src/navigation';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { lerConfig, salvarConfig } from './src/db';
import { cor, fonte } from './src/theme/tokens';

// Base de toda fonte do app: Inter regular, como manda o DESIGN.md seção 3.
// Peso maior (semi-negrito, negrito, extra-negrito) sobrescreve por estilo.
(Text as any).defaultProps = (Text as any).defaultProps || {};
(Text as any).defaultProps.style = [{ fontFamily: fonte.regular }, (Text as any).defaultProps.style];

type Abertura = 'carregando' | 'onboarding' | 'app';

export default function App() {
  const [fontesProntas] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });
  const [abertura, setAbertura] = useState<Abertura>('carregando');

  useEffect(() => {
    lerConfig('onboarding_visto').then((visto) => {
      setAbertura(visto ? 'app' : 'onboarding');
    });
  }, []);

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
