// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { apagarFios, tirarSombra } from './semFios';

const L = 200;
const A = 120;
const folha = () => new Uint8ClampedArray(L * A * 4).fill(255);
const risco = (d: Uint8ClampedArray, x0: number, y0: number, w: number, h: number) => {
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) d.set([20, 20, 20], (y * L + x) * 4);
};
const claro = (d: Uint8ClampedArray, x: number, y: number) => d[(y * L + x) * 4] > 180;

describe('fios da tabela', () => {
  it('apaga o fio deitado e o em pé, e deixa o risco curto da letra', () => {
    const d = folha();
    risco(d, 10, 20, 180, 2);
    risco(d, 100, 5, 2, 110);
    risco(d, 30, 60, 20, 3); // o traço de uma letra
    risco(d, 38, 50, 4, 30);
    expect(apagarFios(d, L, A)).toBeGreaterThan(300);
    expect(claro(d, 60, 20)).toBe(true);
    expect(claro(d, 100, 90)).toBe(true);
    expect(claro(d, 32, 61)).toBe(false);
    expect(claro(d, 39, 75)).toBe(false);
  });

  it('faixa grossa não é fio, e folha em branco fica como está', () => {
    const d = folha();
    risco(d, 10, 40, 150, 14);
    apagarFios(d, L, A);
    expect(claro(d, 80, 41)).toBe(false);
    const branca = folha();
    expect(apagarFios(branca, L, A)).toBe(0);
    expect(branca.every((v) => v === 255)).toBe(true);
  });

  it('na sombra, o papel volta a ser claro e a letra continua escura', () => {
    const d = folha();
    for (let y = 0; y < A; y++) for (let x = 100; x < L; x++) d.set([110, 105, 90], (y * L + x) * 4);
    risco(d, 160, 60, 3, 20);
    tirarSombra(d, L, A);
    expect(claro(d, 180, 30)).toBe(true);
    expect(claro(d, 161, 70)).toBe(false);
  });
});
