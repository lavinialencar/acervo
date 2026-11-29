// Testes da função da lista de espera (functions/api/espera.js), sem rede: o fetch é simulado.
// Rodar: npm test (dentro de site/). Roda também na checagem do GitHub.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { onRequestPost } from "../functions/api/espera.js";

const ENV = { BREVO_API_KEY: "chave-falsa", TURNSTILE_SECRET: "segredo-falso", BREVO_LISTA_ID: "7", BREVO_MODELO_DOI: "12" };
let chamadas;
let respostaTurnstile;
let statusBrevo;

beforeEach(() => {
  chamadas = [];
  respostaTurnstile = { success: true, hostname: "acervodocs.com" };
  statusBrevo = 201;
  globalThis.fetch = async (url, init) => {
    chamadas.push({ url: String(url), init });
    if (String(url).includes("turnstile")) return new Response(JSON.stringify(respostaTurnstile), { status: 200 });
    return new Response(statusBrevo === 204 ? null : "{}", { status: statusBrevo });
  };
});

function pedido(campos, { origem = "https://acervodocs.com", cabecalhos = {} } = {}) {
  const corpo = new FormData();
  for (const [k, v] of Object.entries(campos)) corpo.append(k, v);
  const headers = new Headers(cabecalhos);
  if (origem) headers.set("origin", origem);
  return new Request("https://acervodocs.com/api/espera", { method: "POST", body: corpo, headers });
}
const valido = { email: "Pessoa@Exemplo.com.br", "cf-turnstile-response": "token-falso" };
const chamar = (req, env = ENV) => onRequestPost({ request: req, env });
const brevo = () => chamadas.find((c) => c.url.includes("brevo"));

test("sem cabeçalho Origin: recusa sem chamar ninguém", async () => {
  const r = await chamar(pedido(valido, { origem: null }));
  assert.equal(r.status, 403);
  assert.equal(chamadas.length, 0);
});

test("envio vindo de outro site: recusa", async () => {
  assert.equal((await chamar(pedido(valido, { origem: "https://golpe.example" }))).status, 403);
  assert.equal((await chamar(pedido(valido, { origem: "https://acervo-1ys.pages.dev.golpe.example" }))).status, 403);
  assert.equal((await chamar(pedido(valido, { origem: "http://acervo-1ys.pages.dev" }))).status, 403);
  assert.equal((await chamar(pedido(valido, { origem: "https://acervodocs.com.golpe.example" }))).status, 403);
  assert.equal((await chamar(pedido(valido, { origem: "http://acervodocs.com" }))).status, 403);
  assert.equal(chamadas.length, 0);
});

test("prévia do próprio site (<hash>.acervo-1ys.pages.dev) é aceita", async () => {
  respostaTurnstile = { success: true, hostname: "35303914.acervo-1ys.pages.dev" };
  const r = await chamar(pedido(valido, { origem: "https://35303914.acervo-1ys.pages.dev" }));
  assert.equal(r.status, 200);
});

test("endereço antigo (acervo-1ys.pages.dev) continua aceito", async () => {
  respostaTurnstile = { success: true, hostname: "acervo-1ys.pages.dev" };
  assert.equal((await chamar(pedido(valido, { origem: "https://acervo-1ys.pages.dev" }))).status, 200);
});

test("corpo grande demais: recusa", async () => {
  const r = await chamar(pedido(valido, { cabecalhos: { "content-length": "50000" } }));
  assert.equal(r.status, 413);
  assert.equal(chamadas.length, 0);
});

test("campo-isca preenchido: finge sucesso e não chama ninguém", async () => {
  const r = await chamar(pedido({ ...valido, site: "https://spam.example" }));
  assert.equal(r.status, 200);
  assert.equal(chamadas.length, 0);
});

test("e-mail inválido: 400", async () => {
  assert.equal((await chamar(pedido({ ...valido, email: "sem-arroba" }))).status, 400);
  assert.equal((await chamar(pedido({ ...valido, email: `${"a".repeat(250)}@x.com` }))).status, 400);
});

test("falta qualquer configuração: 503 e nada sai (fecha por padrão)", async () => {
  for (const falta of ["BREVO_API_KEY", "TURNSTILE_SECRET", "BREVO_LISTA_ID", "BREVO_MODELO_DOI"]) {
    const env = { ...ENV };
    delete env[falta];
    const r = await chamar(pedido(valido), env);
    assert.equal(r.status, 503, falta);
  }
  assert.equal(chamadas.length, 0);
});

test("sem a verificação de humano: 403 e o Brevo não é chamado", async () => {
  const r = await chamar(pedido({ email: "pessoa@exemplo.com.br" }));
  assert.equal(r.status, 403);
  assert.equal(chamadas.length, 0);
});

test("verificação de humano recusada pelo Cloudflare: 403 e o Brevo não é chamado", async () => {
  respostaTurnstile = { success: false, "error-codes": ["invalid-input-response"] };
  const r = await chamar(pedido(valido));
  assert.equal(r.status, 403);
  assert.equal(brevo(), undefined);
});

test("verificação de humano feita em outro site: 403", async () => {
  respostaTurnstile = { success: true, hostname: "golpe.example" };
  const r = await chamar(pedido(valido));
  assert.equal(r.status, 403);
  assert.equal(brevo(), undefined);
});

test("tudo certo: pede ao Brevo a confirmação por e-mail, não inscreve direto", async () => {
  const r = await chamar(pedido(valido, { cabecalhos: { "cf-connecting-ip": "203.0.113.9" } }));
  assert.equal(r.status, 200);
  const ts = chamadas.find((c) => c.url.includes("turnstile"));
  assert.equal(ts.init.body.get("secret"), "segredo-falso");
  assert.equal(ts.init.body.get("response"), "token-falso");
  assert.equal(ts.init.body.get("remoteip"), "203.0.113.9");
  const b = brevo();
  assert.equal(b.url, "https://api.brevo.com/v3/contacts/doubleOptinConfirmation");
  assert.equal(b.init.headers["api-key"], "chave-falsa");
  assert.deepEqual(JSON.parse(b.init.body), {
    email: "pessoa@exemplo.com.br",
    includeListIds: [7],
    templateId: 12,
    redirectionUrl: "https://acervodocs.com/lista-confirmada",
  });
});

test("contato que já existia (204 do Brevo) também conta como sucesso", async () => {
  statusBrevo = 204;
  assert.equal((await chamar(pedido(valido))).status, 200);
});

test("Brevo falhou: 502, sem fingir sucesso", async () => {
  statusBrevo = 500;
  assert.equal((await chamar(pedido(valido))).status, 502);
});

test("domínio próprio no futuro, por HOSTS_EXTRA", async () => {
  respostaTurnstile = { success: true, hostname: "acervo.com.br" };
  const env = { ...ENV, HOSTS_EXTRA: "acervo.com.br" };
  assert.equal((await chamar(pedido(valido, { origem: "https://acervo.com.br" }), env)).status, 200);
  assert.equal((await chamar(pedido(valido, { origem: "https://acervo.com.br" }))).status, 403);
});
