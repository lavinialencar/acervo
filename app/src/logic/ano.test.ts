// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));

import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import { ASSUNTO_DO_TEMA, feitosDoAno, larguraDaFaixa, tituloDoAno } from './ano';

const em = (...d: [number, number, number, number?]) => new Date(d[0], d[1] - 1, d[2], d[3] ?? 12).toISOString();
const prazo = (id: string, guia: string | null, feito: string | null) => ({ id, origem_guia_id: guia, concluida_em: feito });
const passo = (guia: string, feito: string | null) => ({ guia_id: guia, feito_em: feito });
const HOJE = new Date(2026, 11, 31, 20);

describe('o que já foi feito no ano', () => {
  it('todo guia do app cai num assunto com nome', () => {
    for (const tema of new Set(Object.values(CATEGORIA_DO_GUIA))) expect(ASSUNTO_DO_TEMA[tema]).toBeDefined();
  });

  it('soma prazo e passo por assunto, do que tem mais pro que tem menos', () => {
    const ano = feitosDoAno(
      [prazo('guia:filho:registro', 'filho', em(2026, 3, 2)), prazo('guia:mudanca-endereco:crlv', 'mudanca-endereco', em(2026, 5, 2)), prazo('guia:filho:sus', 'filho', null)],
      [passo('filho', em(2026, 3, 9)), passo('filho', null)],
      HOJE
    );
    expect(ano?.faixas.map((f) => [f.assunto, f.feitos])).toEqual([['Família', 2], ['Casa', 1]]);
    expect(ano && tituloDoAno(ano)).toBe('3 feitos em 2026');
  });

  it('validade de documento, dose e prazo sem guia entram pela conta, sem nome', () => {
    const ano = feitosDoAno([prazo('doc:1:validade', null, em(2026, 2, 1)), prazo('vac:1', null, em(2026, 2, 1)), prazo('solto', null, em(2026, 2, 1))], [], HOJE);
    expect(ano?.faixas.map((f) => f.assunto)).toEqual(['Documentos', 'Outros', 'Saúde']);
  });

  it('luto fica em cinza', () => {
    expect(feitosDoAno([], [passo('pensao-por-morte', em(2026, 2, 1))], HOJE)?.faixas[0].cor).toBe('blocoCinza');
  });

  it('a noite de 31/12 ainda é o ano velho e a madrugada de 01/01 já é o novo', () => {
    const passos = [passo('filho', em(2026, 12, 31, 23)), passo('filho', em(2027, 1, 1, 0))];
    expect(feitosDoAno([], passos, new Date(2026, 11, 31, 23, 30))?.total).toBe(1);
    expect(feitosDoAno([], passos, new Date(2027, 0, 1, 9))).toMatchObject({ ano: 2027, total: 1 });
  });

  it('em janeiro, com o ano novo vazio, mostra o que acabou; em fevereiro, não', () => {
    const passos = [passo('filho', em(2026, 6, 1))];
    expect(feitosDoAno([], passos, new Date(2027, 0, 20))).toMatchObject({ ano: 2026, total: 1 });
    expect(feitosDoAno([], passos, new Date(2027, 1, 1))).toBeNull();
    expect(feitosDoAno([], [], HOJE)).toBeNull();
  });

  it('um só vai no singular', () => {
    expect(tituloDoAno({ total: 1, ano: 2026 })).toBe('1 feito em 2026');
  });

  it('a faixa é proporcional, mas nunca menor que o que leva dentro nem maior que a tela', () => {
    expect(larguraDaFaixa({ assunto: 'Família', feitos: 4 }, 4, 340)).toBe(340);
    expect(larguraDaFaixa({ assunto: 'Casa', feitos: 3 }, 4, 340)).toBe(255);
    expect(larguraDaFaixa({ assunto: 'Documentos', feitos: 1 }, 12, 340)).toBe(189);
    expect(larguraDaFaixa({ assunto: 'Documentos', feitos: 1 }, 12, 150)).toBe(150);
  });
});
