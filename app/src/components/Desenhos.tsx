// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { cor } from '../theme/tokens';
import { DESENHOS, NomeDesenho, PapelDoNo } from './desenhosGerados';

// Desenhos com traço à mão (DESIGN.md seção 8), os mesmos do site e das
// pranchas aprovadas, numa grade de 400. O react-native-svg não tem o filtro
// `seco`, então a tremida já vem no caminho (app/scripts/gerar-desenhos.mjs).
// Um nó por desenho, sempre: azul na maioria, âmbar em evento, e no cartão de
// documento a cor forte da família.
//
// Desenho pequeno (até 96 px) pede traço mais grosso, cerca de 1,8 px na
// tela (seção 8); o grande usa a espessura do desenho original.
// Em tamanho de ícone (até 36 px) o nó cresce 2,2 vezes, como no mock da
// direção 2 da Central (17/12/2026): sem isso o ponto azul some (1 px).

type PropsDesenho = {
  nome: NomeDesenho;
  tamanho?: number;
  corTraco?: string;
  // Troca a cor de todos os nós (o cartão de documento usa a da família).
  corNo?: string;
};

const COR_DO_PAPEL: Record<PapelDoNo, string> = {
  no: cor.no,
  familia: cor.no,
  ambar: cor.ambar,
  verde: cor.verde,
};

export function Desenho({ nome, tamanho = 190, corTraco = cor.tinta, corNo }: PropsDesenho) {
  const desenho = DESENHOS[nome];
  const base = desenho.grupos[0]?.largura ?? 8.5;
  const escala = tamanho <= 96 ? (1.8 * 400) / tamanho / base : 1;
  const escalaNo = tamanho <= 36 ? 2.2 : 1;
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 400 400">
      {desenho.grupos.map((g, i) => (
        <G
          key={i}
          fill="none"
          stroke={corTraco}
          strokeWidth={g.largura * escala}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {g.caminhos.map((d, j) => (
            <Path key={j} d={d} />
          ))}
        </G>
      ))}
      {desenho.nos.map((n, i) => (
        <Circle key={i} cx={n.cx} cy={n.cy} r={n.r * escalaNo} fill={corNo ?? COR_DO_PAPEL[n.papel]} />
      ))}
    </Svg>
  );
}

// Cartão de documento com foto: o desenho do canto do cartão na carteira.
export function DesenhoDocumento({ corTraco, corNo, tamanho = 76 }: { corTraco: string; corNo: string; tamanho?: number }) {
  return <Desenho nome="documento" tamanho={tamanho} corTraco={corTraco} corNo={corNo} />;
}
