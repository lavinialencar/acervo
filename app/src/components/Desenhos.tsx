// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import Svg, { G, Path } from 'react-native-svg';
import { cor } from '../theme/tokens';
import { DESENHOS, NomeDesenho } from './desenhosGerados';
import { CENAS, NomeCena } from './cenasGeradas';

// Desenhos do Acervo (DESIGN.md seção 8, 24/12/2026, parte 136): traço de
// pincel preto, fino na ponta e grosso no meio, com uma parte pintada de azul.
// Os mesmos do site, gerados por desenhos/gerar.mjs. São contornos cheios numa
// grade de 24, então a espessura acompanha o tamanho sozinha, de 22 a 190 px.

type PropsDesenho = {
  nome: NomeDesenho;
  tamanho?: number;
  corTraco?: string;
  // Troca a cor da parte pintada (o cartão de documento usa a da família).
  corNo?: string;
};

export function Desenho({ nome, tamanho = 190, corTraco = cor.tinta, corNo = cor.no }: PropsDesenho) {
  const { tinta, cor: pintado, regra } = DESENHOS[nome];
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 24 24">
      <G fill={corTraco} fillRule={regra}>
        {tinta.map((d, i) => (
          <Path key={i} d={d} fillRule={regra} />
        ))}
      </G>
      <G fill={corNo} fillRule={regra}>
        {pintado.map((d, i) => (
          <Path key={i} d={d} fillRule={regra} />
        ))}
      </G>
    </Svg>
  );
}

// Cena com gente (parte 136): só onde a tela está vazia ou explica alguma
// coisa, uma por tela. Cabe em `largura` por `altura` sem distorcer.
export function Cena({ nome, largura, altura }: { nome: NomeCena; largura: number; altura: number }) {
  const { caixa, tinta, cor: pintado, folhas = [] } = CENAS[nome];
  const escala = Math.min(largura / caixa[0], altura / caixa[1]);
  return (
    <Svg
      width={Math.round(caixa[0] * escala)}
      height={Math.round(caixa[1] * escala)}
      viewBox={`0 0 ${caixa[0]} ${caixa[1]}`}
    >
      {pintado.map((d, i) => (
        <Path key={`c${i}`} d={d} fill={cor.no} fillRule="evenodd" />
      ))}
      {[...tinta, ...folhas].map((d, i) => (
        <Path key={`t${i}`} d={d} fill={cor.tinta} fillRule="evenodd" />
      ))}
    </Svg>
  );
}

// Cartão de documento com foto: o desenho do canto do cartão na carteira.
export function DesenhoDocumento({ corTraco, corNo, tamanho = 76 }: { corTraco: string; corNo: string; tamanho?: number }) {
  return <Desenho nome="documento" tamanho={tamanho} corTraco={corTraco} corNo={corNo} />;
}
