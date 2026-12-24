// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));
let mockContador = 0;
jest.mock('expo-crypto', () => ({ randomUUID: () => `uuid-${++mockContador}` }));

import type { Copia } from './copia';
import { escreverPagina } from './paginaDaCopia';

function aparelho() {
  jest.resetModules();
  return {
    db: require('../db') as typeof import('../db'),
    docs: require('../db/documentos') as typeof import('../db/documentos'),
    pessoas: require('../db/pessoas') as typeof import('../db/pessoas'),
    saude: require('../db/saude') as typeof import('../db/saude'),
    copia: require('./copia') as typeof import('./copia'),
  };
}
type Aparelho = ReturnType<typeof aparelho>;

async function pagina(a: Aparelho, copia: Copia): Promise<string> {
  const pedacos: string[] = [];
  await escreverPagina(copia, {}, a.copia.lerBase64, (t) => pedacos.push(t));
  return pedacos.join('');
}
const semCodigo = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/\u00a0/g, ' ');

const daqui = (dias: number) => {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// Gente e bicho inventados.
async function familia() {
  const a = aparelho();
  const bia = await a.pessoas.salvarPessoa({ nome: 'Bia', perfil: 'filho' });
  const rex = await a.pessoas.salvarPessoa({ nome: 'Rex', perfil: 'pet', especie: 'Cachorro' });
  await a.pessoas.trocarFoto(rex, { nome: 'rex.jpg', mime: 'image/jpeg', bytes: new Uint8Array([7, 0, 255]) });
  await a.pessoas.salvarPessoa({ nome: 'Caio', perfil: 'filho' });
  await a.docs.guardarNaCarteira(rex, [
    { nome: 'carteira.pdf', mime: 'application/pdf', bytes: new Uint8Array([1, 2, 3]), baixadoEm: '2026-12-01' },
  ]);
  const { id: dose } = await a.saude.salvarRegistro({ pessoaId: rex, tipo: 'vacina', nome: 'Antirrábica', lote: 'LOTEX9', data: '2026-01-10', proxima: daqui(20) });
  const { id: velha } = await a.saude.salvarRegistro({ pessoaId: rex, tipo: 'vacina', categoria: 'vermifugo', nome: 'Vermífugo Z', data: '2025' });
  await a.saude.arquivarRegistro(velha, true);
  await a.saude.salvarRegistro({ pessoaId: bia, tipo: 'alergia', nome: 'Corante <b>azul</b>', reacaoDe: 'alergia', reacao: 'Mancha no braço' });
  return { a, bia, rex, dose, velha };
}

describe('a cópia da saúde', () => {
  it('a cópia comum leva a carteira com o dia do PDF, e nenhuma dose, ficha ou aviso', async () => {
    const { a, rex } = await familia();
    for (const copia of [await a.copia.montarCopia(), await a.copia.montarCopia(new Date(), rex)]) {
      expect(copia.versao).toBe(4);
      const html = await pagina(a, copia);
      for (const segredo of ['Antirr', 'LOTEX9', 'Verm\\u00edfugo Z', 'Corante', 'vac:']) expect(html).not.toContain(segredo);
      expect(semCodigo(html)).toContain('baixado em 01/12/2026');
      expect(semCodigo(html)).toContain('não estão aqui');
    }
    const b = aparelho();
    await b.copia.aplicarCopia(await pagina(a, await a.copia.montarCopia()));
    expect((await b.docs.listarDocumentos())[0].arquivos[0].baixadoEm).toBe('2026-12-01');
    expect(await b.saude.contarSaude()).toBe(0);
  });

  it('vai e volta inteira: registros, arquivados, aviso e só quem tem registro', async () => {
    const { a, rex, dose, velha } = await familia();
    const copia = await a.copia.montarCopiaDaSaude();
    expect([copia.versao, copia.pessoas.map((p) => p.nome).sort(), copia.documentos]).toEqual([5, ['Bia', 'Rex'], []]);
    const html = await pagina(a, copia);
    const lido = semCodigo(html);
    for (const texto of ['Saúde da família', 'Antirrábica', 'LOTEX9', 'Vermífugo Z', 'Arquivado em', 'Mancha no', 'Corante &lt;b&gt;azul']) expect(lido).toContain(texto);
    expect(lido).not.toContain('Caio');

    const b = aparelho();
    const r = await b.copia.aplicarCopia(html);
    expect(r).toEqual({ pessoas: 2, pendencias: 1, documentos: 0, passosFeitos: 0, saude: 3, daSaude: true });
    expect(await b.saude.listarSaude(undefined, { comArquivados: true })).toEqual(await a.saude.listarSaude(undefined, { comArquivados: true }));
    expect((await b.saude.listarSaude(rex)).map((x) => x.id)).toEqual([dose]);
    expect((await b.saude.buscarRegistro(velha))!.arquivadoEm).toBeTruthy();
    expect((await b.db.listarPendencias()).map((p) => p.id)).toEqual([`vac:${dose}:proxima`]);
    expect((await b.pessoas.listarPessoas()).find((p) => p.nome === 'Rex')!.fotoId).toBeTruthy();
    // De novo: nada muda.
    expect((await b.copia.aplicarCopia(html)).saude).toBe(0);
  });

  it('o que está aqui e é mais novo fica, com o aviso dele', async () => {
    const { a, rex, dose } = await familia();
    const html = await pagina(a, await a.copia.montarCopiaDaSaude());
    await new Promise((ok) => setTimeout(ok, 5));
    await a.saude.salvarRegistro({ id: dose, pessoaId: rex, tipo: 'vacina', nome: 'Antirrábica', proxima: daqui(90) });
    const aviso = (await a.db.listarPendencias())[0].data_vencimento;
    const r = await a.copia.aplicarCopia(html);
    expect([r.saude, r.pendencias]).toEqual([0, 0]);
    expect((await a.saude.buscarRegistro(dose))!.proxima).toBe(daqui(90));
    expect((await a.db.listarPendencias()).map((p) => p.data_vencimento)).toEqual([aviso]);
    // Sem a próxima data, o aviso da cópia não volta.
    await a.saude.salvarRegistro({ id: dose, pessoaId: rex, tipo: 'vacina', nome: 'Antirrábica', proxima: null });
    await a.copia.aplicarCopia(html);
    expect(await a.db.listarPendencias()).toEqual([]);
  });

  it('uma versão mais nova que a da saúde é recusada antes de gravar', async () => {
    const { a } = await familia();
    const nova = { ...(await a.copia.montarCopiaDaSaude()), versao: 6 };
    const b = aparelho();
    await expect(b.copia.aplicarCopia(JSON.stringify(nova))).rejects.toThrow('versão mais nova');
    expect(await b.pessoas.listarPessoas()).toEqual([]);
  });
});
