import { test } from "node:test";
import assert from "node:assert/strict";
import { visita, leitura, leitor, LEITORES, ehRobo, origemDe, utmDe, paginaDe, diaDeBrasilia, grupo, resultadoVisto, EVENTO_RESULTADO, SQL_EVENTO } from "../src/lib/contagem.mjs";
import { onRequestPost as visto } from "../functions/api/tenho-direito/visto.js";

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
});

test("navegador atual sem Sec-Fetch-Mode é robô disfarçado; navegador antigo e app do iPhone contam", () => {
  const u = "https://acervodocs.com/guias";
  const conta = (ua, extra = {}) => visita(new Request(u, { headers: { "user-agent": ua, ...extra } }), html()) !== null;
  const EDGE = `${CHROME} Edg/131.0.0.0`;
  const FIREFOX = (v) => `Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:${v}.0) Gecko/20100101 Firefox/${v}.0`;
  const SAFARI = (v) => IPHONE.replace("Version/18.1", `Version/${v}`);
  for (const ua of [CHROME, EDGE, FIREFOX(133), IPHONE, SAFARI("16.4"), SAFARI("16.10")]) {
    assert.equal(conta(ua), false, ua);
    assert.equal(conta(ua, { "sec-fetch-mode": "navigate" }), true, ua);
  }
  for (const ua of [
    SAFARI("16.3"),
    SAFARI("15.6.1"),
    FIREFOX(89),
    CHROME.replace("Chrome/131", "Chrome/75"),
    "Mozilla/5.0 (iPhone; CPU iPhone OS 15_8 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/19H370 Instagram 357.0.0.25.101",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 15_8 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.0.0 Mobile/15E148 Safari/604.1",
  ]) assert.equal(conta(ua), true, ua);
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

// Leituras por robô (DECISOES parte 72)
const UA_ROBO = {
  "ChatGPT-User": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot",
  "Claude-User": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-User/1.0; +Claude-User@anthropic.com)",
  "Perplexity-User": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)",
  "Google-NotebookLM": "Mozilla/5.0 (compatible; Google-GeminiNotebook)",
  "Google-Agent": "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Google-Agent)",
  "MistralAI-User": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; MistralAI-User/1.0; +https://docs.mistral.ai/robots)",
  "DuckAssistBot": "DuckAssistBot/1.2; (+http://duckduckgo.com/duckassistbot.html)",
  "Meta-ExternalFetcher": "meta-externalfetcher/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)",
  "OAI-SearchBot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot",
  "Claude-SearchBot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-SearchBot/1.0; +Claude-SearchBot@anthropic.com)",
  "PerplexityBot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
  "Googlebot": "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  "bingbot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/131.0.0.0 Safari/537.36",
  "Applebot": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)",
  "DuckDuckBot": "DuckDuckBot/1.1; (+http://duckduckgo.com/duckduckbot.html)",
  "GPTBot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)",
  "ClaudeBot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
  "CCBot": "CCBot/2.0 (https://commoncrawl.org/faq/)",
  "Meta-ExternalAgent": "meta-externalagent/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)",
  "Bytespider": "Mozilla/5.0 (Linux; Android 5.0) AppleWebKit/537.36 (KHTML, like Gecko) Mobile Safari/537.36 (compatible; Bytespider; spider-feedback@bytedance.com)",
  "Amazonbot": "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Amazonbot/0.1; +https://developer.amazon.com/support/amazonbot) Chrome/119.0.6045.214 Safari/537.36",
};
const robo = (url, ua, headers = {}) => new Request(url, { headers: { "user-agent": ua, ...headers } });
const md = () => new Response("# oi", { headers: { "content-type": "text/markdown; charset=utf-8" } });
const txt = () => new Response("oi", { headers: { "content-type": "text/plain; charset=utf-8" } });

test("cada robô da lista vira o próprio nome, sem um pegar o do outro", () => {
  assert.deepEqual(Object.keys(UA_ROBO).sort(), LEITORES.map(([n]) => n).sort());
  for (const [nome, ua] of Object.entries(UA_ROBO)) {
    const l = leitura(robo("https://acervodocs.com/guias/cnh-vencida-o-que-fazer", ua), html(), MEIO_DIA);
    assert.deepEqual(l, { dia: "2026-12-05", pagina: "/guias/cnh-vencida-o-que-fazer", robo: nome }, ua);
    assert.equal(visita(robo("https://acervodocs.com/guias/cnh-vencida-o-que-fazer", ua), html()), null, ua);
  }
  assert.equal(leitura(robo("https://acervodocs.com/", "Mozilla/5.0 (compatible; Google-NotebookLM)"), html()).robo, "Google-NotebookLM");
});

test("gente e robô fora da lista não viram leitura", () => {
  for (const ua of [
    CHROME,
    IPHONE,
    "curl/8.7.1",
    "Mozilla/5.0 (compatible; Google-InspectionTool/1.0;)",
    "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
    "Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)",
    "",
  ]) assert.equal(leitura(robo("https://acervodocs.com/guias", ua), html()), null, ua);
});

test("lê .md e llms.txt; robots.txt, chave do IndexNow, imagem, erro e HEAD ficam de fora", () => {
  const gpt = UA_ROBO["ChatGPT-User"];
  assert.equal(leitura(robo("https://acervodocs.com/guias/cnh-vencida-o-que-fazer.md", gpt), md()).pagina, "/guias/cnh-vencida-o-que-fazer.md");
  assert.equal(leitura(robo("https://acervodocs.com/llms.txt", gpt), txt()).pagina, "/llms.txt");
  assert.equal(leitura(robo("https://acervodocs.com/llms-full.txt", gpt), txt()).pagina, "/llms-full.txt");
  assert.equal(leitura(robo("https://acervodocs.com/robots.txt", gpt), txt()), null);
  assert.equal(leitura(robo("https://acervodocs.com/58d12871a753d83ebd83162c00150abe.txt", gpt), txt()), null);
  assert.equal(leitura(robo("https://acervodocs.com/og.png", gpt), new Response("x", { headers: { "content-type": "image/png" } })), null);
  assert.equal(leitura(robo("https://acervodocs.com/guias/x", gpt), html(404)), null);
  assert.equal(leitura(new Request("https://acervodocs.com/guias", { method: "HEAD", headers: { "user-agent": gpt } }), html()), null);
  // Googlebot pergunta se mudou e recebe 304: é leitura
  assert.equal(leitura(robo("https://acervodocs.com/guias", UA_ROBO.Googlebot), new Response(null, { status: 304 })).robo, "Googlebot");
  assert.equal(leitura(robo("https://acervodocs.com/og.png", UA_ROBO.Googlebot), new Response(null, { status: 304 })), null);
});

test("agente do ChatGPT: Chrome de verdade com Signature-Agent é leitura, não visita", () => {
  const u = "https://acervodocs.com/guias/cartao-do-sus-como-tirar";
  const assinado = { ...NAVEGA, "signature-agent": '"https://chatgpt.com"', referer: "https://chatgpt.com/" };
  assert.equal(visita(new Request(u, { headers: assinado }), html()), null);
  assert.equal(leitura(new Request(u, { headers: assinado }), html()).robo, "ChatGPT-agente");
  assert.equal(leitura(new Request(u, { headers: { ...NAVEGA, "signature-agent": "https://outro.exemplo" } }), html()).robo, "Outro agente");
  assert.equal(leitura(new Request(u, { headers: { ...NAVEGA, "signature-agent": "lixo qualquer" } }), html()).robo, "Outro agente");
  // robô listado que também assina fica com o próprio nome
  assert.equal(leitura(new Request(u, { headers: { "user-agent": UA_ROBO["ChatGPT-User"], "signature-agent": '"https://chatgpt.com"' } }), html()).robo, "ChatGPT-User");
  assert.deepEqual(leitor("ChatGPT-agente"), { empresa: "OpenAI", tipo: "resposta" });
  assert.deepEqual(leitor("Outro agente"), { empresa: "?", tipo: "outro" });
  assert.deepEqual(leitor("GPTBot"), { empresa: "OpenAI", tipo: "treino" });
  assert.deepEqual(leitor("Googlebot"), { empresa: "Google", tipo: "busca" });
});

// Resultado visto no Tenho direito? (DECISOES parte 105)
const VISTO = "https://acervodocs.com/api/tenho-direito/visto";
const beacon = (headers = {}, method = "POST") => new Request(VISTO, { method, headers: { "user-agent": CHROME, "sec-fetch-site": "same-origin", "sec-fetch-mode": "cors", ...headers } });

test("resultado visto: POST do próprio site por gente conta, no dia de Brasília, com o nome fixo do evento", () => {
  assert.deepEqual(resultadoVisto(beacon(), MEIO_DIA), { dia: "2026-12-05", evento: EVENTO_RESULTADO });
  assert.deepEqual(resultadoVisto(beacon({ "user-agent": IPHONE }), MEIO_DIA), { dia: "2026-12-05", evento: "tenho-direito:resultado" });
  // 23h30 em Brasília ainda é o mesmo dia, mesmo já sendo o dia seguinte em UTC
  assert.equal(resultadoVisto(beacon(), Date.parse("2026-12-06T02:30:00Z")).dia, "2026-12-05");
});

test("resultado visto: outro site, GET, robô, agente e curl não contam", () => {
  assert.equal(resultadoVisto(beacon({ "sec-fetch-site": "cross-site" })), null);
  assert.equal(resultadoVisto(beacon({ "sec-fetch-site": "same-site" })), null);
  assert.equal(resultadoVisto(beacon({}, "GET")), null);
  assert.equal(resultadoVisto(beacon({ "user-agent": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" })), null);
  assert.equal(resultadoVisto(beacon({ "user-agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/131.0.0.0 Safari/537.36" })), null);
  assert.equal(resultadoVisto(beacon({ "signature-agent": "\"https://chatgpt.com\"" })), null);
  assert.equal(resultadoVisto(new Request(VISTO, { method: "POST", headers: { "user-agent": "curl/8.7.1" } })), null);
});

test("resultado visto: navegador antigo sem Sec-Fetch-Site vale pela Origin do próprio site", () => {
  const sem = (origin) => new Request(VISTO, { method: "POST", headers: { "user-agent": IPHONE, ...(origin ? { origin } : {}) } });
  assert.equal(resultadoVisto(sem("https://acervodocs.com"), MEIO_DIA).evento, EVENTO_RESULTADO);
  assert.equal(resultadoVisto(sem("https://outro-site.com")), null);
  assert.equal(resultadoVisto(sem("")), null);
  const previa = new Request("https://contagem.acervo-1ys.pages.dev/api/tenho-direito/visto", { method: "POST", headers: { "user-agent": IPHONE, origin: "https://contagem.acervo-1ys.pages.dev" } });
  assert.equal(resultadoVisto(previa, MEIO_DIA).evento, EVENTO_RESULTADO);
});

test("rota /api/tenho-direito/visto: grava só dia e evento, nunca lê o corpo, sempre 204", async () => {
  const gravado = [];
  const banco = { prepare: (q) => ({ bind: (...a) => ({ run: async () => { gravado.push([q, a]); } }) }) };
  const espera = [];
  const ctx = (request, env = {}) => ({ request, env: { VISITAS: banco, ...env }, waitUntil: (p) => espera.push(p) });
  const pedidoComCorpo = new Request(VISTO, { method: "POST", body: "renda=123&cpf=000", headers: { "user-agent": CHROME, "sec-fetch-site": "same-origin" } });
  const r = await visto(ctx(pedidoComCorpo));
  await Promise.all(espera);
  assert.equal(r.status, 204);
  assert.equal(gravado.length, 1);
  assert.equal(gravado[0][0], SQL_EVENTO);
  assert.equal(gravado[0][1].length, 2);
  assert.equal(gravado[0][1][1], EVENTO_RESULTADO);
  assert.match(gravado[0][1][0], /^\d{4}-\d{2}-\d{2}$/);
  // robô: 204 também, nada gravado
  const r2 = await visto(ctx(beacon({ "user-agent": "curl/8.7.1" })));
  assert.equal(r2.status, 204);
  assert.equal(gravado.length, 1);
  // banco fora do ar não derruba a resposta
  const quebrado = { prepare: () => { throw new Error("D1 fora"); } };
  const r3 = await visto({ request: beacon(), env: { VISITAS: quebrado }, waitUntil: () => {} });
  assert.equal(r3.status, 204);
});
