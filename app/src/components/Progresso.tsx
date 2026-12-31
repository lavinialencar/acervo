// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { cor } from '../theme/tokens';

// Até aqui dá pra contar os pedaços; acima disso eles viram pontinhos e a barra é uma só.
const PEDACOS_QUE_SE_CONTAM = 14;

// Quantos já foram (documentos essenciais, passos do guia): um pedaço por item. O número
// por extenso fica sempre ao lado, então a barra é enfeite pro leitor de tela.
export function Progresso({ feitos, total, style }: { feitos: number; total: number; style?: StyleProp<ViewStyle> }) {
  if (total > PEDACOS_QUE_SE_CONTAM) {
    return (
      <View style={[estilos.barra, estilos.inteira, style]} aria-hidden>
        <View style={[estilos.cheia, { width: `${(100 * feitos) / total}%` }]} />
      </View>
    );
  }
  return (
    <View style={[estilos.barra, style]} aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={[estilos.pedaco, i < feitos && estilos.feito]} />
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  barra: { flexDirection: 'row', gap: 5 },
  inteira: { height: 7, borderRadius: 4, backgroundColor: cor.linha, overflow: 'hidden' },
  cheia: { height: 7, borderRadius: 4, backgroundColor: cor.no },
  pedaco: { flex: 1, height: 7, borderRadius: 4, backgroundColor: cor.linha },
  feito: { backgroundColor: cor.no },
});
