import { test } from "node:test";
import assert from "node:assert/strict";
import { visita, ehRobo, origemDe, utmDe, paginaDe, diaDeBrasilia, grupo } from "../src/lib/contagem.mjs";

const CHROME = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";
const NAVEGA = { "user-agent": CHROME, "sec-fetch-mode": "navigate", "sec-fetch-dest": "document" };
const html = (status = 200) => new Response("<p>oi</p>", { status, headers: { "content-type": "text/html; charset=utf-8" } });
const pedido = (url, headers = {}, method = "GET") => new Request(url, { method, headers: { ...NAVEGA, ...headers } });
const MEIO_DIA = Date.parse("2026-12-05T15:00:00Z");

test("chegada do ChatGPT: domínio do Referer e utm_source, sem a consulta na página", () => {
  const v = visita(pedido("https://acervodocs.com/guias/cartao-do-sus-como-tirar?utm_source=chatgpt.com&q=meu+cpf", { referer: "https://chatgpt.com/c/abc-123" }), html(), MEIO_DIA);
  assert.deepEqual(v, { dia: "2026-12-05", pagina: "/guias/cartao-do-sus-como-tirar", origem: "chatgpt.com", utm: "chatgpt.com" });
});

test("Google, Bing, sem Referer e navegação dentro do site", () => {
  const u = "https://acervodocs.com/guias";
  assert.equal(visita(pedido(u, { referer: "https://www.google.com.br/" }), html()).origem, "google.com.br");
  assert.equal(visita(pedido(u, { referer: "https://www.bing.com/" }), html()).origem, "bing.com");
  assert.equal(visita(pedido(u), html()).origem, "direto");
  assert.equal(visita(pedido(u, { referer: "https://acervodocs.com/" }), html()).origem, "interno");
  assert.equal(visita(pedido("https://site-contagem-origem.acervo-1ys.pages.dev/guias", { referer: "https://site-contagem-origem.acervo-1ys.pages.dev/" }), html()).origem, "interno");
  assert.equal(visita(pedido(u, { referer: "android-app://com.google.android.googlequicksearchbox/" }), html()).origem, "com.google.android.googlequicksearchbox");
});

test("robôs e leitores de IA não contam", () => {
  const robos = [
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-User/1.0; +Claude-User@anthropic.com)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)",
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
    "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Google-InspectionTool/1.0)",
    "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/131.0.0.0 Safari/537.36",
    "WhatsApp/2.23.20.0",
    "curl/8.7.1",
    "python-requests/2.32.3",
    "",
  ];
  for (const ua of robos) {
    assert.equal(ehRobo(ua), true, ua);
    assert.equal(visita(pedido("https://acervodocs.com/", { "user-agent": ua, referer: "https://chatgpt.com/" }), html()), null, ua);
  }
});

test("gente em navegador dentro de app conta", () => {
  for (const ua of [
    CHROME,
    IPHONE,
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22B83 Instagram 357.0.0.25.101",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22B83 [LinkedInApp]/9.30",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/345.0.0 Mobile/15E148 Safari/604.1",
    "Mozilla/5.0 (Linux; Android 10; CUBOT X30) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
  ]) assert.equal(ehRobo(ua), false, ua);
});

test("só página aberta por gente: imagem, erro, pré-carregamento, fetch e POST ficam de fora", () => {
  const u = "https://acervodocs.com/guias";
  const png = new Response("x", { headers: { "content-type": "image/png" } });
  assert.equal(visita(pedido(u), png), null);
  assert.equal(visita(pedido(u), html(404)), null);
  assert.equal(visita(pedido(u, { "sec-purpose": "prefetch;prerender" }), html()), null);
  assert.equal(visita(pedido(u, { purpose: "prefetch" }), html()), null);
  assert.equal(visita(pedido(u, { "sec-fetch-mode": "cors" }), html()), null);
  assert.equal(visita(pedido(u, {}, "HEAD"), html()), null);
  // 304 vem sem tipo: conta se o endereço é de página
  assert.notEqual(visita(pedido(u), new Response(null, { status: 304 })), null);
  assert.equal(visita(pedido("https://acervodocs.com/og.png"), new Response(null, { status: 304 })), null);
  // navegador antigo, sem Sec-Fetch-Mode, ainda conta
  assert.notEqual(visita(new Request(u, { headers: { "user-agent": IPHONE } }), html()), null);
});

test("nada de texto livre no banco", () => {
  assert.equal(utmDe(new URL("https://a.com/?utm_source=ChatGPT.com")), "chatgpt.com");
  assert.equal(utmDe(new URL("https://a.com/?utm_source=fulano@gmail.com")), "");
  assert.equal(utmDe(new URL("https://a.com/?utm_source=" + "a".repeat(60))), "");
  assert.equal(origemDe("https://" + "a".repeat(90) + ".com/", "acervodocs.com"), "outro");
  assert.equal(origemDe("não é endereço", "acervodocs.com"), "direto");
  assert.equal(paginaDe(new URL("https://acervodocs.com/guias/cnh-vencida-o-que-fazer.html")), "/guias/cnh-vencida-o-que-fazer");
  assert.equal(paginaDe(new URL("https://acervodocs.com/index.html")), "/");
  assert.equal(paginaDe(new URL("https://acervodocs.com/guias/")), "/guias");
  assert.equal(paginaDe(new URL("https://acervodocs.com/" + "x".repeat(200))), "");
});

test("dia no horário de Brasília", () => {
  assert.equal(diaDeBrasilia(Date.parse("2026-12-06T02:30:00Z")), "2026-12-05");
  assert.equal(diaDeBrasilia(Date.parse("2026-12-06T03:00:00Z")), "2026-12-06");
});

test("agrupamento na leitura: IA, busca, direto e domínio cru", () => {
  assert.deepEqual(grupo("chatgpt.com"), { nome: "ChatGPT", tipo: "IA" });
  assert.deepEqual(grupo("direto", "chatgpt.com"), { nome: "ChatGPT", tipo: "IA" });
  assert.deepEqual(grupo("gemini.google.com"), { nome: "Gemini", tipo: "IA" });
  assert.deepEqual(grupo("perplexity.ai"), { nome: "Perplexity", tipo: "IA" });
  assert.deepEqual(grupo("claude.ai"), { nome: "Claude", tipo: "IA" });
  assert.deepEqual(grupo("copilot.microsoft.com"), { nome: "Copilot", tipo: "IA" });
  assert.deepEqual(grupo("google.com.br"), { nome: "Google", tipo: "busca" });
  assert.deepEqual(grupo("com.google.android.googlequicksearchbox"), { nome: "Google", tipo: "busca" });
  assert.deepEqual(grupo("bing.com"), { nome: "Bing", tipo: "busca" });
  assert.deepEqual(grupo("mail.google.com"), { nome: "mail.google.com", tipo: "outro" });
  assert.deepEqual(grupo("direto"), { nome: "Direto", tipo: "direto" });
  assert.deepEqual(grupo("interno"), { nome: "Dentro do site", tipo: "interno" });
});
