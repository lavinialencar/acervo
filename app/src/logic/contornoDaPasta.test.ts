// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { contornoDaPasta } from './contornoDaPasta';

const numeros = (d: string) => (d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);

describe('contorno da pasta', () => {
  it('fecha, e nada passa da largura nem da altura', () => {
    for (const [l, h] of [[174, 122], [139, 112], [358, 142]]) {
      const d = contornoDaPasta(l, h, { canto: 18, aba: 11, ate: 62, descida: 35 });
      expect(d.startsWith('M0 18A')).toBe(true);
      expect(d.endsWith('Z')).toBe(true);
      expect(Math.max(...numeros(d))).toBeLessThanOrEqual(Math.max(l, h));
    }
  });
  it('com folga, o traço fica dentro do desenho', () => {
    const d = contornoDaPasta(200, 200, { canto: 26, aba: 14, ate: 90, descida: 44, folga: 1 });
    expect(d).toContain('199');
    expect(d).not.toContain('200');
    expect(d.startsWith('M1 27A')).toBe(true);
  });
});
