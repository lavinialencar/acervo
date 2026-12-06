// Contagem de visitas por origem (05/12/2026, DECISOES parte 70). Pedido dela: saber quem chega do Google, do Bing,
// do ChatGPT e parecidos, sem cookie e sem nada que identifique a pessoa.
//
// A função do site (functions/_middleware.js) passa cada página servida por `visita()`, que devolve só quatro
// coisas: o dia (no horário de Brasília), a página, a origem e o utm_source. O banco guarda a soma por essas quatro,
// nunca uma linha por visita. Não guarda IP, user agent, hora, cookie nem o endereço de onde a pessoa veio: do Referer
// fica só o domínio (chatgpt.com, google.com). O user agent é lido na hora só pra descartar robô: GPTBot, ClaudeBot,
// ChatGPT-User e parecidos leem o site pra uma IA, não são uma pessoa visitando.
//
// Este arquivo fica fora de functions/ pra não virar rota e pra os testes (tests/contagem.test.mjs) lerem direto.

export const SQL_CONTAR =
  "INSERT INTO visitas (dia, pagina, origem, utm, n) VALUES (?1, ?2, ?3, ?4, 1) " +
  "ON CONFLICT (dia, pagina, origem, utm) DO UPDATE SET n = n + 1";

// Domínios do próprio site: quem vem de um deles está navegando dentro do Acervo, não chegando.
const PROPRIOS = new Set(["acervodocs.com", "acervo-1ys.pages.dev"]);

// Robô, leitor de IA, gerador de prévia de link e cliente de programação. Navegador de gente começa com "Mozilla/"
// e nunca traz endereço de site no user agent. Navegador dentro de app (Instagram, Facebook, LinkedIn, Google app)
// é gente e não pode cair aqui, por isso "linkedin", "facebook" e "google" sozinhos não entram. "Cubot" é marca de
// celular, não robô.
const ROBO = new RegExp(
  [
    "(?<!cu)bot", "crawl", "spider", "slurp", "scrap", "fetch", "preview", "headless", "lighthouse", "pagespeed",
    "gtmetrix", "pingdom", "uptime", "monitor", "phantom", "selenium", "puppeteer", "playwright",
    "curl", "wget", "python", "httpx", "aiohttp", "go-http", "okhttp", "java/", "node", "axios", "undici",
    "libwww", "perl", "ruby", "php", "postman",
    "gpt", "openai", "claude", "anthropic", "perplexity", "cohere", "mistral", "grok", "deepseek",
    "google-", "googleother", "mediapartners", "facebookexternalhit", "facebookcatalog", "meta-external",
    "ia_archiver", "archive\\.org", "feed", "validator", "checker", "https?://",
  ].join("|"),
  "i",
);

export function ehRobo(ua) {
  if (!ua || !ua.startsWith("Mozilla/")) return true;
  return ROBO.test(ua);
}

// Dia no horário de Brasília (UTC-3 o ano todo desde 2019, sem horário de verão).
export function diaDeBrasilia(agora = Date.now()) {
  return new Date(agora - 3 * 3600 * 1000).toISOString().slice(0, 10);
}

function limpaHost(h) {
  const v = String(h || "").toLowerCase().replace(/^www\./, "");
  return /^[a-z0-9][a-z0-9.-]{0,79}$/.test(v) ? v : "";
}

// Só o domínio do Referer. Sem Referer é "direto"; de outra página do site é "interno".
// O app do Google no Android manda "android-app://com.google.android.googlequicksearchbox/": o domínio vira o pacote.
export function origemDe(referer, hostDaPagina) {
  if (!referer) return "direto";
  let u;
  try {
    u = new URL(referer);
  } catch {
    return "direto";
  }
  const host = limpaHost(u.hostname);
  if (!host) return "outro";
  if (host === limpaHost(hostDaPagina) || PROPRIOS.has(host)) return "interno";
  return host;
}

// O ChatGPT põe ?utm_source=chatgpt.com nos links. Valor fora do formato de nome ou domínio é descartado, pra ninguém
// gravar texto livre no banco.
export function utmDe(url) {
  const v = (url.searchParams.get("utm_source") || "").trim().toLowerCase().replace(/^www\./, "");
  return /^[a-z0-9][a-z0-9._-]{0,39}$/.test(v) ? v : "";
}

// Endereço da página sem consulta, sem ".html" e sem barra no fim. Nunca a consulta (?...): ela pode trazer texto
// que a pessoa digitou.
export function paginaDe(url) {
  let p = url.pathname.toLowerCase().replace(/\.html$/, "").replace(/\/+$/, "") || "/";
  if (p === "/index") p = "/";
  return /^\/[a-z0-9/._-]{0,119}$/.test(p) ? p : "";
}

// Devolve { dia, pagina, origem, utm } quando a resposta é uma página aberta por uma pessoa; null em todo o resto
// (imagem, robô, pré-carregamento, erro, 404, outro método).
export function visita(request, resposta, agora = Date.now()) {
  if (request.method !== "GET") return null;
  const url = new URL(request.url);
  const tipo = resposta.headers.get("content-type") || "";
  // 304: a pessoa voltou numa página que o navegador já tinha; a resposta vem sem tipo, então vale o endereço.
  const html = resposta.status === 200 ? tipo.includes("text/html")
    : resposta.status === 304 ? !/\.[a-z0-9]+$/i.test(url.pathname.replace(/\.html$/i, ""))
    : false;
  if (!html) return null;
  const h = request.headers;
  // Pré-carregamento (o Google pré-carrega resultado da busca) não é visita: só conta quando a pessoa abre.
  const proposito = `${h.get("sec-purpose") || ""} ${h.get("purpose") || ""}`.toLowerCase();
  if (proposito.includes("prefetch") || proposito.includes("prerender")) return null;
  const modo = h.get("sec-fetch-mode");
  if (modo && modo !== "navigate") return null;
  if (ehRobo(h.get("user-agent") || "")) return null;
  const pagina = paginaDe(url);
  if (!pagina) return null;
  return { dia: diaDeBrasilia(agora), pagina, origem: origemDe(h.get("referer"), url.hostname), utm: utmDe(url) };
}

// Agrupamento só na hora de ler (scripts/visitas.mjs): o banco guarda o domínio cru, e um erro aqui se corrige sem
// perder nada. O utm_source vem antes do domínio porque o ChatGPT às vezes chega sem Referer.
const GRUPOS = [
  ["ChatGPT", "IA", /^(chatgpt\.com|chat\.openai\.com|openai\.com|chatgpt)$/],
  ["Perplexity", "IA", /(^|\.)perplexity(\.ai)?$/],
  ["Gemini", "IA", /^(gemini\.google\.com|bard\.google\.com|gemini)$/],
  ["Claude", "IA", /^(claude\.ai|claude)$/],
  ["Copilot", "IA", /(^|\.)copilot\.(microsoft\.com|cloud\.microsoft)$|^copilot$|^edgeservices\.bing\.com$/],
  ["DeepSeek", "IA", /(^|\.)deepseek\.com$/],
  ["Grok", "IA", /^(grok\.com|x\.ai)$/],
  ["Meta AI", "IA", /^meta\.ai$/],
  ["Mistral", "IA", /^chat\.mistral\.ai$/],
  ["Google", "busca", /^google\.(com?\.)?[a-z]{2,3}$|^google\.com$|^com\.google\.android\.googlequicksearchbox$/],
  ["Bing", "busca", /(^|\.)bing\.com$/],
  ["DuckDuckGo", "busca", /^duckduckgo\.com$/],
  ["Yahoo", "busca", /(^|\.)yahoo\.com$/],
  ["Ecosia", "busca", /^ecosia\.org$/],
  ["Brave", "busca", /^search\.brave\.com$/],
  ["Yandex", "busca", /(^|\.)yandex\.[a-z.]+$/],
  ["Facebook", "rede", /(^|\.)facebook\.com$|^com\.facebook\.katana$/],
  ["Instagram", "rede", /(^|\.)instagram\.com$/],
  ["X", "rede", /^(t\.co|x\.com|twitter\.com)$/],
  ["Reddit", "rede", /(^|\.)reddit\.com$/],
  ["LinkedIn", "rede", /(^|\.)linkedin\.com$|^lnkd\.in$/],
  ["YouTube", "rede", /(^|\.)youtube\.com$/],
  ["TabNews", "rede", /^tabnews\.com\.br$/],
  ["GitHub", "rede", /^github\.com$/],
];

export function grupo(origem, utm = "") {
  if (utm) for (const [nome, tipo, re] of GRUPOS) if (tipo === "IA" && re.test(utm)) return { nome, tipo };
  if (origem === "direto") return { nome: utm ? `direto (utm ${utm})` : "Direto", tipo: "direto" };
  if (origem === "interno") return { nome: "Dentro do site", tipo: "interno" };
  for (const [nome, tipo, re] of GRUPOS) if (re.test(origem)) return { nome, tipo };
  return { nome: origem, tipo: "outro" };
}
