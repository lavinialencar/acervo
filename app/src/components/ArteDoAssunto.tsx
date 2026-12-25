// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { CATEGORIA_DO_GUIA } from './iconesTemaGerados';
import { Cena, Desenho } from './Desenhos';
import type { NomeCena } from './cenasGeradas';
import type { NomeDesenho } from './desenhosGerados';
import { cor } from '../theme/tokens';

// Quem mora no topo do guia, dentro da cor do assunto: a mesma pessoa ou o mesmo
// objeto do site (site/src/data/arteDosBlocos.ts). É enfeite: o título já diz tudo.
type Arte = { cena: NomeCena; pintura?: string } | { desenho: NomeDesenho; pintura?: string };
const ARTE: Record<string, Arte> = {
  familia: { cena: 'bicho', pintura: cor.amarelo },
  'trabalho-e-renda': { cena: 'leitura', pintura: cor.amarelo },
  casa: { cena: 'planta', pintura: cor.amarelo },
  'documentos-e-golpe': { cena: 'guardar', pintura: cor.amarelo },
  'carro-e-transito': { desenho: 'carro', pintura: cor.amarelo },
  consumo: { desenho: 'sacola' },
  'perda-e-luto': { desenho: 'flor' },
};

export function ArteDoAssunto({ guiaId, altura }: { guiaId: string; altura: number }) {
  const arte = ARTE[CATEGORIA_DO_GUIA[guiaId]] ?? ({ desenho: 'documento' } as Arte);
  if ('desenho' in arte) return <Desenho nome={arte.desenho} tamanho={Math.round(altura * 0.86)} corNo={arte.pintura} corpo />;
  return <Cena nome={arte.cena} largura={altura * 1.35} altura={altura} corNo={arte.pintura} />;
}
