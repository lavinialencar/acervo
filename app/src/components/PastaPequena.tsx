// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { contornoDaPasta } from '../logic/contornoDaPasta';
import type { CorDeDocumento } from '../logic/cores';
import { cor, fonte } from '../theme/tokens';
import { Desenho } from './Desenhos';
import type { NomeDesenho } from './desenhosGerados';

// A pastinha de uma família, na aba Acervo (31/12/2026, parte 155, escolha dela): a mesma
// pasta da carteira, em ponto menor e lado a lado, com o desenho e quantos tem dentro.
const FORMA = { canto: 18, aba: 11, ate: 62, descida: 35 };

export function PastaPequena({
  nome,
  quantos,
  desenho,
  fundo,
  largura,
  aoTocar,
}: {
  nome: string;
  quantos: number;
  desenho: NomeDesenho;
  fundo: CorDeDocumento;
  largura: number;
  aoTocar: () => void;
}) {
  const l = Math.floor(largura);
  const h = Math.round(Math.min(136, Math.max(112, l * 0.7)));
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Pasta ${nome}: ${quantos} ${quantos === 1 ? 'documento' : 'documentos'}`}
      style={({ pressed }) => [estilos.pasta, { width: l, height: h }, pressed && estilos.apertada]}
      onPress={aoTocar}
    >
      <Svg width={l} height={h} viewBox={`0 0 ${l} ${h}`} style={estilos.forma}>
        <Path d={contornoDaPasta(l, h, FORMA)} fill={cor[fundo]} />
      </Svg>
      <Text style={estilos.nome} numberOfLines={1}>
        {nome}
      </Text>
      <Text style={estilos.quantos}>{quantos}</Text>
      <View style={estilos.desenho} aria-hidden pointerEvents="none">
        <Desenho nome={desenho} tamanho={46} corpo />
      </View>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  pasta: { justifyContent: 'space-between', paddingHorizontal: 15, paddingTop: 21, paddingBottom: 12 },
  apertada: { opacity: 0.88 },
  forma: { position: 'absolute', left: 0, top: 0 },
  nome: { fontSize: 16.5, lineHeight: 21, fontFamily: fonte.titulo, letterSpacing: -0.2, color: cor.tinta },
  quantos: { fontSize: 22, lineHeight: 26, fontFamily: fonte.titulo, letterSpacing: -0.4, color: cor.tinta, fontVariant: ['tabular-nums'] },
  desenho: { position: 'absolute', right: 13, bottom: 12 },
});
