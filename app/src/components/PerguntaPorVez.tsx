// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { semViuva } from '../logic/texto';
import { useComputador, useLarguraDaTela } from '../navigation/PilhaDividida';
import { botaoNoComputador, botaoPrincipal, botaoPrincipalApertado, botaoPrincipalTexto, campoNoComputador, cor, fonte } from '../theme/tokens';

// Formulário de uma pergunta por vez (logic/umaPorVez.ts, 21/12/2026), no
// ritmo do Marcar evento: a pergunta em cima, a resposta, o aviso do que falta
// e o botão. "Pergunta 2 de 5" diz onde a pessoa está, com o Pular na mesma
// linha (parte 144): quem não quer responder não precisa passar pelo campo. A
// linha tem sempre 44 de altura, pra nada pular de lugar quando o Pular some ao
// começar a responder.

export function CabecalhoDaPergunta({
  pergunta,
  progresso,
  aoPular,
}: {
  pergunta: string;
  progresso: { numero: number; total: number } | null;
  aoPular?: () => void;
}) {
  const largura = useLarguraDaTela();
  const computador = useComputador();
  const letra = largura < 350 ? 23 : pergunta.length > 46 ? 24 : 28;
  return (
    <View style={estilos.cabecalho}>
      {progresso ? (
        <View style={[estilos.linhaDeCima, computador && campoNoComputador]}>
          {/* Lido de novo quando a pergunta muda, pra quem usa leitor de tela. */}
          <Text style={estilos.progresso} accessibilityLiveRegion="polite">
            {`Pergunta ${progresso.numero} de ${progresso.total}`}
          </Text>
          {aoPular ? (
            <Pressable accessibilityRole="button" style={estilos.pular} onPress={aoPular}>
              <Text style={estilos.pularTexto}>Pular</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
      <Text style={[estilos.pergunta, { fontSize: letra, lineHeight: Math.round(letra * 1.18) }]} accessibilityRole="header">
        {semViuva(pergunta)}
      </Text>
    </View>
  );
}

// O botão da pergunta (Continuar, ou Salvar na última e na pergunta sozinha) e,
// embaixo, a volta: Pergunta anterior, ou Cancelar na pergunta sozinha.
export function RodapeDaPergunta({
  rotulo,
  aoContinuar,
  ocupado,
  aviso,
  volta,
  semBotao,
  computador,
}: {
  rotulo: string;
  aoContinuar: () => void;
  ocupado?: boolean;
  // O que falta, escrito em cima do botão, onde a pessoa está olhando.
  aviso?: string | null;
  volta?: { rotulo: string; aoTocar: () => void };
  // A pergunta que segue sozinha no toque da resposta: fica só a volta.
  semBotao?: boolean;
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
        {semBotao ? null : (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: Boolean(ocupado) }}
            disabled={ocupado}
            style={({ pressed }) => [botaoPrincipal, pressed && botaoPrincipalApertado, ocupado && estilos.ocupado]}
            onPress={aoContinuar}
          >
            <Text style={botaoPrincipalTexto}>{ocupado ? 'Salvando...' : rotulo}</Text>
          </Pressable>
        )}
        {volta ? (
          <Pressable accessibilityRole="button" style={estilos.volta} onPress={volta.aoTocar}>
            <Text style={estilos.voltaTexto}>{volta.rotulo}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  cabecalho: { marginBottom: 18 },
  linhaDeCima: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 44 },
  progresso: { fontSize: 14, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.fraco, fontVariant: ['tabular-nums'] },
  pular: { minHeight: 44, justifyContent: 'center', paddingLeft: 16 },
  pularTexto: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  pergunta: { fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.5, marginTop: 4 },
  // No computador, o botão do tamanho do rótulo, com pelo menos 280, à
  // esquerda (auditoria de 21/12/2026, item 14); a linha de baixo acompanha.
  rodape: { marginTop: 22 },
  // Em tinta, sem vermelho, como os erros do Marcar evento; 12 px acima do botão.
  aviso: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: fonte.semiNegrito,
    color: cor.tinta,
    marginBottom: 8,
  },
  ocupado: { opacity: 0.6 },
  volta: { minHeight: 48, justifyContent: 'center', alignSelf: 'center', paddingHorizontal: 12, marginTop: 4 },
  voltaTexto: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
});
