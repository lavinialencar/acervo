// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { CommonActions, type NavigationState, type PartialState } from '@react-navigation/native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { listarPassosFeitos, listarPendencias, PassoFeitoRow, PendenciaRow } from '../db';
import { Documento, listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { ehDeFalecido } from '../logic/pessoas';
import { aoMudarDados } from '../db/mudancas';
import { guias } from '../data/guias';
import { IconeBarra, type NomeIconeBarra } from '../components/IconeBarra';
import { Simbolo } from '../components/Simbolo';
import { documentosPorFamilia, guiasAbertos, resumoDoAcervo, ROTULO_FAMILIA } from '../logic/acervo';
import type { FamiliaDocumento } from '../logic/familiaDocumento';
import { BARRA_MINIMA, itemAtivoDaBarra, limitesDasLarguras } from '../logic/computador';
import { cor, corFamiliaDocumento, fonte } from '../theme/tokens';
import { Divisoria } from './Divisoria';
import { escolherLargura, useLarguras } from './larguras';
import { useComputador } from './PilhaDividida';

// Barra lateral do computador (direção D3, 18/12/2026): no lugar da barra de
// abas de baixo, as cinco abas com o nome e, embaixo, o acervo da pessoa (os
// blocos e as famílias de documentos da aba Acervo), como as coleções na barra
// do Things, do Sunsama, do Day One, do Bear e do TickTick, as cinco escolhas
// dela. Fundo `card`, a linha marcada em `noClaro` com o texto em `noEscuro`.
// Desde 21/12/2026 (parte 111) ela aparece desde 800 px; abaixo de 1178, onde
// os dois painéis não cabem, fica presa na largura mínima (232), sem a
// divisória de arrastar e sem mexer na largura que a pessoa escolheu.

const ICONE: Record<string, NomeIconeBarra> = {
  Central: 'casa',
  Acervo: 'gaveteiro',
  Guias: 'livro',
  FichaEmergencia: 'ficha',
  Ajustes: 'ajustes',
};

const ROTULO: Record<string, string> = {
  Central: 'Central',
  Acervo: 'Acervo',
  Guias: 'Guias',
  FichaEmergencia: 'Ficha',
  Ajustes: 'Ajustes',
};

type Dados = { documentos: Documento[]; pendencias: PendenciaRow[]; passos: PassoFeitoRow[]; pessoas: PessoaGuardada[] };

type Pilha = NavigationState | PartialState<NavigationState> | undefined;

function pilhaDaAba(pilha: Pilha) {
  if (!pilha || !pilha.routes || pilha.routes.length === 0) return undefined;
  return {
    nomes: pilha.routes.map((r) => r.name),
    indice: pilha.index ?? pilha.routes.length - 1,
    params: pilha.routes.map((r) => r.params as Record<string, unknown> | undefined),
  };
}

export function BarraLateral({ state, navigation }: BottomTabBarProps) {
  const [dados, setDados] = useState<Dados | null>(null);
  // Largura da barra: a que a pessoa arrastou, ou 248 (navigation/larguras.ts).
  const larguras = useLarguras();
  const limites = limitesDasLarguras(larguras, useWindowDimensions().width).barra;
  const computador = useComputador();
  const largura = computador ? larguras.barra : BARRA_MINIMA;

  const carregar = useCallback(async () => {
    try {
      const [documentos, pendencias, passos, pessoas] = await Promise.all([
        listarDocumentos(),
        listarPendencias({ incluirConcluidas: true }),
        listarPassosFeitos(),
        listarPessoas(),
      ]);
      setDados({ documentos, pendencias, passos, pessoas });
    } catch {
      // A barra fica sem os números; as telas mostram o erro.
    }
  }, []);

  useEffect(() => {
    carregar();
    return aoMudarDados(carregar);
  }, [carregar]);

  const numeros = useMemo(() => {
    if (!dados) return null;
    const abertas = dados.pendencias.filter((p) => !p.concluida_em);
    const seusGuias = guiasAbertos(guias, dados.pendencias, dados.passos);
    return {
      central: abertas.length,
      resumo: resumoDoAcervo(dados.documentos, abertas, seusGuias.length, new Date(), ehDeFalecido(dados.pessoas)),
      pessoas: dados.pessoas.length,
      familias: documentosPorFamilia(dados.documentos),
    };
  }, [dados]);

  const abaFocada = state.routes[state.index];
  const ativo = itemAtivoDaBarra(abaFocada.name, pilhaDaAba(abaFocada.state as Pilha));

  // Os blocos e as famílias abrem na aba Acervo, com o começo dela embaixo
  // (initial: false), pra seta de voltar e a aba levarem ao Acervo inteiro.
  const abrirNoAcervo = (screen: string, params?: object) =>
    navigation.navigate('Acervo', { screen, params, initial: false });

  return (
    <View style={[estilos.barra, { width: largura }]} accessibilityRole="navigation">
      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={estilos.marca}>
          <Simbolo tamanho={28} />
          <Text style={estilos.marcaTexto}>Acervo</Text>
        </View>

        <View accessibilityRole="tablist">
          {state.routes.map((route, i) => {
            const marcado = ativo === `aba:${route.name}`;
            const focada = state.index === i;
            return (
              <Item
                key={route.key}
                papel="tab"
                selecionado={focada}
                marcado={marcado}
                icone={<Icone nome={ICONE[route.name]} marcado={marcado} />}
                nome={ROTULO[route.name] ?? route.name}
                numero={route.name === 'Central' ? numeros?.central : undefined}
                aoTocar={() => {
                  const evento = navigation.emit({
                    type: 'tabPress',
                    target: route.key,
                    canPreventDefault: true,
                    data: { behavior: { scrollToTop: focada, popToTop: focada } },
                  });
                  if (focada || evento.defaultPrevented) return;
                  // A aba Acervo abre sempre no começo dela: a família que estava
                  // aberta tem a própria linha logo abaixo, na barra.
                  if (route.name === 'Acervo') abrirNoAcervo('AcervoInicio');
                  else navigation.dispatch({ ...CommonActions.navigate(route.name, route.params), target: state.key });
                }}
              />
            );
          })}
        </View>

        <Text style={estilos.secao} accessibilityRole="header">
          Seu acervo
        </Text>
        <Bloco
          desenho="pessoas"
          nome="Pessoas e pets"
          numero={numeros?.pessoas}
          marcado={ativo === 'pessoas'}
          aoTocar={() => abrirNoAcervo('Pessoas')}
        />
        <Bloco
          desenho="pasta"
          nome="Documentos"
          numero={numeros?.resumo.documentos}
          marcado={ativo === 'documentos'}
          aoTocar={() => abrirNoAcervo('Documentos')}
        />
        <Bloco
          desenho="balanca"
          nome="Prazos da lei"
          numero={numeros?.resumo.prazosDaLei}
          marcado={ativo === 'prazos'}
          aoTocar={() => abrirNoAcervo('Prazos', { filtro: 'legal' })}
        />
        {/* Os guias abertos estão no começo da aba Acervo, em "Seus guias". */}
        <Bloco
          desenho="marcador"
          nome="Guias abertos"
          numero={numeros?.resumo.guiasAbertos}
          marcado={false}
          aoTocar={() => abrirNoAcervo('AcervoInicio')}
        />
        <Bloco
          desenho="calendario"
          nome="Vence em breve"
          numero={numeros?.resumo.venceEmBreve}
          marcado={ativo === 'vence'}
          aoTocar={() => abrirNoAcervo('Documentos', { vencendo: true })}
        />

        {numeros && numeros.familias.length > 0 ? (
          <>
            <Text style={estilos.secao} accessibilityRole="header">
              Documentos por tipo
            </Text>
            {numeros.familias.map((f) => (
              <Item
                key={f.familia}
                papel="button"
                marcado={ativo === `familia:${f.familia}`}
                icone={<Amostra familia={f.familia} />}
                nome={ROTULO_FAMILIA[f.familia]}
                numero={f.documentos.length}
                aoTocar={() => abrirNoAcervo('Documentos', { familia: f.familia })}
              />
            ))}
          </>
        ) : null}
      </ScrollView>
      {computador ? (
        <Divisoria
          rotulo="Largura da barra"
          valor={larguras.barra}
          minimo={limites.minimo}
          maximo={limites.maximo}
          aoArrastar={(v) => escolherLargura('barra', v, false)}
          aoSoltar={(v) => escolherLargura('barra', v, true)}
          aoPadrao={() => escolherLargura('barra', undefined, true)}
        />
      ) : null}
    </View>
  );
}

// Uma cor só na barra inteira: cinza em linha, azul escuro e cheio no item aberto.
function Icone({ nome, marcado }: { nome: NomeIconeBarra; marcado: boolean }) {
  return <IconeBarra nome={nome} corTraco={marcado ? cor.noEscuro : cor.fraco} cheio={marcado} tamanho={22} />;
}

function Bloco({
  desenho,
  nome,
  numero,
  marcado,
  aoTocar,
}: {
  desenho: NomeIconeBarra;
  nome: string;
  numero?: number;
  marcado: boolean;
  aoTocar: () => void;
}) {
  return (
    <Item
      papel="button"
      marcado={marcado}
      icone={<Icone nome={desenho} marcado={marcado} />}
      nome={nome}
      numero={numero}
      aoTocar={aoTocar}
    />
  );
}

function Item({
  papel,
  selecionado,
  marcado,
  icone,
  nome,
  numero,
  aoTocar,
}: {
  papel: 'tab' | 'button';
  selecionado?: boolean;
  marcado: boolean;
  icone: React.ReactNode;
  nome: string;
  numero?: number;
  aoTocar: () => void;
}) {
  // O número só aparece quando é maior que zero (21/12/2026, parte 111): o 0
  // em "Documentos", "Vence em breve" e "Central" ocupava a coluna sem dizer
  // nada. O nome falado também perde o ", 0".
  return (
    <Pressable
      accessibilityRole={papel}
      aria-selected={papel === 'tab' ? Boolean(selecionado) : undefined}
      accessibilityLabel={numero ? `${nome}, ${numero}` : nome}
      style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
        estilos.item,
        (hovered || pressed) && !marcado && estilos.itemSobre,
        marcado && estilos.itemMarcado,
      ]}
      onPress={aoTocar}
    >
      <View style={estilos.icone}>{icone}</View>
      <Text style={[estilos.nome, marcado && estilos.nomeMarcado]} numberOfLines={1}>
        {nome}
      </Text>
      {numero ? <Text style={[estilos.numero, marcado && estilos.numeroMarcado]}>{numero}</Text> : null}
    </Pressable>
  );
}

// A cor da família, como na aba Acervo, no tamanho do ícone da barra.
function Amostra({ familia }: { familia: FamiliaDocumento }) {
  const c = corFamiliaDocumento[familia];
  return (
    <View style={[estilos.amostra, { backgroundColor: c.fundo }, c.contorno ? { borderWidth: 1, borderColor: c.contorno } : null]}>
      <View style={[estilos.amostraNo, { backgroundColor: c.no }]} />
    </View>
  );
}

const estilos = StyleSheet.create({
  // zIndex pra área de pegar da Divisoria passar por cima da lista ao lado.
  barra: {
    backgroundColor: cor.card,
    borderRightWidth: 1,
    borderRightColor: cor.linha,
    zIndex: 1,
  },
  conteudo: { paddingHorizontal: 12, paddingTop: 20, paddingBottom: 24 },
  marca: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 10, paddingTop: 2, paddingBottom: 22 },
  marcaTexto: { fontSize: 19, fontFamily: fonte.titulo, color: cor.tinta },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    // 44 de toque: desde a parte 111 a barra também aparece em tablet (800 a 1177 px)
    height: 44,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 2,
  },
  itemSobre: { backgroundColor: cor.fosco },
  itemMarcado: { backgroundColor: cor.noClaro },
  icone: { width: 22, height: 22, alignItems: 'center', justifyContent: 'center' },
  nome: { flex: 1, fontSize: 15, fontFamily: fonte.medio, color: cor.tinta },
  nomeMarcado: { fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  numero: { fontSize: 13, fontFamily: fonte.medio, color: cor.fraco, fontVariant: ['tabular-nums'] },
  numeroMarcado: { color: cor.noEscuro },
  secao: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.fraco, paddingHorizontal: 10, paddingTop: 20, paddingBottom: 8 },
  amostra: { width: 20, height: 20, borderRadius: 6 },
  amostraNo: { position: 'absolute', right: 3, bottom: 3, width: 5, height: 5, borderRadius: 2.5 },
});
