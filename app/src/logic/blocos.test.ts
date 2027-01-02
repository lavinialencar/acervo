// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { desenhoAoLado, medidasDosBlocos, metadesDaCentral } from './blocos';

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

describe('metadesDaCentral', () => {
  it('no celular e na lista estreita do computador, um embaixo do outro', () => {
    for (const tela of [320, 390, 420, 640, 699]) expect(metadesDaCentral(tela)).toBeNull();
  });

  it('com espaço, o bloco e a lista fecham a largura, e a lista nunca fica apertada', () => {
    for (const tela of [700, 768, 1024, 1190, 1700]) {
      const m = metadesDaCentral(tela)!;
      expect(m.largura + m.vao + m.lista).toBe(tela - 2 * m.margem);
      expect(m.lista).toBeGreaterThanOrEqual(300);
      expect(m.altura).toBeLessThanOrEqual(520);
    }
  });
});

describe('desenhoAoLado', () => {
  it('fica cheio quando cabe e cede pra etiqueta branca quando não cabe', () => {
    expect(desenhoAoLado(174, 'nenhum', 66)).toBe(62);
    expect(desenhoAoLado(174, '6 correndo', 66)).toBe(44);
    // No computador a folga é maior.
    expect(desenhoAoLado(174, '6 correndo', 66, 1280)).toBe(32);
    // Aqui não cabe ao lado: o bloco sobe o desenho pra cima da etiqueta.
    expect(desenhoAoLado(139, '6 correndo', 66)).toBeLessThan(36);
    // Três rostos sobrepostos têm 80 de largura.
    expect(desenhoAoLado(174, 80, 66)).toBe(58);
  });
});
