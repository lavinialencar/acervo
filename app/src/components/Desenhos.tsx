// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';

// Desenhos com traço à mão (DESIGN.md seção 8), numa grade de 400 como os do
// site. O react-native-svg não tem o filtro `seco`, então a tremida já vem
// desenhada no caminho: cada reta é uma curva que sai um pouco da linha.
// Um nó por desenho, sempre, na cor que a tela pede.

type PropsDesenho = {
  corTraco: string;
  corNo: string;
  tamanho?: number;
  // Desenho pequeno (até 96 px) pede traço mais grosso (seção 8).
  traco?: number;
};

// Cartão de documento com foto: o desenho do canto do cartão na carteira.
export function DesenhoDocumento({ corTraco, corNo, tamanho = 64, traco = 15 }: PropsDesenho) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 400 400">
      <G fill="none" stroke={corTraco} strokeWidth={traco} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M66 124C64 118 70 116 88 117C150 119 250 115 314 118C330 118 336 124 335 140C333 180 337 240 334 274C333 290 328 295 312 294C250 292 150 296 86 293C70 293 64 288 65 272C67 220 63 170 66 124Z" />
        <Path d="M95 152C94 148 98 149 104 149C125 151 145 148 160 150C167 150 169 153 168 160C167 185 169 215 167 238C167 244 164 246 158 245C138 244 118 247 101 245C95 245 92 242 93 236C94 212 91 180 95 152Z" />
      </G>
      <G fill="none" stroke={corTraco} strokeWidth={traco * 0.6} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M192 166C230 168 268 164 304 167" />
        <Path d="M192 198C222 200 252 196 280 198" />
        <Path d="M192 230C226 232 262 228 296 231" />
        <Path d="M92 270C162 272 232 268 304 271" />
        <Path d="M146 186C146 196 139 202 130 202C121 202 114 195 114 186C114 177 121 170 130 170C139 170 147 177 146 188" />
        <Path d="M106 238C112 221 148 220 154 238" />
      </G>
      <Circle cx={300} cy={150} r={15} fill={corNo} />
    </Svg>
  );
}
