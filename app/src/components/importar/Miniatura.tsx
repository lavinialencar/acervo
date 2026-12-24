// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { DesenhoDocumento } from '../Desenhos';
import { cor } from '../../theme/tokens';

// O papel em miniatura, pra pessoa reconhecer sem abrir. Sem imagem (o navegador não abriu, ou o app de loja), o
// desenho de documento no lugar.
export function Miniatura({ uri, largura }: { uri: string | null; largura: number }) {
  return (
    <View aria-hidden style={[estilos.folha, { width: largura, height: Math.round(largura * 1.25) }]}>
      {uri ? (
        <Image source={{ uri }} style={estilos.imagem} resizeMode="cover" />
      ) : (
        <DesenhoDocumento corTraco={cor.fraco} corNo={cor.fracoMais} tamanho={Math.round(largura * 0.8)} />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  folha: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: cor.linha,
    backgroundColor: cor.fosco,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagem: { width: '100%', height: '100%' },
});
