// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { dataDoPrazo, dataFalada, ordemDaCentral, partesDoTempo, quantosAVista, tempoDoPrazo } from './central';

// Datas montadas no fuso local, como o app grava (toISOString de uma data
// local), pra o teste valer igual no Mac (UTC-3) e na checagem do GitHub (UTC).
const local = (ano: number, mes: number, dia: number, hora = 9, minuto = 0) =>
  new Date(ano, mes - 1, dia, hora, minuto).toISOString();
const hoje = new Date(2026, 11, 24, 15, 0); // 24/12/2026, de tarde
const prazo = (id: string, iso: string) => ({ id, data_vencimento: iso });
const ids = (l: { id: string }[]) => l.map((p) => p.id);

describe('ordemDaCentral', () => {
  it('sem prazo não há bloco grande', () => {
    expect(ordemDaCentral([], hoje)).toEqual({ destaque: null, vemAi: [], jaPassou: [] });
  });

  it('o bloco grande é o próximo prazo; o que vem vai do mais perto, e o que passou, do mais recente', () => {
    const lista = [
      prazo('passou-longe', local(2026, 11, 1)),
      prazo('passou-ontem', local(2026, 12, 23)),
      prazo('amanha', local(2026, 12, 25)),
      prazo('janeiro', local(2027, 1, 4)),
    ];
    const { destaque, vemAi, jaPassou } = ordemDaCentral(lista, hoje);
    expect(destaque?.id).toBe('amanha');
    expect(ids(vemAi)).toEqual(['janeiro']);
    expect(ids(jaPassou)).toEqual(['passou-ontem', 'passou-longe']);
  });

  it('o prazo de hoje ainda é o próximo, mesmo com a hora já passada', () => {
    const { destaque } = ordemDaCentral([prazo('cedo', local(2026, 12, 24, 8)), prazo('amanha', local(2026, 12, 25))], hoje);
    expect(destaque?.id).toBe('cedo');
  });

  it('quando todos já passaram, o grande é o que passou por último', () => {
    const { destaque, vemAi, jaPassou } = ordemDaCentral([prazo('a', local(2026, 10, 1)), prazo('b', local(2026, 12, 20))], hoje);
    expect(destaque?.id).toBe('b');
    expect(vemAi).toEqual([]);
    expect(ids(jaPassou)).toEqual(['a']);
  });
});

describe('a lista ao lado de um prazo aberto', () => {
  it('não tem bloco grande e não perde ninguém', () => {
    const lista = [prazo('ontem', local(2026, 12, 23)), prazo('amanha', local(2026, 12, 25)), prazo('janeiro', local(2027, 1, 4))];
    const { destaque, vemAi, jaPassou } = ordemDaCentral(lista, hoje, false);
    expect(destaque).toBeNull();
    expect(ids(vemAi)).toEqual(['amanha', 'janeiro']);
    expect(ids(jaPassou)).toEqual(['ontem']);
  });
});

describe('quantosAVista', () => {
  it('nunca esconde um só', () => {
    expect([0, 3, 4, 5, 9].map((n) => quantosAVista(n, 3))).toEqual([0, 3, 4, 3, 3]);
  });
});

describe('partesDoTempo', () => {
  it('separa o número da unidade, e a palavra vai sozinha', () => {
    expect(partesDoTempo('22 dias')).toEqual({ numero: '22', unidade: 'dias' });
    expect(partesDoTempo('há 3 meses')).toEqual({ numero: '3', unidade: 'meses' });
    expect(partesDoTempo('1 mês')).toEqual({ numero: '1', unidade: 'mês' });
    for (const palavra of ['hoje', 'amanhã', 'ontem']) expect(partesDoTempo(palavra)).toEqual({ numero: palavra, unidade: null });
  });
});

describe('tempoDoPrazo', () => {
  it.each([
    [local(2026, 12, 24, 8), 'hoje'],
    [local(2026, 12, 25), 'amanhã'],
    [local(2027, 1, 4), '11 dias'],
    [local(2027, 3, 24), '90 dias'],
    [local(2027, 3, 25), '3 meses'],
    [local(2027, 4, 23), '3 meses'],
    [local(2027, 4, 24), '4 meses'],
    [local(2028, 11, 24), '23 meses'],
    [local(2028, 12, 24), '2 anos'],
    [local(2036, 12, 23), '9 anos'],
    [local(2026, 12, 23), 'ontem'],
    [local(2026, 12, 18), 'há 6 dias'],
    [local(2026, 8, 24), 'há 4 meses'],
    [local(2023, 12, 24), 'há 3 anos'],
  ])('%s vira %s', (iso, texto) => {
    expect(tempoDoPrazo(iso, hoje)).toBe(texto);
  });

  it('nunca arredonda pra mais o tempo que falta', () => {
    // 31/01 está a 7 dias de completar 3 meses de 07/11: são 2 meses inteiros.
    expect(tempoDoPrazo(local(2027, 5, 31), new Date(2027, 1, 1))).toBe('3 meses');
    expect(tempoDoPrazo(local(2027, 5, 31), new Date(2027, 0, 31))).toBe('4 meses');
  });
});

describe('dataDoPrazo', () => {
  it('o prazo diz até quando, e o que passou diz que passou', () => {
    expect(dataDoPrazo(local(2027, 1, 4), 'prazo', hoje)).toBe('até 04/01/2027');
    expect(dataDoPrazo(local(2026, 12, 18), 'prazo', hoje)).toBe('passou em 18/12/2026');
  });

  it('no bloco pequeno, o que passou há menos de um ano fica sem o ano', () => {
    expect(dataDoPrazo(local(2026, 12, 18), 'prazo', hoje, true)).toBe('passou em 18/12');
    expect(dataDoPrazo(local(2026, 8, 1), 'documento', hoje, true)).toBe('venceu em 01/08');
    expect(dataDoPrazo(local(2025, 12, 18), 'prazo', hoje, true)).toBe('passou em 18/12/2025');
    expect(dataDoPrazo(local(2027, 1, 4), 'prazo', hoje, true)).toBe('até 04/01/2027');
  });

  it('só validade de documento vence', () => {
    expect(dataDoPrazo(local(2027, 1, 12), 'documento', hoje)).toBe('vence em 12/01/2027');
    expect(dataDoPrazo(local(2026, 12, 1), 'documento', hoje)).toBe('venceu em 01/12/2026');
  });

  it('a dose mostra a data do papel, sem dizer que venceu ou atrasou', () => {
    expect(dataDoPrazo(local(2027, 1, 12), 'dose', hoje)).toBe('anotada: 12/01/2027');
    expect(dataDoPrazo(local(2026, 12, 1), 'dose', hoje)).toBe('anotada: 01/12/2026');
  });

  it('nenhum texto diz "atrasado"', () => {
    for (const tipo of ['prazo', 'documento', 'dose'] as const) {
      const iso = local(2026, 11, 3);
      expect(`${tempoDoPrazo(iso, hoje)} ${dataDoPrazo(iso, tipo, hoje)}`).not.toMatch(/atras/);
    }
  });
});

describe('dataFalada', () => {
  it('diz o dia da semana, e o ano só quando não é o de hoje', () => {
    expect(dataFalada(local(2026, 12, 25), hoje)).toBe('25 dez, sex');
    expect(dataFalada(local(2027, 1, 4), hoje)).toBe('04 jan 2027, seg');
  });
});
