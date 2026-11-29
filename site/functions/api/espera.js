// Lista de espera do app Acervo (Cloudflare Pages Function).
// Brevo em conta separada da Cafuaçu (decisão dela, 29/11/2026). Precisa de duas variáveis
// no projeto do Cloudflare Pages: BREVO_API_KEY (segredo) e BREVO_LISTA_ID (número da lista).
// Sem elas, responde 503 e o site diz "a lista ainda não abriu", nunca finge sucesso.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function onRequestPost({ request, env }) {
  let dados;
  try { dados = await request.formData(); } catch { return resp(400, "formulário inválido"); }
  if ((dados.get("site") || "").toString().trim()) return resp(200, "ok"); // robô caiu no campo-isca
  const email = (dados.get("email") || "").toString().trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return resp(400, "email inválido");
  if (!env.BREVO_API_KEY || !env.BREVO_LISTA_ID) return resp(503, "lista ainda não configurada");
  const r = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ email, listIds: [Number(env.BREVO_LISTA_ID)], updateEnabled: true }),
  });
  if (r.ok || r.status === 204) return resp(200, "ok");
  return resp(502, "falha no provedor");
}

function resp(status, msg) {
  return new Response(JSON.stringify({ msg }), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}
