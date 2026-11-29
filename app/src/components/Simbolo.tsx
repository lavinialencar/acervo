// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { cor } from '../theme/tokens';

// Símbolo do Acervo, V2 (DESIGN.md seção 4, 29/11/2026): "a." minúsculo dentro
// de um bloco de cantos redondos; o ponto azul fecha a letra como um ponto
// final. Grade de 400. O "a" é o contorno da letra tirado da própria Rubik 600
// (corpo 250, centro x 186, linha de base y 276), por isso não depende da
// fonte estar instalada no aparelho.
const A_RUBIK =
  'M171.1 278.5Q157.9 278.5 147.4 273.4Q136.9 268.3 130.6 259.5Q124.4 250.8 124.4 240Q124.4 222.3 138.8 212Q153.1 201.8 176.6 198L209.4 193.3L209.4 188.8Q209.4 179 204.9 173.8Q200.4 168.5 189.1 168.5Q180.9 168.5 175.9 171.8Q170.9 175 168.1 180.3Q166.1 183.5 162.4 183.5L138.6 183.5Q135.9 183.5 134.4 181.9Q132.9 180.3 133.1 178Q133.1 173.8 136.4 168Q139.6 162.3 146.4 156.6Q153.1 151 163.6 147.3Q174.1 143.5 189.4 143.5Q205.1 143.5 216.4 147.3Q227.6 151 234.4 157.8Q241.1 164.5 244.4 173.4Q247.6 182.3 247.6 192.5L247.6 269.8Q247.6 272.5 245.9 274.3Q244.1 276 241.4 276L216.9 276Q214.4 276 212.6 274.3Q210.9 272.5 210.9 269.8L210.9 260.5Q207.6 265.3 202.1 269.4Q196.6 273.5 189 276Q181.4 278.5 171.1 278.5ZM181.1 252.5Q189.4 252.5 195.9 249Q202.4 245.5 206.1 238.3Q209.9 231 209.9 220L209.9 215.8L186.6 219.5Q173.1 221.8 166.9 226.3Q160.6 230.8 160.6 237.3Q160.6 242 163.5 245.5Q166.4 249 171.1 250.8Q175.9 252.5 181.1 252.5Z';

// Espessura do contorno pelo tamanho de uso (DESIGN.md seção 4).
function espessura(tamanho: number): number {
  if (tamanho >= 100) return 20;
  if (tamanho >= 40) return 26;
  if (tamanho >= 28) return 34;
  return 42;
}

export function Simbolo({ tamanho = 72 }: { tamanho?: number }) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 400 400" accessibilityLabel="acervo">
      <Rect x={40} y={40} width={320} height={320} rx={80} fill="none" stroke={cor.tinta} strokeWidth={espessura(tamanho)} />
      <Path d={A_RUBIK} fill={cor.tinta} />
      <Circle cx={284} cy={250} r={26} fill={cor.no} />
    </Svg>
  );
}
