// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import Svg, { G, Path } from 'react-native-svg';
import { Desenho } from './Desenhos';
import type { NomeDesenho } from './desenhosGerados';

// Ícones com traço à mão (DESIGN.md, seções 7 e 8). No site o tremor vem do
// filtro `ico` (feTurbulence + feDisplacementMap, deslocamento 1,3 numa grade
// de 24), mas o react-native-svg não tem esses filtros. Por isso o tremor já
// está desenhado na geometria: cada reta virou uma curva que sai até meio
// ponto da linha ideal, e o círculo não fecha certinho, como mão de verdade.
// Traço 1,9 numa grade de 24, pontas e juntas redondas, nada de filtro.
//
// Só o ícone treme. Texto, número, data e linha da interface nunca tremem.

type PropsIcone = {
  corTraco: string;
  tamanho?: number;
  traco?: number;
};

function desenho(caminhos: string[], tracoPadrao = 1.9) {
  return function Icone({ corTraco, tamanho = 26, traco = tracoPadrao }: PropsIcone) {
    // Sem props de acessibilidade no Svg: na web elas vão cruas pro <svg> e o
    // React reclama. O ícone é enfeite; quem fala é o rótulo da aba e o
    // accessibilityLabel do botão.
    return (
      <Svg width={tamanho} height={tamanho} viewBox="0 0 24 24">
        <G
          fill="none"
          stroke={corTraco}
          strokeWidth={traco}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {caminhos.map((d, i) => (
            <Path key={i} d={d} />
          ))}
        </G>
      </Svg>
    );
  };
}

// Abas (parte 136, 24/12/2026): os mesmos desenhos de pincel do resto do app,
// numa cor só, porque ali a cor já diz qual aba está aberta. Ficha é o coração
// com a linha de batimento: nunca o + num círculo, que se confundia com o botão
// de criar, e nunca o coração sozinho, que se lê como "favoritos".
function aba(nome: NomeDesenho) {
  return function IconeDaAba({ corTraco, tamanho = 26 }: { corTraco: string; tamanho?: number }) {
    return <Desenho nome={nome} tamanho={tamanho} corTraco={corTraco} corNo={corTraco} />;
  };
}
export const IconeCentral = aba('casa');
export const IconeGuias = aba('livro');
export const IconeFicha = aba('ficha');
export const IconeAcervo = aba('gaveta');
export const IconeAjustes = aba('ajustes');

// Sync: duas setas em volta. A aba de hoje chama Ajustes (decisão de
// 24/11/2026, sincronização mora dentro dela); este fica pronto caso a aba
// volte a se chamar Sync, como na tela aprovada.
export const IconeSync = desenho([
  'M19.1 9.2C18.0 5.7 15.0 3.8 11.8 3.9C8.9 4.1 6.6 5.4 5.3 7.7',
  'M5.2 3.5C4.8 5.0 5.2 6.6 4.9 8.1C6.5 8.3 8.0 7.8 9.6 8.1',
  'M4.9 14.9C6.1 18.3 8.8 20.2 12.2 20.1C15.0 20.0 17.3 18.6 18.7 16.3',
  'M19.1 20.6C19.3 19.0 18.8 17.5 19.1 15.9C17.5 15.7 16.0 16.2 14.4 15.9',
]);

// Seta de voltar (19/12/2026, parte 97): o "‹" dos passos de "Como funciona",
// que ficam fora da navegação e não podem usar a seta do cabeçalho. Duas
// pernas com o mesmo tremor dos outros.
export const IconeVoltar = desenho([
  'M14.9 5.4C12.7 7.7 10.5 9.8 8.4 12.1C10.6 14.3 12.8 16.4 15.1 18.6',
]);

// O certo do documento já guardado, no perfil (24/12/2026).
export const IconeCerto = desenho(['M4.7 12.9C6.6 14.3 8.4 16.0 9.8 17.9C12.5 13.4 15.6 9.6 19.4 6.2'], 2.4);

// O + do botão de marcar evento. Traço mais grosso, como na tela aprovada.
export const IconeMais = desenho(
  ['M12.2 4.9C11.7 9.6 12.4 14.4 11.8 19.1', 'M4.9 12.2C9.6 11.7 14.4 12.4 19.1 11.8'],
  2.4
);
