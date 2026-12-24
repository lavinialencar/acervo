// Contador de aberturas do app no navegador (app/worker/contador.js, DECISOES parte 90). Mora aqui porque usa as
// regras de site/src/lib/contagem.mjs e roda junto com os testes do site no CI.
import test from "node:test";
import assert from "node:assert/strict";
import contador from "../../app/worker/contador.js";
import { abertura, origemDoApp } from "../../app/worker/aberturas.mjs";
import { servir } from "../../app/worker/arquivos.mjs";

const CHROME = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36";
const AGORA = Date.parse("2026-12-18T23:30:00Z"); // 20h30 em Brasília

function pedido(caminho = "/", cab = {}) {
  return new Request(`https://app.acervodocs.com${caminho}`, {
    headers: { "user-agent": CHROME, "sec-fetch-mode": "navigate", ...cab },
  });
}
const html = () => new Response("<!doctype html>", { status: 200, headers: { "content-type": "text/html; charset=utf-8" } });

test("pessoa abrindo o app pelo botão do site conta como site, no dia de Brasília", () => {
  assert.deepEqual(abertura(pedido("/", { referer: "https://acervodocs.com/app" }), html(), AGORA), { dia: "2026-12-18", origem: "site" });
});

test("sem Referer é direto; endereço fundo do app não vira dado", () => {
  assert.deepEqual(abertura(pedido("/guia/abono?x=meu-texto"), html(), AGORA), { dia: "2026-12-18", origem: "direto" });
});

test("origem: recarregar dentro do app é interno; Google é google.com", () => {
  assert.equal(origemDoApp("https://app.acervodocs.com/", "app.acervodocs.com"), "interno");
  assert.equal(origemDoApp("https://www.google.com/", "app.acervodocs.com"), "google.com");
});

test("robô, pré-carregamento, arquivo e erro não contam", () => {
  assert.equal(abertura(pedido("/", { "user-agent": "curl/8.7.1" }), html(), AGORA), null);
  assert.equal(abertura(pedido("/", { "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1)" }), html(), AGORA), null);
  assert.equal(abertura(pedido("/", { "sec-purpose": "prefetch" }), html(), AGORA), null);
  assert.equal(abertura(pedido("/", { "sec-fetch-mode": "cors" }), html(), AGORA), null);
  const js = new Response("x", { status: 200, headers: { "content-type": "application/javascript" } });
  assert.equal(abertura(pedido("/_expo/static/js/web/a.js"), js, AGORA), null);
  assert.equal(abertura(pedido("/"), new Response("", { status: 500, headers: { "content-type": "text/html" } }), AGORA), null);
});

test("o Worker devolve a resposta dos arquivos intacta e grava depois, sem derrubar nada se o banco falhar", async () => {
  const servido = new Response("<!doctype html>", {
    status: 200,
    headers: { "content-type": "text/html", "cross-origin-opener-policy": "same-origin", "cross-origin-embedder-policy": "require-corp" },
  });
  const gravados = [];
  const banco = { prepare: () => ({ bind: (...a) => ({ run: async () => { gravados.push(a); throw new Error("banco fora"); } }) }) };
  const pendentes = [];
  const env = { ASSETS: { fetch: async () => servido }, VISITAS: banco };
  const r = await contador.fetch(pedido("/", { referer: "https://acervodocs.com/" }), env, { waitUntil: (p) => pendentes.push(p) });
  await Promise.all(pendentes);
  assert.equal(r, servido);
  assert.equal(r.headers.get("cross-origin-embedder-policy"), "require-corp");
  assert.equal(gravados.length, 1);
  assert.equal(gravados[0][1], "site");
  const semBanco = await contador.fetch(pedido("/"), { ASSETS: { fetch: async () => servido } }, { waitUntil: () => {} });
  assert.equal(semBanco, servido);
});

test("endereço de página abre o app em qualquer caminho; arquivo que não existe é 404 sem cópia", async () => {
  const pedidos = [];
  const assets = {
    fetch: async (r) => {
      const c = new URL(r.url).pathname;
      pedidos.push(c);
      return c === "/" ? html() : new Response(null, { status: 404 });
    },
  };
  const semModo = (c) => new Request(`https://app.acervodocs.com${c}`);
  for (const p of [pedido("/"), pedido("/guia/abono?x=1"), pedido("/guia/lei-8.213"), semModo("/guia/abono")]) {
    const r = await servir(p, assets);
    assert.equal(r.status, 200);
    assert.match(r.headers.get("content-type"), /text\/html/);
  }
  const script = { "sec-fetch-mode": "no-cors" };
  for (const p of [pedido("/_expo/static/js/web/index-velho.js", script), pedido("/_expo/static/js/web/index-velho.js"), pedido("/assets/sem-ponto", script), pedido("/nao-existe.png", script), semModo("/nao-existe.png")]) {
    pedidos.length = 0;
    const r = await servir(p, assets);
    assert.equal(r.status, 404);
    assert.equal(r.headers.get("cache-control"), "no-store");
    assert.equal(pedidos.length, 1);
  }
});
