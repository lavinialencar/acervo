// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import { ehComputador, LARGURA_MAXIMA_CONTEUDO, temBarraLateral } from '../logic/computador';
import { cor } from '../theme/tokens';

// Telas de tela inteira, fora da navegação (a capa e "Como funciona", na
// primeira abertura e por cima dos Ajustes), entre 800 e 1177 px no navegador:
// uma coluna de até 760 no meio, com papel dos lados. Até 21/12/2026 a coluna
// vinha do index.html, com cinza e a linha do card dos lados, e valia pro app
// inteiro; com a barra lateral desde 800 (parte 111) ela ficou só aqui. De 1178
// pra cima essas telas já têm as duas colunas delas; abaixo de 800, nada muda.
export function ColunaDaFaixa({ children }: { children: React.ReactNode }) {
  const { width } = useWindowDimensions();
  if (Platform.OS !== 'web' || !temBarraLateral(width) || ehComputador(width)) return <>{children}</>;
  return (
    <View style={estilos.fundo}>
      <View style={estilos.coluna}>{children}</View>
    </View>
  );
}

const estilos = StyleSheet.create({
  fundo: { flex: 1, alignItems: 'center', backgroundColor: cor.papel },
  coluna: { flex: 1, width: '100%', maxWidth: LARGURA_MAXIMA_CONTEUDO },
});
