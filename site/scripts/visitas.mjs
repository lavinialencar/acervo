// Lê a contagem de visitas por origem (DECISOES parte 70) e imprime as tabelas. Quem roda é o Claude, com o login da
// Cloudflare que já existe no Mac; ela não digita nada. De dentro de site/:
//   node scripts/visitas.mjs              últimos 30 dias, banco do site no ar
//   node scripts/visitas.mjs 7            últimos 7 dias
//   node scripts/visitas.mjs 30 --previa  banco da prévia (testes)
// "Chegada" é visita que veio de fora (busca, IA, rede, link, direto); "Dentro do site" é quem já estava navegando.
import { execFileSync } from "node:child_process";
import { grupo, diaDeBrasilia } from "../src/lib/contagem.mjs";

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
