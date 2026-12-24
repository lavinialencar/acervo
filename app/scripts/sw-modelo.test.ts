// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { readFileSync } from 'fs';
import { join } from 'path';
import { runInNewContext } from 'vm';

const CODIGO = '/_expo/static/js/web/index-abc.js';
const FONTE = '/fonts/rubik.woff2';
const DESENHO = '/assets/@react-navigation/voltar@2x.png';
const PAGINA = `<script src="${CODIGO}"></script>`;
type Resposta = { status?: number; tipo?: string; corpo?: string; redirected?: boolean };

// Um navegador de mentira: rede, cópias guardadas e os três eventos do sw.js.
function navegador(rede: (caminho: string) => Resposta | Error | Promise<never>, copias = new Map<string, Map<string, any>>()) {
  const ouvintes: Record<string, (e: any) => void> = {};
  const pedidos: string[] = [];
  const responder = (r: Resposta) => {
    const status = r.status ?? 200;
    const resposta: any = {
      status,
      ok: status < 300,
      redirected: r.redirected ?? false,
      corpo: r.corpo ?? '',
      headers: { get: () => r.tipo ?? 'text/javascript' },
      text: async () => r.corpo ?? '',
    };
    resposta.clone = () => resposta;
    return resposta;
  };
  const caches = {
    open: async (nome: string) => {
      if (!copias.has(nome)) copias.set(nome, new Map());
      const c = copias.get(nome)!;
      return { put: async (k: string, v: any) => void c.set(k, v), match: async (k: string) => c.get(k) };
    },
    keys: async () => [...copias.keys()],
    delete: async (nome: string) => copias.delete(nome),
  };
  const texto = readFileSync(join(__dirname, 'sw-modelo.js'), 'utf8')
    .replace("'__VERSAO__'", "'v2'")
    .replace("['__ARQUIVOS__']", JSON.stringify(['/', CODIGO, FONTE, DESENHO]))
    .replace('ESPERA_DA_PAGINA = 4000', 'ESPERA_DA_PAGINA = 20');
  runInNewContext(texto, {
    self: { location: { origin: 'https://app.teste' }, addEventListener: (n: string, f: any) => (ouvintes[n] = f) },
    caches,
    URL,
    setTimeout,
    clearTimeout,
    fetch: async (pedido: any) => {
      const caminho = typeof pedido === 'string' ? pedido : new URL(pedido.url).pathname;
      pedidos.push(caminho);
      const r = await rede(caminho);
      if (r instanceof Error) throw r;
      return responder(r);
    },
  });
  const esperar = (nome: string) => {
    let promessa: Promise<unknown> = Promise.resolve();
    ouvintes[nome]({ waitUntil: (p: Promise<unknown>) => (promessa = p) });
    return promessa;
  };
  const pedir = async (caminho: string, mode = 'cors', method = 'GET', origem = 'https://app.teste') => {
    let resposta: Promise<any> | undefined;
    ouvintes.fetch({ request: { url: origem + caminho, mode, method }, respondWith: (p: Promise<any>) => (resposta = p) });
    return resposta;
  };
  return { copias, pedidos, instalar: () => esperar('install'), ativar: () => esperar('activate'), pedir };
}

const inteira = (c: string): Resposta => (c === '/' ? { tipo: 'text/html; charset=utf-8', corpo: PAGINA } : { corpo: c });

describe('sw.js: o app abre sem internet', () => {
  it('guarda a página, o código e as fontes ao instalar', async () => {
    const n = navegador(inteira);
    await n.instalar();
    expect([...n.copias.get('acervo-app-v2')!.keys()]).toEqual(['/', CODIGO, FONTE, DESENHO]);
  });

  it('sem rede, a página e o código saem da cópia', async () => {
    let ligada = true;
    const n = navegador((c) => (ligada ? inteira(c) : new Error('sem rede')));
    await n.instalar();
    ligada = false;
    expect((await n.pedir('/', 'navigate')).corpo).toBe(PAGINA);
    expect((await n.pedir('/qualquer/endereco', 'navigate')).corpo).toBe(PAGINA);
    expect((await n.pedir(CODIGO)).corpo).toBe(CODIGO);
  });

  it('com rede, a página vem da rede, e o contador de aberturas segue contando', async () => {
    let corpo = PAGINA;
    const n = navegador((c) => (c === '/' ? { tipo: 'text/html', corpo } : inteira(c)));
    await n.instalar();
    corpo = 'versão nova';
    n.pedidos.length = 0;
    expect((await n.pedir('/', 'navigate')).corpo).toBe('versão nova');
    expect(n.pedidos).toEqual(['/']);
  });

  it('servidor com erro ou rede parada: abre a cópia', async () => {
    let modo: 'boa' | 'erro' | 'parada' = 'boa';
    const n = navegador((c) => (modo === 'boa' ? inteira(c) : modo === 'erro' ? { status: 503, tipo: 'text/html' } : new Promise<never>(() => {})));
    await n.instalar();
    modo = 'erro';
    expect((await n.pedir('/', 'navigate')).corpo).toBe(PAGINA);
    modo = 'parada';
    expect((await n.pedir('/', 'navigate')).corpo).toBe(PAGINA);
  });

  it('endereço com @: pede do jeito que a Cloudflare não redireciona e acha pelo nome que o app usa', async () => {
    const n = navegador((caminho) => (caminho.includes('@') ? { redirected: true } : inteira(caminho)));
    await n.instalar();
    expect((await n.pedir(DESENHO)).corpo).toBe('/assets/%40react-navigation/voltar%402x.png');
  });

  it('não guarda nada quando um arquivo volta como página, redirecionado ou de outra versão', async () => {
    const ruins: ((c: string) => Resposta)[] = [
      (c) => (c === CODIGO ? { tipo: 'text/html', corpo: PAGINA } : inteira(c)),
      (c) => (c === '/' ? { ...inteira(c), redirected: true } : inteira(c)),
      (c) => (c === '/' ? { tipo: 'text/html', corpo: '<script src="/index-outra.js">' } : inteira(c)),
      (c) => (c === FONTE ? { status: 404 } : inteira(c)),
    ];
    for (const rede of ruins) {
      const n = navegador(rede);
      await expect(n.instalar()).rejects.toThrow();
      expect(n.copias.size).toBe(0);
    }
  });

  it('ao ativar, apaga só as versões antigas do Acervo', async () => {
    const n = navegador(inteira, new Map([['acervo-app-v1', new Map()], ['outra-coisa', new Map()]]));
    await n.instalar();
    await n.ativar();
    expect([...n.copias.keys()]).toEqual(['outra-coisa', 'acervo-app-v2']);
  });

  it('não mexe em envio, em outro site nem em arquivo fora da lista', async () => {
    const n = navegador(inteira);
    await n.instalar();
    expect(await n.pedir('/', 'cors', 'POST')).toBeUndefined();
    expect(await n.pedir('/x', 'cors', 'GET', 'https://sync.teste')).toBeUndefined();
    expect(await n.pedir('/robots.txt')).toBeUndefined();
  });
});
