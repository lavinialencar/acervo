// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import Svg, { ClipPath, Defs, G, Path, Rect } from 'react-native-svg';
import { cor } from '../theme/tokens';
import { CENAS } from './cenasGeradas';
import { TracosDaCena, TracosDoDesenho } from './Desenhos';
import { ESTANTE, type Peca } from './estanteGerada';

// A estante da vida (24/12/2026, parte 139, escolha dela: "ficou muito bom"): a
// arte da abertura. Um móvel desenhado à mão, com alguém vivendo um pedaço da
// papelada em cada nicho. O arranjo vem de desenhos/estante.mjs; as pessoas e os
// objetos são os mesmos desenhos do resto do app, então ela quase não pesa.
export function Estante({ arranjo, encaixe = 'xMidYMid slice' }: { arranjo: 'grande' | 'celular'; encaixe?: 'xMidYMid slice' | 'xMidYMin slice' }) {
  const { caixa, nichos, linhas } = ESTANTE[arranjo];
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${caixa[0]} ${caixa[1]}`} preserveAspectRatio={encaixe}>
      <Defs>
        {nichos.map(({ x, y, w, h }, i) => (
          <ClipPath key={i} id={`nicho-${arranjo}-${i}`}>
            <Rect x={x} y={y} width={w} height={h} />
          </ClipPath>
        ))}
      </Defs>
      {/* Quem está no nicho não passa pro vizinho; as linhas do móvel vão por cima. */}
      {nichos.map(({ x, y, w, h, fundo, pecas }, i) => (
        <G key={i} clipPath={`url(#nicho-${arranjo}-${i})`}>
          <Rect x={x} y={y} width={w} height={h} fill={cor[fundo]} />
          {pecas.map((p, j) => (
            <PecaDoNicho key={j} peca={p} />
          ))}
        </G>
      ))}
      {linhas.map((d, i) => (
        <Path key={i} d={d} fill={cor.tinta} />
      ))}
    </Svg>
  );
}

function PecaDoNicho({ peca }: { peca: Peca }) {
  if ('cena' in peca) {
    const [largura, altura] = CENAS[peca.cena].caixa;
    // A folga de 4 em volta da cena não conta: o pé encosta na prateleira.
    const esquerda = peca.x - (peca.s * largura) / 2;
    const topo = peca.base - peca.s * (altura - 4);
    return (
      <G transform={`translate(${esquerda} ${topo}) scale(${peca.s})`}>
        <TracosDaCena nome={peca.cena} corNo={cor[peca.cor]} />
      </G>
    );
  }
  if ('folha' in peca) {
    const [branco, traco] = CENAS.papelada.folhas![peca.folha];
    return (
      <G transform={`translate(${peca.x} ${peca.y}) rotate(${peca.rot}) scale(${peca.s}) translate(${-peca.meio[0]} ${-peca.meio[1]})`}>
        <Path d={branco} fill={cor.papel} fillRule="evenodd" />
        <Path d={traco} fill={cor.tinta} fillRule="evenodd" />
      </G>
    );
  }
  if ('icone' in peca) {
    return (
      <G transform={`translate(${peca.x - peca.tam / 2} ${peca.y - peca.tam / 2}) scale(${peca.tam / 24})`}>
        <TracosDoDesenho nome={peca.icone} corNo={cor[peca.cor]} />
      </G>
    );
  }
  const [x, y, w, h] = 'etiqueta' in peca ? peca.etiqueta : peca.frente;
  return <Rect x={x} y={y} width={w} height={h} fill={'etiqueta' in peca ? cor.papel : cor[peca.cor]} />;
}
