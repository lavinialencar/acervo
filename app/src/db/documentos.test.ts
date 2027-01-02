// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => require('./testFakeExpoSqlite'));
let mockContador = 0;
jest.mock('expo-crypto', () => ({ randomUUID: () => `uuid-${++mockContador}` }));

// Mesmo esquema de db/index.test.ts: módulo novo (e banco em memória novo)
// a cada teste.
let db: typeof import('./index');
let docs: typeof import('./documentos');

beforeEach(() => {
  jest.resetModules();
  mockContador = 0;
  db = require('./index');
  docs = require('./documentos');
});

const CNH = { nome: 'CNH da Lavínia', tipoDocumento: 'CNH', validade: '2027-03-10' };
const FOTO = { nome: 'frente.jpg', mime: 'image/jpeg', bytes: new Uint8Array([1, 2, 3, 250]) };

describe('salvarDocumento', () => {
  it('cria o documento como nó do grafo e devolve o id', async () => {
    const id = await docs.salvarDocumento(CNH);
    const doc = await docs.buscarDocumento(id);
    expect(doc).toMatchObject({ id, nome: 'CNH da Lavínia', tipoDocumento: 'CNH', validade: '2027-03-10', arquivos: [] });
  });

  it('recusa documento sem nome e validade fora do formato', async () => {
    await expect(docs.salvarDocumento({ ...CNH, nome: '  ' })).rejects.toThrow('Dê um nome pro documento.');
    await expect(docs.salvarDocumento({ ...CNH, validade: '10/03/2027' })).rejects.toThrow('Data de validade inválida');
  });

  it('validade vira pendência na Central, com o documento como origem', async () => {
    const id = await docs.salvarDocumento(CNH);
    const p = await db.buscarPendencia(docs.idPendenciaDeValidade(id));
    expect(p).toMatchObject({ titulo: 'Vence: CNH da Lavínia', origem_no_id: id, concluida_em: null });
    expect(new Date(p!.data_vencimento).getDate()).toBe(10);
  });

  it('sem validade, não cria pendência; tirar a validade depois apaga a pendência', async () => {
    const semValidade = await docs.salvarDocumento({ nome: 'CPF', tipoDocumento: 'CPF' });
    expect(await db.buscarPendencia(docs.idPendenciaDeValidade(semValidade))).toBeNull();

    const id = await docs.salvarDocumento(CNH);
    await docs.salvarDocumento({ ...CNH, id, validade: null });
    expect(await db.buscarPendencia(docs.idPendenciaDeValidade(id))).toBeNull();
  });

  it('editar o nome atualiza o título da pendência, sem criar outro documento', async () => {
    const id = await docs.salvarDocumento(CNH);
    await docs.salvarDocumento({ ...CNH, id, nome: 'CNH nova' });
    expect((await docs.listarDocumentos()).map((d) => d.nome)).toEqual(['CNH nova']);
    expect((await db.buscarPendencia(docs.idPendenciaDeValidade(id)))!.titulo).toBe('Vence: CNH nova');
  });

  it('documento renovado (validade nova) reabre a pendência já concluída', async () => {
    const id = await docs.salvarDocumento(CNH);
    const idP = docs.idPendenciaDeValidade(id);
    await db.concluirPendencia(idP);

    await docs.salvarDocumento({ ...CNH, id, observacao: 'só a observação mudou' });
    expect((await db.buscarPendencia(idP))!.concluida_em).not.toBeNull();

    await docs.salvarDocumento({ ...CNH, id, validade: '2037-03-10' });
    expect((await db.buscarPendencia(idP))!.concluida_em).toBeNull();
  });
});

describe('de quem é o documento (24/12/2026)', () => {
  it('o dono e o número ficam ao editar só a observação, e o prazo da validade leva o dono', async () => {
    const id = await docs.salvarDocumento({ ...CNH, donoId: 'ana', numero: ' 123 ' });
    const doc = (await docs.buscarDocumento(id))!;
    expect(doc).toMatchObject({ donoId: 'ana', numero: '123' });
    await docs.salvarDocumento({ ...doc, observacao: 'na gaveta' });
    expect(await docs.buscarDocumento(id)).toMatchObject({ donoId: 'ana', numero: '123', observacao: 'na gaveta' });
    expect((await db.buscarPendencia(docs.idPendenciaDeValidade(id)))!.pessoa_id).toBe('ana');
  });

  it('trocar o dono troca o dono do prazo da validade', async () => {
    const id = await docs.salvarDocumento({ ...CNH, donoId: 'ana' });
    await docs.salvarDocumento({ ...CNH, id, donoId: null });
    expect((await db.buscarPendencia(docs.idPendenciaDeValidade(id)))!.pessoa_id).toBeNull();
  });
});

describe('arquivos do documento', () => {
  it('guarda a foto dentro do banco e lê de volta byte a byte', async () => {
    const id = await docs.salvarDocumento(CNH);
    const arquivoId = await docs.anexarArquivo(id, FOTO);

    const lido = await docs.lerArquivo(arquivoId);
    expect(lido!.nome).toBe('frente.jpg');
    expect(Array.from(lido!.bytes)).toEqual([1, 2, 3, 250]);
    expect((await docs.buscarDocumento(id))!.arquivos).toEqual([
      { id: arquivoId, nome: 'frente.jpg', mime: 'image/jpeg', tamanho: 4, baixadoEm: null },
    ]);
  });

  it('aceita só foto e PDF, até 15 MB', async () => {
    const id = await docs.salvarDocumento(CNH);
    await expect(docs.anexarArquivo(id, { ...FOTO, mime: 'application/zip' })).rejects.toThrow('Use foto');
    await expect(
      docs.anexarArquivo(id, { ...FOTO, bytes: new Uint8Array(docs.TAMANHO_MAXIMO_BYTES + 1) })
    ).rejects.toThrow('máximo de 15 MB');
    await expect(docs.anexarArquivo(id, { ...FOTO, nome: 'cnh.pdf', mime: 'application/pdf' })).resolves.toBeTruthy();
  });

  it('não anexa em documento que não existe', async () => {
    await expect(docs.anexarArquivo('nao-existe', FOTO)).rejects.toThrow('Documento não encontrado.');
  });

  it('removerArquivo tira só aquele arquivo', async () => {
    const id = await docs.salvarDocumento(CNH);
    const a = await docs.anexarArquivo(id, FOTO);
    const b = await docs.anexarArquivo(id, { ...FOTO, nome: 'verso.jpg' });
    await docs.removerArquivo(a);
    expect((await docs.buscarDocumento(id))!.arquivos.map((x) => x.id)).toEqual([b]);
  });
});

describe('apagar', () => {
  it('apagarDocumento leva junto os arquivos e a pendência de validade', async () => {
    const id = await docs.salvarDocumento(CNH);
    const arquivoId = await docs.anexarArquivo(id, FOTO);

    await docs.apagarDocumento(id);

    expect(await docs.buscarDocumento(id)).toBeNull();
    expect(await docs.lerArquivo(arquivoId)).toBeNull();
    expect(await db.buscarPendencia(docs.idPendenciaDeValidade(id))).toBeNull();
  });

  it('"Apagar todos os dados" apaga documentos e arquivos também', async () => {
    const id = await docs.salvarDocumento(CNH);
    const arquivoId = await docs.anexarArquivo(id, FOTO);

    await db.apagarTodosOsDados();

    expect(await docs.listarDocumentos()).toEqual([]);
    expect(await docs.lerArquivo(arquivoId)).toBeNull();
  });

  it('lista em ordem alfabética', async () => {
    await docs.salvarDocumento({ nome: 'Passaporte', tipoDocumento: 'Passaporte' });
    await docs.salvarDocumento({ nome: 'CPF', tipoDocumento: 'CPF' });
    await docs.salvarDocumento({ nome: 'Certidão de nascimento', tipoDocumento: 'Certidão de nascimento' });
    expect((await docs.listarDocumentos()).map((d) => d.nome)).toEqual(['Certidão de nascimento', 'CPF', 'Passaporte']);
  });
});

describe('importar vários de uma vez', () => {
  const lido = (byte: number) => ({ nome: `${byte}.jpg`, mime: 'image/jpeg', ler: async () => new Uint8Array([byte, 7, 7]) });

  it('guarda cada documento com os arquivos dele, e o Desfazer tira só os do lote', async () => {
    const antes = await docs.salvarDocumento(CNH);
    const ids = await docs.guardarVarios([
      { dados: { nome: 'RG', tipoDocumento: 'RG ou CIN', donoId: 'ana' }, arquivos: [lido(1), lido(2)] },
      { dados: { nome: 'Passaporte', tipoDocumento: 'Passaporte', validade: '2034-09-01' }, arquivos: [lido(3)] },
    ]);
    const rg = await docs.buscarDocumento(ids[0]);
    expect(rg).toMatchObject({ nome: 'RG', donoId: 'ana' });
    expect(rg!.arquivos.map((a) => a.nome)).toEqual(['1.jpg', '2.jpg']);
    await docs.apagarVarios(ids);
    expect((await docs.listarDocumentos()).map((d) => d.id)).toEqual([antes]);
  });

  it('se um arquivo falha no meio, nada do lote fica', async () => {
    const quebrado = { nome: 'x.jpg', mime: 'image/jpeg', ler: () => Promise.reject(new Error('sumiu')) };
    await expect(
      docs.guardarVarios([
        { dados: { nome: 'RG', tipoDocumento: 'RG ou CIN' }, arquivos: [lido(1)] },
        { dados: { nome: 'CNH', tipoDocumento: 'CNH' }, arquivos: [quebrado] },
      ])
    ).rejects.toThrow('sumiu');
    expect(await docs.listarDocumentos()).toEqual([]);
  });

  it('acha o documento que já guarda o mesmo arquivo; mesmo tamanho com outro conteúdo não conta', async () => {
    const id = await docs.salvarDocumento(CNH);
    await docs.anexarArquivo(id, FOTO);
    expect(await docs.documentoComArquivoIgual(new Uint8Array(FOTO.bytes))).toBe('CNH da Lavínia');
    expect(await docs.documentoComArquivoIgual(new Uint8Array([1, 2, 3, 251]))).toBeNull();
    expect(await docs.documentoComArquivoIgual(new Uint8Array([9]))).toBeNull();
  });
});

describe('renovar com foto nova (parte 170)', () => {
  const anexar = (id: string, nome: string) => docs.anexarArquivo(id, { ...FOTO, nome });
  const nomes = async (id: string) => (await docs.buscarDocumento(id))!.arquivos.map((a) => a.nome);

  it('a foto de antes fica guardada no fim, ou sai', async () => {
    const id = await docs.salvarDocumento(CNH);
    await anexar(id, 'Frente.jpg');
    const antes = (await docs.buscarDocumento(id))!.arquivos;
    await anexar(id, 'Frente.jpg');
    await docs.aposentarArquivos(antes, 'guardar');
    expect(await nomes(id)).toEqual(['Frente.jpg', 'Antes da renovação 1.jpg']);

    await docs.aposentarArquivos((await docs.buscarDocumento(id))!.arquivos.slice(1), 'tirar');
    expect(await nomes(id)).toEqual(['Frente.jpg']);
  });
});
