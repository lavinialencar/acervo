// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { IconeMais } from './Icones';
import { cor, fonte, raio } from '../theme/tokens';

// O + da tela (parte 139): no canto direito do título, em lilás claro, no celular e
// no computador. Até 24/12/2026 no celular ele era o círculo azul solto embaixo,
// que agora brigaria com a barra flutuante. Com espaço, vem escrito.
export function MaisNoTitulo({ rotulo, texto, aoTocar }: { rotulo: string; texto?: string; aoTocar: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
        estilos.mais,
        texto ? estilos.comTexto : null,
        (pressed || hovered) && estilos.maisApertado,
      ]}
      onPress={aoTocar}
    >
      <IconeMais corTraco={cor.noEscuro} tamanho={22} />
      {texto ? <Text style={estilos.texto}>{texto}</Text> : null}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  mais: {
    minWidth: 48,
    height: 48,
    borderRadius: raio.botao,
    flexDirection: 'row',
    gap: 9,
    backgroundColor: cor.blocoLilasClaro,
    alignItems: 'center',
    justifyContent: 'center',
  },
  comTexto: { paddingLeft: 17, paddingRight: 22 },
  maisApertado: { backgroundColor: cor.noClaro2 },
  texto: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
});
