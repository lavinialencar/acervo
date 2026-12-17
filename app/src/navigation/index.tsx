import React, { useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import * as Notifications from 'expo-notifications';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { IconeAcervo, IconeAjustes, IconeCentral, IconeFicha, IconeGuias } from '../components/Icones';
import { CentralScreen } from '../screens/CentralScreen';
import { AcervoScreen } from '../screens/AcervoScreen';
import { GuiasScreen } from '../screens/GuiasScreen';
import { GuiaDetalheScreen } from '../screens/GuiaDetalheScreen';
import { FichaEmergenciaScreen } from '../screens/FichaEmergenciaScreen';
import { AjustesScreen } from '../screens/AjustesScreen';
import { SincronizacaoScreen } from '../screens/SincronizacaoScreen';
import { PendenciaDetalheScreen } from '../screens/PendenciaDetalheScreen';
import { DocumentosScreen } from '../screens/DocumentosScreen';
import { DocumentoScreen } from '../screens/DocumentoScreen';
import { OQueAconteceuScreen } from '../screens/OQueAconteceuScreen';
import { MarcarEventoScreen } from '../screens/MarcarEventoScreen';
import { RootStackParamList, TabParamList } from './types';
import { cor, fonte } from '../theme/tokens';

const Tab = createBottomTabNavigator<TabParamList>();
const PilhaCentral = createNativeStackNavigator<RootStackParamList>();
const PilhaAcervo = createNativeStackNavigator<RootStackParamList>();
const PilhaGuias = createNativeStackNavigator<RootStackParamList>();
const PilhaFicha = createNativeStackNavigator<RootStackParamList>();
const PilhaAjustes = createNativeStackNavigator<RootStackParamList>();

type NomeAba = keyof TabParamList;

// Ícones com traço à mão (DESIGN.md seção 7): 26 px. A aba ativa tem o ícone
// sobre uma pílula noClaro de 52 por 30 e o rótulo em noEscuro, pra não
// depender só da cor (auditoria de 30/11/2026, P35).
const ICONE: Record<NomeAba, typeof IconeCentral> = {
  Central: IconeCentral,
  Acervo: IconeAcervo,
  Guias: IconeGuias,
  FichaEmergencia: IconeFicha,
  Ajustes: IconeAjustes,
};

const ROTULO: Record<NomeAba, string> = {
  Central: 'Central',
  Acervo: 'Acervo',
  Guias: 'Guias',
  FichaEmergencia: 'Ficha',
  Ajustes: 'Ajustes',
};

// Cabeçalho das telas de dentro: só a seta de voltar, sem título (o título
// está na própria tela). A primeira tela de cada aba não tem cabeçalho.
const opcoesDaPilha = {
  headerTitleStyle: { fontFamily: fonte.semiNegrito, fontSize: 16, color: cor.tinta },
  headerTintColor: cor.tinta,
  headerShadowVisible: false,
  contentStyle: { backgroundColor: cor.papel },
  title: '',
};
const semCabecalho = { headerShown: false };

// Cada aba com a própria pilha (01/12/2026): a barra de abas fica visível no
// guia, na pendência e em Documentos, e a pessoa sabe em que aba está
// (auditoria de 30/11/2026, P34). Tocar na aba de novo volta pro começo dela.
// Desde 17/12/2026 Documentos mora na aba Acervo; o Documento (um só) fica
// também na Central, porque a pendência de validade e a grade do + abrem ele.
function AbaCentral() {
  return (
    <PilhaCentral.Navigator screenOptions={opcoesDaPilha}>
      <PilhaCentral.Screen name="CentralInicio" component={CentralScreen} options={semCabecalho} />
      <PilhaCentral.Screen name="PendenciaDetalhe" component={PendenciaDetalheScreen} />
      <PilhaCentral.Screen name="Documento" component={DocumentoScreen} />
      <PilhaCentral.Screen name="GuiaDetalhe" component={GuiaDetalheScreen} />
      <PilhaCentral.Screen name="OQueAconteceu" component={OQueAconteceuScreen} />
      <PilhaCentral.Screen name="MarcarEvento" component={MarcarEventoScreen} />
    </PilhaCentral.Navigator>
  );
}

// Aba Acervo (17/12/2026, direção 2): tudo o que a pessoa guardou num lugar
// só. Os blocos abrem Documentos (inteiro, por família ou o que vence em
// breve) e os prazos da lei; a busca abre documento, guia e prazo.
function AbaAcervo() {
  return (
    <PilhaAcervo.Navigator screenOptions={opcoesDaPilha}>
      <PilhaAcervo.Screen name="AcervoInicio" component={AcervoScreen} options={semCabecalho} />
      <PilhaAcervo.Screen name="Documentos" component={DocumentosScreen} />
      <PilhaAcervo.Screen name="Documento" component={DocumentoScreen} />
      <PilhaAcervo.Screen name="Prazos" component={CentralScreen} />
      <PilhaAcervo.Screen name="PendenciaDetalhe" component={PendenciaDetalheScreen} />
      <PilhaAcervo.Screen name="GuiaDetalhe" component={GuiaDetalheScreen} />
      <PilhaAcervo.Screen name="MarcarEvento" component={MarcarEventoScreen} />
    </PilhaAcervo.Navigator>
  );
}

function AbaGuias() {
  return (
    <PilhaGuias.Navigator screenOptions={opcoesDaPilha}>
      <PilhaGuias.Screen name="GuiasInicio" component={GuiasScreen} options={semCabecalho} />
      <PilhaGuias.Screen name="GuiaDetalhe" component={GuiaDetalheScreen} />
      <PilhaGuias.Screen name="MarcarEvento" component={MarcarEventoScreen} />
    </PilhaGuias.Navigator>
  );
}

function AbaFicha() {
  return (
    <PilhaFicha.Navigator screenOptions={opcoesDaPilha}>
      <PilhaFicha.Screen name="FichaInicio" component={FichaEmergenciaScreen} options={semCabecalho} />
    </PilhaFicha.Navigator>
  );
}

function AbaAjustes() {
  return (
    <PilhaAjustes.Navigator screenOptions={opcoesDaPilha}>
      <PilhaAjustes.Screen name="AjustesInicio" component={AjustesScreen} options={semCabecalho} />
      <PilhaAjustes.Screen
        name="Sincronizacao"
        component={SincronizacaoScreen}
        options={{ title: 'Sincronização' }}
      />
    </PilhaAjustes.Navigator>
  );
}

// Barra de baixo: abas fixas (decisão de 24/11/2026, ela apontou a falta
// dela). Sincronização saiu da barra e virou item dentro de Ajustes
// (mapa de navegação de 24/11/2026: "Ajustes gerais" era só a aba Sync).
// Desde 17/12/2026 são 5: a aba Acervo entrou em segundo, com a direção 2.
function Abas() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: cor.noEscuro,
        tabBarInactiveTintColor: cor.fraco,
        tabBarLabelStyle: { fontFamily: fonte.semiNegrito, fontSize: 11, lineHeight: 15, flexShrink: 0 },
        tabBarIconStyle: { width: 52, height: 30 },
        tabBarStyle: {
          backgroundColor: cor.papel,
          borderTopColor: cor.linha,
          borderTopWidth: 1,
          height: 68,
          paddingBottom: 10,
          paddingTop: 6,
        },
        tabBarIcon: ({ color, focused }) => {
          const Icone = ICONE[route.name as NomeAba];
          return (
            <View style={[estilosAba.pilula, focused && estilosAba.pilulaAtiva]}>
              <Icone corTraco={color} tamanho={26} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Central" component={AbaCentral} options={{ tabBarLabel: ROTULO.Central }} />
      <Tab.Screen name="Acervo" component={AbaAcervo} options={{ tabBarLabel: ROTULO.Acervo }} />
      <Tab.Screen name="Guias" component={AbaGuias} options={{ tabBarLabel: ROTULO.Guias }} />
      <Tab.Screen
        name="FichaEmergencia"
        component={AbaFicha}
        options={{ tabBarLabel: ROTULO.FichaEmergencia }}
      />
      <Tab.Screen name="Ajustes" component={AbaAjustes} options={{ tabBarLabel: ROTULO.Ajustes }} />
    </Tab.Navigator>
  );
}

const estilosAba = StyleSheet.create({
  pilula: { width: 52, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  pilulaAtiva: { backgroundColor: cor.noClaro },
});

const navegacaoRef = createNavigationContainerRef<TabParamList>();

// Tocar num aviso de prazo (app/src/avisos) abre a pendência dele. Vale com o
// app aberto e com o app fechado (resposta que abriu o app).
function abrirPendenciaDoAviso(resposta: Notifications.NotificationResponse | null) {
  const id = resposta?.notification.request.content.data?.pendenciaId;
  if (typeof id !== 'string') return;
  const ir = () => navegacaoRef.navigate('Central', { screen: 'PendenciaDetalhe', params: { id } });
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
      <Abas />
    </NavigationContainer>
  );
}
