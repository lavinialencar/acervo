// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { comMaiuscula, diaNaLinha, grupoDoPrazo, hojePorExtenso, separarEmGrupos } from './central';

const local = (ano: number, mes: number, dia: number, hora = 9) => new Date(ano, mes - 1, dia, hora).toISOString();
const hoje = new Date(2026, 10, 30, 15, 0); // segunda, 30/11/2026

const p = (id: string, iso: string, tipo = 'legal') => ({ id, data_vencimento: iso, tipo_prazo: tipo });

describe('Central em grupos (DESIGN.md seção 7, M1)', () => {
  it('passou, esta semana (hoje e mais 6 dias) e mais pra frente', () => {
    expect(grupoDoPrazo(-1)).toBe('passou');
    expect(grupoDoPrazo(0)).toBe('semana');
    expect(grupoDoPrazo(6)).toBe('semana');
    expect(grupoDoPrazo(7)).toBe('depois');
  });

  it('separa na ordem dos grupos e não mostra grupo vazio', () => {
    const lista = [p('a', local(2026, 11, 24)), p('b', local(2026, 12, 4)), p('c', local(2026, 12, 19))];
    const grupos = separarEmGrupos(lista, hoje);
    expect(grupos.map((g) => g.grupo)).toEqual(['passou', 'semana', 'depois']);
    expect(grupos.map((g) => g.itens.map((i) => i.id))).toEqual([['a'], ['b'], ['c']]);
    expect(separarEmGrupos([p('b', local(2026, 12, 4))], hoje).map((g) => g.grupo)).toEqual(['semana']);
  });

  it('o dia na linha: dia da semana sempre, e o mês fora desta semana', () => {
    expect(diaNaLinha(local(2026, 12, 4), 'semana', hoje)).toEqual({ numero: '04', semana: 'sex', mes: '' });
    expect(diaNaLinha(local(2026, 11, 24), 'passou', hoje)).toEqual({ numero: '24', semana: 'ter', mes: 'nov' });
    expect(diaNaLinha(local(2026, 12, 19), 'depois', hoje)).toEqual({ numero: '19', semana: 'sáb', mes: 'dez' });
  });

  it('em outro ano, o ano vem junto do mês', () => {
    expect(diaNaLinha(local(2031, 3, 2), 'depois', hoje)).toMatchObject({ numero: '02', mes: 'mar 2031' });
    expect(diaNaLinha(local(2025, 8, 10), 'passou', hoje)).toMatchObject({ numero: '10', mes: 'ago 2025' });
  });

  it('a data por extenso acima do título', () => {
    expect(hojePorExtenso(hoje)).toBe('Segunda, 30 de novembro');
    expect(hojePorExtenso(new Date(2026, 2, 1))).toBe('Domingo, 1 de março');
  });
});

it('comMaiuscula põe maiúscula só na primeira letra', () => {
  expect(comMaiuscula('passou há 6 dias, em 24/11/2026')).toBe('Passou há 6 dias, em 24/11/2026');
  expect(comMaiuscula('')).toBe('');
});
