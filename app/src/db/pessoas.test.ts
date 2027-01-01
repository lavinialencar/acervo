// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => {
  const falso = require('./testFakeExpoSqlite');
  // Banco de quem já usava o app antes de 24/12/2026: as tabelas e as linhas de
  // antes, sem pessoa_id. Ligado só no teste da migração.
  return {
    openDatabaseAsync: async (nome: string) => {
      const banco = await falso.openDatabaseAsync(nome);
      if ((globalThis as { bancoAntigo?: string }).bancoAntigo) await banco.execAsync((globalThis as { bancoAntigo?: string }).bancoAntigo);
      return banco;
    },
  };
});
let mockContador = 0;
jest.mock('expo-crypto', () => ({ randomUUID: () => `uuid-${++mockContador}` }));

let db: typeof import('./index');
let docs: typeof import('./documentos');
let pessoas: typeof import('./pessoas');
let eventos: typeof import('../logic/marcarEvento');
let guias: typeof import('../data/guias');

function carregar() {
  jest.resetModules();
  db = require('./index');
  docs = require('./documentos');
  pessoas = require('./pessoas');
  eventos = require('../logic/marcarEvento');
  guias = require('../data/guias');
}

beforeEach(() => {
  mockContador = 0;
  delete (globalThis as { bancoAntigo?: string }).bancoAntigo;
  carregar();
});

describe('pessoas e pets', () => {
  it('gente e pet na mesma lista, "Eu" primeiro, com parentesco livre', async () => {
    await pessoas.salvarPessoa({ nome: 'Bia', perfil: 'outro', parentesco: ' sobrinha ' });
    await pessoas.salvarPessoa({ nome: 'Rex', perfil: 'pet', especie: 'Cachorro', parentesco: 'some' });
    await pessoas.salvarPessoa({ nome: 'Ana', perfil: 'titular' });
    const lista = await pessoas.listarPessoas();
    expect(lista.map((p) => p.nome)).toEqual(['Ana', 'Bia', 'Rex']);
    expect(lista[1].parentesco).toBe('sobrinha');
    expect(lista[2]).toMatchObject({ especie: 'Cachorro', parentesco: null });
  });

  it('a vez de cada perfil segue a ordem em que foi criado, e não a da lista', async () => {
    await pessoas.salvarPessoa({ nome: 'Rex', perfil: 'pet' });
    await new Promise((r) => setTimeout(r, 3));
    const ana = await pessoas.salvarPessoa({ nome: 'Ana', perfil: 'titular' });
    expect((await pessoas.listarPessoas()).map((p) => [p.nome, p.vez])).toEqual([['Ana', 1], ['Rex', 0]]);
    await pessoas.salvarPessoa({ id: ana, nome: 'Ana Maria' });
    expect((await pessoas.buscarPessoa(ana))?.vez).toBe(1);
  });

  it('apagar o perfil apaga a ficha de emergência dele, e só a dele', async () => {
    const bia = await pessoas.salvarPessoa({ nome: 'Bia', perfil: 'outro' });
    const caio = await pessoas.salvarPessoa({ nome: 'Caio', perfil: 'outro' });
    await db.salvarFichaDaPessoa(bia, { nome: 'Bia' });
    await db.salvarFichaDaPessoa(caio, { nome: 'Caio' });
    await pessoas.apagarPessoa(bia);
    expect(await db.lerFichaDaPessoa(bia)).toBeNull();
    expect(await db.lerFichaDaPessoa(caio)).not.toBeNull();
  });

  it('não tem limite de perfis', async () => {
    for (let i = 0; i < 30; i++) await pessoas.salvarPessoa({ nome: `Gato ${i}`, perfil: 'pet', especie: 'Gato' });
    expect(await pessoas.listarPessoas()).toHaveLength(30);
  });

  it('um "Eu" só; nome e data conferidos', async () => {
    const ana = await pessoas.salvarPessoa({ nome: 'Ana', perfil: 'titular' });
    await expect(pessoas.salvarPessoa({ nome: 'João', perfil: 'titular' })).rejects.toThrow('"Eu" já é Ana.');
    await expect(pessoas.salvarPessoa({ id: ana, nome: 'Ana Maria' })).resolves.toBe(ana);
    await expect(pessoas.salvarPessoa({ nome: ' ', perfil: 'filho' })).rejects.toThrow('Falta o nome.');
    await expect(pessoas.salvarPessoa({ nome: 'X', perfil: 'filho', nascimento: '10/03/2020' })).rejects.toThrow('Data inválida');
    const bia = await pessoas.salvarPessoa({ nome: 'Bia', perfil: 'filho', nascimento: '2020-05-02' });
    await expect(pessoas.registrarFalecimento(bia, '2019-01-01')).rejects.toThrow('antes do nascimento, 02/05/2020');
  });

  it('mudar um campo não apaga os outros', async () => {
    const id = await pessoas.salvarPessoa({ nome: 'Rex', perfil: 'pet', especie: 'Gato', nascimento: '2020-01-01' });
    await pessoas.marcarNaoTem(id, 'rg-animal', true);
    await pessoas.registrarFalecimento(id, '2026-11-01');
    await pessoas.salvarPessoa({ id, nome: 'Rex Filho' });
    expect(await pessoas.buscarPessoa(id)).toMatchObject({
      nome: 'Rex Filho', especie: 'Gato', nascimento: '2020-01-01', falecimento: '2026-11-01', naoTem: ['rg-animal'],
    });
    await pessoas.marcarNaoTem(id, 'rg-animal', false);
    expect((await pessoas.buscarPessoa(id))!.naoTem).toEqual([]);
  });

  it('a foto troca e sai, e não vira documento', async () => {
    const id = await pessoas.salvarPessoa({ nome: 'Rex', perfil: 'pet' });
    await pessoas.trocarFoto(id, { nome: 'a.jpg', mime: 'image/jpeg', bytes: new Uint8Array([1]) });
    await pessoas.trocarFoto(id, { nome: 'b.jpg', mime: 'image/jpeg', bytes: new Uint8Array([2, 3]) });
    const { fotoId } = (await pessoas.buscarPessoa(id))!;
    expect(Array.from((await docs.lerArquivo(fotoId!))!.bytes)).toEqual([2, 3]);
    expect(await docs.listarDocumentos()).toEqual([]);
    await pessoas.trocarFoto(id, null);
    expect((await pessoas.buscarPessoa(id))!.fotoId).toBeNull();
  });
});

describe('registrar falecimento', () => {
  it('cala os prazos daquela pessoa, sem apagar nada, e tirar o registro traz de volta', async () => {
    const rex = await pessoas.salvarPessoa({ nome: 'Rex', perfil: 'pet', especie: 'Cachorro' });
    const doc = await docs.salvarDocumento({ nome: 'Vacina', tipoDocumento: 'Carteira de vacinação', validade: '2027-05-01', donoId: rex });
    await docs.salvarDocumento({ nome: 'CNH', tipoDocumento: 'CNH', validade: '2027-06-01' });
    await db.gravarPassoFeito('filho', `vacinas:${rex}`, true, new Date(), rex);
    expect(await db.listarPendencias()).toHaveLength(2);

    await pessoas.registrarFalecimento(rex, '2026-12-20');
    expect((await db.listarPendencias()).map((p) => p.titulo)).toEqual(['Vence: CNH']);
    expect(await db.listarPendencias({ incluirConcluidas: true })).toHaveLength(1);
    expect(await db.listarPendencias({ incluirDeFalecidos: true })).toHaveLength(2);
    expect(await db.listarPendenciasParaSync()).toHaveLength(2);
    expect((await docs.buscarDocumento(doc))!.donoId).toBe(rex);
    expect(await db.listarPassosFeitos()).toHaveLength(0);
    expect(await db.listarPassosFeitos(undefined, { incluirDeFalecidos: true })).toHaveLength(1);

    // Guardar outro documento de quem morreu não traz aviso nenhum.
    await docs.salvarDocumento({ nome: 'RG', tipoDocumento: 'RG ou CIN', validade: '2027-07-01', donoId: rex });
    expect(await db.listarPendencias()).toHaveLength(1);

    await pessoas.registrarFalecimento(rex, null);
    expect(await db.listarPendencias()).toHaveLength(3);
  });

  it('os prazos de "Alguém morreu" são de quem ficou: continuam depois do registro', async () => {
    const pai = await pessoas.salvarPessoa({ nome: 'José', perfil: 'pai_mae' });
    const { donosDoGuia } = require('../logic/pessoas') as typeof import('../logic/pessoas');
    const guia = guias.getGuia('pensao-morte-inventario')!;
    expect(donosDoGuia(guia.id, await pessoas.listarPessoas())).toEqual([]);
    const quantos = await eventos.marcarEvento(guia, '2026-12-20');
    await pessoas.registrarFalecimento(pai, '2026-12-20');
    expect(quantos).toBeGreaterThan(0);
    expect(await db.listarPendencias()).toHaveLength(quantos);
  });
});

describe('apagar perfil', () => {
  it('deixa os documentos sem dono, com o aviso, e tira os prazos dos guias dela', async () => {
    const ana = await pessoas.salvarPessoa({ nome: 'Ana', perfil: 'filho' });
    const joao = await pessoas.salvarPessoa({ nome: 'João', perfil: 'filho' });
    const guia = guias.getGuia('cnh-vencida')!;
    await eventos.marcarEvento(guia, '2026-12-01', ana);
    await eventos.marcarEvento(guia, '2026-12-05', joao);
    const doc = await docs.salvarDocumento({ nome: 'RG', tipoDocumento: 'RG ou CIN', validade: '2030-01-01', donoId: ana });
    await pessoas.trocarFoto(ana, { nome: 'a.jpg', mime: 'image/jpeg', bytes: new Uint8Array([1]) });
    const { fotoId } = (await pessoas.buscarPessoa(ana))!;
    await db.gravarPassoFeito('filho', `vacinas:${ana}`, true, new Date(), ana);

    await pessoas.apagarPessoa(ana);

    expect((await pessoas.listarPessoas()).map((p) => p.nome)).toEqual(['João']);
    expect((await docs.buscarDocumento(doc))!.donoId).toBeNull();
    expect((await db.buscarPendencia(docs.idPendenciaDeValidade(doc)))!.pessoa_id).toBeNull();
    expect((await db.listarPendencias()).filter((p) => p.origem_guia_id).every((p) => p.pessoa_id === joao)).toBe(true);
    expect(await db.listarPassosFeitos('filho')).toEqual([]);
    expect(await docs.lerArquivo(fotoId!)).toBeNull();
  });

  it('"Apagar todos os dados" leva as pessoas e as fotos', async () => {
    const ana = await pessoas.salvarPessoa({ nome: 'Ana', perfil: 'titular' });
    await pessoas.trocarFoto(ana, { nome: 'a.jpg', mime: 'image/jpeg', bytes: new Uint8Array([1]) });
    await db.apagarTodosOsDados();
    expect(await pessoas.listarPessoas()).toEqual([]);
  });
});

describe('banco de quem já usava o app', () => {
  it('abre inteiro, com o prazo e o passo antigos sem dono, e aceita dono novo', async () => {
    (globalThis as { bancoAntigo?: string }).bancoAntigo = `
      CREATE TABLE nos (id TEXT PRIMARY KEY, tipo TEXT NOT NULL CHECK (tipo IN ('pessoa','item','documento','evento','regra','orgao')), dados TEXT NOT NULL, criado_em TEXT NOT NULL, atualizado_em TEXT NOT NULL);
      CREATE TABLE pendencias (id TEXT PRIMARY KEY, titulo TEXT NOT NULL, descricao TEXT, data_vencimento TEXT NOT NULL, tipo_prazo TEXT NOT NULL, origem_no_id TEXT REFERENCES nos (id) ON DELETE SET NULL, concluida_em TEXT, criado_em TEXT NOT NULL, atualizado_em TEXT NOT NULL, origem_guia_id TEXT);
      CREATE TABLE passos_feitos (guia_id TEXT NOT NULL, passo_id TEXT NOT NULL, feito_em TEXT, atualizado_em TEXT NOT NULL, PRIMARY KEY (guia_id, passo_id));
      INSERT INTO nos VALUES ('d1','documento','{"nome":"CNH","tipoDocumento":"CNH","validade":null,"observacao":null}','2026-12-01','2026-12-01');
      INSERT INTO pendencias VALUES ('guia:filho:x','Registro','fonte','2027-01-01T03:00:00.000Z','legal',NULL,NULL,'2026-12-01','2026-12-01','filho');
      INSERT INTO passos_feitos VALUES ('filho','vacinas','2026-12-02','2026-12-02');`;
    carregar();
    expect((await db.listarPendencias())[0]).toMatchObject({ titulo: 'Registro', pessoa_id: null });
    expect((await db.listarPassosFeitos('filho'))[0]).toMatchObject({ passo_id: 'vacinas', pessoa_id: null });
    expect((await docs.listarDocumentos())[0].nome).toBe('CNH');
    const ana = await pessoas.salvarPessoa({ nome: 'Ana', perfil: 'titular' });
    await eventos.marcarEvento(guias.getGuia('cnh-vencida')!, '2026-12-01', ana);
    expect((await db.listarPendencias()).some((p) => p.pessoa_id === ana)).toBe(true);
  });
});
