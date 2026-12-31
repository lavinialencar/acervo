// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { larguraDaFaixa, tituloDoAno, type AnoFeito } from '../logic/ano';
import { cor, fonte } from '../theme/tokens';
import { Desenho } from './Desenhos';
import { RECUO_DA_LINHA, TituloDaLista } from './LinhaComQuadro';

// O que já foi feito no ano (31/12/2026, parte 154): uma faixa por assunto, do tamanho da
// conta. Fica no azul mais claro, porque o azul cheio da Central é do próximo prazo. Não é
// botão: só mostra.
// As faixas têm a largura do bloco azul; o título fica na linha dos outros títulos da tela,
// `doTitulo` pra dentro delas.
export function AnoEmFaixas({ ano, largura, doTitulo }: { ano: AnoFeito; largura: number; doTitulo: number }) {
  const maior = ano.faixas[0].feitos;
  return (
    <View>
      <View style={{ marginLeft: doTitulo - RECUO_DA_LINHA }}>
        <TituloDaLista titulo={tituloDoAno(ano)} />
      </View>
      <View style={estilos.faixas}>
        {ano.faixas.map((f) => (
          <View key={f.assunto} style={[estilos.faixa, { width: larguraDaFaixa(f, maior, largura), backgroundColor: cor[f.cor] }]}>
            <View aria-hidden pointerEvents="none">
              <Desenho nome={f.desenho} tamanho={32} corpo />
            </View>
            <Text style={estilos.nome} numberOfLines={1}>
              {f.assunto}
            </Text>
            <Text style={estilos.numero}>{f.feitos}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  faixas: { gap: 8, marginTop: 6 },
  faixa: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 58, borderRadius: 18, paddingLeft: 14, paddingRight: 18 },
  nome: { flex: 1, fontSize: 15.5, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  numero: { fontSize: 21, lineHeight: 26, fontFamily: fonte.titulo, letterSpacing: -0.4, color: cor.tinta, fontVariant: ['tabular-nums'] },
});
