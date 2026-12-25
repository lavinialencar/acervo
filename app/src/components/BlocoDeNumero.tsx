// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Bloco, Etiqueta } from './Bloco';
import { Desenho } from './Desenhos';
import type { NomeDesenho } from './desenhosGerados';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import { type CorDeBloco, ehEscura, textoSobre } from '../logic/cores';
import { semViuva } from '../logic/texto';
import { cor, fonte } from '../theme/tokens';

// Bloco com a contagem (aba Acervo e perfil), em cor inteira desde a parte 139: o
// nome em cima, a conta escrita na etiqueta embaixo e o desenho no canto direito.
export function BlocoDeNumero({
  desenho,
  fundo,
  numero,
  conta,
  nome,
  altura = 132,
  pe,
  aoTocar,
}: {
  desenho: NomeDesenho;
  fundo: CorDeBloco;
  numero: number;
  // O número por extenso: "3 correndo", "1 guia".
  conta: string;
  nome: string;
  altura?: number;
  // No lugar da etiqueta, quando o próprio desenho já conta (os rostos dos perfis).
  pe?: React.ReactNode;
  aoTocar: () => void;
}) {
  const largo = altura > 160;
  // Em 320 o desenho inteiro passava por baixo da etiqueta.
  const parte = useWindowDimensions().width < 350 ? 0.38 : 0.5;
  return (
    <Bloco
      fundo={fundo}
      rotulo={`${nome}: ${numero}`}
      aoTocar={aoTocar}
      style={[estilos.bloco, largo && estilos.blocoLargo, { minHeight: altura }]}
    >
      <View style={[estilos.desenho, largo && estilos.desenhoLargo]} aria-hidden pointerEvents="none">
        <Desenho nome={desenho} tamanho={Math.round(altura * parte)} corNo={ehEscura(fundo) ? cor.amarelo : undefined} corpo />
      </View>
      {/* Com 2 palavras o semViuva colaria as duas numa só; só junta as
          últimas quando há 3 ou mais. */}
      <Text style={[estilos.nome, largo && estilos.nomeLargo, { color: textoSobre(fundo) }]}>
        {nome.split(' ').length > 2 ? semViuva(nome) : nome}
      </Text>
      <View style={estilos.cresce} />
      {pe ?? <Etiqueta texto={conta} />}
    </Bloco>
  );
}

// "nenhum", "1 guia", "3 guias".
export function contar(n: number, um: string, varios: string, zero = 'nenhum'): string {
  return n === 0 ? zero : `${n} ${n === 1 ? um : varios}`;
}

export const estilosDosBlocos = StyleSheet.create({
  blocos: { paddingHorizontal: MARGEM_DO_BLOCO, paddingTop: 16, gap: 10 },
  fileira: { flexDirection: 'row', gap: 10 },
});

const estilos = StyleSheet.create({
  bloco: { flex: 1, paddingHorizontal: 13, paddingVertical: 12 },
  blocoLargo: { paddingHorizontal: 17, paddingVertical: 15 },
  cresce: { flexGrow: 1, minHeight: 10 },
  nome: { fontSize: 18, lineHeight: 22, fontFamily: fonte.titulo, letterSpacing: -0.2 },
  nomeLargo: { fontSize: 22, lineHeight: 27 },
  desenho: { position: 'absolute', right: 6, bottom: 6 },
  desenhoLargo: { right: 16, bottom: 14 },
});
