// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import type { NomeDesenho } from '../components/desenhosGerados';
import { getGuia } from '../data/guias';
import type { PendenciaRow } from '../db';
import type { Guia } from '../types/modelo';
import { desenhoDaPendencia } from './acervo';
import { desenhoPeloTitulo, desenhosDosPassos } from './desenhoDoPasso';
import { passosNaOrdem } from './guiaCartoes';
import { idPendenciaDoPasso } from './passoFeito';

// Dois assuntos que a regra do site não distingue e que na lista ficam lado a lado.
const SO_NA_LISTA: [RegExp, NomeDesenho][] = [
  [/plano de sa[úu]de/i, 'estetoscopio'],
  [/\bCRLV\b/i, 'carro'],
];
const soNaLista = (titulo: string) => SO_NA_LISTA.find(([regra]) => regra.test(titulo))?.[1];

// O desenho de cada passo do guia, pelo id do passo. Sai da ordem do tempo, então o
// passo não troca de desenho quando vira o próximo prazo e sobe pro alto da tela. Onde o
// site deixa sem desenho só pra não repetir, a lista repete: lá ele é grande, aqui é um
// quadro de 64. Guia de luto não leva nenhum.
export function desenhosDoGuia(guia: Guia): Map<string, NomeDesenho | null> {
  const passos = passosNaOrdem(guia);
  const categoria = CATEGORIA_DO_GUIA[guia.id];
  const desenhos = desenhosDosPassos(categoria, passos.map((p) => p.titulo));
  return new Map(
    passos.map((p, i) => [
      p.id,
      categoria === 'perda-e-luto' ? null : (soNaLista(p.titulo) ?? desenhos[i] ?? desenhoPeloTitulo(p.titulo) ?? null),
    ])
  );
}

// O desenho do prazo na lista da Central: o mesmo do passo no guia aberto. Passo sem
// desenho, documento e dose levam o de onde o prazo veio.
export function desenhoDoPrazo(
  p: Pick<PendenciaRow, 'id' | 'origem_guia_id' | 'origem_no_id'> & { pessoa_id?: string | null },
  tipoDoDocumento?: (documentoId: string) => string | null | undefined
): NomeDesenho {
  const guia = p.origem_guia_id ? getGuia(p.origem_guia_id) : undefined;
  const passo = guia?.passos.find((x) => idPendenciaDoPasso(guia.id, x.id, p.pessoa_id ?? null) === p.id);
  return (guia && passo && desenhosDoGuia(guia).get(passo.id)) || desenhoDaPendencia(p, tipoDoDocumento);
}
