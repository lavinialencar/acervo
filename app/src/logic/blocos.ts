// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// As medidas dos blocos (24/12/2026, parte 139), pela largura da tela em que eles
// estão: a do celular, a da lista estreita ao lado de um item aberto ou a da tela
// inteira no computador.

// No celular o bloco fica a 16 da borda e o texto solto a 24, um degrau pra dentro.
export const MARGEM_DO_BLOCO = 16;
export const MARGEM_DO_TEXTO = 24;
// Daqui pra cima cabem três colunas, com o bloco grande ocupando duas.
const LARGURA_DE_TRES_COLUNAS = 700;

export interface MedidasDosBlocos {
  colunas: 2 | 3;
  margem: number;
  margemDoTexto: number;
  vao: number;
  // Largura e altura do bloco grande.
  largura: number;
  altura: number;
  // Largura e altura mínima do bloco pequeno.
  coluna: number;
  pequeno: number;
}

export function medidasDosBlocos(tela: number): MedidasDosBlocos {
  if (tela < LARGURA_DE_TRES_COLUNAS) {
    return {
      colunas: 2,
      margem: MARGEM_DO_BLOCO,
      margemDoTexto: MARGEM_DO_TEXTO,
      vao: 10,
      largura: tela - 2 * MARGEM_DO_BLOCO,
      altura: tela < 350 ? 216 : 240,
      coluna: Math.floor((tela - 2 * MARGEM_DO_BLOCO - 10) / 2),
      pequeno: 156,
    };
  }
  const margem = tela < 1000 ? 24 : 40;
  const vao = tela < 1000 ? 12 : 18;
  const coluna = (tela - 2 * margem - 2 * vao) / 3;
  const pequeno = Math.round(Math.min(270, Math.max(170, coluna * 0.62)));
  return { colunas: 3, margem, margemDoTexto: margem, vao, largura: Math.round(2 * coluna + vao), altura: 2 * pequeno + vao, coluna: Math.floor(coluna), pequeno };
}

// O tamanho do desenho no canto do bloco de duas colunas: o cheio, ou o que sobra ao
// lado da etiqueta, que é branca e cobriria a ponta dele. As larguras são as da Inter
// 600 em 13; os 40 são o respiro da etiqueta e o do bloco.
const larguraDoTexto = (texto: string) =>
  [...texto].reduce((soma, letra) => soma + (letra === 'm' ? 12 : /[iltr ,]/.test(letra) ? 4.7 : 7.7), 0);
export function desenhoAoLado(coluna: number, etiqueta: string | number, cheio: number): number {
  const ocupa = typeof etiqueta === 'number' ? etiqueta + 14 : larguraDoTexto(etiqueta) + 40;
  return Math.round(Math.max(36, Math.min(cheio, coluna - ocupa - 12)));
}

// Quantos blocos de atalho entram depois dos prazos pra última fileira não ficar
// com buraco. `aoLado` é quantos cabem ao lado do bloco grande.
export function quantosAtalhos(prazos: number, colunas: number, disponiveis: number): number {
  const aoLado = colunas === 3 ? 2 : 0;
  for (let n = 1; n <= disponiveis; n++) {
    const total = prazos + n;
    if (total >= aoLado && (total - aoLado) % colunas === 0) return n;
  }
  return disponiveis;
}
