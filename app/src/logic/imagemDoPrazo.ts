// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { CartaoDoPrazo } from './cartaoDoPrazo';

export interface ImagemPronta {
  uri: string;
  // Largura dividida pela altura.
  proporcao: number;
  // O aparelho sabe mandar o arquivo pra outro app; senão, ele desce.
  manda: boolean;
  entregar: () => Promise<'foi' | 'desistiu'>;
  soltar: () => void;
}

// No app de loja ainda não dá pra fazer a imagem (precisa de um módulo a mais, no binário
// novo): o "Mandar" não aparece. A do navegador está em imagemDoPrazo.web.ts.
export const FAZ_IMAGEM: boolean = false;

export async function imagemDoPrazo(_cartao: CartaoDoPrazo): Promise<ImagemPronta> {
  throw new Error('Sem imagem neste aparelho.');
}
