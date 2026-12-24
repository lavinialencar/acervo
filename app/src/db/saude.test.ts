// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => {
  const falso = require('./testFakeExpoSqlite');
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
let saude: typeof import('./saude');

function carregar() {
  jest.resetModules();
  db = require('./index');
  docs = require('./documentos');
  pessoas = require('./pessoas');
  saude = require('./saude');
}
beforeEach(() => {
  mockContador = 0;
  delete (globalThis as { bancoAntigo?: string }).bancoAntigo;
  carregar();
});

// Gente e bicho inventados.
const hoje = new Date(2026, 11, 24);
const rex = () => pessoas.salvarPessoa({ nome: 'Rex', perfil: 'pet', especie: 'Cachorro' });
const dose = (pessoaId: string, resto: object = {}) =>
  saude.salvarRegistro({ pessoaId, tipo: 'vacina', nome: 'Antirrábica', data: '2026-01-10', ...resto }, hoje);

describe('registros de saúde', () => {
  it('guarda só o que é do tipo, e o que não faz sentido junto sai', async () => {
    const ana = await pessoas.salvarPessoa({ nome: 'Ana', perfil: 'titular' });
    const { id } = await saude.salvarRegistro({
      pessoaId: ana, tipo: 'remedio', nome: ' Remédio X ', data: '2024-05', toma: 'toma', fim: '2025', parouPorque: 'acabou', lote: 'ABC', continuo: true,
    });
    expect(await saude.buscarRegistro(id)).toMatchObject({ nome: 'Remédio X', data: '2024-05', toma: 'toma', fim: null, parouPorque: null, lote: null, continuo: true });
  });

  it('mudar um campo não apaga os outros, e o arquivado só aparece quando se pede', async () => {
    const ana = await pessoas.salvarPessoa({ nome: 'Ana', perfil: 'titular' });
    const { id } = await saude.salvarRegistro({ pessoaId: ana, tipo: 'cirurgia', nome: 'Apêndice', data: '2009', local: 'Hospital Tal' });
    await saude.salvarRegistro({ id, pessoaId: ana, tipo: 'cirurgia', quem: 'Dra. Bia' });
    expect(await saude.buscarRegistro(id)).toMatchObject({ nome: 'Apêndice', data: '2009', local: 'Hospital Tal', quem: 'Dra. Bia' });
    await saude.arquivarRegistro(id, true);
    expect(await saude.listarSaude(ana)).toEqual([]);
    expect(await saude.listarSaude(ana, { comArquivados: true })).toHaveLength(1);
    expect(await saude.contarSaude()).toBe(1);
    await saude.arquivarRegistro(id, false);
    expect(await saude.listarSaude(ana)).toHaveLength(1);
  });

  it('recusa sem nome, data que não existe e datas trocadas', async () => {
    const ana = await pessoas.salvarPessoa({ nome: 'Ana', perfil: 'titular' });
    await expect(saude.salvarRegistro({ pessoaId: ana, tipo: 'alergia', nome: ' ' })).rejects.toThrow('Falta o nome.');
    await expect(saude.salvarRegistro({ pessoaId: ana, tipo: 'alergia', nome: 'Pó', data: '2009-13' })).rejects.toThrow('Data inválida');
    await expect(
      saude.salvarRegistro({ pessoaId: ana, tipo: 'remedio', nome: 'X', data: '2024', toma: 'parou', fim: '2023-05' })
    ).rejects.toThrow('parou antes de começar');
    await expect(dose(ana, { proxima: '2025-01-10' })).rejects.toThrow('a próxima é antes desta dose');
    await expect(dose(ana, { proxima: '2027' })).rejects.toThrow('Próxima data inválida');
  });
});

describe('aviso da próxima dose', () => {
  it('só com a data que a pessoa escreveu, sem o nome da vacina no que é guardado', async () => {
    const id = await rex();
    await dose(id);
    expect(await db.listarPendencias()).toEqual([]);
    await dose(id, { nome: 'Gripe canina', proxima: '2027-01-10' });
    const [p] = await db.listarPendencias();
    expect(p).toMatchObject({ titulo: 'Próxima dose anotada', descricao: 'Data escrita na carteira', pessoa_id: id, origem_no_id: null, tipo_prazo: 'pratica' });
    expect(new Date(p.data_vencimento).toLocaleDateString('pt-BR')).toBe('10/01/2027');
    expect(JSON.stringify(p)).not.toMatch(/gripe/i);
    expect((await saude.comNomeDaDose([p]))[0].titulo).toBe('Próxima dose: Gripe canina');
  });

  it('mudou a data, o antigo some; tirou ou arquivou, sai; voltou, volta', async () => {
    const bicho = await rex();
    const { id } = await dose(bicho, { proxima: '2027-01-10' });
    await saude.salvarRegistro({ id, pessoaId: bicho, tipo: 'vacina', proxima: '2027-02-20' }, hoje);
    let avisos = await db.listarPendencias();
    expect(avisos.map((p) => new Date(p.data_vencimento).toLocaleDateString('pt-BR'))).toEqual(['20/02/2027']);
    await saude.arquivarRegistro(id, true);
    expect(await db.listarPendencias()).toEqual([]);
    await saude.arquivarRegistro(id, false);
    expect(await db.listarPendencias()).toHaveLength(1);
    await saude.salvarRegistro({ id, pessoaId: bicho, tipo: 'vacina', proxima: null, proximaNaoSeAplica: true }, hoje);
    avisos = await db.listarPendencias();
    expect(avisos).toEqual([]);
  });

  it('apagado na Central, mudar o lote não traz de volta', async () => {
    const bicho = await rex();
    const { id } = await dose(bicho, { proxima: '2027-01-10' });
    await db.apagarPendencia(`vac:${id}:proxima`);
    await saude.salvarRegistro({ id, pessoaId: bicho, tipo: 'vacina', lote: 'L1' }, hoje);
    expect(await db.listarPendencias()).toEqual([]);
  });

  it('data que já passou quando foi anotada não vira aviso', async () => {
    await dose(await rex(), { data: '2022-03-10', proxima: '2023-03-10' });
    expect(await db.listarPendencias()).toEqual([]);
  });

  it('a dose nova responde o aviso da anterior, e só da mesma vacina do mesmo perfil', async () => {
    const [bicho, mia] = [await rex(), await pessoas.salvarPessoa({ nome: 'Mia', perfil: 'pet', especie: 'Gato' })];
    await dose(bicho, { proxima: '2027-01-10' });
    await dose(bicho, { nome: 'Outra', proxima: '2027-01-10' });
    await dose(mia, { proxima: '2027-01-10' });
    const nova = await dose(bicho, { nome: 'ANTIRRABICA', data: '2026-12-20', proxima: '2027-12-20' });
    expect(nova.avisosRespondidos).toBe(1);
    expect(await db.listarPendencias()).toHaveLength(3);
    // E a dose antiga copiada depois não cria aviso, porque já tem outra depois dela.
    await dose(bicho, { data: '2025-01-10', proxima: '2027-03-01' });
    expect(await db.listarPendencias()).toHaveLength(3);
  });

  it('quem morreu não recebe aviso, e o histórico fica', async () => {
    const id = await rex();
    await dose(id, { proxima: '2027-01-10' });
    await pessoas.registrarFalecimento(id, '2026-12-20');
    expect(await db.listarPendencias()).toEqual([]);
    expect(await saude.listarSaude(id)).toHaveLength(1);
  });

  it('nunca sai na sincronização', async () => {
    await dose(await rex(), { proxima: '2027-01-10' });
    await docs.salvarDocumento({ nome: 'CNH', tipoDocumento: 'CNH', validade: '2027-06-01' });
    expect((await db.listarPendenciasParaSync()).map((p) => p.titulo)).toEqual(['Vence: CNH']);
    expect(await saude.listarPrazosDeSaude()).toHaveLength(1);
  });

  it('várias de uma vez: ou entram todas, ou nenhuma', async () => {
    const pessoaId = await rex();
    const v = (nome: string, data: string | null) => ({ pessoaId, tipo: 'vacina' as const, nome, data });
    await expect(saude.salvarVarios([v('A', '2026-01-01'), v(' ', null)])).rejects.toThrow('Falta o nome.');
    expect(await saude.contarSaude()).toBe(0);
    expect(await saude.salvarVarios([v('A', '2026-02-01'), v('A', '2026-01-01'), v('B', null)])).toHaveLength(3);
  });
});

describe('carteira de vacinação', () => {
  const foto = { nome: 'frente.jpg', mime: 'image/jpeg', bytes: new Uint8Array([1, 2]) };

  it('é o documento essencial do perfil: usa o que já existe e guarda o dia do PDF', async () => {
    const id = await rex();
    const velha = await docs.salvarDocumento({ nome: 'Carteirinha do Rex', tipoDocumento: 'Carteira de vacinação', donoId: id });
    await docs.guardarNaCarteira(id, [foto, { nome: 'sus.pdf', mime: 'application/pdf', bytes: new Uint8Array([3]), baixadoEm: '2026-12-01' }]);
    const [carteira, ...outras] = docs.carteirasDe(await docs.listarDocumentos(), id);
    expect(outras).toEqual([]);
    expect(carteira).toMatchObject({ id: velha, nome: 'Carteirinha do Rex' });
    expect(carteira.arquivos.map((a) => a.baixadoEm)).toEqual([null, '2026-12-01']);
    await docs.anotarBaixadoEm(velha, carteira.arquivos[1].id, '2026-12-20');
    expect((await docs.buscarDocumento(velha))!.arquivos[1].baixadoEm).toBe('2026-12-20');
  });

  it('nasce na primeira foto, e arquivo recusado não deixa carteira vazia', async () => {
    const id = await rex();
    await expect(docs.guardarNaCarteira(id, [{ ...foto, mime: 'text/plain' }])).rejects.toThrow('não entra');
    expect(await docs.listarDocumentos()).toEqual([]);
    await docs.guardarNaCarteira(id, [foto]);
    expect(docs.carteirasDe(await docs.listarDocumentos(), id)).toHaveLength(1);
  });
});

describe('apagar', () => {
  it('o perfil leva a saúde e o aviso dele; a carteira fica como "Da família"', async () => {
    const [bicho, ana] = [await rex(), await pessoas.salvarPessoa({ nome: 'Ana', perfil: 'titular' })];
    await dose(bicho, { proxima: '2027-01-10' });
    await dose(ana, { proxima: '2027-01-10' });
    await docs.guardarNaCarteira(bicho, [{ nome: 'f.jpg', mime: 'image/jpeg', bytes: new Uint8Array([1]) }]);
    await pessoas.apagarPessoa(bicho);
    expect((await saude.listarSaude()).map((r) => r.pessoaId)).toEqual([ana]);
    expect((await db.listarPendencias()).map((p) => p.pessoa_id)).toEqual([ana]);
    expect((await docs.listarDocumentos())[0].donoId).toBeNull();
  });

  it('um registro leva o aviso dele, e "Apagar todos os dados" leva tudo', async () => {
    const bicho = await rex();
    const { id } = await dose(bicho, { proxima: '2027-01-10' });
    await saude.apagarRegistro(id);
    expect(await db.listarPendencias()).toEqual([]);
    await dose(bicho, { proxima: '2027-01-10' });
    await db.apagarTodosOsDados();
    expect(await saude.contarSaude()).toBe(0);
    expect(await db.listarPendencias()).toEqual([]);
  });
});

it('o banco de quem já usava o app abre, com a carteira antiga no lugar', async () => {
  (globalThis as { bancoAntigo?: string }).bancoAntigo = `
    CREATE TABLE nos (id TEXT PRIMARY KEY, tipo TEXT NOT NULL CHECK (tipo IN ('pessoa','item','documento','evento','regra','orgao')), dados TEXT NOT NULL, criado_em TEXT NOT NULL, atualizado_em TEXT NOT NULL);
    CREATE TABLE arquivos (id TEXT PRIMARY KEY, no_id TEXT NOT NULL, nome TEXT NOT NULL, mime TEXT NOT NULL, tamanho INTEGER NOT NULL, conteudo BLOB NOT NULL, criado_em TEXT NOT NULL);
    INSERT INTO nos VALUES ('p1','pessoa','{"nome":"Rex","perfil":"pet"}','2026-12-24','2026-12-24');
    INSERT INTO nos VALUES ('d1','documento','{"nome":"Carteira de vacinação","tipoDocumento":"Carteira de vacinação","donoId":"p1"}','2026-12-24','2026-12-24');
    INSERT INTO arquivos VALUES ('a1','d1','f.jpg','image/jpeg',1,x'01','2026-12-24');`;
  carregar();
  const [carteira] = docs.carteirasDe(await docs.listarDocumentos(), 'p1');
  expect(carteira.arquivos).toEqual([{ id: 'a1', nome: 'f.jpg', mime: 'image/jpeg', tamanho: 1, baixadoEm: null }]);
  await dose('p1', { proxima: '2027-01-10' });
  expect(await saude.listarSaude('p1')).toHaveLength(1);
});
