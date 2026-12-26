// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { Dimensions, Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { getHeaderTitle, Header, SafeAreaProviderCompat, Screen } from '@react-navigation/elements';
import {
  createNavigatorFactory,
  StackActions,
  StackRouter,
  useIsFocused,
  useNavigationBuilder,
  type EventArg,
  type NavigatorTypeBagBase,
  type ParamListBase,
  type StackActionHelpers,
  type StackNavigationState,
  type StackRouterOptions,
  type StaticConfig,
  type TypedNavigator,
} from '@react-navigation/native';
import type {
  NativeStackNavigationEventMap,
  NativeStackNavigationOptions,
  NativeStackNavigationProp,
  NativeStackNavigatorProps,
} from '@react-navigation/native-stack';
import { BotaoVoltar } from '../components/BotaoVoltar';
import { aoMudarDados } from '../db/mudancas';
import {
  arranjoDaPilha,
  ehComputador,
  ehListaInteira,
  larguraDaTela,
  LARGURA_MAXIMA_CONTEUDO,
  limitesDasLarguras,
  telasAoAbrir,
  temBarraLateral,
} from '../logic/computador';
import { cor, fonte } from '../theme/tokens';
import { Divisoria } from './Divisoria';
import { escolherLargura, useLarguras } from './larguras';

// Pilha dividida (direção D3, 18/12/2026): a mesma pilha de telas de cada aba,
// mostrada em dois painéis no computador. A lista fica no meio e a tela de cima
// abre à direita (R72 Day One, R74 Bear, R75 TickTick, as escolhas dela no
// painel de referências). Entre 800 e 1177 px (21/12/2026, parte 111) a barra
// lateral já aparece, mas os dois painéis não cabem: uma tela só, como no
// celular, numa coluna de até 760, e o roteador continua cortando o que não
// aparece, pra a barra não empilhar telas a cada clique.
// Desde 24/12/2026 (parte 134) ela é a pilha do navegador em qualquer largura,
// inclusive no celular. Antes o celular usava a pilha da biblioteca, e passar de
// 800 ou de 1178 px (deitar o celular, girar o tablet, alargar a janela) montava
// as telas de novo: o cadastro pela metade sumia. Agora cada tela da pilha fica
// num lugar fixo da árvore, com a chave da rota, e a largura só muda o estilo.
// REGRA: nada aqui pode trocar o tipo ou a ordem do que envolve a tela.

export type ItemAberto = { nome: string; params: Record<string, unknown> | undefined };
type Painel = { papel: 'lista' | 'detalhe'; aberto: ItemAberto | null };

const PainelContexto = createContext<Painel | null>(null);
const LarguraContexto = createContext<number | null>(null);

// Quanta largura esta tela tem: a da janela no celular, a do painel no computador.
// Vem da conta, e não de medir depois de desenhar, pra nada mudar de lugar ao abrir.
export function useLarguraDaTela(): number {
  const { width } = useWindowDimensions();
  return useContext(LarguraContexto) ?? width;
}

// Na lista do meio do computador: o que está aberto à direita (ou nulo). Fora
// dela (celular, ou a própria tela aberta), devolve nulo.
export function usePainelDaLista(): { aberto: ItemAberto | null } | null {
  const painel = useContext(PainelContexto);
  return painel?.papel === 'lista' ? painel : null;
}

// Só no navegador: no tablet com o app instalado a pilha segue a do celular
// (a D3 não foi testada lá).
// A linha do item aberto à direita, pro leitor de tela: aria-current, que o
// react-native-web repassa mas o tipo do React Native não tem. Fora do
// computador (aberta indefinida), nada.
export function marcaAberta(aberta: boolean | undefined): Record<string, string> {
  return aberta === undefined ? {} : { 'aria-current': aberta ? 'true' : 'false' };
}

// Se esta tela está num dos painéis do computador (lista ou item aberto).
export function useNoPainel(): boolean {
  return useContext(PainelContexto) !== null;
}

export function useComputador(): boolean {
  const { width } = useWindowDimensions();
  return Platform.OS === 'web' && ehComputador(width);
}

// A barra lateral no lugar da barra de baixo: no navegador, de 800 px pra cima
// (logic/computador.ts, temBarraLateral). Os dois painéis seguem em 1178
// (useComputador).
export function useBarraLateral(): boolean {
  const { width } = useWindowDimensions();
  return Platform.OS === 'web' && temBarraLateral(width);
}

// A tela recarrega quando algo é gravado no banco (db/mudancas.ts). E carrega ao ser montada sem o foco, que é o caso da
// lista do lado de um item já aberto: sem isto ela ficava em branco (24/12/2026, parte 132).
export function useRecarregarAoMudar(carregar: () => unknown): void {
  const focada = useIsFocused();
  useEffect(() => {
    if (!focada) void carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carregar]);
  useEffect(() => aoMudarDados(() => void carregar()), [carregar]);
}

// O roteador da pilha comum, com uma regra a mais: antes de abrir uma tela,
// corta o que já não aparece (logic/computador.ts, telasAoAbrir). Tocar em
// outro item da lista troca o que está aberto, em vez de empilhar. Abaixo de
// 800 px não corta nada: é a pilha comum.
function RoteadorDividido(opcoes: StackRouterOptions) {
  const base = StackRouter(opcoes);
  return {
    ...base,
    getStateForAction(
      estado: StackNavigationState<ParamListBase>,
      acao: Parameters<typeof base.getStateForAction>[1],
      config: Parameters<typeof base.getStateForAction>[2]
    ) {
      if (
        (acao.type === 'NAVIGATE' || acao.type === 'PUSH') &&
        acao.payload &&
        'name' in acao.payload &&
        typeof acao.payload.name === 'string' &&
        estado.routeNames.includes(acao.payload.name)
      ) {
        const nomes = estado.routes.map((r) => r.name);
        const origem = acao.source ? estado.routes.findIndex((r) => r.key === acao.source) : -1;
        const largura = Dimensions.get('window').width;
        const ficam = telasAoAbrir(largura, nomes, estado.index, acao.payload.name, origem >= 0 ? origem : null);
        if (ficam < estado.routes.length) {
          const cortado = { ...estado, routes: estado.routes.slice(0, ficam), index: ficam - 1 };
          return base.getStateForAction(cortado, acao, config);
        }
      }
      return base.getStateForAction(estado, acao, config);
    },
  };
}

type TabPressEventArg = EventArg<'tabPress', true, { behavior?: { popToTop?: boolean } } | undefined>;

function PilhaDivididaNavigator({
  id,
  initialRouteName,
  UNSTABLE_routeNamesChangeBehavior,
  children,
  layout,
  screenListeners,
  screenOptions,
  screenLayout,
}: NativeStackNavigatorProps) {
  const { state, descriptors, navigation, render } = useNavigationBuilder<
    StackNavigationState<ParamListBase>,
    StackRouterOptions,
    StackActionHelpers<ParamListBase>,
    NativeStackNavigationOptions,
    NativeStackNavigationEventMap
  >(RoteadorDividido, {
    id,
    initialRouteName,
    UNSTABLE_routeNamesChangeBehavior,
    children,
    layout,
    screenListeners,
    screenOptions,
    screenLayout,
  });
  const { width } = useWindowDimensions();
  // Largura da lista: a que a pessoa arrastou, ou a conta de larguraDaLista.
  const larguras = useLarguras();
  const limites = limitesDasLarguras(larguras, width).lista;
  // As abas que não estão na frente continuam montadas: a divisória delas sai
  // do Tab do teclado e não responde a tecla.
  const abaNaFrente = useIsFocused();

  // Tocar de novo na aba volta pro começo dela, como na pilha do celular.
  useEffect(() => {
    // @ts-expect-error: a aba de cima é quem manda o tabPress
    const parar = navigation.addListener?.('tabPress', (e: TabPressEventArg) => {
      const focada = navigation.isFocused();
      requestAnimationFrame(() => {
        const atual = navigation.getState();
        if (focada && e.data?.behavior?.popToTop !== false && atual.index > 0 && !e.defaultPrevented) {
          navigation.dispatch({ ...StackActions.popToTop(), target: atual.key });
        }
      });
    });
    return () => parar?.();
  }, [navigation]);

  // Quem aparece e onde, pela largura (logic/computador.ts, arranjoDaPilha).
  const { arranjo, lista, detalhe, inteira } = arranjoDaPilha(
    width,
    state.routes.map((r) => r.name),
    state.index
  );
  const dois = arranjo === 'dois';
  // O item que a lista abriu é a tela logo acima dela, mesmo que outra tenha
  // aberto por cima à direita (o documento de uma pendência, a data de um guia):
  // a linha dele continua marcada.
  const rotaAberta = detalhe === null ? undefined : state.routes[lista + 1];

  const aberto = useMemo<ItemAberto | null>(
    () => (rotaAberta ? { nome: rotaAberta.name, params: rotaAberta.params as ItemAberto['params'] } : null),
    [rotaAberta]
  );
  const painelDaLista = useMemo<Painel>(() => ({ papel: 'lista', aberto }), [aberto]);
  const painelDoDetalhe = useMemo<Painel>(() => ({ papel: 'detalhe', aberto }), [aberto]);

  const voltarPara = (indice: number) =>
    navigation.dispatch({ ...StackActions.pop(state.index - indice), target: state.key });

  // O topo da tela: no celular, o cabeçalho da biblioteca, igual ao da pilha
  // comum; com a barra lateral, a faixa Topo. Nulo quando não tem. Opção nova de
  // cabeçalho numa tela (botão à direita, busca) precisa entrar aqui e no Topo.
  function topoDa(i: number): React.ReactElement | null {
    const rota = state.routes[i];
    const opcoes = descriptors[rota.key].options;
    if (dois) {
      if (i === lista) return i > 0 ? <Topo aoVoltar={() => voltarPara(i - 1)} titulo={opcoes.title} /> : null;
      // Ao lado de uma lista em blocos o item sempre fecha, e a lista volta inteira.
      const fecha = i - lista > 1 || ehListaInteira(state.routes[lista].name);
      return <Topo aoVoltar={fecha ? () => voltarPara(i - 1) : undefined} titulo={opcoes.title} />;
    }
    if (opcoes.headerShown === false) return null;
    if (arranjo === 'coluna') return <Topo aoVoltar={i > 0 ? () => voltarPara(i - 1) : undefined} titulo={opcoes.title} />;
    const debaixo = i > 0 ? descriptors[state.routes[i - 1].key] : undefined;
    return (
      <Header
        title={getHeaderTitle(opcoes, rota.name)}
        back={debaixo ? { title: getHeaderTitle(debaixo.options, debaixo.route.name), href: undefined } : undefined}
        headerLeft={opcoes.headerLeft}
        headerTitleStyle={opcoes.headerTitleStyle}
        headerTintColor={opcoes.headerTintColor}
        headerShadowVisible={opcoes.headerShadowVisible}
        headerStyle={opcoes.headerStyle}
      />
    );
  }

  // Todas as telas da pilha continuam montadas; as que não aparecem ficam
  // escondidas, pra a busca, a rolagem e o que foi digitado estarem lá ao voltar.
  return render(
    <SafeAreaProviderCompat style={estilosDoArranjo[arranjo]}>
      {state.routes.map((rota, i) => {
        const { navigation: daTela, options: opcoes, render: desenhar } = descriptors[rota.key];
        const naLista = dois && i === lista;
        const visivel = naLista || i === state.index;
        const topo = topoDa(i);
        return (
          <View
            key={rota.key}
            style={[
              arranjo === 'celular' && StyleSheet.absoluteFill,
              arranjo === 'coluna' && estilos.coluna,
              dois && (naLista ? (inteira ? estilos.tela : [estilos.lista, { width: larguras.lista }]) : estilos.detalhe),
              !visivel && estilos.escondida,
            ]}
          >
            <Screen
              focused={visivel}
              route={rota}
              navigation={daTela}
              headerShown={topo !== null}
              header={topo}
              style={[arranjo !== 'celular' && estilos.semFundo, dois && !naLista && estilos.detalheConteudo]}
            >
              <View style={[estilos.tela, opcoes.contentStyle]}>
                <LarguraContexto.Provider value={larguraDaTela(width, larguras, arranjo, naLista ? 'lista' : 'detalhe', inteira && naLista)}>
                  <PainelContexto.Provider value={!dois || !visivel ? null : naLista ? painelDaLista : painelDoDetalhe}>
                    {desenhar()}
                  </PainelContexto.Provider>
                </LarguraContexto.Provider>
              </View>
            </Screen>
            {naLista && !inteira ? (
              <Divisoria
                ativa={abaNaFrente}
                rotulo="Largura da lista"
                valor={larguras.lista}
                minimo={limites.minimo}
                maximo={limites.maximo}
                aoArrastar={(v) => escolherLargura('lista', v, false)}
                aoSoltar={(v) => escolherLargura('lista', v, true)}
                aoPadrao={() => escolherLargura('lista', undefined, true)}
              />
            ) : null}
          </View>
        );
      })}
      {dois && detalhe === null && !inteira ? (
        <View style={estilos.vazio}>
          <Text style={estilos.vazioTexto}>O que você abrir na lista aparece aqui.</Text>
        </View>
      ) : null}
    </SafeAreaProviderCompat>
  );
}

// A faixa de cima de cada painel, da altura do cabeçalho da pilha do celular
// (64 no navegador), com a seta de voltar quando há pra onde voltar e o título
// que a tela pôs no cabeçalho, quando pôs.
// A seta é a mesma das pilhas do celular (components/BotaoVoltar.tsx).
// Sempre em papel: a cor até o alto (headerStyle) é só do celular, onde a tela vai
// de borda a borda; aqui o topo de cor é um bloco solto, embaixo da faixa.
function Topo({ aoVoltar, titulo }: { aoVoltar?: () => void; titulo?: string }) {
  return (
    <View style={estilos.topo}>
      {aoVoltar ? <BotaoVoltar aoVoltar={aoVoltar} /> : null}
      {titulo ? (
        <Text style={estilos.topoTitulo} numberOfLines={1}>
          {titulo}
        </Text>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  // zIndex pra área de pegar da Divisoria passar por cima do item aberto.
  lista: { borderRightWidth: 1, borderRightColor: cor.linha, zIndex: 1 },
  tela: { flex: 1 },
  // O item aberto fica no meio do painel da direita, com até 760 de largura.
  detalhe: { flex: 1, alignItems: 'center' },
  detalheConteudo: { width: '100%', maxWidth: LARGURA_MAXIMA_CONTEUDO },
  // 6 dos lados: a ponta da seta cai nos 24 do texto da tela, como no celular.
  topo: { height: 64, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6 },
  topoTitulo: { flex: 1, fontSize: 16, fontFamily: fonte.semiNegrito, color: cor.tinta, paddingHorizontal: 10 },
  vazio: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  vazioTexto: { fontSize: 15, lineHeight: 22, fontFamily: fonte.regular, color: cor.fraco, textAlign: 'center' },
  // Entre 800 e 1177: a coluna de até 760 no meio do espaço ao lado da barra,
  // com papel dos lados (era o cinza do index.html até 21/12/2026).
  coluna: { flex: 1, width: '100%', maxWidth: LARGURA_MAXIMA_CONTEUDO },
  escondida: { display: 'none' },
  semFundo: { backgroundColor: 'transparent' },
});

// O que segura as telas, em cada arranjo.
const estilosDoArranjo = StyleSheet.create({
  celular: {},
  coluna: { alignItems: 'center', backgroundColor: cor.papel },
  dois: { flexDirection: 'row', backgroundColor: cor.papel },
});

export type PilhaDivididaTypeBag<
  ParamList extends ParamListBase = ParamListBase,
  NavigatorID extends string | undefined = string | undefined,
> = {
  ParamList: ParamList;
  NavigatorID: NavigatorID;
  State: StackNavigationState<ParamList>;
  ScreenOptions: NativeStackNavigationOptions;
  EventMap: NativeStackNavigationEventMap;
  NavigationList: {
    [RouteName in keyof ParamList]: NativeStackNavigationProp<ParamList, RouteName, NavigatorID>;
  };
  Navigator: typeof PilhaDivididaNavigator;
};

export function createPilhaDividida<
  const ParamList extends ParamListBase,
  const NavigatorID extends string | undefined = string | undefined,
  const TypeBag extends NavigatorTypeBagBase = PilhaDivididaTypeBag<ParamList, NavigatorID>,
  const Config extends StaticConfig<TypeBag> = StaticConfig<TypeBag>,
>(config?: Config): TypedNavigator<TypeBag, Config> {
  return createNavigatorFactory(PilhaDivididaNavigator)(config);
}
