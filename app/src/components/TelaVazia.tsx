// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Cena, Desenho } from './Desenhos';
import { NomeCena } from './cenasGeradas';
import { NomeDesenho } from './desenhosGerados';
import {
  botaoApertado,
  botaoNeutro,
  botaoNeutroApertado,
  botaoNeutroTexto,
  botaoPadrao,
  botaoPadraoTexto,
  cor,
  fonte,
} from '../theme/tokens';
import { semViuva } from '../logic/texto';

// Tela vazia (DESIGN.md seção 7, 30/11/2026): desenho grande (cerca de 190
// px), título em DM Sans 700 20, uma frase do que vai aparecer ali e um botão
// de contorno com a ação. É onde a pessoa chega, então leva o traço à mão
// (seção 8: "cartão onde tem dado, traço onde a tela está vazia").
// Desde 24/12/2026 (parte 136) a tela pode trazer uma cena com gente (`cena`) no
// lugar do objeto: é a primeira coisa que a pessoa vê ali, e uma tela com
// alguém dentro parece menos formulário.
export function TelaVazia({
  desenho,
  cena,
  titulo,
  frase,
  acao,
  aoTocar,
  segunda,
  tamanhoDesenho = 190,
}: {
  desenho?: NomeDesenho;
  cena?: NomeCena;
  titulo: string;
  frase: string;
  acao?: string;
  aoTocar?: () => void;
  // Outro caminho pro mesmo lugar, um degrau abaixo (botão neutro).
  segunda?: { acao: string; aoTocar: () => void };
  // Menor onde a tela já tem cabeçalho e atalhos em cima (Central).
  tamanhoDesenho?: number;
}) {
  return (
    <View style={estilos.vazio}>
      {cena ? (
        <View style={estilos.cena}>
          <Cena nome={cena} largura={280} altura={200} />
        </View>
      ) : desenho ? (
        <View style={estilos.desenho}>
          <Desenho nome={desenho} tamanho={tamanhoDesenho} />
        </View>
      ) : null}
      <Text style={estilos.titulo}>{semViuva(titulo)}</Text>
      <Text style={estilos.frase}>{semViuva(frase)}</Text>
      {acao && aoTocar ? (
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [estilos.botao, pressed && botaoApertado]}
          onPress={aoTocar}
        >
          <Text style={estilos.botaoTexto}>{acao}</Text>
        </Pressable>
      ) : null}
      {segunda ? (
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [estilos.segunda, pressed && botaoNeutroApertado]}
          onPress={segunda.aoTocar}
        >
          <Text style={botaoNeutroTexto}>{segunda.acao}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  vazio: { paddingHorizontal: 24, paddingTop: 16, gap: 10, alignItems: 'flex-start' },
  // Desenho à esquerda, no eixo do título, da frase e do botão (auditoria de
  // 21/12/2026, item 18; era no meio). O traço de pincel vai até a borda da
  // grade, então não precisa mais do recuo de -10.
  desenho: { marginBottom: 10 },
  cena: { marginBottom: 14 },
  titulo: { fontSize: 20, lineHeight: 24, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.2 },
  frase: { fontSize: 15, lineHeight: 22, fontFamily: fonte.regular, color: cor.tinta2 },
  botao: { ...botaoPadrao, alignSelf: 'stretch', marginTop: 6 },
  botaoTexto: botaoPadraoTexto,
  segunda: { ...botaoNeutro, alignSelf: 'stretch' },
});
