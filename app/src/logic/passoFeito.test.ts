// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));

import type { Guia, PassoGuia } from '../types/modelo';

const passo = (id: string, comPrazo: boolean): PassoGuia => ({
  id,
  titulo: id,
  tipoPrazo: comPrazo ? 'legal' : 'sem_prazo',
  descricao: 'd',
  fonte: 'f',
  consultadoEm: '2026-01-01',
  ...(comPrazo ? { prazoDiasAPartirDoEvento: 15 } : {}),
});

const guia: Guia = {
  id: 'filho',
  evento: 'filho',
  titulo: 'Filho',
  resumo: 'r',
  passos: [passo('licenca', false), passo('registro', true), passo('plano', true), passo('vacina', false)],
  documentosProcurados: [],
  naoVerificado: [],
};

let mod: typeof import('./passoFeito');
let db: typeof import('../db');

beforeEach(() => {
  jest.resetModules();
  db = require('../db');
  mod = require('./passoFeito');
});

describe('estado de cada passo (regra pura)', () => {
  it('passo com prazo usa a pendência; sem prazo usa a tabela; sem pendência é "sem-evento"', () => {
    const estados = mod.estadosDoGuia(
      guia,
      [
        { id: 'guia:filho:registro', concluida_em: '2026-11-25T10:00:00.000Z' },
        { id: 'guia:filho:plano', concluida_em: null },
      ],
      [
        { passo_id: 'licenca', feito_em: '2026-11-21T10:00:00.000Z' },
        { passo_id: 'vacina', feito_em: null },
      ]
    );
    expect(Object.fromEntries(estados)).toEqual({ licenca: 'feito', registro: 'feito', plano: 'aberto', vacina: 'aberto' });
    expect(mod.progresso(estados)).toEqual({ feitos: 2, total: 4 });
    expect(mod.estadosDoGuia(guia, [], []).get('registro')).toBe('sem-evento');
  });

  it('passo que saiu do guia sai da conta, sem erro', () => {
    const estados = mod.estadosDoGuia(guia, [{ id: 'guia:filho:passo-que-sumiu', concluida_em: 'x' }], [
      { passo_id: 'outro-que-sumiu', feito_em: '2026-11-21T10:00:00.000Z' },
    ]);
    expect(mod.progresso(estados)).toEqual({ feitos: 0, total: 4 });
  });

  it('o id da pendência do passo é guia:<guia>:<passo>', () => {
    expect(mod.idPendenciaDoPasso('filho', 'registro')).toBe('guia:filho:registro');
  });
});

describe('marcar e desmarcar, no banco de verdade', () => {
  it('passo sem prazo vai pra tabela e desmarca guardando a hora', async () => {
    expect(await mod.marcarPassoFeito(guia, guia.passos[0], true)).toBe(true);
    expect(mod.progresso(await mod.lerEstadosDoGuia(guia)).feitos).toBe(1);
    expect(await mod.marcarPassoFeito(guia, guia.passos[0], false)).toBe(true);
    const linhas = await db.listarPassosFeitos('filho');
    expect(linhas).toHaveLength(1);
    expect(linhas[0].feito_em).toBeNull();
    expect(mod.progresso(await mod.lerEstadosDoGuia(guia)).feitos).toBe(0);
  });

  it('passo com prazo conclui e reabre a pendência, e nunca grava na tabela', async () => {
    await db.criarPendencia({
      id: 'guia:filho:registro',
      titulo: 'Registro',
      descricao: 'f',
      data_vencimento: '2026-12-04T12:00:00.000Z',
      tipo_prazo: 'legal',
      origem_no_id: null,
      origem_guia_id: 'filho',
    });
    expect(await mod.marcarPassoFeito(guia, guia.passos[1], true)).toBe(true);
    expect((await db.buscarPendencia('guia:filho:registro'))?.concluida_em).not.toBeNull();
    expect((await mod.lerEstadosDoGuia(guia)).get('registro')).toBe('feito');
    expect(await mod.marcarPassoFeito(guia, guia.passos[1], false)).toBe(true);
    expect((await db.buscarPendencia('guia:filho:registro'))?.concluida_em).toBeNull();
    expect(await db.listarPassosFeitos('filho')).toEqual([]);
  });

  it('passo com prazo sem o evento marcado não tem o que marcar', async () => {
    expect(await mod.marcarPassoFeito(guia, guia.passos[2], true)).toBe(false);
    expect(await db.listarPassosFeitos('filho')).toEqual([]);
  });

  it('vindo de fora, só grava o que for mais novo', async () => {
    await db.gravarPassoFeito('filho', 'licenca', true, new Date('2026-11-21T10:00:00.000Z'));
    expect(await db.aplicarPassoFeitoDeFora({ guia_id: 'filho', passo_id: 'licenca', feito_em: null, atualizado_em: '2026-11-20T10:00:00.000Z' })).toBe(false);
    expect(await db.aplicarPassoFeitoDeFora({ guia_id: 'filho', passo_id: 'licenca', feito_em: null, atualizado_em: '2026-11-22T10:00:00.000Z' })).toBe(true);
    expect((await db.listarPassosFeitos('filho'))[0].feito_em).toBeNull();
  });

  it('apagar todos os dados limpa os passos feitos', async () => {
    await db.gravarPassoFeito('filho', 'licenca', true);
    await db.apagarTodosOsDados();
    expect(await db.listarPassosFeitos()).toEqual([]);
  });
});
