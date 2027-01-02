import React, { useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import * as Notifications from 'expo-notifications';
import { createNativeStackNavigator, type NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { BotaoVoltar } from '../components/BotaoVoltar';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BarraFlutuante } from '../components/BarraFlutuante';
import { type NomeIconeBarra } from '../components/IconeBarra';
import { CentralScreen } from '../screens/CentralScreen';
import { AcervoScreen } from '../screens/AcervoScreen';
import { GuiasScreen } from '../screens/GuiasScreen';
import { GuiaDetalheScreen } from '../screens/GuiaDetalheScreen';
import { FichaDaPessoaScreen, FichaEmergenciaScreen } from '../screens/FichaEmergenciaScreen';
import { AjustesScreen } from '../screens/AjustesScreen';
import { SincronizacaoScreen } from '../screens/SincronizacaoScreen';
import { PendenciaDetalheScreen } from '../screens/PendenciaDetalheScreen';
import { DocumentosScreen } from '../screens/DocumentosScreen';
import { DocumentoScreen } from '../screens/DocumentoScreen';
import { RenovarDocumentoScreen } from '../screens/RenovarDocumentoScreen';
import { ImportarVariosScreen } from '../screens/ImportarVariosScreen';
import { OQueAconteceuScreen } from '../screens/OQueAconteceuScreen';
import { MarcarEventoScreen } from '../screens/MarcarEventoScreen';
import { PessoasScreen } from '../screens/PessoasScreen';
import { PessoaScreen } from '../screens/PessoaScreen';
import { PessoaDadosScreen } from '../screens/PessoaDadosScreen';
import { FalecimentoScreen } from '../screens/FalecimentoScreen';
import { VacinasScreen } from '../screens/VacinasScreen';
import { FichaDeSaudeScreen } from '../screens/FichaDeSaudeScreen';
import { RegistroDeSaudeScreen } from '../screens/RegistroDeSaudeScreen';
import { LerCarteiraScreen } from '../screens/LerCarteiraScreen';
import { ResumoDeSaudeScreen } from '../screens/ResumoDeSaudeScreen';
import { RootStackParamList, TabParamList } from './types';
import { createPilhaDividida, useBarraLateral, useComputador } from './PilhaDividida';
import { BarraLateral } from './BarraLateral';
import { SoNaFrente } from './SoNaFrente';
import { GuardaRolagem } from './GuardaRolagem';
import { LARGURA_MAXIMA_CONTEUDO } from '../logic/computador';
import { COR_DO_FORMULARIO } from '../logic/cores';
import { cor, fonte } from '../theme/tokens';

const Tab = createBottomTabNavigator<TabParamList>();
const PilhaCentral = createNativeStackNavigator<RootStackParamList>();
const PilhaAcervo = createNativeStackNavigator<RootStackParamList>();
const PilhaGuias = createNativeStackNavigator<RootStackParamList>();
const PilhaFicha = createNativeStackNavigator<RootStackParamList>();
const PilhaAjustes = createNativeStackNavigator<RootStackParamList>();
// No computador (D3, 18/12/2026), Central, Acervo e Guias mostram a mesma pilha
// em dois painéis: a lista no meio e o item aberto à direita
// (navigation/PilhaDividida.tsx). As telas são as mesmas. Desde 24/12/2026
// (parte 134) a pilha dividida é a do navegador em qualquer largura: trocar de
// pilha em 800 px montava as telas de novo, e deitar o celular no meio de um
// cadastro apagava as respostas. No app instalado fica a pilha nativa.
const NO_NAVEGADOR = Platform.OS === 'web';
const DivididaCentral = createPilhaDividida<RootStackParamList>();
const DivididaAcervo = createPilhaDividida<RootStackParamList>();
const DivididaGuias = createPilhaDividida<RootStackParamList>();

type NomeAba = keyof TabParamList;

// Ícones clássicos (DESIGN.md seção 7, parte 137): linha na aba fechada e cheio na aberta.
const ICONE: Record<NomeAba, NomeIconeBarra> = {
  Central: 'casa',
  Acervo: 'gaveteiro',
  Guias: 'livro',
  FichaEmergencia: 'ficha',
  Ajustes: 'ajustes',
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
// A seta é a desenhada à mão (components/BotaoVoltar.tsx, 21/12/2026), a
// mesma de "Como funciona", no lugar da seta reta da biblioteca. Sem pra onde
// voltar, nada.
const opcoesDaPilha = ({ navigation }: { navigation: { goBack: () => void } }): NativeStackNavigationOptions => ({
  headerTitleStyle: { fontFamily: fonte.semiNegrito, fontSize: 16, color: cor.tinta },
  headerTintColor: cor.tinta,
  headerShadowVisible: false,
  contentStyle: { backgroundColor: cor.papel },
  title: '',
  headerLeft: ({ canGoBack }) =>
    canGoBack ? <BotaoVoltar aoVoltar={() => navigation.goBack()} style={estilosAba.voltar} /> : null,
});
const semCabecalho = { headerShown: false };
// A tela que abre num bloco de cor leva a cor até o alto, com a volta dentro (parte 144).
const cabecalhoEm = (backgroundColor: string) => ({ headerStyle: { backgroundColor } });

// Cada aba com a própria pilha (01/12/2026): a barra de abas fica visível no
// guia, na pendência e em Documentos, e a pessoa sabe em que aba está
// (auditoria de 30/11/2026, P34). Tocar na aba de novo volta pro começo dela.
// Desde 17/12/2026 Documentos mora na aba Acervo; o Documento (um só) fica
// também na Central, porque a pendência de validade e a grade do + abrem ele, e em Guias,
// pelos documentos que o guia procura (parte 156).
function AbaCentral() {
  const Navegador = NO_NAVEGADOR ? DivididaCentral.Navigator : PilhaCentral.Navigator;
  return (
    <Navegador screenOptions={opcoesDaPilha}>
      <PilhaCentral.Screen name="CentralInicio" component={CentralScreen} options={semCabecalho} />
      <PilhaCentral.Screen name="PendenciaDetalhe" component={PendenciaDetalheScreen} />
      <PilhaCentral.Screen name="Documento" component={DocumentoScreen} />
      <PilhaCentral.Screen name="RenovarDocumento" component={RenovarDocumentoScreen} options={cabecalhoEm(cor[COR_DO_FORMULARIO])} />
      <PilhaCentral.Screen name="GuiaDetalhe" component={GuiaDetalheScreen} />
      <PilhaCentral.Screen name="OQueAconteceu" component={OQueAconteceuScreen} />
      <PilhaCentral.Screen name="MarcarEvento" component={MarcarEventoScreen} />
      <PilhaCentral.Screen name="PessoaDados" component={PessoaDadosScreen} options={cabecalhoEm(cor[COR_DO_FORMULARIO])} />
    </Navegador>
  );
}

// Aba Acervo (17/12/2026, direção 2): tudo o que a pessoa guardou num lugar
// só. Os blocos abrem Documentos (inteiro, por família ou o que vence em
// breve) e os prazos da lei; a busca abre documento, guia e prazo.
function AbaAcervo() {
  const Navegador = NO_NAVEGADOR ? DivididaAcervo.Navigator : PilhaAcervo.Navigator;
  return (
    <Navegador screenOptions={opcoesDaPilha}>
      <PilhaAcervo.Screen name="AcervoInicio" component={AcervoScreen} options={semCabecalho} />
      <PilhaAcervo.Screen name="Documentos" component={DocumentosScreen} />
      <PilhaAcervo.Screen name="Documento" component={DocumentoScreen} />
      <PilhaAcervo.Screen name="RenovarDocumento" component={RenovarDocumentoScreen} options={cabecalhoEm(cor[COR_DO_FORMULARIO])} />
      <PilhaAcervo.Screen name="ImportarVarios" component={ImportarVariosScreen} />
      <PilhaAcervo.Screen name="Prazos" component={CentralScreen} />
      <PilhaAcervo.Screen name="PendenciaDetalhe" component={PendenciaDetalheScreen} />
      <PilhaAcervo.Screen name="GuiaDetalhe" component={GuiaDetalheScreen} />
      <PilhaAcervo.Screen name="MarcarEvento" component={MarcarEventoScreen} />
      <PilhaAcervo.Screen name="Pessoas" component={PessoasScreen} />
      <PilhaAcervo.Screen name="Pessoa" component={PessoaScreen} />
      <PilhaAcervo.Screen name="PessoaDados" component={PessoaDadosScreen} options={cabecalhoEm(cor[COR_DO_FORMULARIO])} />
      <PilhaAcervo.Screen name="Falecimento" component={FalecimentoScreen} />
      <PilhaAcervo.Screen name="Vacinas" component={VacinasScreen} />
      <PilhaAcervo.Screen name="FichaDeSaude" component={FichaDeSaudeScreen} />
      <PilhaAcervo.Screen name="FichaDaPessoa" component={FichaDaPessoaScreen} options={cabecalhoEm(cor[COR_DO_FORMULARIO])} />
      <PilhaAcervo.Screen name="RegistroDeSaude" component={RegistroDeSaudeScreen} options={cabecalhoEm(cor[COR_DO_FORMULARIO])} />
      <PilhaAcervo.Screen name="LerCarteira" component={LerCarteiraScreen} />
      <PilhaAcervo.Screen name="ResumoDeSaude" component={ResumoDeSaudeScreen} />
    </Navegador>
  );
}

function AbaGuias() {
  const Navegador = NO_NAVEGADOR ? DivididaGuias.Navigator : PilhaGuias.Navigator;
  return (
    <Navegador screenOptions={opcoesDaPilha}>
      <PilhaGuias.Screen name="GuiasInicio" component={GuiasScreen} options={semCabecalho} />
      <PilhaGuias.Screen name="GuiaDetalhe" component={GuiaDetalheScreen} />
      <PilhaGuias.Screen name="MarcarEvento" component={MarcarEventoScreen} />
      <PilhaGuias.Screen name="PessoaDados" component={PessoaDadosScreen} options={cabecalhoEm(cor[COR_DO_FORMULARIO])} />
      <PilhaGuias.Screen name="Documento" component={DocumentoScreen} />
    </Navegador>
  );
}

function AbaFicha() {
  return (
    <ConteudoLimitado>
      <PilhaFicha.Navigator screenOptions={opcoesDaPilha}>
        <PilhaFicha.Screen name="FichaInicio" component={FichaEmergenciaScreen} options={semCabecalho} />
      </PilhaFicha.Navigator>
    </ConteudoLimitado>
  );
}

function AbaAjustes() {
  return (
    <ConteudoLimitado>
      <PilhaAjustes.Navigator screenOptions={opcoesDaPilha}>
        <PilhaAjustes.Screen name="AjustesInicio" component={AjustesScreen} options={semCabecalho} />
        <PilhaAjustes.Screen
          name="Sincronizacao"
          component={SincronizacaoScreen}
          options={{ title: 'Sincronização' }}
        />
      </PilhaAjustes.Navigator>
    </ConteudoLimitado>
  );
}

// Ficha e Ajustes não se dividem: com a barra lateral (desde 800 px) o
// conteúdo fica com até 760 de largura, no meio do espaço ao lado da barra, em
// vez de esticar a tela toda. As duas caixas existem em qualquer largura do
// navegador e só o estilo muda: tirar e pôr uma caixa em volta da pilha monta a
// tela de novo e apaga a resposta da Ficha (24/12/2026, parte 134).
function ConteudoLimitado({ children }: { children: React.ReactNode }) {
  const barraLateral = useBarraLateral();
  if (!NO_NAVEGADOR) return <>{children}</>;
  return (
    <View style={barraLateral ? estilosAba.fundo : estilosAba.inteiro}>
      <View style={barraLateral ? estilosAba.limitado : estilosAba.inteiro}>{children}</View>
    </View>
  );
}

// Barra de baixo: abas fixas (decisão de 24/11/2026, ela apontou a falta
// dela). Sincronização saiu da barra e virou item dentro de Ajustes
// (mapa de navegação de 24/11/2026: "Ajustes gerais" era só a aba Sync).
// Desde 17/12/2026 são 5: a aba Acervo entrou em segundo, com a direção 2.
function Abas() {
  const barraLateral = useBarraLateral();
  const computador = useComputador();
  const abas = (
    <Tab.Navigator
      // No navegador, de 800 px pra cima, a barra lateral com o acervo
      // (navigation/BarraLateral.tsx). Até 21/12/2026 ela começava em 1178 e,
      // entre 800 e 1177, ficava a barra de baixo numa coluna de 760.
      // Embaixo, a barra flutuante (components/BarraFlutuante.tsx, parte 139).
      tabBar={(props) =>
        barraLateral ? <BarraLateral {...props} /> : <BarraFlutuante {...props} icones={ICONE} nomes={ROTULO} />
      }
      // A aba que não está na frente sai do Tab do teclado (navigation/SoNaFrente.tsx).
      screenLayout={({ children, navigation }) => <SoNaFrente navigation={navigation}>{children}</SoNaFrente>}
      screenOptions={{ headerShown: false, tabBarPosition: barraLateral ? 'left' : 'bottom' }}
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
  if (!NO_NAVEGADOR) return abas;
  return <GuardaRolagem arranjo={computador ? 'dois' : barraLateral ? 'lateral' : 'embaixo'}>{abas}</GuardaRolagem>;
}

const estilosAba = StyleSheet.create({
  // No navegador o cabeçalho começa na borda: com 6, a ponta da seta fica na
  // linha dos 24 do texto, como em "Como funciona". O cabeçalho nativo já tem
  // a margem dele.
  voltar: Platform.OS === 'web' ? { marginLeft: 6 } : {},
  inteiro: { flex: 1 },
  fundo: { flex: 1, alignItems: 'center', backgroundColor: cor.papel },
  limitado: { flex: 1, width: '100%', maxWidth: LARGURA_MAXIMA_CONTEUDO },
});

const navegacaoRef = createNavigationContainerRef<TabParamList>();

// Tocar num aviso de prazo (app/src/avisos) abre a pendência dele. Vale com o
// app aberto e com o app fechado (resposta que abriu o app).
function abrirPendenciaDoAviso(resposta: Notifications.NotificationResponse | null) {
  const { pendenciaId: id, vacinasDe } = resposta?.notification.request.content.data ?? {};
  let ir: () => void;
  if (typeof id === 'string') ir = () => navegacaoRef.navigate('Central', { screen: 'PendenciaDetalhe', params: { id } });
  // O aviso de campanha abre as vacinas de quem entra nela (parte 161).
  else if (typeof vacinasDe === 'string') ir = () => navegacaoRef.navigate('Acervo', { screen: 'Vacinas', params: { id: vacinasDe }, initial: false });
  else return;
  if (navegacaoRef.isReady()) ir();
  else setTimeout(ir, 300);
}

// Nome da aba do navegador (19/12/2026, pedido dela "arrume este nome aqui"). As
// telas de dentro têm título vazio (o título fica na própria tela), e o
// React Navigation punha esse vazio na aba: o navegador mostrava o endereço,
// "app.acervodocs.com". Agora é a parte do app e o nome, "Central · Acervo"; na
// aba Acervo, só "Acervo". Nunca o nome de um documento ou de uma pendência,
// que ficaria no histórico do navegador.
function tituloDaAba(aba: string | undefined): string {
  const parte = aba ? ROTULO[aba as NomeAba] : undefined;
  return parte && parte !== 'Acervo' ? `${parte} · Acervo` : 'Acervo';
}

const tituloDoNavegador = {
  formatter: () => {
    if (!navegacaoRef.isReady()) return 'Acervo';
    const raiz = navegacaoRef.getRootState();
    return tituloDaAba(raiz?.routes[raiz.index ?? 0]?.name);
  },
};

export function Navegacao() {
  useEffect(() => {
    if (Platform.OS === 'web') return;
    Notifications.getLastNotificationResponseAsync().then(abrirPendenciaDoAviso).catch(() => {});
    const inscricao = Notifications.addNotificationResponseReceivedListener(abrirPendenciaDoAviso);
    return () => inscricao.remove();
  }, []);

  return (
    <NavigationContainer ref={navegacaoRef} documentTitle={tituloDoNavegador}>
      <Abas />
    </NavigationContainer>
  );
}
