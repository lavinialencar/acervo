// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { IconeVoltar } from './Icones';
import { cor } from '../theme/tokens';

// A seta de voltar do app inteiro (21/12/2026, auditoria de design, item 3): a
// seta à mão de "Como funciona", 26 px num toque de 44 por 44, com o nome
// falado "Voltar". Entra no cabeçalho das pilhas do celular e no topo dos
// painéis do computador, no lugar da seta reta da biblioteca ("Go back").
export function BotaoVoltar({ aoVoltar, style }: { aoVoltar: () => void; style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Voltar"
      style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [estilos.botao, (pressed || hovered) && estilos.apertado, style]}
      onPress={aoVoltar}
    >
      <IconeVoltar corTraco={cor.tinta} tamanho={26} />
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  botao: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  apertado: { backgroundColor: cor.fosco },
});
