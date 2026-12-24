// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { createHash } from 'crypto';

jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));
let mockContador = 0;
jest.mock('expo-crypto', () => ({ randomUUID: () => `uuid-${++mockContador}` }));

import type { Copia } from './copia';
import { abrirCopia, fonteDeTexto } from './leituraDaCopia';
import { escreverPagina } from './paginaDaCopia';

// A página inteira num texto só, com os bytes que já vieram na cópia.
async function montarPagina(copia: Copia, opcoes: { soDe?: string } = {}): Promise<string> {
  const base64 = new Map([...copia.pessoas.map((p) => p.foto), ...copia.documentos.flatMap((d) => d.arquivos)].map((a) => [a?.id, a?.base64]));
  const pedacos: string[] = [];
  await escreverPagina(copia, opcoes, async (id) => base64.get(id)!, (t) => pedacos.push(t));
  return pedacos.join('');
}

// "Outro aparelho" é só carregar os módulos de novo (mesmo esquema de copia.test.ts).
function aparelho() {
  jest.resetModules();
  return {
    db: require('../db') as typeof import('../db'),
    docs: require('../db/documentos') as typeof import('../db/documentos'),
    pessoas: require('../db/pessoas') as typeof import('../db/pessoas'),
    copia: require('./copia') as typeof import('./copia'),
  };
}

const MALDOSO = 'Ana </script><script>alert(1)</script> & "Bia" \'x\' <img src=x onerror=alert(2)>';

async function familia() {
  const a = aparelho();
  const eu = await a.pessoas.salvarPessoa({ nome: 'Maria', perfil: 'titular', nascimento: '1990-03-10' });
  const ana = await a.pessoas.salvarPessoa({ nome: MALDOSO, perfil: 'filho', nascimento: '2020-05-02' });
  const rex = await a.pessoas.salvarPessoa({ nome: 'Rex', perfil: 'pet', especie: 'Cachorro' });
  await a.pessoas.trocarFoto(rex, { nome: 'rex.jpg', mime: 'image/jpeg', bytes: new Uint8Array([7, 0, 255]) });
  await a.pessoas.registrarFalecimento(rex, '2026-12-01');
  const rg = await a.docs.salvarDocumento({
    nome: `RG ${MALDOSO}`,
    tipoDocumento: 'RG ou CIN',
    validade: '2030-01-10',
    numero: '12.345',
    observacao: 'linha 1\ndata-arquivo="uuid-1" src="data:image/png;base64,AAAA"',
    donoId: ana,
  });
  await a.docs.anexarArquivo(rg, { nome: 'frente.png', mime: 'image/png', bytes: new Uint8Array([0, 1, 254, 255]) });
  await a.docs.anexarArquivo(rg, { nome: 'verso "2".pdf', mime: 'application/pdf', bytes: new Uint8Array([9, 8, 7, 6, 5]) });
  await a.docs.anexarArquivo(rg, { nome: 'foto.heic', mime: 'image/heic', bytes: new Uint8Array([4, 4]) });
  await a.docs.salvarDocumento({ nome: 'Conta de luz', tipoDocumento: 'Outro' });
  await a.db.criarPendencia({
    id: `guia:filho:registro:${ana}`,
    titulo: 'Registro de nascimento',
    descricao: 'Lei 6.015/1973',
    data_vencimento: '2026-12-14T03:00:00.000Z',
    tipo_prazo: 'legal',
    origem_no_id: null,
    origem_guia_id: 'filho',
    pessoa_id: ana,
  });
  return { a, eu, ana, rex, rg };
}

const partes = (html: string) => {
  const corte = html.lastIndexOf('<script type="application/json"');
  const lida = html.slice(0, corte).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
  return { tela: lida, dados: html.slice(corte) };
};

beforeEach(() => {
  mockContador = 0;
});

describe('a cópia que abre sem o Acervo', () => {
  it('volta inteira pelo Importar, com a foto, o PDF e o HEIC byte a byte', async () => {
    const { a, ana, rex, rg } = await familia();
    const original = await a.copia.montarCopia(new Date(2026, 11, 24));
    const html = await montarPagina(original);
    const lida = await abrirCopia(fonteDeTexto(html));
    const sem = (c: Copia) => JSON.parse(JSON.stringify(c, (k, v) => (k === 'base64' ? '' : v)));
    expect(lida.dados).toEqual(sem(original));
    for (const f of original.documentos.flatMap((d) => d.arquivos)) expect(await lida.base64De(f)).toBe(f.base64);

    const b = aparelho();
    expect(await b.copia.aplicarCopia(html)).toMatchObject({ pessoas: 3, documentos: 2 });
    expect((await b.pessoas.buscarPessoa(ana))!.nome).toBe(MALDOSO);
    const rexLa = await b.pessoas.buscarPessoa(rex);
    expect(Array.from((await b.docs.lerArquivo(rexLa!.fotoId!))!.bytes)).toEqual([7, 0, 255]);
    const doc = await b.docs.buscarDocumento(rg);
    expect(doc).toMatchObject({ donoId: ana, numero: '12.345' });
    const lidos = await Promise.all(doc!.arquivos.map((f) => b.docs.lerArquivo(f.id)));
    expect(lidos.map((f) => [f!.nome, Array.from(f!.bytes)])).toEqual([
      ['frente.png', [0, 1, 254, 255]],
      ['verso "2".pdf', [9, 8, 7, 6, 5]],
      ['foto.heic', [4, 4]],
    ]);
  });

  it('de uma pessoa só: leva a validade dela e nada dos outros', async () => {
    const { a, ana } = await familia();
    const html = await montarPagina(await a.copia.montarCopia(new Date(2026, 11, 24), ana), { soDe: ana });
    for (const deOutro of ['Maria', 'Rex', 'Conta de luz', 'Quem está aqui']) {
      expect(partes(html).tela).not.toContain(deOutro);
      expect(partes(html).dados).not.toContain(deOutro);
    }
    const b = aparelho();
    expect(await b.copia.aplicarCopia(html)).toMatchObject({ pessoas: 1, documentos: 1, pendencias: 2 });
  });

  it('o que a pessoa escreveu nunca vira código nem marca de arquivo', async () => {
    const { a } = await familia();
    const html = await montarPagina(await a.copia.montarCopia());
    expect(html.match(/<script/g)).toHaveLength(2);
    expect(html.match(/<\/script>/g)).toHaveLength(2);
    expect(html).not.toContain('<img src=x');
    expect(partes(html).tela.match(/data-arquivo="/g)).toHaveLength(4); // rosto, PNG, PDF e HEIC
  });

  it('só roda o código com a impressão certa, e nada sai pra internet', async () => {
    const { a } = await familia();
    const html = await montarPagina(await a.copia.montarCopia());
    const codigo = /<script>([\s\S]*?)<\/script>/.exec(html)![1];
    const regra = /Content-Security-Policy" content="([^"]+)"/.exec(html)![1];
    expect(regra).toContain(`script-src 'sha256-${createHash('sha256').update(codigo).digest('base64')}'`);
    expect(regra).toContain("default-src 'none'");
    expect(partes(html).tela).not.toMatch(/(src|href)="(?!data:|#|https:\/\/app\.acervodocs\.com")/);
  });

  it('por dentro só tem letra sem acento, e o acento, o emoji e o zero voltam certos', async () => {
    const a = aparelho();
    const nome = 'Vó Ângela 🐶 ‑ “aspas” \u0000fim';
    await a.docs.salvarDocumento({ nome, tipoDocumento: 'Outro' });
    const html = await montarPagina(await a.copia.montarCopia());
    expect(html).toMatch(/^[\x01-\x7f]*$/);
    expect(partes(html).tela).toContain('Vó Ângela 🐶 ‑ “aspas”');
    for (const parte of [/<style>([\s\S]*?)<\/style>/, /<script>([\s\S]*?)<\/script>/]) expect(parte.exec(html)![1]).not.toContain('&#');
    const b = aparelho();
    await b.copia.aplicarCopia(html);
    expect((await b.docs.listarDocumentos())[0].nome).toBe(nome);
  });

  it('sem os bytes, a página sai igual lendo um arquivo de cada vez', async () => {
    const { a } = await familia();
    const agora = new Date(2026, 11, 24);
    const inteira = await montarPagina(await a.copia.montarCopia(agora));
    const lidos: string[] = [];
    const pedacos: string[] = [];
    const ler = (id: string) => (lidos.push(id), a.copia.lerBase64(id));
    await escreverPagina(await a.copia.montarCopia(agora, undefined, { semBytes: true }), {}, ler, (t) => pedacos.push(t));
    expect(pedacos.join('')).toBe(inteira);
    expect(new Set(lidos).size).toBe(4);
    expect(lidos).toHaveLength(4);
  });

  it('o tamanho anotado errado no banco não estraga a volta', async () => {
    const { a } = await familia();
    const copia = await a.copia.montarCopia(new Date(), undefined, { semBytes: true });
    const [f1, f2] = copia.documentos.flatMap((d) => d.arquivos);
    f1.tamanho = 999_999;
    delete f2.tamanho;
    const pedacos: string[] = [];
    await escreverPagina(copia, {}, a.copia.lerBase64, (t) => pedacos.push(t));
    const b = aparelho();
    await b.copia.aplicarCopia(pedacos.join(''));
    for (const f of [f1, f2]) expect((await b.docs.lerArquivo(f.id))!.bytes).toEqual((await a.docs.lerArquivo(f.id))!.bytes);
  });

  it('arquivo vazio e documento de um perfil que sumiu também voltam', async () => {
    const a = aparelho();
    const id = await a.docs.salvarDocumento({ nome: 'Recibo', tipoDocumento: 'Outro', donoId: 'perfil-que-sumiu' });
    const arquivo = await a.docs.anexarArquivo(id, { nome: 'vazio.pdf', mime: 'application/pdf', bytes: new Uint8Array(0) });
    const copia = await a.copia.montarCopia(new Date(), undefined, { semBytes: true });
    const pedacos: string[] = [];
    await escreverPagina(copia, {}, a.copia.lerBase64, (t) => pedacos.push(t));
    const b = aparelho();
    expect((await b.copia.aplicarCopia(pedacos.join(''))).documentos).toBe(1);
    expect((await b.docs.lerArquivo(arquivo))!.bytes).toHaveLength(0);
  });

  it('mostra data, nunca conta de dias nem idade, e a validade uma vez só', async () => {
    const { a } = await familia();
    const { tela } = partes(await montarPagina(await a.copia.montarCopia(new Date(2026, 11, 24))));
    expect(tela).toContain('10/01/2030');
    expect(tela).toContain('02/05/2020');
    expect(tela).not.toMatch(/vence em \d+ dias|\d+\s(anos|meses)/i);
    expect(tela.match(/10\/01\/2030/g)).toHaveLength(1);
    expect(tela).toContain('Cópia de 24/12/2026');
  });

  it('quem morreu não tem prazo aberto, só histórico', async () => {
    const { a, ana } = await familia();
    await a.pessoas.registrarFalecimento(ana, '2026-12-10');
    const { tela } = partes(await montarPagina(await a.copia.montarCopia(new Date(), ana), { soDe: ana }));
    expect(tela).toContain('Histórico');
    expect(tela).not.toContain('<h3>Prazos</h3>');
    expect(tela).toMatch(/A data era/);
  });

  it('sem perfil nenhum, mostra direto o que está guardado', async () => {
    const a = aparelho();
    await a.docs.salvarDocumento({ nome: 'CNH', tipoDocumento: 'CNH' });
    const { tela } = partes(await montarPagina(await a.copia.montarCopia()));
    expect(tela).toContain('<h1>Seu Acervo</h1>');
    expect(tela).not.toContain('Quem está aqui');
    expect(tela).not.toContain('class="aviso"');
  });

  it('arquivo cortado ou sem uma foto para antes de gravar, e diz o que fazer', async () => {
    const { a } = await familia();
    const html = await montarPagina(await a.copia.montarCopia());
    const semUma = html.replace(/data-arquivo="[^"]+" src="data:image\/png[^"]+"/, '');
    const encurtada = html.replace(/(data:image\/png;base64,)AAH/, '$1');
    expect(encurtada).not.toBe(html);
    for (const ruim of [html.slice(0, html.length / 2), html.slice(0, -40), semUma, encurtada]) {
      const b = aparelho();
      await expect(b.copia.aplicarCopia(ruim)).rejects.toThrow('Falta uma parte desse arquivo');
      expect(await b.docs.listarDocumentos()).toEqual([]);
    }
  });

  it('outra página qualquer não é cópia; o .json de antes continua entrando', async () => {
    const { a } = await familia();
    const original: Copia = await a.copia.montarCopia();
    const b = aparelho();
    for (const ruim of ['<!DOCTYPE html><p>oi</p>', 'oi', 'null', '[]']) {
      await expect(b.copia.aplicarCopia(ruim)).rejects.toThrow('não é uma cópia do Acervo');
    }
    expect(await b.copia.aplicarCopia(`\uFEFF${JSON.stringify(original)}`)).toMatchObject({ pessoas: 3, documentos: 2 });
  });
});
