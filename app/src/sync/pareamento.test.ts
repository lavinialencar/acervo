// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-crypto', () => ({
  getRandomBytesAsync: async (n: number) => new Uint8Array(require('crypto').randomBytes(n)),
}));

import { gerarCodigoPareamento, interpretarCodigoPareamento, calcularVerificador } from './pareamento';

describe('pareamento sem conta', () => {
  it('gera um código que começa com ACV-', async () => {
    const { codigo } = await gerarCodigoPareamento();
    expect(codigo.startsWith('ACV-')).toBe(true);
  });

  it('o código, interpretado de volta, dá o mesmo householdId e a mesma chave', async () => {
    const { codigo, dados } = await gerarCodigoPareamento();

    const interpretado = interpretarCodigoPareamento(codigo);

    expect(interpretado.householdId).toBe(dados.householdId);
    expect(interpretado.chave).toEqual(dados.chave);
  });

  it('aceita o código digitado em minúsculo (usuário não presta atenção em maiúscula)', async () => {
    const { codigo, dados } = await gerarCodigoPareamento();

    const interpretado = interpretarCodigoPareamento(codigo.toLowerCase());

    expect(interpretado.householdId).toBe(dados.householdId);
    expect(interpretado.chave).toEqual(dados.chave);
  });

  it('duas gerações nunca dão o mesmo householdId nem a mesma chave', async () => {
    const a = await gerarCodigoPareamento();
    const b = await gerarCodigoPareamento();

    expect(a.dados.householdId).not.toBe(b.dados.householdId);
    expect(a.dados.chave).not.toEqual(b.dados.chave);
  });

  it('rejeita código curto demais ou inventado', () => {
    expect(() => interpretarCodigoPareamento('ACV-ABCD')).toThrow();
  });
});

describe('calcularVerificador (prova de posse da chave, sem enviar a chave)', () => {
  it('é determinístico: a mesma chave sempre dá o mesmo verificador', () => {
    const chave = new Uint8Array(32).fill(7);
    expect(calcularVerificador(chave)).toBe(calcularVerificador(chave));
  });

  it('chaves diferentes dão verificadores diferentes', async () => {
    const a = await gerarCodigoPareamento();
    const b = await gerarCodigoPareamento();

    expect(calcularVerificador(a.dados.chave)).not.toBe(calcularVerificador(b.dados.chave));
  });

  it('o segundo aparelho, a partir só do código, recalcula o mesmo verificador do primeiro', async () => {
    const { codigo, dados } = await gerarCodigoPareamento();
    const interpretado = interpretarCodigoPareamento(codigo);

    expect(calcularVerificador(interpretado.chave)).toBe(calcularVerificador(dados.chave));
  });
});
