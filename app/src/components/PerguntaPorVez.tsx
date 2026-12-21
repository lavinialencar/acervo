// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { semViuva } from '../logic/texto';
import { botaoApertado, botaoNoComputador, botaoPadrao, botaoPadraoTexto, campoNoComputador, cor, fonte } from '../theme/tokens';

// Formulário de uma pergunta por vez (logic/umaPorVez.ts, 21/12/2026), no
// ritmo do Marcar evento: a pergunta em cima, a resposta, o aviso do que falta
// e o botão. "Pergunta 2 de 5" diz onde a pessoa está.

export function CabecalhoDaPergunta({ pergunta, progresso }: { pergunta: string; progresso: { numero: number; total: number } | null }) {
  return (
    <View style={estilos.cabecalho}>
      {/* Lido de novo quando a pergunta muda, pra quem usa leitor de tela. */}
      {progresso ? (
        <Text style={estilos.progresso} accessibilityLiveRegion="polite">
          {`Pergunta ${progresso.numero} de ${progresso.total}`}
        </Text>
      ) : null}
      <Text style={estilos.pergunta} accessibilityRole="header">
        {semViuva(pergunta)}
      </Text>
    </View>
  );
}

// O botão da pergunta (Continuar, ou Salvar na última e na pergunta sozinha) e,
// embaixo, numa linha só, a volta (Pergunta anterior, ou Cancelar na pergunta
// sozinha) à esquerda e o Pular à direita. A linha tem sempre 44 de altura,
// pra nada pular de lugar quando o Pular some ao começar a responder.
export function RodapeDaPergunta({
  rotulo,
  aoContinuar,
  ocupado,
  aviso,
  volta,
  aoPular,
  computador,
}: {
  rotulo: string;
  aoContinuar: () => void;
  ocupado?: boolean;
  // O que falta, escrito em cima do botão, onde a pessoa está olhando.
  aviso?: string | null;
  volta?: { rotulo: string; aoTocar: () => void };
  aoPular?: () => void;
  computador: boolean;
}) {
  return (
    <View style={estilos.rodape}>
      {aviso ? (
        <Text style={[estilos.aviso, computador && campoNoComputador]} accessibilityLiveRegion="polite">
          {semViuva(aviso)}
        </Text>
      ) : null}
      {/* No computador, o aviso não alarga o botão: só o botão e a linha de
          baixo ficam na largura do botão. */}
      <View style={computador && botaoNoComputador}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: Boolean(ocupado) }}
          disabled={ocupado}
          style={({ pressed }) => [botaoPadrao, pressed && botaoApertado, ocupado && estilos.ocupado]}
          onPress={aoContinuar}
        >
          <Text style={botaoPadraoTexto}>{ocupado ? 'Salvando...' : rotulo}</Text>
        </Pressable>
        <View style={estilos.linhaDeBaixo}>
          <View style={estilos.lado}>
            {volta ? (
              <Pressable accessibilityRole="button" style={estilos.textoBotao} onPress={volta.aoTocar}>
                <Text style={estilos.textoBotaoTexto}>{volta.rotulo}</Text>
              </Pressable>
            ) : null}
          </View>
          <View style={[estilos.lado, estilos.ladoDireito]}>
            {aoPular ? (
              <Pressable accessibilityRole="button" style={estilos.textoBotao} onPress={aoPular}>
                <Text style={estilos.textoBotaoTexto}>Pular</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  cabecalho: { marginTop: 20, marginBottom: 16, gap: 4 },
  progresso: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: fonte.semiNegrito,
    color: cor.fraco,
    fontVariant: ['tabular-nums'],
  },
  pergunta: {
    fontSize: 21,
    lineHeight: 27,
    fontFamily: fonte.titulo,
    color: cor.tinta,
    letterSpacing: -0.2,
  },
  // No computador, o botão do tamanho do rótulo, com pelo menos 280, à
  // esquerda (auditoria de 21/12/2026, item 14); a linha de baixo acompanha.
  rodape: { marginTop: 28 },
  // Em tinta, sem vermelho, como os erros do Marcar evento; 12 px acima do botão.
  aviso: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: fonte.semiNegrito,
    color: cor.tinta,
    marginBottom: 8,
  },
  ocupado: { opacity: 0.6 },
  linhaDeBaixo: { flexDirection: 'row', minHeight: 44, marginTop: 4 },
  lado: { flex: 1, alignItems: 'flex-start' },
  ladoDireito: { alignItems: 'flex-end' },
  textoBotao: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 2 },
  textoBotaoTexto: {
    fontSize: 14,
    fontFamily: fonte.semiNegrito,
    color: cor.fraco,
  },
});
