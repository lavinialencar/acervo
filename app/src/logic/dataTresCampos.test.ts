// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { ultimosDias, camposDeData, lerTresCampos, textoNaPrevia } from './dataTresCampos';
import { prazosDoEvento } from './marcarEvento';
import { getGuia } from '../data/guias';

jest.mock('../db', () => ({ criarPendencia: jest.fn() }));

const hoje = new Date(2026, 11, 1, 15, 0); // 01/12/2026

describe('data em três campos (DESIGN.md seção 7, X2)', () => {
  it('lê dia, mês e ano e devolve a data no formato do banco', () => {
    expect(lerTresCampos('19', '11', '2026', { hoje })).toEqual({ iso: '2026-11-19' });
    expect(lerTresCampos('5', '1', '2026', { hoje })).toEqual({ iso: '2026-01-05' });
  });

  it('diz o que arrumar, em frase curta', () => {
    expect(lerTresCampos('', '11', '2026', { hoje }).erro).toBe('Preencha dia, mês e ano.');
    expect(lerTresCampos('32', '11', '2026', { hoje }).erro).toBe('O dia vai de 1 a 31.');
    expect(lerTresCampos('10', '13', '2026', { hoje }).erro).toBe('O mês vai de 1 a 12.');
    expect(lerTresCampos('10', '11', '26', { hoje }).erro).toBe('Escreva o ano com 4 números, como 2026.');
    expect(lerTresCampos('31', '11', '2026', { hoje }).erro).toBe('Esse dia não existe nesse mês.');
  });

  it('aponta o campo errado, pra marcar só ele', () => {
    expect(lerTresCampos('32', '11', '2026', { hoje }).campo).toBe('dia');
    expect(lerTresCampos('10', '13', '2026', { hoje }).campo).toBe('mes');
    expect(lerTresCampos('10', '11', '26', { hoje }).campo).toBe('ano');
    expect(lerTresCampos('31', '11', '2026', { hoje }).campo).toBe('dia');
    expect(lerTresCampos('10', '', '2026', { hoje }).campo).toBe('mes');
    // A data inteira depois de hoje não aponta um campo só.
    expect(lerTresCampos('02', '12', '2026', { hoje }).campo).toBeUndefined();
  });

  it('evento que já aconteceu não pode ser no futuro; validade de CNH pode', () => {
    expect(lerTresCampos('02', '12', '2026', { hoje }).erro).toBe('A data não pode ser depois de hoje.');
    expect(lerTresCampos('01', '12', '2026', { hoje })).toEqual({ iso: '2026-12-01' });
    expect(lerTresCampos('02', '12', '2026', { hoje, podeSerFutura: true })).toEqual({ iso: '2026-12-02' });
  });

  it('os atalhos Hoje e Ontem preenchem os campos', () => {
    expect(camposDeData(hoje)).toEqual({ dia: '01', mes: '12', ano: '2026' });
  });
});

describe('prévia dos prazos', () => {
  it('o guia do filho com o bebê nascido em 19/11 dá os 3 prazos da tela aprovada', () => {
    const prazos = prazosDoEvento(getGuia('filho')!, '2026-11-19');
    const porTitulo = Object.fromEntries(prazos.map((p) => [p.titulo, textoNaPrevia(p.vencimentoIso, hoje)]));
    expect(prazos).toHaveLength(3);
    expect(porTitulo['Registro de nascimento (DNV e certidão)']).toBe('até 04/12');
    expect(porTitulo['Incluir no plano de saúde']).toBe('até 19/12');
    expect(porTitulo['Teste do pezinho']).toBe('passou há 7 dias');
  });

  it('hoje, ontem e outro ano', () => {
    expect(textoNaPrevia(new Date(2026, 11, 1, 9).toISOString(), hoje)).toBe('hoje');
    expect(textoNaPrevia(new Date(2026, 10, 30, 9).toISOString(), hoje)).toBe('passou ontem');
    expect(textoNaPrevia(new Date(2027, 1, 3, 9).toISOString(), hoje)).toBe('até 03/02/2027');
  });
});

describe('a fila dos últimos sete dias', () => {
  it('vai do mais antigo até hoje, e atravessa o ano', () => {
    const dias = ultimosDias(new Date(2027, 0, 1, 23, 50));
    expect(dias.map((d) => d.iso)).toEqual(['2026-12-26', '2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01']);
    expect(dias.map((d) => d.curto)).toEqual(['sáb', 'dom', 'seg', 'ter', 'qua', 'qui', 'hoje']);
    expect([dias[6].extenso, dias[5].extenso, dias[3].extenso]).toEqual(['Hoje, sexta-feira', 'Ontem, quinta-feira', 'Terça-feira']);
  });
});
