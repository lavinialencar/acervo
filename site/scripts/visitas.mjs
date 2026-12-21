// Lê a contagem de visitas por origem (DECISOES parte 71) e imprime as tabelas. Quem roda é o Claude, com o login da
// Cloudflare que já existe no Mac; ela não digita nada. De dentro de site/:
//   node scripts/visitas.mjs              últimos 30 dias, banco do site no ar
//   node scripts/visitas.mjs 7            últimos 7 dias
//   node scripts/visitas.mjs 30 --previa  banco da prévia (testes)
// "Chegada" é visita que veio de fora (busca, IA, rede, link, direto); "Dentro do site" é quem já estava navegando.
// Depois vêm o Tenho direito? (aberturas e resultados vistos, parte 105) e as leituras por robô (DECISOES parte 72):
// quantas vezes cada IA leu cada guia, separado de gente.
import { execFileSync } from "node:child_process";
import { grupo, leitor, diaDeBrasilia, EVENTO_RESULTADO } from "../src/lib/contagem.mjs";

const args = process.argv.slice(2);
const previa = args.includes("--previa");
const dias = Number(args.find((a) => /^\d+$/.test(a)) || 30);
const banco = previa ? "acervo-visitas-previa" : "acervo-visitas";
const desde = diaDeBrasilia(Date.now() - (dias - 1) * 86400e3);

function sql(q) {
  const extra = previa ? ["--env", "preview"] : [];
  const saida = execFileSync("npx", ["wrangler", "d1", "execute", banco, "--remote", "--json", ...extra, "--command", q], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  return JSON.parse(saida)[0].results;
}

const [geral] = sql("SELECT MAX(dia) AS ultimo, MIN(dia) AS primeiro, COALESCE(SUM(n), 0) AS total FROM visitas");
const linhas = sql(`SELECT dia, pagina, origem, utm, n FROM visitas WHERE dia >= '${desde}'`).map((l) => ({ ...l, ...grupo(l.origem, l.utm) }));

const fmt = (n) => n.toLocaleString("pt-BR");
const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : "0%");
const tabela = (cab, rows) => !rows.length ? "Nada no período." : [`| ${cab.join(" | ")} |`, `|${cab.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
const soma = (arr, chave) => {
  const m = new Map();
  for (const l of arr) m.set(chave(l), (m.get(chave(l)) || 0) + l.n);
  return [...m].sort((a, b) => b[1] - a[1]);
};

const hoje = diaDeBrasilia();
const parado = geral.ultimo ? Math.round((Date.parse(hoje) - Date.parse(geral.ultimo)) / 86400e3) : null;
console.log(`# Visitas por origem, ${banco}`);
console.log(`Período: ${desde} a ${hoje} (${dias} ${dias === 1 ? "dia" : "dias"}). Contando desde ${geral.primeiro || "nunca"}, ${fmt(geral.total)} visitas no total.`);
console.log(geral.ultimo
  ? `Último dia com visita: ${geral.ultimo}${parado >= 2 ? `, ${parado} dias sem nada: conferir se a contagem parou (binding VISITAS, limite do plano grátis)` : ""}.`
  : "O banco ainda não tem nenhuma visita.");

const chegadas = linhas.filter((l) => l.tipo !== "interno");
const totalChegadas = chegadas.reduce((s, l) => s + l.n, 0);
const internas = linhas.reduce((s, l) => s + (l.tipo === "interno" ? l.n : 0), 0);
console.log(`\nChegadas de fora: ${fmt(totalChegadas)}. Páginas abertas dentro do site: ${fmt(internas)}.\n`);

const nomeTipo = { IA: "IA", busca: "Busca", rede: "Rede e site", direto: "Direto (sem origem)", outro: "Outro site" };
console.log("## Por tipo\n");
console.log(tabela(["Tipo", "Chegadas", "Parte"], soma(chegadas, (l) => l.tipo).map(([t, n]) => [nomeTipo[t] || t, fmt(n), pct(n, totalChegadas)])));

console.log("\n## Por origem\n");
console.log(tabela(["Origem", "Tipo", "Chegadas", "Parte"], soma(chegadas, (l) => `${l.nome}\t${l.tipo}`).map(([k, n]) => {
  const [nome, tipo] = k.split("\t");
  return [nome, nomeTipo[tipo] || tipo, fmt(n), pct(n, totalChegadas)];
})));

const ias = chegadas.filter((l) => l.tipo === "IA");
console.log("\n## Vindas de IA, por página\n");
console.log(ias.length
  ? tabela(["Página", "IA", "Chegadas"], soma(ias, (l) => `${l.pagina}\t${l.nome}`).map(([k, n]) => [...k.split("\t"), fmt(n)]))
  : "Nenhuma no período.");

console.log("\n## Por página (25 com mais chegadas)\n");
const porPagina = new Map();
for (const l of chegadas) {
  const p = porPagina.get(l.pagina) || { total: 0, busca: 0, IA: 0, outras: 0 };
  p.total += l.n;
  if (l.tipo === "busca") p.busca += l.n;
  else if (l.tipo === "IA") p.IA += l.n;
  else p.outras += l.n;
  porPagina.set(l.pagina, p);
}
console.log(tabela(["Página", "Chegadas", "Busca", "IA", "Outras"], [...porPagina].sort((a, b) => b[1].total - a[1].total).slice(0, 25)
  .map(([p, v]) => [p, fmt(v.total), fmt(v.busca), fmt(v.IA), fmt(v.outras)])));

console.log("\n## Por dia\n");
const porDia = new Map();
for (const l of chegadas) {
  const d = porDia.get(l.dia) || { total: 0, IA: 0 };
  d.total += l.n;
  if (l.tipo === "IA") d.IA += l.n;
  porDia.set(l.dia, d);
}
console.log(tabela(["Dia", "Chegadas", "De IA"], [...porDia].sort((a, b) => b[0].localeCompare(a[0])).map(([d, v]) => [d, fmt(v.total), fmt(v.IA)])));

// Tenho direito? (DECISOES parte 105): quantas vezes a página abriu e quantas vezes o resultado apareceu, por dia.
// Abertura conta toda visita de gente à página, de fora ou de dentro do site; o resultado conta uma vez por abertura.
let eventos = null;
try {
  eventos = sql(`SELECT dia, evento, n FROM eventos WHERE dia >= '${desde}'`);
} catch {
  // banco sem a tabela eventos: rodar scripts/visitas.sql nele
}
console.log("\n# Tenho direito?\n");
if (!eventos) {
  console.log("A tabela eventos não existe neste banco. Criar com scripts/visitas.sql.");
} else {
  const td = new Map();
  for (const l of linhas.filter((x) => x.pagina === "/tenho-direito")) {
    const d = td.get(l.dia) || { abriu: 0, viu: 0 };
    d.abriu += l.n;
    td.set(l.dia, d);
  }
  for (const e of eventos.filter((x) => x.evento === EVENTO_RESULTADO)) {
    const d = td.get(e.dia) || { abriu: 0, viu: 0 };
    d.viu += e.n;
    td.set(e.dia, d);
  }
  const t = [...td.values()].reduce((s, d) => ({ abriu: s.abriu + d.abriu, viu: s.viu + d.viu }), { abriu: 0, viu: 0 });
  console.log(`No período: ${fmt(t.abriu)} aberturas da página e ${fmt(t.viu)} resultados vistos (${pct(t.viu, t.abriu)}).`);
  console.log("O resultado só é contado desde 21/12/2026; antes disso a coluna fica em zero.\n");
  console.log(tabela(["Dia", "Aberturas", "Resultados vistos", "Parte"], [...td].sort((a, b) => b[0].localeCompare(a[0]))
    .map(([d, v]) => [d, fmt(v.abriu), fmt(v.viu), pct(v.viu, v.abriu)])));
}

// Leituras por robô (DECISOES parte 72). A versão .md de um guia soma com o guia.
let leituras = null;
try {
  leituras = sql(`SELECT dia, pagina, robo, n FROM leituras WHERE dia >= '${desde}'`)
    .map((l) => ({ ...l, ...leitor(l.robo), guia: l.pagina.replace(/\.md$/, "") }));
} catch {
  // banco sem a tabela leituras: rodar scripts/visitas.sql nele
}
console.log("\n# Leituras de robôs de IA e de busca\n");
if (!leituras) {
  console.log("A tabela leituras não existe neste banco. Criar com scripts/visitas.sql.");
} else {
  console.log("O robô é contado pelo nome que ele mesmo põe no pedido; robô que esconde o nome não aparece aqui.");
  console.log("Gemini e Copilot não têm robô próprio: o Google lê com o Googlebot e a Microsoft com o bingbot, então a leitura");
  console.log("pra responder no Gemini ou no Copilot não dá pra separar por aqui. A chegada de quem clicou neles está em");
  console.log("\"Vindas de IA\", acima, e as impressões do Google com IA ficam no Search Console.\n");
  const totalLeituras = leituras.reduce((t, l) => t + l.n, 0);
  const nomeLeitura = { resposta: "Pra responder alguém agora", busca: "Pra montar busca (de IA ou comum)", treino: "Pra treinar modelo", outro: "Outro" };
  console.log("## Por tipo\n");
  console.log(tabela(["Tipo", "Leituras", "Parte"], soma(leituras, (l) => l.tipo).map(([t, n]) => [nomeLeitura[t] || t, fmt(n), pct(n, totalLeituras)])));

  console.log("\n## Por robô\n");
  console.log(tabela(["Robô", "Empresa", "Tipo", "Leituras"], soma(leituras, (l) => l.robo).map(([r, n]) => {
    const { empresa, tipo } = leitor(r);
    return [r, empresa, nomeLeitura[tipo] || tipo, fmt(n)];
  })));

  // O número que interessa: a IA leu o guia pra responder alguém, e quantas pessoas clicaram de volta.
  console.log("\n## Lidas pra responder alguém, por página (25 com mais)\n");
  const cruz = new Map();
  for (const l of leituras.filter((x) => x.tipo === "resposta")) {
    const c = cruz.get(l.guia) || { lidas: 0, chegadas: 0, robos: new Set() };
    c.lidas += l.n;
    c.robos.add(l.robo);
    cruz.set(l.guia, c);
  }
  for (const v of ias) {
    const c = cruz.get(v.pagina) || { lidas: 0, chegadas: 0, robos: new Set() };
    c.chegadas += v.n;
    cruz.set(v.pagina, c);
  }
  console.log(tabela(["Página", "Lida pra responder", "Chegadas vindas de IA", "Quem leu"], [...cruz]
    .sort((a, b) => b[1].lidas - a[1].lidas || b[1].chegadas - a[1].chegadas).slice(0, 25)
    .map(([p, c]) => [p, fmt(c.lidas), fmt(c.chegadas), [...c.robos].join(", ") || "-"])));

  console.log("\n## Leituras por dia\n");
  const porDiaL = new Map();
  for (const l of leituras) {
    const d = porDiaL.get(l.dia) || { resposta: 0, busca: 0, treino: 0 };
    if (l.tipo in d) d[l.tipo] += l.n;
    porDiaL.set(l.dia, d);
  }
  console.log(tabela(["Dia", "Pra responder", "Busca", "Treino"], [...porDiaL].sort((a, b) => b[0].localeCompare(a[0]))
    .map(([d, v]) => [d, fmt(v.resposta), fmt(v.busca), fmt(v.treino)])));
}
