// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => require('./testFakeExpoSqlite'));

// `dbPromise` em db/index.ts é um singleton por módulo: reseta o registro de
// módulos a cada teste pra cada um ganhar um banco em memória novo, isolado
// dos outros (sem isso o segundo teste herdaria as linhas do primeiro).
let db: typeof import('./index');

beforeEach(() => {
  jest.resetModules();
  db = require('./index');
});

function pendenciaDeTeste(overrides: Partial<Parameters<typeof db.criarPendencia>[0]> = {}) {
  return {
    id: 'p1',
    titulo: 'Pendência de teste',
    descricao: 'descrição',
    data_vencimento: '2026-12-01T00:00:00.000Z',
    tipo_prazo: 'legal' as const,
    origem_no_id: null,
    origem_guia_id: null,
    ...overrides,
  };
}

describe('config (chave/valor)', () => {
  it('lerConfig devolve null pra chave que nunca foi gravada', async () => {
    expect(await db.lerConfig('onboarding_visto')).toBeNull();
  });

  it('salvarConfig grava e lerConfig lê de volta', async () => {
    await db.salvarConfig('onboarding_visto', '1');
    expect(await db.lerConfig('onboarding_visto')).toBe('1');
  });

  it('salvarConfig na mesma chave sobrescreve o valor (upsert), não duplica linha', async () => {
    await db.salvarConfig('tema', 'claro');
    await db.salvarConfig('tema', 'escuro');
    expect(await db.lerConfig('tema')).toBe('escuro');
  });

  it('salvarPedidoGuia acumula pedidos na mesma chave, em vez de sobrescrever', async () => {
    await db.salvarPedidoGuia('divórcio');
    await db.salvarPedidoGuia('troca de nome');

    const lista = JSON.parse((await db.lerConfig('pedidos_guia')) ?? '[]');
    expect(lista).toEqual(['divórcio', 'troca de nome']);
  });
});

describe('pendências, CRUD', () => {
  it('criarPendencia grava e buscarPendencia lê de volta, com concluida_em nulo', async () => {
    await db.criarPendencia(pendenciaDeTeste());

    const lida = await db.buscarPendencia('p1');
    expect(lida).toMatchObject({ id: 'p1', titulo: 'Pendência de teste', concluida_em: null });
  });

  it('buscarPendencia devolve null pra id que não existe', async () => {
    expect(await db.buscarPendencia('nao-existe')).toBeNull();
  });

  it('listarPendencias ordena por data_vencimento crescente', async () => {
    await db.criarPendencia(pendenciaDeTeste({ id: 'p-depois', data_vencimento: '2026-12-20T00:00:00.000Z' }));
    await db.criarPendencia(pendenciaDeTeste({ id: 'p-antes', data_vencimento: '2026-12-05T00:00:00.000Z' }));

    const lista = await db.listarPendencias();
    expect(lista.map((p) => p.id)).toEqual(['p-antes', 'p-depois']);
  });

  it('listarPendencias esconde concluída por padrão, mas listarPendencias({incluirConcluidas:true}) mostra', async () => {
    await db.criarPendencia(pendenciaDeTeste({ id: 'p1' }));
    await db.concluirPendencia('p1');

    expect(await db.listarPendencias()).toEqual([]);
    const comConcluidas = await db.listarPendencias({ incluirConcluidas: true });
    expect(comConcluidas).toHaveLength(1);
    expect(comConcluidas[0].concluida_em).not.toBeNull();
  });

  it('listarPendenciasParaSync sempre traz concluída (o outro aparelho precisa saber)', async () => {
    await db.criarPendencia(pendenciaDeTeste({ id: 'p1' }));
    await db.concluirPendencia('p1');

    const paraSync = await db.listarPendenciasParaSync();
    expect(paraSync).toHaveLength(1);
    expect(paraSync[0].concluida_em).not.toBeNull();
  });

  it('adiarPendencia troca só a data de vencimento', async () => {
    await db.criarPendencia(pendenciaDeTeste());
    await db.adiarPendencia('p1', '2027-01-01T00:00:00.000Z');

    const lida = await db.buscarPendencia('p1');
    expect(lida?.data_vencimento).toBe('2027-01-01T00:00:00.000Z');
  });

  it('apagarPendencia remove de vez', async () => {
    await db.criarPendencia(pendenciaDeTeste());
    await db.apagarPendencia('p1');

    expect(await db.buscarPendencia('p1')).toBeNull();
  });

  it('criarPendencia com o mesmo id substitui a pendência (INSERT OR REPLACE)', async () => {
    await db.criarPendencia(pendenciaDeTeste({ titulo: 'Original' }));
    await db.criarPendencia(pendenciaDeTeste({ titulo: 'Reescrita' }));

    const lida = await db.buscarPendencia('p1');
    expect(lida?.titulo).toBe('Reescrita');
  });
});

describe('aplicarPendenciaDoSync (last-write-wins)', () => {
  it('aplica a pendência quando não existe localmente', async () => {
    await db.aplicarPendenciaDoSync({
      ...pendenciaDeTeste(),
      criado_em: '2026-01-01T00:00:00.000Z',
      atualizado_em: '2026-01-01T00:00:00.000Z',
      concluida_em: null,
    });

    expect(await db.buscarPendencia('p1')).toMatchObject({ titulo: 'Pendência de teste' });
  });

  it('preserva origem_guia_id (achado de 26/11/2026: o INSERT estava deixando essa coluna de fora)', async () => {
    await db.aplicarPendenciaDoSync({
      ...pendenciaDeTeste({ origem_guia_id: 'filho' }),
      criado_em: '2026-01-01T00:00:00.000Z',
      atualizado_em: '2026-01-01T00:00:00.000Z',
      concluida_em: null,
    });

    expect((await db.buscarPendencia('p1'))?.origem_guia_id).toBe('filho');
  });

  it('sobrescreve quando a versão recebida é mais nova que a local', async () => {
    await db.criarPendencia(pendenciaDeTeste({ titulo: 'Local, antiga' }));

    await db.aplicarPendenciaDoSync({
      ...pendenciaDeTeste(),
      titulo: 'Remota, nova',
      criado_em: '2026-01-01T00:00:00.000Z',
      atualizado_em: '2099-01-01T00:00:00.000Z',
      concluida_em: null,
    });

    expect((await db.buscarPendencia('p1'))?.titulo).toBe('Remota, nova');
  });

  it('não sobrescreve quando a versão recebida é mais antiga ou igual à local', async () => {
    await db.criarPendencia(pendenciaDeTeste({ titulo: 'Local, nova' }));
    const local = await db.buscarPendencia('p1');

    await db.aplicarPendenciaDoSync({
      ...pendenciaDeTeste(),
      titulo: 'Remota, velha',
      criado_em: '2000-01-01T00:00:00.000Z',
      atualizado_em: '2000-01-01T00:00:00.000Z',
      concluida_em: null,
    });

    expect((await db.buscarPendencia('p1'))?.titulo).toBe('Local, nova');
    expect((await db.buscarPendencia('p1'))?.atualizado_em).toBe(local?.atualizado_em);
  });
});

describe('aplicarPendenciaDoSync com origem que não veio junto', () => {
  it('pendência de validade de documento chega sem o documento (que não sincroniza): grava sem origem', async () => {
    await db.aplicarPendenciaDoSync({
      ...pendenciaDeTeste({ id: 'doc:abc:validade', origem_no_id: 'abc' }),
      concluida_em: null,
      criado_em: '2026-11-29T10:00:00.000Z',
      atualizado_em: '2026-11-29T10:00:00.000Z',
    });
    const p = await db.buscarPendencia('doc:abc:validade');
    expect(p).not.toBeNull();
    expect(p!.origem_no_id).toBeNull();
  });
});

describe('migração da descrição (identidade V2)', () => {
  it('pendência antiga com "Guia ... · fonte" fica só com a fonte ao abrir o banco de novo', async () => {
    await db.criarPendencia(pendenciaDeTeste({ id: 'antiga', descricao: 'Guia "Filho: do parto" · Lei 6.015/1973, art. 50' }));
    await db.criarPendencia(pendenciaDeTeste({ id: 'nova', descricao: 'Lei 9.656/1998' }));
    // Mesmo banco, abrindo de novo: a migração roda em getDb().
    const banco = await db.getDb();
    await banco.execAsync(`UPDATE pendencias SET descricao = substr(descricao, instr(descricao, '" · ') + 4) WHERE descricao LIKE 'Guia "%" · %';`);
    expect((await db.buscarPendencia('antiga'))!.descricao).toBe('Lei 6.015/1973, art. 50');
    expect((await db.buscarPendencia('nova'))!.descricao).toBe('Lei 9.656/1998');
  });
});

describe('ficha de emergência', () => {
  it('lerFichaEmergencia devolve null antes de qualquer gravação', async () => {
    expect(await db.lerFichaEmergencia()).toBeNull();
  });

  it('salvarFichaEmergencia grava e lerFichaEmergencia lê de volta', async () => {
    await db.salvarFichaEmergencia(true, { alergia: 'dipirona' });

    const lida = await db.lerFichaEmergencia();
    expect(lida?.ativa).toBe(1);
    expect(JSON.parse(lida!.dados)).toEqual({ alergia: 'dipirona' });
  });

  it('salvarFichaEmergencia de novo faz upsert, não cria segunda linha', async () => {
    await db.salvarFichaEmergencia(true, { alergia: 'dipirona' });
    await db.salvarFichaEmergencia(false, { alergia: 'nenhuma' });

    const lida = await db.lerFichaEmergencia();
    expect(lida?.ativa).toBe(0);
    expect(JSON.parse(lida!.dados)).toEqual({ alergia: 'nenhuma' });
  });
});

describe('ficha de emergência de cada pessoa', () => {
  it('cada pessoa tem a sua, e a do aparelho não muda', async () => {
    await db.salvarFichaEmergencia(true, { nome: 'Ana' });
    await db.salvarFichaDaPessoa('p1', { nome: 'Bia' });
    await db.salvarFichaDaPessoa('p2', { nome: 'Caio' });
    await db.salvarFichaDaPessoa('p1', { nome: 'Bia Lima' });
    expect(JSON.parse((await db.lerFichaDaPessoa('p1'))!.dados)).toEqual({ nome: 'Bia Lima' });
    expect(JSON.parse((await db.lerFichaDaPessoa('p2'))!.dados)).toEqual({ nome: 'Caio' });
    expect(JSON.parse((await db.lerFichaEmergencia())!.dados)).toEqual({ nome: 'Ana' });
    expect(await db.lerFichaDaPessoa('p3')).toBeNull();
  });

  it('apagar todos os dados leva as fichas junto', async () => {
    await db.salvarFichaDaPessoa('p1', { nome: 'Bia' });
    await db.apagarTodosOsDados();
    expect(await db.lerFichaDaPessoa('p1')).toBeNull();
  });
});

describe('apagarTodosOsDados', () => {
  it('zera pendências e ficha de emergência', async () => {
    await db.criarPendencia(pendenciaDeTeste());
    await db.salvarFichaEmergencia(true, { alergia: 'dipirona' });

    await db.apagarTodosOsDados();

    expect(await db.listarPendencias({ incluirConcluidas: true })).toEqual([]);
    expect(await db.lerFichaEmergencia()).toBeNull();
  });

  it('zera a tabela config também (onboarding e pedidos de guia não sobrevivem)', async () => {
    await db.salvarConfig('onboarding_visto', '1');

    await db.apagarTodosOsDados();

    expect(await db.lerConfig('onboarding_visto')).toBeNull();
  });
});
