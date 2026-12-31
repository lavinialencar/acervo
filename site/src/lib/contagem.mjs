// Contagem de visitas por origem (05/12/2026, DECISOES parte 71) e de leituras por robô de IA e de busca (parte 72).
// Pedido dela: saber quem chega do Google, do Bing, do ChatGPT e parecidos, sem cookie e sem nada que identifique a
// pessoa; e quantas vezes as IAs leem cada guia pra responder alguém.
//
// A função do site (functions/_middleware.js) passa cada página servida por `visita()`, que devolve só quatro
// coisas: o dia (no horário de Brasília), a página, a origem e o utm_source. O banco guarda a soma por essas quatro,
// nunca uma linha por visita. Não guarda IP, user agent, hora, cookie nem o endereço de onde a pessoa veio: do Referer
// fica só o domínio (chatgpt.com, google.com). O user agent é lido na hora só pra descartar robô: GPTBot, ClaudeBot,
// ChatGPT-User e parecidos leem o site pra uma IA, não são uma pessoa visitando.
//
// Leitura de robô vai pra outra tabela, por `leitura()`: só quando o user agent traz o nome de um robô da lista
// LEITORES, e o banco guarda esse nome fixo da lista, nunca o user agent. Gente nunca entra nessa tabela.
//
// Este arquivo fica fora de functions/ pra não virar rota e pra os testes (tests/contagem.test.mjs) lerem direto.

export const SQL_CONTAR =
  "INSERT INTO visitas (dia, pagina, origem, utm, n) VALUES (?1, ?2, ?3, ?4, 1) " +
  "ON CONFLICT (dia, pagina, origem, utm) DO UPDATE SET n = n + 1";

export const SQL_LER =
  "INSERT INTO leituras (dia, pagina, robo, n) VALUES (?1, ?2, ?3, 1) " +
  "ON CONFLICT (dia, pagina, robo) DO UPDATE SET n = n + 1";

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

// Robô disfarçado: diz ser um navegador atual, mas não manda Sec-Fetch-Mode. Todo navegador manda esse cabeçalho em
// página https a partir do Chrome 76 (Edge, Samsung e WebView do Android juntos), do Firefox 90 e do Safari 16.4
// (https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Sec-Fetch-Mode). Navegador mais antigo e app do
// iPhone que não diz a versão do Safari continuam contando: na dúvida, é gente. Robô que copia também o cabeçalho passa.
export function navegadorFingido(ua, modo) {
  if (modo) return false;
  const v = (re) => Number(re.exec(ua)?.[1] || 0);
  return v(/\bChrome\/(\d+)/) >= 76 || v(/\bFirefox\/(\d+)/) >= 90 || safari(ua) >= 1604;
}

// Safari 16.4 vira 1604, pra 16.10 não ficar menor que 16.4.
function safari(ua) {
  const m = /\bVersion\/(\d+)(?:\.(\d+))?.*\bSafari\//.exec(ua);
  return m ? Number(m[1]) * 100 + Number(m[2] || 0) : 0;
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
  // O agente do ChatGPT abre a página num Chrome de verdade e se identifica só por este cabeçalho: é leitura, não gente.
  if (h.get("signature-agent")) return null;
  const ua = h.get("user-agent") || "";
  if (ehRobo(ua) || navegadorFingido(ua, modo)) return null;
  const pagina = paginaDe(url);
  if (!pagina) return null;
  return { dia: diaDeBrasilia(agora), pagina, origem: origemDe(h.get("referer"), url.hostname), utm: utmDe(url) };
}

// Robôs que se apresentam pelo nome (DECISOES parte 72). Três tipos:
//   resposta: lê a página na hora porque alguém perguntou algo pra IA (o número que interessa pro Acervo)
//   busca:    monta o índice de uma busca, de IA ou comum; é por ele que a página aparece na resposta depois
//   treino:   coleta texto pra treinar modelo
// Gemini e Copilot não têm robô próprio: o Google lê com o Googlebot (Google-Extended é só uma palavra do
// robots.txt, não aparece em pedido nenhum) e a Microsoft com o bingbot. A ordem importa: vale o primeiro que bater.
// Nome e tipo lidos na fonte de 4 empresas, abaixo. Os de Mistral, DuckDuckGo, Meta, Apple, Common Crawl, ByteDance e
// Amazon são os nomes públicos conhecidos, sem fonte conferida em 05/12: nome errado só nunca bate, e tipo errado se
// corrige na leitura, porque o banco guarda o nome e não o tipo.
//   OpenAI: https://developers.openai.com/api/docs/bots
//   Anthropic: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web
//   Perplexity: https://docs.perplexity.ai/docs/resources/perplexity-crawlers
//   Google: https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers
export const LEITORES = [
  ["ChatGPT-User", "OpenAI", "resposta", /\bChatGPT-User\b/i],
  ["Claude-User", "Anthropic", "resposta", /\bClaude-User\b/i],
  ["Perplexity-User", "Perplexity", "resposta", /\bPerplexity-User\b/i],
  ["Google-NotebookLM", "Google", "resposta", /\bGoogle-(NotebookLM|GeminiNotebook)\b/i],
  ["Google-Agent", "Google", "resposta", /\bGoogle-Agent\b/i],
  ["MistralAI-User", "Mistral", "resposta", /\bMistralAI-User\b/i],
  ["DuckAssistBot", "DuckDuckGo", "resposta", /\bDuckAssistBot\b/i],
  ["Meta-ExternalFetcher", "Meta", "resposta", /\bmeta-externalfetcher\b/i],
  ["OAI-SearchBot", "OpenAI", "busca", /\bOAI-SearchBot\b/i],
  ["Claude-SearchBot", "Anthropic", "busca", /\bClaude-SearchBot\b/i],
  ["PerplexityBot", "Perplexity", "busca", /\bPerplexityBot\b/i],
  ["Googlebot", "Google", "busca", /\bGooglebot\b/i],
  ["bingbot", "Microsoft", "busca", /\bbingbot\b/i],
  ["Applebot", "Apple", "busca", /\bApplebot\b/i],
  ["DuckDuckBot", "DuckDuckGo", "busca", /\bDuckDuckBot\b/i],
  ["GPTBot", "OpenAI", "treino", /\bGPTBot\b/i],
  ["ClaudeBot", "Anthropic", "treino", /\bClaudeBot\b/i],
  ["CCBot", "Common Crawl", "treino", /\bCCBot\b/i],
  ["Meta-ExternalAgent", "Meta", "treino", /\bmeta-externalagent\b/i],
  ["Bytespider", "ByteDance", "treino", /\bBytespider\b/i],
  ["Amazonbot", "Amazon", "treino", /\bAmazonbot\b/i],
];

// Agente que navega num navegador de verdade e assina o pedido (Web Bot Auth). O do ChatGPT manda
// Signature-Agent: "https://chatgpt.com" (https://help.openai.com/en/articles/11845367-chatgpt-agent-allowlisting).
// Aqui só se lê o nome; ninguém confere a assinatura, porque o número é contagem e não porta de entrada.
const AGENTES = { "chatgpt.com": "ChatGPT-agente" };
const AGENTE_OUTRO = "Outro agente";

export function leitor(nome) {
  if (nome === "ChatGPT-agente") return { empresa: "OpenAI", tipo: "resposta" };
  if (nome === AGENTE_OUTRO) return { empresa: "?", tipo: "outro" };
  const l = LEITORES.find(([n]) => n === nome);
  return l ? { empresa: l[1], tipo: l[2] } : { empresa: "?", tipo: "outro" };
}

// O nome da lista vem primeiro: robô listado que também assina continua com o próprio nome. A assinatura só nomeia
// quem chega com cara de navegador comum.
function nomeDoRobo(h) {
  const ua = h.get("user-agent") || "";
  for (const [nome, , , re] of LEITORES) if (re.test(ua)) return nome;
  const assinatura = h.get("signature-agent");
  if (!assinatura) return "";
  let host = "";
  try {
    host = limpaHost(new URL(assinatura.trim().replace(/^"|"$/g, "")).hostname);
  } catch {}
  return AGENTES[host] || AGENTE_OUTRO;
}

// Devolve { dia, pagina, robo } quando um robô da lista leu uma página, a versão .md de um guia ou o llms.txt;
// null em todo o resto. A página fica como foi pedida (/guias/x.md); quem junta com o guia é o leitor do número.
export function leitura(request, resposta, agora = Date.now()) {
  if (request.method !== "GET") return null;
  const url = new URL(request.url);
  const caminho = url.pathname.toLowerCase();
  if (caminho.endsWith(".txt") && !/^\/llms(-full)?\.txt$/.test(caminho)) return null;
  const tipo = resposta.headers.get("content-type") || "";
  // 304: o Googlebot pergunta se a página mudou; a resposta vem sem tipo, então vale o endereço.
  const texto = resposta.status === 200 ? /text\/(html|markdown|plain)/.test(tipo)
    : resposta.status === 304 ? !/\.[a-z0-9]+$/.test(caminho) || /\.(html|md|txt)$/.test(caminho)
    : false;
  if (!texto) return null;
  const robo = nomeDoRobo(request.headers);
  if (!robo) return null;
  const pagina = paginaDe(url);
  if (!pagina) return null;
  return { dia: diaDeBrasilia(agora), pagina, robo };
}

// Resultado visto no Tenho direito? (21/12/2026, DECISOES parte 105). Pedido dela: saber quantas pessoas chegam ao fim
// das 6 perguntas, não só quantas abrem a página. Quando o resultado aparece, a página manda um POST vazio pra
// /api/tenho-direito/visto (functions/api/tenho-direito/visto.js), uma vez por abertura da página. O banco soma 1 por
// dia, e mais nada: nem as respostas, nem o resultado, nem IP, user agent, hora ou cookie. Só conta pedido do próprio
// site (o navegador diz "same-origin"; navegador antigo sem esse cabeçalho, pela Origin) e de gente (robô fica fora).
export const EVENTO_RESULTADO = "tenho-direito:resultado";

export const SQL_EVENTO =
  "INSERT INTO eventos (dia, evento, n) VALUES (?1, ?2, 1) " +
  "ON CONFLICT (dia, evento) DO UPDATE SET n = n + 1";

export function resultadoVisto(request, agora = Date.now()) {
  if (request.method !== "POST") return null;
  const h = request.headers;
  const sitio = h.get("sec-fetch-site");
  if (sitio) {
    if (sitio !== "same-origin") return null;
  } else {
    let origem = "";
    try {
      origem = limpaHost(new URL(h.get("origin") || "").hostname);
    } catch {}
    if (!origem || (origem !== limpaHost(new URL(request.url).hostname) && !PROPRIOS.has(origem))) return null;
  }
  if (h.get("signature-agent")) return null;
  if (ehRobo(h.get("user-agent") || "")) return null;
  return { dia: diaDeBrasilia(agora), evento: EVENTO_RESULTADO };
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
