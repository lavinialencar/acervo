// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Bloco, Etiqueta } from './Bloco';
import { Desenho } from './Desenhos';
import type { NomeDesenho } from './desenhosGerados';
import { desenhoAoLado, MARGEM_DO_BLOCO, medidasDosBlocos } from '../logic/blocos';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { type CorDeBloco, ehEscura, textoSobre } from '../logic/cores';
import { tituloQueCabe } from '../logic/texto';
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
  larguraDoPe,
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
  larguraDoPe?: number;
  aoTocar: () => void;
}) {
  const largo = altura > 160;
  const { coluna } = medidasDosBlocos(useLarguraDaTela());
  const tamanho = largo ? altura * 0.5 : desenhoAoLado(coluna, larguraDoPe ?? conta, altura * 0.5);
  // Em 320 "Documentos" não cabia numa linha.
  const titulo = tituloQueCabe(nome, coluna - 32, largo ? 22 : 18);
  return (
    <Bloco
      fundo={fundo}
      rotulo={`${nome}: ${numero}`}
      aoTocar={aoTocar}
      style={[estilos.bloco, largo && estilos.blocoLargo, { minHeight: altura }]}
    >
      <View style={[estilos.desenho, largo && estilos.desenhoLargo]} aria-hidden pointerEvents="none">
        <Desenho nome={desenho} tamanho={Math.round(tamanho)} corNo={ehEscura(fundo) ? cor.amarelo : undefined} corpo />
      </View>
      <Text style={[estilos.nome, { color: textoSobre(fundo), fontSize: titulo.letra }, largo && estilos.nomeLargo]}>{titulo.texto}</Text>
      <View style={estilos.cresce} />
      {pe ?? <Etiqueta texto={conta} pequena={coluna < 150} />}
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
  nome: { lineHeight: 22, fontFamily: fonte.titulo, letterSpacing: -0.2 },
  nomeLargo: { lineHeight: 27 },
  desenho: { position: 'absolute', right: 6, bottom: 6 },
  desenhoLargo: { right: 16, bottom: 14 },
});
