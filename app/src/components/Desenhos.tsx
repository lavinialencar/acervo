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
  // Pinta de branco o lado de dentro, pra ir em cima de um bloco de cor.
  corpo?: boolean;
};

export function Desenho({ nome, tamanho = 190, corTraco = cor.tinta, corNo = cor.no, corpo = false }: PropsDesenho) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 24 24">
      <TracosDoDesenho nome={nome} corTraco={corTraco} corNo={corNo} corpo={corpo} />
    </Svg>
  );
}

// Os caminhos do ícone sem o Svg em volta, pra entrar dentro de outra arte (a
// estante da abertura). `corpo` pinta de branco o lado de dentro: em cima de um
// bloco de cor o objeto precisa ser branco, senão a cor passa por ele.
export function TracosDoDesenho({ nome, corTraco = cor.tinta, corNo = cor.no, corpo = false }: Omit<PropsDesenho, 'tamanho'>) {
  const { tinta, cor: pintado, regra, papel } = DESENHOS[nome];
  return (
    <>
      {corpo && papel ? <Path d={papel} fill={cor.papel} fillRule="evenodd" /> : null}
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
    </>
  );
}

type PropsCena = { nome: NomeCena; largura: number; altura: number; corNo?: string };

// Cena com gente (parte 136): onde a tela está vazia ou explica alguma coisa e,
// desde a parte 138, dentro dos blocos de cor. O corpo é branco (`papel`), então
// ela vale em cima de qualquer fundo. Cabe em `largura` por `altura` sem distorcer.
export function Cena({ nome, largura, altura, corNo }: PropsCena) {
  const { caixa } = CENAS[nome];
  const escala = Math.min(largura / caixa[0], altura / caixa[1]);
  return (
    <Svg
      width={Math.round(caixa[0] * escala)}
      height={Math.round(caixa[1] * escala)}
      viewBox={`0 0 ${caixa[0]} ${caixa[1]}`}
    >
      <TracosDaCena nome={nome} corNo={corNo} />
    </Svg>
  );
}

// Cada folha de papel solta é um par: o branco dela e o traço dela.
export function TracosDaCena({ nome, corNo = cor.no }: { nome: NomeCena; corNo?: string }) {
  const { papel = [], tinta, cor: pintado, folhas = [] } = CENAS[nome];
  const camadas: [string[], string][] = [
    [papel, cor.papel],
    [pintado, corNo],
    [tinta, cor.tinta],
  ];
  return (
    <>
      {camadas.map(([caminhos, tom], c) =>
        caminhos.map((d, i) => <Path key={`${c}.${i}`} d={d} fill={tom} fillRule="evenodd" />)
      )}
      {folhas.map(([branco, traco], i) => (
        <G key={`f${i}`}>
          <Path d={branco} fill={cor.papel} fillRule="evenodd" />
          <Path d={traco} fill={cor.tinta} fillRule="evenodd" />
        </G>
      ))}
    </>
  );
}

// Cartão de documento com foto: o desenho do canto do cartão na carteira.
export function DesenhoDocumento({ corTraco, corNo, tamanho = 76 }: { corTraco: string; corNo: string; tamanho?: number }) {
  return <Desenho nome="documento" tamanho={tamanho} corTraco={corTraco} corNo={corNo} />;
}
