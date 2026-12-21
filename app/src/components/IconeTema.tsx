// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { cor } from '../theme/tokens';
import { ICONES_TEMA, PapelDoNoTema, TEMA_DO_GUIA, TemaIcone } from './iconesTemaGerados';

// Ícone de tema do cartão de guia (DESIGN.md seções 7 e 8, partes 69 e 70; no
// app desde 21/12/2026, parte 111): os 18 objetos do site, um por tema, na
// grade de 48, traço 2,7 e 1,9 em `tinta` e um nó (azul; verde em Documentos;
// âmbar em Golpe e Acidente). O react-native-svg não tem o filtro `seco-fino`,
// então a tremida já vem no caminho (app/scripts/gerar-icones-tema.mjs) e o
// grão do site fica de fora. É enfeite: o título do cartão já diz o assunto.

const COR_DO_NO: Record<PapelDoNoTema, string> = { no: cor.no, verde: cor.verde, ambar: cor.ambar };

export function temaDoGuia(guiaId: string): TemaIcone | undefined {
  return TEMA_DO_GUIA[guiaId];
}

export function IconeTema({ tema, tamanho = 44 }: { tema: TemaIcone; tamanho?: number }) {
  const icone = ICONES_TEMA[tema];
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 48 48">
      <G fill="none" stroke={cor.tinta} strokeLinejoin="round">
        {icone.tracos.map((t, i) => (
          <Path key={i} d={t.d} strokeWidth={t.largura} strokeLinecap={t.ponta} />
        ))}
      </G>
      {icone.pontos.map((p, i) => (
        <Circle key={`p${i}`} cx={p.cx} cy={p.cy} r={p.r} fill={cor.tinta} />
      ))}
      {icone.nos.map((n, i) => (
        <Circle key={`n${i}`} cx={n.cx} cy={n.cy} r={n.r} fill={COR_DO_NO[n.papel]} />
      ))}
    </Svg>
  );
}
