import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import * as Notifications from 'expo-notifications';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { IconeAjustes, IconeCentral, IconeFicha, IconeGuias } from '../components/Icones';
import { CentralScreen } from '../screens/CentralScreen';
import { GuiasScreen } from '../screens/GuiasScreen';
import { GuiaDetalheScreen } from '../screens/GuiaDetalheScreen';
import { FichaEmergenciaScreen } from '../screens/FichaEmergenciaScreen';
import { AjustesScreen } from '../screens/AjustesScreen';
import { SincronizacaoScreen } from '../screens/SincronizacaoScreen';
import { PendenciaDetalheScreen } from '../screens/PendenciaDetalheScreen';
import { DocumentosScreen } from '../screens/DocumentosScreen';
import { DocumentoScreen } from '../screens/DocumentoScreen';
import { RootStackParamList, TabParamList } from './types';
import { cor, fonte } from '../theme/tokens';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

type NomeAba = keyof TabParamList;

// Ícones com traço à mão (DESIGN.md V2, seção 7): 26 px, ativa em azul,
// inativa em cinza. O desenho é o mesmo nos dois estados; muda só a cor.
const ICONE: Record<NomeAba, typeof IconeCentral> = {
  Central: IconeCentral,
  Guias: IconeGuias,
  FichaEmergencia: IconeFicha,
  Ajustes: IconeAjustes,
};

const ROTULO: Record<NomeAba, string> = {
  Central: 'Central',
  Guias: 'Guias',
  FichaEmergencia: 'Ficha',
  Ajustes: 'Ajustes',
};

// Barra de baixo: 4 abas fixas (decisão de 24/11/2026, ela apontou a falta
// dela). Sincronização saiu da barra e virou item dentro de Ajustes
// (mapa de navegação de 24/11/2026: "Ajustes gerais" era só a aba Sync).
function Abas() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: cor.no,
        tabBarInactiveTintColor: cor.fraco,
        tabBarLabelStyle: { fontFamily: fonte.semiNegrito, fontSize: 11, lineHeight: 15, flexShrink: 0 },
        tabBarStyle: {
          backgroundColor: cor.papel,
          borderTopColor: cor.linha,
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 10,
          paddingTop: 6,
        },
        tabBarIcon: ({ color }) => {
          const Icone = ICONE[route.name as NomeAba];
          return <Icone corTraco={color} tamanho={26} />;
        },
      })}
    >
      <Tab.Screen name="Central" component={CentralScreen} options={{ tabBarLabel: ROTULO.Central }} />
      <Tab.Screen name="Guias" component={GuiasScreen} options={{ tabBarLabel: ROTULO.Guias }} />
      <Tab.Screen
        name="FichaEmergencia"
        component={FichaEmergenciaScreen}
        options={{ tabBarLabel: ROTULO.FichaEmergencia }}
      />
      <Tab.Screen name="Ajustes" component={AjustesScreen} options={{ tabBarLabel: ROTULO.Ajustes }} />
    </Tab.Navigator>
  );
}

const navegacaoRef = createNavigationContainerRef<RootStackParamList>();

// Tocar num aviso de prazo (app/src/avisos) abre a pendência dele. Vale com o
// app aberto e com o app fechado (resposta que abriu o app).
function abrirPendenciaDoAviso(resposta: Notifications.NotificationResponse | null) {
  const id = resposta?.notification.request.content.data?.pendenciaId;
  if (typeof id !== 'string') return;
  const ir = () => navegacaoRef.navigate('PendenciaDetalhe', { id });
  if (navegacaoRef.isReady()) ir();
  else setTimeout(ir, 300);
}

export function Navegacao() {
  useEffect(() => {
    if (Platform.OS === 'web') return;
    Notifications.getLastNotificationResponseAsync().then(abrirPendenciaDoAviso).catch(() => {});
    const inscricao = Notifications.addNotificationResponseReceivedListener(abrirPendenciaDoAviso);
    return () => inscricao.remove();
  }, []);

  return (
    <NavigationContainer ref={navegacaoRef}>
      <Stack.Navigator
        screenOptions={{
          headerTitleStyle: { fontFamily: fonte.semiNegrito, fontSize: 16, color: cor.tinta },
          headerTintColor: cor.tinta,
          contentStyle: { backgroundColor: cor.papel },
        }}
      >
        <Stack.Screen name="Abas" component={Abas} options={{ headerShown: false }} />
        <Stack.Screen name="GuiaDetalhe" component={GuiaDetalheScreen} options={{ title: '' }} />
        <Stack.Screen
          name="PendenciaDetalhe"
          component={PendenciaDetalheScreen}
          options={{ title: '' }}
        />
        <Stack.Screen name="Documentos" component={DocumentosScreen} options={{ title: '' }} />
        <Stack.Screen name="Documento" component={DocumentoScreen} options={{ title: '' }} />
        <Stack.Screen
          name="Sincronizacao"
          component={SincronizacaoScreen}
          options={{ title: 'Sincronização' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
