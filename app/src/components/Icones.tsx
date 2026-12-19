// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import Svg, { G, Path } from 'react-native-svg';
import { Desenho } from './Desenhos';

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

// Central: casa (telhado, paredes, porta).
export const IconeCentral = desenho([
  'M3.9 11.4C6.6 8.7 9.2 6.6 12.2 3.9C14.8 6.6 17.4 8.6 20.1 11.1',
  'M6.2 9.3C5.7 12.9 6.4 16.4 5.9 20.1C9.8 20.5 14.2 19.6 18.1 20.2C17.6 16.5 18.3 13.1 17.8 9.5',
  'M10.2 20.1C9.9 18.4 10.3 16.7 9.9 15.0C11.2 14.7 12.8 15.2 14.1 14.8C14.3 16.6 13.8 18.4 14.1 20.1',
]);

// Guias: livro aberto com a lombada no meio.
export const IconeGuias = desenho([
  'M12.1 6.2C9.0 4.4 6.3 4.5 3.5 5.3C3.1 9.9 3.9 14.4 3.4 19.2C6.2 17.9 9.1 18.2 11.9 19.6C15.1 17.9 17.8 18.3 20.6 19.1C20.9 14.6 20.1 10.1 20.6 5.4C17.8 4.3 15.1 4.7 12.1 6.2Z',
  'M11.9 6.3C12.4 10.7 11.7 15.0 12.2 19.5',
]);

// Ficha: coração com a linha de batimento (DESIGN.md seção 7, 30/11/2026).
// Nunca o + num círculo, que se confundia com o botão de criar, e nunca o
// coração sozinho, que se lê como "favoritos".
export const IconeFicha = desenho([
  'M12.0 20.1C9.0 18.0 5.8 15.6 4.2 12.7C2.5 9.6 3.7 5.5 7.3 5.0C9.3 4.7 11.0 5.9 12.1 7.7C13.1 5.8 14.9 4.6 17.0 5.0C20.5 5.6 21.4 9.8 19.7 12.8C18.1 15.6 15.0 17.9 12.0 20.1Z',
  'M5.6 12.2C6.5 12.4 7.4 12.0 8.3 12.2L9.7 9.7L11.7 14.7L13.3 10.7L14.4 12.3C15.6 12.0 16.9 12.4 18.2 12.1',
]);

// Acervo (17/12/2026): a pasta dos desenhos do app (seção 8), a mesma que
// apareceu na barra das direções que ela escolheu. Traço e nó na cor da aba,
// pra pasta não parecer ativa quando a aba não está. Um ícone próprio no
// desenho dos outros, se vier, sai do gerador.
export function IconeAcervo({ corTraco, tamanho = 26 }: PropsIcone) {
  return <Desenho nome="pasta" tamanho={tamanho} corTraco={corTraco} corNo={corTraco} />;
}

// Sync: duas setas em volta. A aba de hoje chama Ajustes (decisão de
// 24/11/2026, sincronização mora dentro dela); este fica pronto caso a aba
// volte a se chamar Sync, como na tela aprovada.
export const IconeSync = desenho([
  'M19.1 9.2C18.0 5.7 15.0 3.8 11.8 3.9C8.9 4.1 6.6 5.4 5.3 7.7',
  'M5.2 3.5C4.8 5.0 5.2 6.6 4.9 8.1C6.5 8.3 8.0 7.8 9.6 8.1',
  'M4.9 14.9C6.1 18.3 8.8 20.2 12.2 20.1C15.0 20.0 17.3 18.6 18.7 16.3',
  'M19.1 20.6C19.3 19.0 18.8 17.5 19.1 15.9C17.5 15.7 16.0 16.2 14.4 15.9',
]);

// Ajustes: dois controles deslizantes.
export const IconeAjustes = desenho([
  'M3.9 7.7C5.0 7.4 5.8 7.7 6.8 7.5',
  'M11.2 7.5C11.3 8.8 10.2 9.8 9.0 9.7C7.8 9.7 6.8 8.7 6.8 7.4C6.9 6.2 7.9 5.3 9.1 5.3C10.3 5.4 11.2 6.3 11.2 7.6',
  'M11.2 7.5C14.1 7.8 17.2 7.1 20.1 7.5',
  'M3.9 16.4C7.0 16.8 9.8 16.2 12.8 16.6',
  'M17.2 16.5C17.3 17.8 16.2 18.8 15.0 18.7C13.8 18.7 12.8 17.7 12.8 16.4C12.9 15.2 13.9 14.3 15.1 14.3C16.3 14.4 17.2 15.3 17.2 16.6',
  'M17.2 16.5C18.1 16.3 19.1 16.7 20.1 16.4',
]);

// Seta pra fora (17/12/2026, parte 87): na ponta da linha que sai do app e
// abre o navegador, no lugar do "›", que fica só pra linha que abre outra
// tela. Haste na diagonal e a ponta em canto, com o mesmo tremor dos outros.
export const IconeFora = desenho([
  'M7.1 16.9C9.9 14.2 13.6 10.7 16.6 7.4',
  'M9.4 7.2C11.9 7.5 14.3 6.9 16.8 7.2C17.1 9.7 16.6 12.1 16.9 14.6',
]);

// Seta de voltar (19/12/2026, parte 97): o "‹" dos passos de "Como funciona",
// que ficam fora da navegação e não podem usar a seta do cabeçalho. Duas
// pernas com o mesmo tremor dos outros.
export const IconeVoltar = desenho([
  'M14.9 5.4C12.7 7.7 10.5 9.8 8.4 12.1C10.6 14.3 12.8 16.4 15.1 18.6',
]);

// O + do botão de marcar evento. Traço mais grosso, como na tela aprovada.
export const IconeMais = desenho(
  ['M12.2 4.9C11.7 9.6 12.4 14.4 11.8 19.1', 'M4.9 12.2C9.6 11.7 14.4 12.4 19.1 11.8'],
  2.4
);
