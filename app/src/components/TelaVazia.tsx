// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Desenho } from './Desenhos';
import { NomeDesenho } from './desenhosGerados';
import { botaoPadrao, botaoPadraoTexto, cor, fonte } from '../theme/tokens';
import { semViuva } from '../logic/texto';

// Tela vazia (DESIGN.md seção 7, 30/11/2026): desenho grande (cerca de 190
// px), título em Rubik 600 20, uma frase do que vai aparecer ali e um botão
// de contorno com a ação. É onde a pessoa chega, então leva o traço à mão
// (seção 8: "cartão onde tem dado, traço onde a tela está vazia").
export function TelaVazia({
  desenho,
  titulo,
  frase,
  acao,
  aoTocar,
  tamanhoDesenho = 190,
}: {
  desenho: NomeDesenho;
  titulo: string;
  frase: string;
  acao?: string;
  aoTocar?: () => void;
  // Menor onde a tela já tem cabeçalho e atalhos em cima (Central).
  tamanhoDesenho?: number;
}) {
  return (
    <View style={estilos.vazio}>
      <View style={estilos.desenho}>
        <Desenho nome={desenho} tamanho={tamanhoDesenho} />
      </View>
      <Text style={estilos.titulo}>{semViuva(titulo)}</Text>
      <Text style={estilos.frase}>{semViuva(frase)}</Text>
      {acao && aoTocar ? (
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [estilos.botao, pressed && { backgroundColor: cor.noClaro }]}
          onPress={aoTocar}
        >
          <Text style={estilos.botaoTexto}>{acao}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  vazio: { paddingHorizontal: 24, paddingTop: 16, gap: 10, alignItems: 'flex-start' },
  desenho: { alignSelf: 'center', marginBottom: 6 },
  titulo: { fontSize: 20, lineHeight: 24, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.2 },
  frase: { fontSize: 15, lineHeight: 22, fontFamily: fonte.regular, color: cor.tinta2 },
  botao: { ...botaoPadrao, alignSelf: 'stretch', marginTop: 6 },
  botaoTexto: botaoPadraoTexto,
});
