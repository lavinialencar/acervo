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

    expect(r).toEqual({ pendencias: 2, documentos: 1 }); // registro e "Vence: CNH"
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
    const texto = JSON.stringify(await a.copia.montarCopia());
    expect(texto).not.toContain('O+');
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
    expect(await b.copia.aplicarCopia(JSON.stringify(antiga))).toEqual({ pendencias: 1, documentos: 0 });
  });

  it('arquivo que não é cópia do Acervo dá mensagem clara', async () => {
    const b = carregar();
    await expect(b.copia.aplicarCopia('isso não é json')).rejects.toThrow('não é uma cópia do Acervo');
    await expect(b.copia.aplicarCopia('{"formato":"outra-coisa","pendencias":[]}')).rejects.toThrow('não é uma cópia do Acervo');
    await expect(b.copia.aplicarCopia('{"formato":"acervo-copia","versao":99,"pendencias":[]}')).rejects.toThrow('versão mais nova');
  });
});
