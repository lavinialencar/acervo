// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { ArquivoDoLote } from './leitura/tipos';

// O navegador só abre a janela de arquivos no próprio toque, então quem abre é a tela de onde a pessoa vem, e a de
// importar já nasce com a lista. Arquivo não cabe no endereço da tela (não vira texto): passa por aqui, uma vez só.
let escolhidos: ArquivoDoLote[] = [];

export function deixarLote(arquivos: ArquivoDoLote[]): void {
  escolhidos = arquivos;
}

export function pegarLote(): ArquivoDoLote[] {
  const lote = escolhidos;
  escolhidos = [];
  return lote;
}
