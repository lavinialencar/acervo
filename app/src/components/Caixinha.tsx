// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { IconeCerto } from './Icones';
import { semViuva } from '../logic/texto';
import { cor, fonte } from '../theme/tokens';

// Marcar ou não marcar (24/12/2026, DECISOES parte 132): a caixa e a frase são um toque só, de 44.
export function Caixinha({
  marcada,
  aoMudar,
  rotulo,
  style,
}: {
  marcada: boolean;
  aoMudar: (marcada: boolean) => void;
  rotulo: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={rotulo}
      accessibilityState={{ checked: marcada }}
      aria-checked={marcada}
      style={[estilos.alvo, style]}
      onPress={() => aoMudar(!marcada)}
    >
      <View style={[estilos.caixa, marcada && estilos.caixaMarcada]}>{marcada ? <IconeCerto corTraco={cor.papel} tamanho={16} traco={2.6} /> : null}</View>
      <Text style={[estilos.texto, marcada && estilos.textoMarcado]}>{semViuva(rotulo)}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  alvo: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 10 },
  caixa: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: cor.fracoMais,
    backgroundColor: cor.papel,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caixaMarcada: { borderColor: cor.no, backgroundColor: cor.no },
  texto: { flex: 1, fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.tinta2, fontVariant: ['tabular-nums'] },
  textoMarcado: { fontFamily: fonte.semiNegrito, color: cor.tinta },
});
