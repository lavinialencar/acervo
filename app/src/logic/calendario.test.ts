// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { diaFalado, diasDoMes, limitesDoCalendario, nomeDoMes, nomeDoVizinho, outroMes, prazosDoMes, proximoMesComPrazo } from './calendario';

const HOJE = new Date(2027, 0, 1, 22, 30);
const em = (ano: number, mes: number, dia: number, hora = 12) => ({ data_vencimento: new Date(ano, mes - 1, dia, hora).toISOString() });
const JANEIRO = { ano: 2027, mes: 0 };

describe('diasDoMes', () => {
  const dias = diasDoMes(JANEIRO, [em(2027, 1, 4), em(2027, 1, 7, 23), em(2027, 1, 7, 0), em(2026, 12, 30)], HOJE);

  it('tem seis semanas e começa no domingo', () => {
    expect(dias).toHaveLength(42);
    expect(dias[0].data.getDay()).toBe(0);
    expect(dias[0].data.getDate()).toBe(27);
    expect(dias.filter((d) => d.doMes)).toHaveLength(31);
  });

  it('marca um hoje só, mesmo de noite, quando em UTC já é amanhã', () => {
    expect(dias.filter((d) => d.hoje).map((d) => d.data.getDate())).toEqual([1]);
    expect(dias.filter((d) => d.passou)).toHaveLength(5);
  });

  it('põe cada prazo no dia local dele', () => {
    const com = dias.filter((d) => d.prazos.length > 0).map((d) => [d.data.getDate(), d.prazos.length]);
    expect(com).toEqual([[30, 1], [4, 1], [7, 2]]);
  });

  it('tem 42 dias diferentes em todos os meses de 2027 e 2028', () => {
    for (let k = 0; k < 24; k++) {
      const mes = outroMes(JANEIRO, k);
      const lista = diasDoMes(mes, [], HOJE);
      expect(new Set(lista.map((d) => d.data.toDateString())).size).toBe(42);
      expect(lista.filter((d) => d.doMes)).toHaveLength(new Date(mes.ano, mes.mes + 1, 0).getDate());
    }
  });
});

describe('andar entre os meses', () => {
  const prazos = [em(2026, 11, 20), em(2027, 1, 4), em(2031, 3, 14)];
  it('vai do primeiro ao último prazo', () => {
    expect(limitesDoCalendario(prazos, HOJE)).toEqual({ primeiro: { ano: 2026, mes: 10 }, ultimo: { ano: 2031, mes: 2 } });
    expect(limitesDoCalendario([], HOJE)).toEqual({ primeiro: JANEIRO, ultimo: JANEIRO });
  });
  it('o mês vazio sabe o próximo com prazo', () => {
    expect(proximoMesComPrazo({ ano: 2027, mes: 1 }, prazos)).toEqual({ ano: 2031, mes: 2 });
    expect(proximoMesComPrazo({ ano: 2031, mes: 2 }, prazos)).toBeNull();
  });
  it('lista só os do mês', () => {
    expect(prazosDoMes(JANEIRO, prazos)).toEqual([prazos[1]]);
  });
  it('diz o ano do vizinho só quando muda', () => {
    expect(nomeDoMes(JANEIRO)).toBe('janeiro de 2027');
    expect(nomeDoVizinho(outroMes(JANEIRO, -1), JANEIRO)).toBe('dezembro de 2026');
    expect(nomeDoVizinho(outroMes(JANEIRO, 1), JANEIRO)).toBe('fevereiro');
    expect(diaFalado(new Date(2027, 0, 4))).toBe('segunda, 4 de janeiro');
  });
});
