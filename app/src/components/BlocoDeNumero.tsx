// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Bloco, Etiqueta } from './Bloco';
import { Desenho } from './Desenhos';
import type { NomeDesenho } from './desenhosGerados';
import { desenhoAoLado, MARGEM_DO_BLOCO, medidasDosBlocos } from '../logic/blocos';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { type FundoDeBloco, ehEscura, textoSobre } from '../logic/cores';
import { tituloQueCabe } from '../logic/texto';
import { cor, fonte } from '../theme/tokens';

// Bloco com a contagem (aba Acervo e perfil): o nome em cima, a conta escrita na
// etiqueta embaixo e o desenho no canto direito. Cinza claro desde a parte 153.
export function BlocoDeNumero({
  desenho,
  fundo = 'fosco',
  numero,
  conta,
  nome,
  falado,
  altura = 132,
  pe,
  larguraDoPe,
  colunas,
  inteiro,
  largura,
  aoTocar,
}: {
  desenho: NomeDesenho;
  fundo?: FundoDeBloco;
  // Sem número, o bloco é só uma porta (Ajustes, parte 168), e `falado` diz o resto.
  numero?: number;
  // O número por extenso: "3 correndo", "1 guia".
  conta?: string;
  nome: string;
  // O que o leitor de tela diz, quando o número sozinho enganaria.
  falado?: string;
  altura?: number;
  // No lugar da etiqueta, quando o próprio desenho já conta (os rostos dos perfis).
  pe?: React.ReactNode;
  larguraDoPe?: number;
  // Quantos cabem na fileira, quando não é a grade de sempre (o perfil no computador).
  colunas?: number;
  // Sozinho na fileira.
  inteiro?: boolean;
  // A do bloco, quando a tela limita o conteúdo e a conta pela janela daria mais (Ajustes no computador).
  largura?: number;
  aoTocar: () => void;
}) {
  const largo = altura > 160;
  const tela = useLarguraDaTela();
  const medidas = medidasDosBlocos(tela);
  const coluna = largura ?? (inteiro
    ? tela - 2 * MARGEM_DO_BLOCO
    : colunas === 4
      ? Math.floor((tela - 2 * MARGEM_DO_BLOCO - 3 * medidas.vao) / 4)
      : medidas.coluna);
  // Sem etiqueta o desenho cresceria até encostar no título de duas linhas.
  const aoLado = desenhoAoLado(largo ? coluna - 20 : coluna, larguraDoPe ?? conta ?? 0, altura * (pe || conta ? 0.5 : 0.4), useWindowDimensions().width);
  // Em tela estreita a etiqueta toma a linha inteira: o desenho sobe e o bloco cresce.
  const sobe = !largo && aoLado < 32;
  const tamanho = sobe ? 46 : aoLado;
  // Em 320 "Documentos" não cabia numa linha.
  const titulo = tituloQueCabe(nome, coluna - 32, inteiro ? 28 : largo ? 22 : 18);
  return (
    <Bloco
      fundo={fundo}
      rotulo={(falado ?? numero) === undefined ? nome : `${nome}: ${falado ?? numero}`}
      aoTocar={aoTocar}
      style={[estilos.bloco, largo && estilos.blocoLargo, { minHeight: sobe ? Math.max(altura, 172) : altura }]}
    >
      <View style={[estilos.desenho, largo && estilos.desenhoLargo, sobe && estilos.desenhoEmCima]} aria-hidden pointerEvents="none">
        <Desenho nome={desenho} tamanho={Math.round(tamanho)} corNo={ehEscura(fundo) ? cor.amarelo : undefined} corpo />
      </View>
      <Text style={[estilos.nome, { color: textoSobre(fundo), fontSize: titulo.letra }, largo && estilos.nomeLargo, inteiro && estilos.nomeInteiro]}>{titulo.texto}</Text>
      <View style={estilos.cresce} />
      {pe ?? (conta ? <Etiqueta texto={conta} pequena={coluna < 150} /> : null)}
    </Bloco>
  );
}

// "nenhum", "1 guia", "3 guias".
export function contar(n: number, um: string, varios: string, zero = 'nenhum'): string {
  return n === 0 ? zero : `${n} ${n === 1 ? um : varios}`;
}

const estilos = StyleSheet.create({
  bloco: { flex: 1, paddingHorizontal: 13, paddingVertical: 12 },
  blocoLargo: { paddingHorizontal: 17, paddingVertical: 15 },
  cresce: { flexGrow: 1, minHeight: 10 },
  nome: { lineHeight: 22, fontFamily: fonte.titulo, letterSpacing: -0.2 },
  nomeLargo: { lineHeight: 27 },
  nomeInteiro: { lineHeight: 33, letterSpacing: -0.5 },
  desenho: { position: 'absolute', right: 6, bottom: 6 },
  desenhoLargo: { right: 16, bottom: 14 },
  desenhoEmCima: { right: 10, bottom: 52 },
});
