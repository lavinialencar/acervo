// Lê o Search Console de acervodocs.com com a conta de serviço da leitura de busca (acesso.md no Br[AI]n).
// Sem dependência: só Node 18+ (crypto e fetch nativos).
//
// Uso, de dentro de site/:
//   node scripts/ler-search-console.mjs                       28 dias até o dado mais novo
//   node scripts/ler-search-console.mjs --dias 7
//   node scripts/ler-search-console.mjs --inicio 2026-11-29 --fim 2026-12-08
//   node scripts/ler-search-console.mjs --saida /caminho/leitura.json
//
// Chave: caminho em ACERVO_GSC_KEY ou ~/.config/acervo/search-console.json, sempre fora do repositório e do Drive.
// Na nuvem, a Action numeros.yml grava o segredo ACERVO_GSC_KEY num arquivo temporário e apaga depois.
// Saída 2: sem chave. Saída 3: o Google recusou (a conta ainda sem permissão na propriedade).

import { createSign } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const PROPRIEDADE = "sc-domain:acervodocs.com";
const ESCOPO = "https://www.googleapis.com/auth/webmasters.readonly";

const args = process.argv.slice(2);
const arg = (nome) => {
  const i = args.indexOf(`--${nome}`);
  return i >= 0 ? args[i + 1] : undefined;
};

const caminhoChave = process.env.ACERVO_GSC_KEY || join(homedir(), ".config/acervo/search-console.json");
let chave;
try {
  chave = JSON.parse(readFileSync(caminhoChave, "utf8"));
} catch {
  console.error(`Sem chave em ${caminhoChave}. Search Console sem acesso automático.`);
  process.exit(2);
}

const b64url = (x) => Buffer.from(x).toString("base64url");

async function token() {
  const agora = Math.floor(Date.now() / 1000);
  const cab = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const corpo = b64url(
    JSON.stringify({ iss: chave.client_email, scope: ESCOPO, aud: chave.token_uri, iat: agora, exp: agora + 3600 }),
  );
  const assinatura = createSign("RSA-SHA256").update(`${cab}.${corpo}`).sign(chave.private_key, "base64url");
  const r = await fetch(chave.token_uri, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${cab}.${corpo}.${assinatura}`,
    }),
  });
  const j = await r.json();
  if (!j.access_token) throw new Error(`token recusado: ${j.error || r.status}`);
  return j.access_token;
}

const dia = (d) => d.toISOString().slice(0, 10);
const fim = arg("fim") || dia(new Date(Date.now() - 86400000));
const inicio = arg("inicio") || dia(new Date(new Date(fim).getTime() - (Number(arg("dias") || 28) - 1) * 86400000));

async function consulta(tk, dimensions) {
  const linhas = [];
  for (let startRow = 0; ; startRow += 25000) {
    const r = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(PROPRIEDADE)}/searchAnalytics/query`,
      {
        method: "POST",
        headers: { authorization: `Bearer ${tk}`, "content-type": "application/json" },
        body: JSON.stringify({ startDate: inicio, endDate: fim, dimensions, type: "web", dataState: "all", rowLimit: 25000, startRow }),
      },
    );
    const j = await r.json();
    if (j.error) throw new Error(`${r.status} ${j.error.message}`);
    const rows = j.rows || [];
    linhas.push(
      ...rows.map((x) => ({
        ...Object.fromEntries(dimensions.map((d, i) => [d, x.keys[i]])),
        cliques: x.clicks,
        impressoes: x.impressions,
        ctr: Number((x.ctr * 100).toFixed(2)),
        posicao: Number(x.position.toFixed(1)),
      })),
    );
    if (rows.length < 25000) return linhas;
  }
}

let tk, totais;
try {
  tk = await token();
  [totais] = await consulta(tk, []);
} catch (e) {
  // 403: a conta de serviço ainda não está em Usuários e permissões da propriedade.
  console.error(`Search Console recusou a leitura: ${e.message}`);
  process.exit(String(e.message).startsWith("403") ? 3 : 1);
}
const leitura = {
  propriedade: PROPRIEDADE,
  inicio,
  fim,
  lidoEm: new Date().toISOString(),
  totais: totais || { cliques: 0, impressoes: 0, ctr: 0, posicao: 0 },
  porDia: await consulta(tk, ["date"]),
  porPagina: await consulta(tk, ["page"]),
  porBusca: await consulta(tk, ["query"]),
  porPaginaEBusca: await consulta(tk, ["page", "query"]),
  porAparelho: await consulta(tk, ["device"]),
};

const saida = arg("saida");
if (saida) writeFileSync(saida, JSON.stringify(leitura, null, 2));

const t = leitura.totais;
console.log(`Search Console ${inicio} a ${fim}: ${t.cliques} cliques, ${t.impressoes} impressões, CTR ${t.ctr}%, posição ${t.posicao}`);
console.log(`${leitura.porPagina.length} páginas, ${leitura.porBusca.length} buscas${saida ? `, gravado em ${saida}` : ""}`);
