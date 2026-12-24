// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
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
  ehComputador,
  LARGURA_MAXIMA_CONTEUDO,
  limitesDasLarguras,
  paineisDaPilha,
  telasQueFicam,
  temBarraLateral,
} from '../logic/computador';
import { cor, fonte } from '../theme/tokens';
import { Divisoria } from './Divisoria';
import { escolherLargura, useLarguras } from './larguras';

// Pilha dividida (direção D3, 18/12/2026): a mesma pilha de telas de cada aba,
// mostrada em dois painéis no computador. A lista fica no meio e a tela de cima
// abre à direita (R72 Day One, R74 Bear, R75 TickTick, as escolhas dela no
// painel de referências). No celular a aba usa a pilha de sempre; as duas
// guardam o mesmo estado, então nada se perde ao mudar a largura da janela.
// Entre 800 e 1177 px (21/12/2026, parte 111) a barra lateral já aparece, mas
// os dois painéis não cabem: a pilha dividida mostra uma tela só, como a do
// celular, numa coluna de até 760, e o roteador continua cortando o que não
// aparece, pra a barra não empilhar telas a cada clique.

export type ItemAberto = { nome: string; params: Record<string, unknown> | undefined };
type Painel = { papel: 'lista' | 'detalhe'; aberto: ItemAberto | null };

const PainelContexto = createContext<Painel | null>(null);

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

// A tela recarrega quando algo é gravado no banco (db/mudancas.ts). E carrega ao aparecer do lado de um item já aberto:
// alargar a janela monta a lista de novo sem dar o foco a ela, e ela ficava em branco (24/12/2026, parte 132).
export function useRecarregarAoMudar(carregar: () => unknown): void {
  const focada = useIsFocused();
  useEffect(() => {
    if (!focada) void carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carregar]);
  useEffect(() => aoMudarDados(() => void carregar()), [carregar]);
}

// O roteador da pilha comum, com uma regra a mais: antes de abrir uma tela,
// corta o que já não aparece (logic/computador.ts, telasQueFicam). Tocar em
// outro item da lista troca o que está aberto, em vez de empilhar.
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
        const ficam = telasQueFicam(nomes, estado.index, acao.payload.name, origem >= 0 ? origem : null);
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

  const { lista, detalhe } = paineisDaPilha(
    state.routes.map((r) => r.name),
    state.index
  );
  const rotaLista = state.routes[lista];
  const rotaDetalhe = detalhe === null ? null : state.routes[detalhe];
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

  // Entre 800 e 1177 px: uma tela só, a de cima, com a seta de voltar quando há
  // pra onde voltar, como a pilha do celular. As de baixo continuam montadas e
  // escondidas, pra a busca e a rolagem da lista estarem lá ao voltar.
  if (!ehComputador(width)) {
    return render(
      <View style={estilos.unica}>
        <View style={estilos.unicaColuna}>
          {state.routes.map((rota, i) => {
            const opcoes = descriptors[rota.key].options;
            const naFrente = i === state.index;
            return (
              <View key={rota.key} style={[estilos.tela, !naFrente && estilos.escondida]} aria-hidden={!naFrente}>
                {opcoes.headerShown === false ? null : (
                  <Topo aoVoltar={i > 0 ? () => voltarPara(i - 1) : undefined} titulo={opcoes.title} />
                )}
                <View style={estilos.tela}>{descriptors[rota.key].render()}</View>
              </View>
            );
          })}
        </View>
      </View>
    );
  }

  return render(
    <View style={estilos.linha}>
      <View style={[estilos.lista, { width: larguras.lista }]}>
        {lista > 0 ? (
          <Topo aoVoltar={() => voltarPara(lista - 1)} titulo={descriptors[rotaLista.key].options.title} />
        ) : null}
        <View style={estilos.tela}>
          <PainelContexto.Provider value={painelDaLista}>{descriptors[rotaLista.key].render()}</PainelContexto.Provider>
        </View>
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
      </View>
      <View style={estilos.detalhe}>
        {rotaDetalhe && detalhe !== null ? (
          <View style={estilos.detalheConteudo}>
            <Topo
              aoVoltar={detalhe - lista > 1 ? () => voltarPara(detalhe - 1) : undefined}
              titulo={descriptors[rotaDetalhe.key].options.title}
            />
            <View style={estilos.tela}>
              <PainelContexto.Provider value={painelDoDetalhe}>
                {descriptors[rotaDetalhe.key].render()}
              </PainelContexto.Provider>
            </View>
          </View>
        ) : (
          <View style={estilos.vazio}>
            <Text style={estilos.vazioTexto}>O que você abrir na lista aparece aqui.</Text>
          </View>
        )}
      </View>
    </View>
  );
}

// A faixa de cima de cada painel, da altura do cabeçalho da pilha do celular
// (64 no navegador), com a seta de voltar quando há pra onde voltar e o título
// que a tela pôs no cabeçalho, quando pôs (Marcar evento põe o nome do evento).
// A seta é a mesma das pilhas do celular (components/BotaoVoltar.tsx).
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
  linha: { flex: 1, flexDirection: 'row', backgroundColor: cor.papel },
  // zIndex pra área de pegar da Divisoria passar por cima do item aberto.
  lista: { borderRightWidth: 1, borderRightColor: cor.linha, zIndex: 1 },
  tela: { flex: 1 },
  // O item aberto fica no meio do painel da direita, com até 760 de largura.
  detalhe: { flex: 1, alignItems: 'center' },
  detalheConteudo: { flex: 1, width: '100%', maxWidth: LARGURA_MAXIMA_CONTEUDO },
  // 6 dos lados: a ponta da seta cai nos 24 do texto da tela, como no celular.
  topo: { height: 64, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6 },
  topoTitulo: { flex: 1, fontSize: 16, fontFamily: fonte.semiNegrito, color: cor.tinta, paddingHorizontal: 10 },
  vazio: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  vazioTexto: { fontSize: 15, lineHeight: 22, fontFamily: fonte.regular, color: cor.fraco, textAlign: 'center' },
  // Entre 800 e 1177: a coluna de até 760 no meio do espaço ao lado da barra,
  // com papel dos lados (era o cinza do index.html até 21/12/2026).
  unica: { flex: 1, alignItems: 'center', backgroundColor: cor.papel },
  unicaColuna: { flex: 1, width: '100%', maxWidth: LARGURA_MAXIMA_CONTEUDO },
  escondida: { display: 'none' },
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
