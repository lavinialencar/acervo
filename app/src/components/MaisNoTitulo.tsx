// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { IconeMais } from './Icones';
import { cor } from '../theme/tokens';

// O + no computador (D3, 18/12/2026): sai do canto de baixo e vai pro lado do
// título da lista, preso a ela, como nas cinco referências que ela escolheu.
// Em secundário (no-claro, + em no-escuro), num círculo de 36: botão no canto
// de cima do título é discreto (pedido dela de 18/12/2026, DECISOES parte 88),
// e o azul cheio fica só pro + que flutua no celular.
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
      <IconeMais corTraco={cor.noEscuro} tamanho={20} />
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  mais: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: cor.noClaro,
    alignItems: 'center',
    justifyContent: 'center',
  },
  maisApertado: { backgroundColor: cor.noClaro2 },
});
