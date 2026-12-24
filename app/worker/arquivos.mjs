// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
//
// O que responder quando o endereço não é de um arquivo do app (24/12/2026, DECISOES parte 130). Endereço de página
// abre o app, em qualquer caminho. Arquivo que não existe responde 404, sem cópia. Até esta data ele voltava como a
// página do app com "guardar por um ano": quem abrisse nos segundos em que uma versão nova chega aos servidores
// guardava a página no lugar do código, e o app ficava em branco naquele navegador mesmo recarregando.
const PASTA_DE_ARQUIVO = /^\/(_expo|assets|fonts)\//;
const COM_EXTENSAO = /\.[a-z0-9]+$/i;

function ehPagina(request, caminho) {
  if (PASTA_DE_ARQUIVO.test(caminho)) return false;
  // Navegador antigo não manda o Sec-Fetch-Mode: sem ele, decide pela extensão.
  return request.headers.get("sec-fetch-mode") === "navigate" || !COM_EXTENSAO.test(caminho);
}

export async function servir(request, assets) {
  const resposta = await assets.fetch(request);
  if (resposta.status !== 404) return resposta;
  const url = new URL(request.url);
  if (ehPagina(request, url.pathname)) return assets.fetch(new Request(new URL("/", url), request));
  return new Response("Arquivo não encontrado.", {
    status: 404,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "cross-origin-embedder-policy": "require-corp",
      "x-content-type-options": "nosniff",
    },
  });
}
