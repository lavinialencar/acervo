// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { A_RUBIK } from '../theme/simbolo';
import { cor } from '../theme/tokens';

// Símbolo do Acervo, V2 (DESIGN.md seção 4, 29/11/2026): "a." minúsculo dentro
// de um bloco de cantos redondos; o ponto azul fecha a letra como um ponto
// final. Grade de 400. O "a" é o contorno da letra tirado da própria Rubik 600
// (corpo 250, centro x 186, linha de base y 276), por isso não depende da
// fonte estar instalada no aparelho.

// Espessura do contorno pelo tamanho de uso (DESIGN.md seção 4).
function espessura(tamanho: number): number {
  if (tamanho >= 100) return 20;
  if (tamanho >= 40) return 26;
  if (tamanho >= 28) return 34;
  return 42;
}

// Em cima do azul da barra lateral ele vem inteiro em branco.
export function Simbolo({ tamanho = 72, branco = false }: { tamanho?: number; branco?: boolean }) {
  const traco = branco ? cor.papel : cor.tinta;
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 400 400" accessibilityLabel="acervo">
      <Rect x={40} y={40} width={320} height={320} rx={80} fill="none" stroke={traco} strokeWidth={espessura(tamanho)} />
      <Path d={A_RUBIK} fill={traco} />
      <Circle cx={284} cy={250} r={26} fill={branco ? cor.papel : cor.no} />
    </Svg>
  );
}
