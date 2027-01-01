// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));
let mockContador = 0;
jest.mock('expo-crypto', () => ({ randomUUID: () => `uuid-${++mockContador}` }));

// Banco em memória novo a cada carregamento de módulo (mesmo esquema de
// db/index.test.ts): "outro aparelho" é só carregar os módulos de novo.
function carregar() {
  jest.resetModules();
  return {
    db: require('../db') as typeof import('../db'),
    docs: require('../db/documentos') as typeof import('../db/documentos'),
    copia: require('./copia') as typeof import('./copia'),
  };
}

beforeEach(() => {
  mockContador = 0;
});

describe('cópia de segurança', () => {
  it('leva pendências e documentos com a foto pra outro aparelho, byte a byte', async () => {
    const a = carregar();
    await a.db.criarPendencia({
      id: 'filho-registro',
      titulo: 'Registro de nascimento',
      descricao: null,
      data_vencimento: '2026-12-14T03:00:00.000Z',
      tipo_prazo: 'legal',
      origem_no_id: null,
      origem_guia_id: 'filho',
    });
    const idDoc = await a.docs.salvarDocumento({ nome: 'CNH', tipoDocumento: 'CNH', validade: '2027-03-10' });
    await a.docs.anexarArquivo(idDoc, { nome: 'frente.jpg', mime: 'image/jpeg', bytes: new Uint8Array([0, 1, 254, 255]) });
    const texto = JSON.stringify(await a.copia.montarCopia());

    const b = carregar();
    const r = await b.copia.aplicarCopia(texto);

    expect(r).toEqual({ pessoas: 0, pendencias: 2, documentos: 1, passosFeitos: 0, saude: 0, daSaude: false }); // registro e "Vence: CNH"
    const doc = await b.docs.buscarDocumento(idDoc);
    expect(doc).toMatchObject({ nome: 'CNH', validade: '2027-03-10' });
    const foto = await b.docs.lerArquivo(doc!.arquivos[0].id);
    expect(Array.from(foto!.bytes)).toEqual([0, 1, 254, 255]);
    expect((await b.db.buscarPendencia('filho-registro'))!.origem_guia_id).toBe('filho');
    expect(await b.db.buscarPendencia(b.docs.idPendenciaDeValidade(idDoc))).not.toBeNull();
  });

  it('nunca leva a ficha de emergência', async () => {
    const a = carregar();
    await a.db.salvarFichaEmergencia(true, { tipoSanguineo: 'O+' });
    await a.db.salvarFichaDaPessoa('bia', { tipoSanguineo: 'AB-' });
    const texto = JSON.stringify(await a.copia.montarCopia());
    expect(texto).not.toContain('O+');
    expect(texto).not.toContain('AB-');
    expect(texto).not.toContain('ficha');
  });

  it('documento que no aparelho é mais novo que a cópia não é sobrescrito', async () => {
    const a = carregar();
    const id = await a.docs.salvarDocumento({ nome: 'RG antigo', tipoDocumento: 'RG ou CIN' });
    const texto = JSON.stringify(await a.copia.montarCopia());
    await new Promise((r) => setTimeout(r, 5));
    await a.docs.salvarDocumento({ id, nome: 'RG novo', tipoDocumento: 'RG ou CIN' });

    const r = await a.copia.aplicarCopia(texto);

    expect(r.documentos).toBe(0);
    expect((await a.docs.buscarDocumento(id))!.nome).toBe('RG novo');
  });

  it('aceita a cópia antiga, só com pendências', async () => {
    const b = carregar();
    const antiga = {
      exportadoEm: '2026-11-25T10:00:00.000Z',
      pendencias: [
        {
          id: 'multa-recurso',
          titulo: 'Recurso da multa',
          descricao: null,
          data_vencimento: '2026-12-20T03:00:00.000Z',
          tipo_prazo: 'legal',
          origem_no_id: null,
          origem_guia_id: 'multa',
          concluida_em: null,
          criado_em: '2026-11-25T10:00:00.000Z',
          atualizado_em: '2026-11-25T10:00:00.000Z',
        },
      ],
    };
    expect(await b.copia.aplicarCopia(JSON.stringify(antiga))).toEqual({ pessoas: 0, pendencias: 1, documentos: 0, passosFeitos: 0, saude: 0, daSaude: false });
  });

  it('aceita a cópia versão 2, sem passos feitos', async () => {
    const b = carregar();
    const v2 = { formato: 'acervo-copia', versao: 2, exportadoEm: '2026-11-30T10:00:00.000Z', pendencias: [], documentos: [] };
    expect(await b.copia.aplicarCopia(JSON.stringify(v2))).toEqual({ pessoas: 0, pendencias: 0, documentos: 0, passosFeitos: 0, saude: 0, daSaude: false });
  });

  it('versão 3: os passos feitos vão e voltam, inclusive o desmarcado (01/12/2026)', async () => {
    const a = carregar();
    await a.db.gravarPassoFeito('filho', 'licenca-paternidade', true, new Date('2026-11-21T10:00:00.000Z'));
    await a.db.gravarPassoFeito('filho', 'vacinas', false, new Date('2026-11-22T10:00:00.000Z'));
    const copia = await a.copia.montarCopia();
    const texto = JSON.stringify(copia);

    const b = carregar();
    expect(await b.copia.aplicarCopia(texto)).toEqual({ pessoas: 0, pendencias: 0, documentos: 0, passosFeitos: 2, saude: 0, daSaude: false });
    const feitos = await b.db.listarPassosFeitos('filho');
    expect(feitos.find((r) => r.passo_id === 'licenca-paternidade')?.feito_em).toBe('2026-11-21T10:00:00.000Z');
    expect(feitos.find((r) => r.passo_id === 'vacinas')?.feito_em).toBeNull();

    // A mesma cópia de novo não muda nada: o daqui já é igual ou mais novo.
    expect((await b.copia.aplicarCopia(texto)).passosFeitos).toBe(0);
  });

  it('versão 4: pessoas, pets, foto, falecimento e de quem é cada coisa vão e voltam (24/12/2026)', async () => {
    const a = carregar();
    const pa = require('../db/pessoas') as typeof import('../db/pessoas');
    const ana = await pa.salvarPessoa({ nome: 'Ana', perfil: 'filho', parentesco: 'sobrinha', nascimento: '2020-05-02', uf: 'PA', semCampanhas: true });
    const rex = await pa.salvarPessoa({ nome: 'Rex', perfil: 'pet', especie: 'Cachorro' });
    await pa.trocarFoto(rex, { nome: 'rex.jpg', mime: 'image/jpeg', bytes: new Uint8Array([7, 0, 255]) });
    await pa.registrarFalecimento(rex, '2026-12-01');
    const doc = await a.docs.salvarDocumento({ nome: 'RG', tipoDocumento: 'RG ou CIN', validade: '2030-01-10', numero: '12.345', donoId: ana });
    await a.db.gravarPassoFeito('filho', `vacinas:${ana}`, true, new Date(), ana);
    const copia = await a.copia.montarCopia();
    expect(copia.versao).toBe(4);
    const soDaAna = await a.copia.montarCopia(new Date(), ana);
    expect(soDaAna.pessoas.map((p) => p.nome)).toEqual(['Ana']);
    expect([soDaAna.documentos.length, soDaAna.pendencias.length, soDaAna.passosFeitos.length]).toEqual([1, 1, 1]);
    const texto = JSON.stringify(copia);

    const b = carregar();
    const pb = require('../db/pessoas') as typeof import('../db/pessoas');
    expect(await b.copia.aplicarCopia(texto)).toEqual({ pessoas: 2, pendencias: 1, documentos: 1, passosFeitos: 1, saude: 0, daSaude: false });
    expect(await pb.buscarPessoa(ana)).toMatchObject({ nome: 'Ana', parentesco: 'sobrinha', nascimento: '2020-05-02', uf: 'PA', semCampanhas: true });
    const rexLa = await pb.buscarPessoa(rex);
    expect(rexLa).toMatchObject({ especie: 'Cachorro', falecimento: '2026-12-01' });
    expect(Array.from((await b.docs.lerArquivo(rexLa!.fotoId!))!.bytes)).toEqual([7, 0, 255]);
    expect(await b.docs.buscarDocumento(doc)).toMatchObject({ numero: '12.345', donoId: ana });
    expect((await b.db.buscarPendencia(b.docs.idPendenciaDeValidade(doc)))!.pessoa_id).toBe(ana);
    expect((await b.db.listarPassosFeitos('filho'))[0]).toMatchObject({ pessoa_id: ana, passo_id: `vacinas:${ana}` });
  });

  it('versão 3, sem pessoas, continua entrando, e tudo fica "Da família"', async () => {
    const b = carregar();
    const v3 = {
      formato: 'acervo-copia',
      versao: 3,
      exportadoEm: '2026-12-20T10:00:00.000Z',
      pendencias: [],
      documentos: [
        { id: 'd1', nome: 'CNH', tipoDocumento: 'CNH', validade: null, observacao: null, criado_em: '2026-12-01T00:00:00.000Z', atualizado_em: '2026-12-01T00:00:00.000Z', arquivos: [] },
      ],
      passosFeitos: [{ guia_id: 'filho', passo_id: 'vacinas', feito_em: '2026-12-02T00:00:00.000Z', atualizado_em: '2026-12-02T00:00:00.000Z' }],
    };
    expect(await b.copia.aplicarCopia(JSON.stringify(v3))).toEqual({ pessoas: 0, pendencias: 0, documentos: 1, passosFeitos: 1, saude: 0, daSaude: false });
    expect((await b.docs.buscarDocumento('d1'))!.donoId).toBeNull();
    expect((await b.db.listarPassosFeitos('filho'))[0].pessoa_id).toBeNull();
  });

  it('a cópia com outro "Eu" entra sem travar: vira outra pessoa', async () => {
    const a = carregar();
    const pa = require('../db/pessoas') as typeof import('../db/pessoas');
    const maria = await pa.salvarPessoa({ nome: 'Maria', perfil: 'titular' });
    const texto = JSON.stringify(await a.copia.montarCopia());
    const b = carregar();
    const pb = require('../db/pessoas') as typeof import('../db/pessoas');
    mockContador = 50;
    await pb.salvarPessoa({ nome: 'Ana', perfil: 'titular' });
    expect((await b.copia.aplicarCopia(texto)).pessoas).toBe(1);
    expect((await pb.buscarPessoa(maria))!.perfil).toBe('outro');
  });

  it('arquivo que não é cópia do Acervo dá mensagem clara', async () => {
    const b = carregar();
    await expect(b.copia.aplicarCopia('isso não é json')).rejects.toThrow('não é uma cópia do Acervo');
    await expect(b.copia.aplicarCopia('{"formato":"outra-coisa","pendencias":[]}')).rejects.toThrow('não é uma cópia do Acervo');
    await expect(b.copia.aplicarCopia('{"formato":"acervo-copia","versao":99,"pendencias":[]}')).rejects.toThrow('versão mais nova');
  });
});
