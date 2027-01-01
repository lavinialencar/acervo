// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { TIPOS_DOCUMENTO } from '../db/documentos';
import { buscarDocumentos, familiaDoDocumento } from './familiaDocumento';
import { validadeNoCartao } from './validadeDocumento';

jest.mock('../db/index', () => ({ getDb: jest.fn() }));
jest.mock('expo-crypto', () => ({ randomUUID: () => 'x' }));

describe('familiaDoDocumento (DESIGN.md seção 2, regra 6)', () => {
  it('põe cada tipo na família da tabela', () => {
    expect(familiaDoDocumento('RG ou CIN')).toBe('identidade');
    expect(familiaDoDocumento('CPF')).toBe('identidade');
    expect(familiaDoDocumento('Título de eleitor')).toBe('identidade');
    expect(familiaDoDocumento('CNH')).toBe('transito');
    expect(familiaDoDocumento('Documento do carro (CRLV)')).toBe('transito');
    expect(familiaDoDocumento('Passaporte')).toBe('viagem');
    expect(familiaDoDocumento('Certidão de nascimento')).toBe('registro');
    expect(familiaDoDocumento('Certidão de casamento')).toBe('registro');
    expect(familiaDoDocumento('RG Animal')).toBe('identidade');
    expect(familiaDoDocumento('Passaporte de cão ou gato')).toBe('viagem');
  });

  it('os outros e documento sem tipo ficam em papel', () => {
    for (const tipo of ['Carteira de trabalho', 'Comprovante de residência', 'Apólice de seguro', 'Contrato', 'Carteirinha do plano de saúde', 'Cartão do SUS', 'Carteira de vacinação', 'Comprovante de castração', 'Receita ou exame do pet', 'Outro']) {
      expect(familiaDoDocumento(tipo)).toBe('outros');
    }
    expect(familiaDoDocumento(null)).toBe('outros');
    expect(familiaDoDocumento('tipo que sumiu')).toBe('outros');
  });

  it('todo tipo da lista do formulário tem família', () => {
    for (const tipo of TIPOS_DOCUMENTO) {
      expect(['identidade', 'transito', 'viagem', 'registro', 'outros']).toContain(familiaDoDocumento(tipo));
    }
  });
});

describe('validadeNoCartao (faixa de cima do cartão)', () => {
  const hoje = new Date(2026, 11, 1, 15, 0); // 01/12/2026

  it('diz a validade em palavra, como no DESIGN.md', () => {
    expect(validadeNoCartao('2026-11-20', hoje)).toBe('Venceu em 20/11');
    expect(validadeNoCartao('2026-12-16', hoje)).toBe('Vence em 15 dias');
    expect(validadeNoCartao('2031-03-02', hoje)).toBe('Até 02/03/2031');
    expect(validadeNoCartao(null, hoje)).toBe('Sem validade');
  });

  it('hoje, amanhã, ano passado e data torta', () => {
    expect(validadeNoCartao('2026-12-01', hoje)).toBe('Vence hoje');
    expect(validadeNoCartao('2026-12-02', hoje)).toBe('Vence amanhã');
    expect(validadeNoCartao('2025-08-10', hoje)).toBe('Venceu em 10/08/2025');
    expect(validadeNoCartao('data-torta', hoje)).toBe('Sem validade');
  });
});

describe('buscarDocumentos', () => {
  const docs = [
    { nome: 'CNH da Ana', tipoDocumento: 'CNH' },
    { nome: 'Certidão do casamento', tipoDocumento: 'Certidão de casamento' },
    { nome: 'Passaporte', tipoDocumento: 'Passaporte' },
  ];
  it('acha pelo começo da palavra, sem acento, no nome e no tipo', () => {
    expect(buscarDocumentos(docs, 'cert').map((d) => d.nome)).toEqual(['Certidão do casamento']);
    expect(buscarDocumentos(docs, 'certidao casam').map((d) => d.nome)).toEqual(['Certidão do casamento']);
    expect(buscarDocumentos(docs, 'ana').map((d) => d.nome)).toEqual(['CNH da Ana']);
  });
  it('campo vazio mostra todos; nada achado volta vazio', () => {
    expect(buscarDocumentos(docs, '  ')).toHaveLength(3);
    expect(buscarDocumentos(docs, 'xyz')).toEqual([]);
  });
});

