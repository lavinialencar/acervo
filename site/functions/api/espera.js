// Lista de espera do app Acervo (Cloudflare Pages Function). Brevo em conta separada da Cafuaçu.
//
// Proteção contra robô e contra inscrever o e-mail de outra pessoa (29/11/2026):
// 1. Só aceita envio vindo do próprio site (cabeçalho Origin).
// 2. Campo-isca: robô simples preenche e recebe "ok" sem nada acontecer.
// 3. Turnstile do Cloudflare: a verificação de humano é conferida aqui no servidor, com o endereço do site.
// 4. Confirmação por e-mail (double opt-in) do Brevo: ninguém entra na lista sem clicar no link do e-mail.
//
// Fecha por padrão: se faltar qualquer variável, responde 503 e o site diz "a lista ainda não abriu".
// Variáveis no projeto do Cloudflare Pages: BREVO_API_KEY e TURNSTILE_SECRET (segredos),
// BREVO_LISTA_ID e BREVO_MODELO_DOI (números). A chave pública do Turnstile fica em src/data/config.ts.
// Outro domínio, se um dia houver: HOSTS_EXTRA com os nomes separados por vírgula.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HOST = "acervodocs.com";
// O endereço antigo continua aceito: as prévias de cada deploy moram em <hash>.acervo-1ys.pages.dev.
const HOSTS = [HOST, "acervo-1ys.pages.dev"];
const CONFIRMADO = `https://${HOST}/lista-confirmada`;
const LIMITE_CORPO = 8 * 1024;

export async function onRequestPost({ request, env }) {
  const hosts = hostsPermitidos(env);
  if (!origemDoSite(request.headers.get("origin"), hosts)) return resp(403, "origem recusada");
  if (Number(request.headers.get("content-length") || 0) > LIMITE_CORPO) return resp(413, "formulário grande demais");

  let dados;
  try { dados = await request.formData(); } catch { return resp(400, "formulário inválido"); }
  if ((dados.get("site") || "").toString().trim()) return resp(200, "ok"); // robô caiu no campo-isca

  const email = (dados.get("email") || "").toString().trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return resp(400, "email inválido");

  if (!env.BREVO_API_KEY || !env.TURNSTILE_SECRET || !Number(env.BREVO_LISTA_ID) || !Number(env.BREVO_MODELO_DOI))
    return resp(503, "lista ainda não configurada");

  const token = (dados.get("cf-turnstile-response") || "").toString();
  if (!token || token.length > 2048) return resp(403, "verificação de humano ausente");
  if (!(await humano(token, request, env.TURNSTILE_SECRET, hosts))) return resp(403, "verificação de humano recusada");

  const r = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
    method: "POST",
    headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      email,
      includeListIds: [Number(env.BREVO_LISTA_ID)],
      templateId: Number(env.BREVO_MODELO_DOI),
      redirectionUrl: CONFIRMADO,
    }),
  });
  if (r.ok) return resp(200, "confirme no e-mail");
  return resp(502, "falha no provedor");
}

function hostsPermitidos(env) {
  const extra = (env.HOSTS_EXTRA || "").split(",").map((h) => h.trim().toLowerCase()).filter(Boolean);
  return [...HOSTS, ...extra];
}

// O próprio site (acervodocs.com e subdomínios) ou uma prévia dele (<hash>.acervo-1ys.pages.dev), sempre por HTTPS.
function origemDoSite(origem, hosts) {
  if (!origem) return false;
  let u;
  try { u = new URL(origem); } catch { return false; }
  if (u.protocol !== "https:") return false;
  return hosts.some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`));
}

async function humano(token, request, secret, hosts) {
  const corpo = new FormData();
  corpo.append("secret", secret);
  corpo.append("response", token);
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) corpo.append("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: corpo });
    const v = await r.json();
    if (!v || v.success !== true) return false;
    const host = String(v.hostname || "").toLowerCase();
    return hosts.some((h) => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

function resp(status, msg) {
  return new Response(JSON.stringify({ msg }), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}
