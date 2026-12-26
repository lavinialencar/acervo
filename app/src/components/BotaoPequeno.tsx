// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { alvoDoBotaoPequeno, botaoApertado, botaoPequeno, botaoPequenoTexto, raio } from '../theme/tokens';

// Botão pequeno, dentro de cartão (DESIGN.md seção 7: altura 30 a 36), com 44
// de toque (auditoria de 21/12/2026, item 12): a pílula de 36 fica dentro de
// um Pressable de 44. O Pressable tem 4 de folga dos lados e o anel de foco
// entra 2 px nele (data-alvo no index.html), então o anel fica a 2 px da
// pílula, como nos outros botões.
export function BotaoPequeno({
  rotulo,
  aoTocar,
  accessibilityLabel,
  style,
  estiloTexto,
  pilula,
  desativado,
}: {
  rotulo: string;
  aoTocar: () => void;
  desativado?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  estiloTexto?: StyleProp<TextStyle>;
  // A forma da pílula, quando ela é a ação principal do bloco.
  pilula?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      {...({ dataSet: { alvo: 'pequeno' } } as object)}
      style={[estilos.alvo, style]}
      onPress={aoTocar}
      disabled={desativado}
    >
      {({ pressed }) => (
        <View style={[estilos.pilula, pilula, pressed && botaoApertado]}>
          <Text style={[estilos.texto, estiloTexto]}>{rotulo}</Text>
        </View>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  // Canto da pílula mais os 4 de folga, pra o anel seguir a forma dela.
  alvo: {
    ...alvoDoBotaoPequeno,
    alignSelf: 'flex-start',
    paddingHorizontal: 4,
    marginHorizontal: -4,
    borderRadius: raio.botaoPequeno + 4,
  },
  pilula: botaoPequeno,
  texto: botaoPequenoTexto,
});
