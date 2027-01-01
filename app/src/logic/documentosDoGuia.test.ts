// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { guias } from '../data/guias';
import { TIPOS_DOCUMENTO } from '../db/documentos';
import { corDoGuia } from './cores';
import { documentosDoGuia, PROCURADOS, textoDosProcurados } from './documentosDoGuia';

jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));
jest.mock('expo-crypto', () => ({ randomUUID: () => 'x' }));

const HOJE = new Date(2027, 0, 1, 10);
const mudanca = guias.find((g) => g.id === 'mudanca-endereco')!;
const EU = { id: 'eu', perfil: 'titular' };
const BIA = { id: 'bia', perfil: 'filho' };
const doc = (tipoDocumento: string, donoId: string | null = null, validade: string | null = null) => ({ id: `${tipoDocumento}-${donoId}`, tipoDocumento, donoId, validade });

describe('a lista escrita à mão', () => {
  it('só fala de item que existe no guia, com tipo que existe no app', () => {
    for (const [id, itens] of Object.entries(PROCURADOS)) {
      const guia = guias.find((g) => g.id === id);
      expect(guia).toBeDefined();
      for (const [nome, { tipos }] of Object.entries(itens)) {
        expect(guia!.documentosProcurados).toContain(nome);
        for (const t of tipos) expect(TIPOS_DOCUMENTO).toContain(t);
      }
    }
  });

  it('nunca entra item condicional, de outra pessoa ou com dois documentos', () => {
    const nomes = Object.values(PROCURADOS).flatMap((i) => Object.keys(i));
    expect(nomes.filter((n) => /\bse (você|houver|tiver|for|o|a)\b|de cada|dos (dois|pais|filhos)|RG e CPF|identidade e CPF/i.test(n))).toEqual([]);
  });

  it('todo item de todo guia aparece uma vez, conferido ou na lista comum', () => {
    for (const guia of guias) {
      const { itens, outros } = documentosDoGuia(guia, [], null, [], HOJE);
      expect([...itens.map((i) => i.nome), ...outros].sort()).toEqual([...guia.documentosProcurados].sort());
      if (corDoGuia(guia.id) === 'blocoCinza') expect(itens).toEqual([]);
    }
  });
});

describe('documentosDoGuia', () => {
  it('diz o que tem, o que vence e o que falta', () => {
    const docs = [doc('CNH', 'eu', '2027-01-22'), doc('Documento do carro (CRLV)', 'eu'), doc('Título de eleitor')];
    const { itens, outros } = documentosDoGuia(mudanca, docs, null, [EU, BIA], HOJE);
    expect(itens.map((i) => [i.nome, i.situacao])).toEqual([
      ['Comprovante de residência novo', 'falta guardar'],
      ['CRLV atualizado', 'guardado, confira se é o atual'],
      ['CNH', 'guardado, vence em 21 dias'],
      ['Título de eleitor', 'guardado'],
    ]);
    expect(outros).toEqual([]);
  });

  it('não conta o documento de outra pessoa', () => {
    const conta = (docs: ReturnType<typeof doc>[], dono: string | null) => documentosDoGuia(mudanca, docs, dono, [EU, BIA], HOJE).itens.filter((i) => i.documento).length;
    expect(conta([doc('CNH', 'bia')], null)).toBe(0);
    expect(conta([doc('CNH', 'eu')], 'bia')).toBe(0);
    expect(conta([doc('CNH', 'bia')], 'bia')).toBe(1);
    expect(conta([doc('CNH')], 'bia')).toBe(1);
    expect(conta([doc('CNH', 'apagado')], null)).toBe(1);
  });

  it('com mais de um que serve, diz qual, e fica com o que vale mais', () => {
    const guia = guias.find((g) => g.id === 'aposentadoria')!;
    const { itens } = documentosDoGuia(guia, [doc('CNH', null, '2026-02-01'), doc('RG ou CIN')], null, [], HOJE);
    expect(itens[0].situacao).toBe('RG ou CIN guardado');
  });
});

it('conta em palavras', () => {
  expect(textoDosProcurados(3, 4)).toBe('Você já tem 3 dos 4 no Acervo.');
  expect(textoDosProcurados(4, 4)).toBe('Você já tem os 4 no Acervo.');
  expect(textoDosProcurados(0, 2)).toBe('Nenhum dos 2 está no Acervo ainda.');
  expect(textoDosProcurados(0, 1)).toBe('Este ainda não está no Acervo.');
});
