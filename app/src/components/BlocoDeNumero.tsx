// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Desenho } from './Desenhos';
import type { NomeDesenho } from './desenhosGerados';
import { semViuva } from '../logic/texto';
import { cor, fonte } from '../theme/tokens';

// Bloco com a contagem (R39 e R40, aba Acervo; tela 13, perfil): o desenho à
// esquerda (ela pediu o ícone à esquerda em 05/12/2026), a contagem em Rubik
// 600 24 tabular e o nome. Desde 21/12/2026 (auditoria, item 9) o desenho
// divide a linha só com o número, e o nome desce pra largura toda do bloco,
// como os números em cartões do site (parte 100): ao lado do desenho sobravam
// 90 px a 360 e "Guias abertos" partia em duas linhas.
export function BlocoDeNumero({
  desenho,
  numero,
  nome,
  aoTocar,
}: {
  desenho: NomeDesenho;
  numero: number;
  nome: string;
  aoTocar: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${nome}: ${numero}`}
      style={({ pressed }) => [estilos.bloco, pressed && estilos.blocoApertado]}
      onPress={aoTocar}
    >
      <View style={estilos.topo}>
        <Desenho nome={desenho} tamanho={30} />
        <Text style={estilos.numero}>{numero}</Text>
      </View>
      {/* Com 2 palavras o semViuva colaria as duas numa só; só junta as
          últimas quando há 3 ou mais. */}
      <Text style={estilos.nome}>{nome.split(' ').length > 2 ? semViuva(nome) : nome}</Text>
    </Pressable>
  );
}

export const estilosDosBlocos = StyleSheet.create({
  blocos: { paddingHorizontal: 24, paddingTop: 16, gap: 10 },
  fileira: { flexDirection: 'row', gap: 10 },
});

const estilos = StyleSheet.create({
  bloco: {
    flex: 1,
    gap: 4,
    padding: 12,
    minHeight: 76,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cor.linha,
    backgroundColor: cor.card,
  },
  blocoApertado: { backgroundColor: cor.fosco },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  numero: {
    fontSize: 24,
    lineHeight: 30,
    fontFamily: fonte.titulo,
    color: cor.tinta,
    fontVariant: ['tabular-nums'],
  },
  nome: { fontSize: 14, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta },
});
