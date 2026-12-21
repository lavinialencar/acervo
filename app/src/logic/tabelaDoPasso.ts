// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { TabelaPasso } from '../types/modelo';

// O texto inteiro de um passo que tem tabela (21/12/2026), pra quem mostra ou
// guarda só texto: o cartão do passo no app, os dados estruturados da página
// do guia e o que a fonte sustenta no fontes.json do site. A tabela vem depois
// do texto, uma linha por fileira ("Menos de 22 anos: 3 anos"). O site desenha
// a tabela de verdade (site/src/components/Passo.astro) e o Markdown dos guias
// usa tabela de Markdown.
export function textoComTabela(texto: string, tabela?: TabelaPasso): string {
  if (!tabela || tabela.linhas.length === 0) return texto;
  return [texto, ...tabela.linhas.map(([a, b]) => `${a}: ${b}`)].join('\n');
}
