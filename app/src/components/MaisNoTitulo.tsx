// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { IconeMais } from './Icones';
import { cor } from '../theme/tokens';

// O + no computador (D3, 18/12/2026): sai do canto de baixo e vai pro lado do
// título da lista, preso a ela, como nas cinco referências que ela escolheu.
// O mesmo azul cheio do + do celular, num círculo de 36.
export function MaisNoTitulo({ rotulo, aoTocar }: { rotulo: string; aoTocar: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
        estilos.mais,
        (pressed || hovered) && estilos.maisApertado,
      ]}
      onPress={aoTocar}
    >
      <IconeMais corTraco={cor.papel} tamanho={20} />
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  mais: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: cor.no,
    alignItems: 'center',
    justifyContent: 'center',
  },
  maisApertado: { backgroundColor: cor.noEscuro },
});
