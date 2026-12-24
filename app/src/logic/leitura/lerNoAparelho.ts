// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { Leitor } from './tipos';

// No app de loja ainda não há leitura (24/12/2026, DECISOES parte 132): o lote funciona, com o tipo e o dono ditos pela
// pessoa. A leitura do celular (Vision no iPhone, ML Kit no Android) entra com o binário novo, junto com a câmera. A do
// navegador está em lerNoAparelho.web.ts.
export const LE_NO_APARELHO: boolean = false;

export function abrirLeitor(): Leitor {
  return { ler: async () => ({ linhas: [], miniatura: null, falta: 'sem-leitor' }), fechar: () => {} };
}
