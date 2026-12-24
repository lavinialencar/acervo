// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { diasAte } from './prazo';

// Datas montadas no fuso local, como o app grava (toISOString de uma data
// local), pra o teste valer igual no Mac (UTC-3) e na checagem do GitHub (UTC).
const local = (ano: number, mes: number, dia: number, hora = 9, minuto = 0) =>
  new Date(ano, mes - 1, dia, hora, minuto).toISOString();
const hoje = new Date(2026, 10, 30, 15, 0); // 30/11/2026, de tarde

describe('diasAte', () => {
  it('conta o dia e não a hora', () => {
    expect(diasAte(local(2026, 11, 30, 8), hoje)).toBe(0);
    expect(diasAte(local(2026, 11, 30, 23, 59), hoje)).toBe(0);
    expect(diasAte(local(2026, 12, 1, 0, 1), hoje)).toBe(1);
    expect(diasAte(local(2026, 11, 20), hoje)).toBe(-10);
  });

  it('prazo gravado às 23h30 conta o dia local, mesmo que em UTC já seja o dia seguinte', () => {
    expect(diasAte(local(2026, 12, 5, 23, 30), hoje)).toBe(5);
  });

  it('a conta atravessa a virada do ano', () => {
    expect(diasAte(local(2027, 1, 2), new Date(2026, 11, 31, 22, 0))).toBe(2);
  });
});
