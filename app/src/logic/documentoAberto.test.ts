// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { TIPOS_DOCUMENTO } from '../db/documentos';
import { erroNaValidadeNova, oQueFaltaNoDocumento, tituloDaRenovacao } from './documentoAberto';

jest.mock('expo-sqlite', () => ({}));
jest.mock('expo-crypto', () => ({}));

const vazio = (tipo: string) => ({ tipo, numero: '', validade: null });

describe('o que falta no documento aberto', () => {
  it('identidade sem nada: foto, número e validade', () => {
    expect(oQueFaltaNoDocumento(vazio('RG ou CIN'), 0)).toEqual(['arquivo', 'numero', 'validade']);
  });
  it('o que já foi guardado sai da lista', () => {
    expect(oQueFaltaNoDocumento({ tipo: 'CNH', numero: ' 1 ', validade: '2030-01-01' }, 1)).toEqual([]);
  });
  it('certidão não vence, e o número do CPF o Acervo não pede', () => {
    expect(oQueFaltaNoDocumento(vazio('Certidão de nascimento'), 1)).toEqual(['numero']);
    expect(oQueFaltaNoDocumento(vazio('CPF'), 0)).toEqual(['arquivo']);
    expect(oQueFaltaNoDocumento(vazio('Outro'), 1)).toEqual([]);
  });
  it('os tipos das duas listas existem', () => {
    const usados = TIPOS_DOCUMENTO.filter((t) => oQueFaltaNoDocumento(vazio(t), 1).length > 0);
    expect(usados).toHaveLength(16);
  });
});

describe('documento renovado', () => {
  it('o título concorda com o documento', () => {
    expect(['CNH', 'Passaporte', 'RG ou CIN', 'Carteirinha do plano de saúde', 'Documento do carro (CRLV)', 'Outro'].map(tituloDaRenovacao)).toEqual([
      'CNH renovada',
      'Passaporte renovado',
      'RG ou CIN renovado',
      'Carteirinha do plano de saúde renovada',
      'Documento do carro renovado',
      'Documento renovado',
    ]);
  });
  it('a data nova precisa ser outra e estar pela frente', () => {
    expect(erroNaValidadeNova(null, '2027-01-21', '2027-01-01')).toMatch(/Pular/);
    expect(erroNaValidadeNova('2027-01-21', '2027-01-21', '2027-01-01')).toMatch(/de antes/);
    expect(erroNaValidadeNova('2026-12-31', '2027-01-21', '2027-01-01')).toMatch(/já passou/);
    expect(erroNaValidadeNova('2037-01-20', '2027-01-21', '2027-01-01')).toBeNull();
  });
});
