// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));
jest.mock('expo-crypto', () => ({ randomUUID: () => 'x' }));

import { guias } from '../data/guias';
import { TIPOS_DOCUMENTO } from '../db/documentos';
import { DESENHOS } from '../components/desenhosGerados';
import type { Guia, PassoGuia } from '../types/modelo';
import {
  apoioDoCartao,
  buscarPrazos,
  desenhoDaPendencia,
  desenhoDoGuia,
  desenhoDoTipo,
  documentosPorFamilia,
  ehValidadeDeDocumento,
  guiasAbertos,
  nomesDaFamilia,
  resumoDaPasta,
  resumoDoAcervo,
  textoFeitos,
  tipoNoQuadro,
  tituloNaLinha,
} from './acervo';

const hoje = new Date(2026, 11, 17, 10, 0); // quinta, 17/12/2026

const passo = (id: string, comPrazo: boolean): PassoGuia => ({
  id,
  titulo: id,
  tipoPrazo: comPrazo ? 'legal' : 'sem_prazo',
  descricao: '',
  fonte: 'Lei 1/2000',
  consultadoEm: '2026-12-01',
  ...(comPrazo ? { prazoDiasAPartirDoEvento: 15 } : {}),
});
const guia = (id: string, titulo: string, passos: PassoGuia[]): Guia => ({
  id,
  evento: id,
  titulo,
  resumo: '',
  passos,
  documentosProcurados: [],
  naoVerificado: [],
});

describe('desenho de cada guia e de cada prazo', () => {
  it('todo guia do app tem um desenho que existe', () => {
    for (const g of guias) expect(DESENHOS[desenhoDoGuia(g.id)]).toBeDefined();
  });

  it('os guias da grade do + usam o desenho de lá', () => {
    expect(desenhoDoGuia('filho')).toBe('sapatinho');
    expect(desenhoDoGuia('mudanca-endereco')).toBe('casa');
    expect(desenhoDoGuia('multa')).toBe('carro');
  });

  it('guia fora da grade vai pelo tema, e o resto fica com o documento', () => {
    expect(desenhoDoGuia('cnh-vencida')).toBe('volante');
    expect(desenhoDoGuia('fgts')).toBe('cofrinho');
    expect(desenhoDoGuia('passaporte')).toBe('identidade');
    expect(desenhoDoGuia('guia-que-nao-existe')).toBe('documento');
    expect(desenhoDoGuia(null)).toBe('documento');
  });

  it('validade de documento: carro no de trânsito, documento nos outros', () => {
    const tipos: Record<string, string> = { cnh: 'CNH', rg: 'RG ou CIN' };
    const tipo = (id: string) => tipos[id];
    expect(desenhoDaPendencia({ id: 'doc:cnh:validade', origem_no_id: 'cnh', origem_guia_id: null }, tipo)).toBe('carro');
    expect(desenhoDaPendencia({ id: 'doc:rg:validade', origem_no_id: 'rg', origem_guia_id: null }, tipo)).toBe('documento');
    expect(desenhoDaPendencia({ id: 'guia:filho:registro', origem_no_id: null, origem_guia_id: 'filho' })).toBe('sapatinho');
    expect(desenhoDaPendencia({ id: 'vac:1:proxima', origem_no_id: null, origem_guia_id: null })).toBe('documento');
    expect(desenhoDaPendencia({ id: 'solta', origem_no_id: null, origem_guia_id: null })).toBe('calendario');
  });
});

describe('linha da validade de documento', () => {
  it('reconhece a pendência de validade pelo id', () => {
    expect(ehValidadeDeDocumento({ id: 'doc:abc:validade' })).toBe(true);
    expect(ehValidadeDeDocumento({ id: 'guia:filho:registro' })).toBe(false);
  });

  it('"Vence: CNH da Ana" vira "CNH da Ana vence"; o resto fica igual', () => {
    expect(tituloNaLinha({ id: 'doc:abc:validade', titulo: 'Vence: CNH da Ana' })).toBe('CNH da Ana vence');
    expect(tituloNaLinha({ id: 'guia:filho:registro', titulo: 'Vence: outra coisa' })).toBe('Vence: outra coisa');
  });
});

describe('Seus guias', () => {
  const bebe = guia('filho', 'Bebê nasceu', [passo('registro', true), passo('plano', true), passo('dnv', false)]);
  const casa = guia('mudanca-endereco', 'Mudança', [passo('a', false), passo('b', false)]);
  const parado = guia('fgts', 'FGTS', [passo('x', false)]);

  it('só entra guia em que a pessoa mexeu e que ainda tem passo por fazer', () => {
    const pend = [
      { id: 'guia:filho:registro', concluida_em: null, origem_guia_id: 'filho', data_vencimento: '2027-01-01T03:00:00.000Z' },
      { id: 'guia:filho:plano', concluida_em: '2026-12-10', origem_guia_id: 'filho', data_vencimento: '2027-01-16T03:00:00.000Z' },
    ];
    const feitos = [{ guia_id: 'mudanca-endereco', passo_id: 'a', feito_em: '2026-12-01' }];
    const lista = guiasAbertos([parado, casa, bebe], pend, feitos);
    expect(lista.map((g) => [g.guia.id, g.feitos, g.total])).toEqual([
      ['filho', 1, 3],
      ['mudanca-endereco', 1, 2],
    ]);
    expect(lista[0].nome).toBe('Bebê nasceu');
  });

  it('guia com tudo feito sai da lista', () => {
    const feitos = [
      { guia_id: 'mudanca-endereco', passo_id: 'a', feito_em: '2026-12-01' },
      { guia_id: 'mudanca-endereco', passo_id: 'b', feito_em: '2026-12-02' },
    ];
    expect(guiasAbertos([casa], [], feitos)).toEqual([]);
  });

  it('passo desmarcado não conta como mexido', () => {
    expect(guiasAbertos([casa], [], [{ guia_id: 'mudanca-endereco', passo_id: 'a', feito_em: null }])).toEqual([]);
  });

  it('o mesmo texto do topo do guia', () => {
    expect(textoFeitos(0, 8)).toBe('0 de 8 feitos');
    expect(textoFeitos(1, 3)).toBe('1 de 3 feitos');
    expect(textoFeitos(2, 6)).toBe('2 de 6 feitos');
  });
});

describe('blocos da aba Acervo', () => {
  it('conta documentos, prazos da lei abertos, guias abertos e o que vence em 30 dias', () => {
    const docs = [{ validade: '2027-01-10' }, { validade: '2031-03-02' }, { validade: null }, { validade: '2026-12-01' }];
    const pend = [{ tipo_prazo: 'legal' as const }, { tipo_prazo: 'pratica' as const }, { tipo_prazo: 'legal' as const }];
    expect(resumoDoAcervo(docs, pend, 2, hoje)).toEqual({ documentos: 4, prazosDaLei: 2, guiasAbertos: 2, venceEmBreve: 1 });
  });
});

describe('documentos por tipo', () => {
  it('só famílias com documento, na ordem da carteira', () => {
    const docs = [
      { nome: 'Passaporte', tipoDocumento: 'Passaporte' },
      { nome: 'CNH da Ana', tipoDocumento: 'CNH' },
      { nome: 'RG da Ana', tipoDocumento: 'RG ou CIN' },
      { nome: 'Recibo', tipoDocumento: null },
    ];
    expect(documentosPorFamilia(docs).map((g) => [g.familia, g.documentos.length])).toEqual([
      ['identidade', 1],
      ['transito', 1],
      ['viagem', 1],
      ['outros', 1],
    ]);
  });

  it('nomes da família: até 2 por extenso, depois "e mais"', () => {
    expect(nomesDaFamilia(['RG da Ana'])).toBe('RG da Ana');
    expect(nomesDaFamilia(['RG da Ana', 'CPF'])).toBe('RG da Ana e CPF');
    expect(nomesDaFamilia(['RG da Ana', 'CPF', 'Título', 'RG do Léo'])).toBe('RG da Ana, CPF e mais 2');
  });
});

describe('busca do Acervo nos prazos', () => {
  const pend = [
    { id: 'guia:filho:registro', titulo: 'Registro de nascimento', descricao: 'Lei 6.015/1973' },
    { id: 'doc:cnh:validade', titulo: 'Vence: CNH da Ana', descricao: null },
  ];
  it('acha pelo começo da palavra, sem acento, no título e na fonte', () => {
    expect(buscarPrazos(pend, 'nasc').map((p) => p.id)).toEqual(['guia:filho:registro']);
    expect(buscarPrazos(pend, '6.015').map((p) => p.id)).toEqual(['guia:filho:registro']);
    expect(buscarPrazos(pend, 'cnh ana').map((p) => p.id)).toEqual(['doc:cnh:validade']);
    expect(buscarPrazos(pend, '  ')).toEqual([]);
  });
});

describe('a pasta de documentos', () => {
  const doc = (nome: string, validade: string | null = null, donoId: string | null = null) => ({ nome, validade, donoId });

  it('o que vence em 30 dias ou já venceu vem na frente, com a data', () => {
    expect(resumoDaPasta([doc('CNH', '2027-01-07'), doc('Documento do carro (CRLV)')], hoje)).toBe('CNH vence em 21 dias, Documento do carro');
    expect(resumoDaPasta([doc('CNH', '2026-11-20'), doc('A'), doc('B')], hoje)).toBe('CNH venceu em 20/11 e mais 2');
  });

  it('sem nada perto de vencer, só os nomes', () => {
    expect(resumoDaPasta([doc('RG ou CIN', '2035-01-01'), doc('Título de eleitor')], hoje)).toBe('RG ou CIN e Título de eleitor');
  });

  it('com um só, ele e a validade; sem validade, só ele', () => {
    expect(resumoDaPasta([doc('Passaporte', '2031-03-14')], hoje)).toBe('Passaporte, até 14/03/2031');
    expect(resumoDaPasta([doc('Certidão de nascimento')], hoje)).toBe('Certidão de nascimento');
  });

  it('documento de quem morreu não avisa que vence', () => {
    const morreu = (d: { donoId?: string | null }) => d.donoId === 'x';
    expect(resumoDaPasta([doc('CNH', '2027-01-07', 'x')], hoje, morreu)).toBe('CNH');
    expect(resumoDaPasta([doc('CNH', '2027-01-07', 'x'), doc('CRLV')], hoje, morreu)).toBe('CNH e CRLV');
  });

  it('todo tipo de documento tem um desenho que existe', () => {
    for (const tipo of [...TIPOS_DOCUMENTO, null, 'Outro']) expect(DESENHOS[desenhoDoTipo(tipo)]).toBeDefined();
  });
  it('no cartão, o dono; o tipo só quando o nome não diz qual documento é', () => {
    expect(apoioDoCartao('CNH', 'CNH', 'Ana Lima')).toBe('Ana Lima');
    expect(apoioDoCartao('RG da Ana', 'RG ou CIN', 'Ana Lima')).toBe('Ana Lima');
    expect(apoioDoCartao('Documento do carro (CRLV)', 'Documento do carro (CRLV)', 'Ana Lima')).toBe('Ana Lima');
    expect(apoioDoCartao('Certidão da Bia', 'Certidão de nascimento', 'Bia')).toBe('Bia, certidão de nascimento');
    expect(apoioDoCartao('Carteira azul', 'CNH', 'Ana Lima')).toBe('Ana Lima, CNH');
    expect(apoioDoCartao('Garantia da geladeira', 'Outro', 'Da família')).toBe('Da família');
    expect(apoioDoCartao('Papel antigo', null, 'Da família')).toBe('Da família');
  });
  it('no quadro o tipo vai curto, e nenhum fica igual a outro', () => {
    expect(tipoNoQuadro('Documento do carro (CRLV)')).toBe('Documento do\u00a0carro');
    expect(tipoNoQuadro('Carteirinha do plano de saúde')).toBe('Carteirinha do\u00a0plano');
    expect(tipoNoQuadro('Certidão de nascimento')).toBe('Certidão de\u00a0nascimento');
    expect(tipoNoQuadro('RG ou CIN')).toBe('RG ou CIN');
    expect(new Set(TIPOS_DOCUMENTO.map(tipoNoQuadro)).size).toBe(TIPOS_DOCUMENTO.length);
  });
});
