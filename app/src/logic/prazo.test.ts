// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { contarQuePassaram, diasAte, situacaoPrazo, subtituloCentral } from './prazo';

// Datas montadas no fuso local, como o app grava (toISOString de uma data
// local), pra o teste valer igual no Mac (UTC-3) e na checagem do GitHub (UTC).
const local = (ano: number, mes: number, dia: number, hora = 9, minuto = 0) =>
  new Date(ano, mes - 1, dia, hora, minuto).toISOString();
const hoje = new Date(2026, 10, 30, 15, 0); // 30/11/2026, de tarde

describe('situacaoPrazo', () => {
  it('prazo que já passou diz quando, sem "atrasado" nem "venceu" (CNH de 20/11 na auditoria)', () => {
    expect(situacaoPrazo(local(2026, 11, 20), hoje)).toEqual({
      texto: 'passou há 10 dias, em 20/11/2026',
      passou: true,
    });
  });

  it('um dia depois é "passou ontem"', () => {
    expect(situacaoPrazo(local(2026, 11, 29), hoje).texto).toBe('passou ontem, em 29/11/2026');
  });

  it('nenhum texto de prazo usa "atrasado" ou "venceu"', () => {
    for (const dia of [1, 10, 25, 29, 30]) {
      expect(situacaoPrazo(local(2026, 11, dia), hoje).texto).not.toMatch(/atrasad|venceu/);
    }
  });

  it('hoje e amanhã têm frase própria, contando o dia e não a hora', () => {
    expect(situacaoPrazo(local(2026, 11, 30, 8), hoje)).toEqual({ texto: 'vence hoje, 30/11/2026', passou: false });
    expect(situacaoPrazo(local(2026, 11, 30, 23, 59), hoje).texto).toBe('vence hoje, 30/11/2026');
    expect(situacaoPrazo(local(2026, 12, 1), hoje).texto).toBe('vence amanhã, 01/12/2026');
  });

  it('mais longe mostra a data e quantos dias faltam', () => {
    expect(situacaoPrazo(local(2026, 12, 12), hoje)).toEqual({
      texto: 'vence em 12/12/2026, faltam 12 dias',
      passou: false,
    });
  });

  it('prazo gravado às 23h30 conta o dia local, mesmo que em UTC já seja o dia seguinte', () => {
    const noite = local(2026, 12, 5, 23, 30);
    expect(situacaoPrazo(noite, hoje).texto).toBe('vence em 05/12/2026, faltam 5 dias');
  });

  it('a conta atravessa a virada do ano', () => {
    expect(diasAte(local(2027, 1, 2), new Date(2026, 11, 31, 22, 0))).toBe(2);
  });
});

describe('contarQuePassaram', () => {
  it('conta só o que já passou', () => {
    expect(contarQuePassaram([local(2026, 11, 20), local(2026, 11, 30), local(2026, 12, 3)], hoje)).toBe(1);
    expect(contarQuePassaram([], hoje)).toBe(0);
  });
});

describe('subtituloCentral', () => {
  it('sem nada pendente explica a tela', () => {
    expect(subtituloCentral(0, 0)).toBe('O que vence, ordenado por data');
  });

  it('conta o que falta e, no tom das direções, o que já passou', () => {
    expect(subtituloCentral(3, 0)).toBe('3 coisas pra resolver');
    expect(subtituloCentral(3, 2)).toBe('3 coisas pra resolver, 2 prazos já passaram');
    expect(subtituloCentral(1, 1)).toBe('1 coisa pra resolver, 1 prazo já passou');
  });
});
