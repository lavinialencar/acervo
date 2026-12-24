// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
//
// O Acervo abre sem internet (23/12/2026, DECISOES parte 128). O navegador guarda os arquivos do app (a página, o
// código, o banco, as fontes e os desenhos) e abre com eles quando não há conexão. Nada do que a pessoa guarda passa
// por aqui: documento, prazo e ficha continuam só no banco do aparelho.
//
// Este arquivo é o modelo. Quem escreve o dist-web/sw.js é scripts/gerar-sw.mjs, no fim do "npm run build:web", com a
// lista de arquivos e a versão do pacote no lugar dos dois valores abaixo.
//
// Regras:
// 1. A página vem da rede primeiro. Com internet, a pessoa sempre abre a versão mais nova, e o contador de aberturas
//    segue contando. Sem rede, com erro do servidor ou depois de 4 s de espera, abre a cópia guardada.
// 2. O resto vem da cópia primeiro. O nome do arquivo de código muda a cada versão, então a cópia nunca fica velha.
// 3. A versão nova é guardada inteira ou não é guardada, e só passa a valer com todas as abas do Acervo fechadas: a
//    página e o código que abrem sem internet são sempre da mesma versão.
const VERSAO = '__VERSAO__';
const ARQUIVOS = ['__ARQUIVOS__'];
const PREFIXO = 'acervo-app-';
const CACHE = PREFIXO + VERSAO;
const ESPERA_DA_PAGINA = 4000;

// A Cloudflare redireciona endereço com @ pra versão %40, e uma resposta redirecionada não entra na cópia. O pedido já
// sai com o endereço final; a cópia fica no nome que o app usa.
const noServidor = (caminho) => caminho.split('/').map(encodeURIComponent).join('/');

// O servidor responde a página do app pra qualquer endereço que não existe. Um código pedido no meio de uma
// publicação voltaria como página, e guardar isso deixaria o app sem abrir. Por isso cada resposta é conferida.
async function guardarTudo() {
  const cache = await caches.open(CACHE);
  const feitos = await Promise.allSettled(
    ARQUIVOS.map(async (caminho) => {
      const r = await fetch(noServidor(caminho), caminho === '/' ? { cache: 'reload' } : undefined);
      const ehPagina = (r.headers.get('content-type') || '').includes('text/html');
      if (!r.ok || r.redirected || ehPagina !== (caminho === '/')) throw new Error('Arquivo errado: ' + caminho);
      await cache.put(caminho, r);
    })
  );
  let erro = feitos.find((f) => f.status === 'rejected')?.reason;
  if (!erro) {
    // A página guardada tem que ser a desta versão: ela cita o código pelo nome.
    const pagina = await (await cache.match('/')).text();
    const codigo = ARQUIVOS.find((caminho) => /\/index-[^/]+\.js$/.test(caminho));
    if (!codigo || !pagina.includes(codigo)) erro = new Error('A página é de outra versão');
  }
  if (erro) {
    await caches.delete(CACHE);
    throw erro;
  }
}

async function apagarVersoesAntigas() {
  const nomes = await caches.keys();
  await Promise.all(nomes.filter((n) => n.startsWith(PREFIXO) && n !== CACHE).map((n) => caches.delete(n)));
}

async function guardado(caminho) {
  return (await caches.open(CACHE)).match(caminho, { ignoreVary: true });
}

async function pagina(pedido) {
  const daRede = fetch(pedido);
  daRede.catch(() => {});
  const copia = await guardado('/');
  if (!copia) return daRede;
  let relogio;
  try {
    const r = await Promise.race([
      daRede,
      new Promise((_, falhar) => {
        relogio = setTimeout(() => falhar(new Error('demorou')), ESPERA_DA_PAGINA);
      }),
    ]);
    return r.status >= 500 ? copia : r;
  } catch {
    return copia;
  } finally {
    clearTimeout(relogio);
  }
}

self.addEventListener('install', (evento) => evento.waitUntil(guardarTudo()));
self.addEventListener('activate', (evento) => evento.waitUntil(apagarVersoesAntigas()));
self.addEventListener('fetch', (evento) => {
  const { request } = evento;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    evento.respondWith(pagina(request));
  } else if (url.pathname !== '/' && ARQUIVOS.includes(url.pathname)) {
    evento.respondWith(guardado(url.pathname).then((copia) => copia || fetch(request)));
  }
});
