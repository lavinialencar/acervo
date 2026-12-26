// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MARGEM_DO_TEXTO } from '../logic/blocos';
import { semViuva } from '../logic/texto';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { cor, fonte } from '../theme/tokens';

// O alto das cinco abas (parte 139): o nome grande e, no canto direito, o + da
// aba. Um componente só, pra o título não pular de altura quando se troca de aba.
export function CabecalhoDeAba({
  titulo,
  destaque,
  frase,
  mais,
  margem = MARGEM_DO_TEXTO,
}: {
  titulo: string;
  // O fim do título em azul, como nas páginas do site: "Guias, por evento" (parte 144).
  destaque?: string;
  frase?: string;
  mais?: React.ReactNode;
  margem?: number;
}) {
  const topoSeguro = useSafeAreaInsets().top;
  // Título de duas partes não cabe numa linha a 320 com a letra cheia.
  const estreito = useLarguraDaTela() < 360 && destaque !== undefined;
  return (
    <View style={[estilos.cabecalho, { paddingHorizontal: margem, paddingTop: Math.max(28, topoSeguro + 12) }]}>
      <View style={estilos.linha}>
        <Text style={[estilos.titulo, estreito && estilos.tituloEstreito]} accessibilityRole="header">
          {titulo}
          {destaque ? <Text style={estilos.destaque}>{` ${destaque}`}</Text> : null}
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
  tituloEstreito: { fontSize: 31, lineHeight: 42 },
  destaque: { color: cor.no },
  frase: { fontSize: 15, lineHeight: 21, fontFamily: fonte.regular, color: cor.fraco, marginTop: 4 },
});
