// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MARGEM_DO_TEXTO } from '../logic/blocos';
import { semViuva } from '../logic/texto';
import { cor, fonte } from '../theme/tokens';

// O alto das cinco abas (parte 139): o nome grande e, no canto direito, o + da
// aba. Um componente só, pra o título não pular de altura quando se troca de aba.
export function CabecalhoDeAba({
  titulo,
  frase,
  mais,
  margem = MARGEM_DO_TEXTO,
}: {
  titulo: string;
  frase?: string;
  mais?: React.ReactNode;
  margem?: number;
}) {
  const topoSeguro = useSafeAreaInsets().top;
  return (
    <View style={[estilos.cabecalho, { paddingHorizontal: margem, paddingTop: Math.max(28, topoSeguro + 12) }]}>
      <View style={estilos.linha}>
        <Text style={estilos.titulo} accessibilityRole="header">
          {titulo}
        </Text>
        {mais}
      </View>
      {frase ? <Text style={estilos.frase}>{semViuva(frase)}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  cabecalho: { paddingBottom: 16 },
  // 48 é a altura do +: com ou sem ele, o título fica na mesma linha.
  linha: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 48 },
  titulo: { flexShrink: 1, fontSize: 36, lineHeight: 42, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.8 },
  frase: { fontSize: 15, lineHeight: 21, fontFamily: fonte.regular, color: cor.fraco, marginTop: 4 },
});
