// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { desenhoAoLado, medidasDosBlocos, quantosAtalhos } from './blocos';

describe('medidasDosBlocos', () => {
  it('celular e lista estreita: duas colunas, o bloco grande na largura toda', () => {
    for (const tela of [320, 375, 390, 440, 560]) {
      const m = medidasDosBlocos(tela);
      expect(m.colunas).toBe(2);
      expect(m.largura).toBe(tela - 32);
    }
  });

  it('tela larga: três colunas, e o bloco grande tem a altura de dois', () => {
    for (const tela of [700, 760, 930, 1190, 1700]) {
      const m = medidasDosBlocos(tela);
      expect(m.colunas).toBe(3);
      expect(m.altura).toBe(2 * m.pequeno + m.vao);
      // O grande, o vão e uma coluna fecham a fileira.
      const coluna = (tela - 2 * m.margem - 2 * m.vao) / 3;
      expect(m.largura + m.vao + coluna).toBeCloseTo(tela - 2 * m.margem, 0);
    }
  });
});

describe('quantosAtalhos', () => {
  it('celular: o último prazo nunca fica sozinho na fileira, e sempre tem um atalho', () => {
    // um depois do bloco grande é ímpar: um atalho fecha; par: dois.
    expect([0, 1, 2, 3, 4, 7].map((n) => quantosAtalhos(n, 2, 4))).toEqual([2, 1, 2, 1, 2, 1]);
  });

  it('três colunas: completa os dois ao lado do grande e as fileiras de três', () => {
    for (let prazos = 0; prazos <= 15; prazos++) {
      const n = quantosAtalhos(prazos, 3, 3);
      expect(n).toBeGreaterThan(0);
      expect((prazos + n - 2) % 3).toBe(0);
    }
  });
});

describe('desenhoAoLado', () => {
  it('fica cheio quando cabe e cede pra etiqueta branca quando não cabe', () => {
    expect(desenhoAoLado(174, 'nenhum', 66)).toBe(66);
    expect(desenhoAoLado(174, '6 correndo', 66)).toBe(54);
    expect(desenhoAoLado(139, '3 em 30 dias', 66)).toBe(36);
    // Três rostos sobrepostos têm 80 de largura.
    expect(desenhoAoLado(174, 80, 66)).toBe(66);
  });
});
