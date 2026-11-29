// Linha órfã com hífen: roda depois do `astro build`, antes da trava. O `text-wrap: pretty`
// do navegador não trata como órfã a última palavra sozinha quando ela tem hífen ("e-MEC",
// "má-fé.", "seguro-desemprego."), porque conta como dois pedaços. Aqui, em cada bloco de texto
// (p, li, summary, label, td, th, dd, dt, figcaption, blockquote e o título do passo da linha do
// tempo, .m-t), quando a última palavra tem hífen, o espaço antes dela vira espaço não
// separável (U+00A0) e ela ganha <sem-quebra> (white-space: nowrap no global.css), pra não partir
// no hífen: as duas últimas palavras descem juntas. O hífen nunca é trocado (busca e cópia
// continuam iguais). Endereço, palavra longa, par com mais de 24 caracteres e bloco de até 2
// palavras ficam como estão.
// DECISOES.md, parte 29. Uso: `node scripts/colar.mjs` (já dentro do `npm run build`).
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const BLOCOS = new Set(["p", "li", "summary", "label", "td", "th", "dd", "dt", "figcaption", "blockquote"]);
const CLASSE_BLOCO = /(?:^|\s)m-t(?:\s|$)/;
const VAZIOS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
const NBSP = "\u00a0";
const ABRE = "<sem-quebra>", FECHA = "</sem-quebra>"; // elemento próprio: nenhuma regra de CSS por tag o pega
const MAX_PAR = 24; // penúltima + última palavra, em caracteres
const ESPACO = /[ \t\r\n]/;

// Comentário, conteúdo cru (script, style, textarea, pre) inteiro, tag com atributo entre aspas, texto.
const TOKEN = /<!--[\s\S]*?-->|<(script|style|textarea|pre)\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/\1\s*>|<\/?[a-zA-Z][^\s/>]*(?:[^>"']|"[^"]*"|'[^']*')*>|<![^>]*>|[^<]+|</g;

/** A última palavra pede cola? Tem hífen, não é endereço nem palavra longa. */
export function pedeCola(palavra) {
  const nucleo = palavra.replace(/^[(«"“'¿¡]+/, "").replace(/[.,;:!?)»"”'…]+$/, "");
  if (!/[a-zà-ú0-9]-[a-zà-ú0-9]/i.test(nucleo)) return false;
  if (/[\/@]|\.[a-z]{2,}/i.test(nucleo)) return false;
  return nucleo.length <= 24;
}

/** Cola as duas últimas palavras de cada bloco folha cuja última palavra tem hífen. */
export function colar(html) {
  const toks = [];
  for (const m of html.matchAll(TOKEN)) {
    const s = m[0];
    if (s.startsWith("<!--") || s.startsWith("<!") || m[1]) { toks.push({ t: "cru", s }); continue; }
    if (s.startsWith("<") && s.length > 1) {
      const fecha = s[1] === "/";
      const nome = s.slice(fecha ? 2 : 1).match(/^[^\s/>]+/)[0].toLowerCase();
      toks.push({ t: "tag", s, nome, fecha, auto: !fecha && (VAZIOS.has(nome) || /\/>$/.test(s)), classe: (s.match(/\sclass\s*=\s*(?:"([^"]*)"|'([^']*)')/) || [])[1] ?? "" });
      continue;
    }
    toks.push({ t: "txt", s });
  }

  const pilha = []; // elementos abertos: { nome, bloco }
  let colas = 0;
  const fechar = (b) => {
    if (!b.folha || !b.textos.length) return;
    const partes = b.textos.map((i) => toks[i].s);
    const tudo = partes.join("");
    let fim = tudo.length;
    while (fim > 0 && ESPACO.test(tudo[fim - 1])) fim--;
    let ini = fim;
    while (ini > 0 && !ESPACO.test(tudo[ini - 1])) ini--;
    if (ini === 0 || !pedeCola(tudo.slice(ini, fim))) return;
    let ei = ini; // [ei, ini) é o espaço antes da última palavra
    while (ei > 0 && ESPACO.test(tudo[ei - 1])) ei--;
    if (ei === 0 || tudo.slice(0, ei).trim().split(/[ \t\r\n]+/).length < 2) return; // bloco de até 2 palavras
    let pi = ei; // [pi, ei) é a penúltima palavra
    while (pi > 0 && !ESPACO.test(tudo[pi - 1])) pi--;
    if (fim - pi > MAX_PAR) return; // par longo demais pra coluna estreita: fica como está
    // Edições por texto: o espaço [ei, ini) vira um U+00A0 (mesmo dividido entre dois textos) e,
    // se a última palavra estiver inteira num texto só, ela ganha <sem-quebra> pra não partir no hífen.
    const edicoes = b.textos.map(() => []);
    let pos = 0, posto = false;
    b.textos.forEach((i, k) => {
      const a = pos, z = pos + partes[k].length;
      pos = z;
      const de = Math.max(ei, a), ate = Math.min(ini, z);
      if (de < ate) { edicoes[k].push([de - a, ate - a, posto ? "" : NBSP]); posto = true; }
      if (ini >= a && fim <= z) edicoes[k].push([ini - a, ini - a, ABRE], [fim - a, fim - a, FECHA]);
    });
    b.textos.forEach((i, k) => {
      let s = partes[k];
      for (const [de, ate, novo] of edicoes[k].sort((x, y) => y[0] - x[0] || y[1] - x[1])) s = s.slice(0, de) + novo + s.slice(ate);
      toks[i].s = s;
    });
    colas++;
  };

  toks.forEach((tk, i) => {
    if (tk.t === "txt") {
      if (pilha.some((e) => e.nome === "svg")) return;
      const b = [...pilha].reverse().find((e) => e.bloco)?.bloco;
      if (b) b.textos.push(i);
      return;
    }
    if (tk.t !== "tag" || tk.auto) return;
    if (!tk.fecha) {
      const ehBloco = BLOCOS.has(tk.nome) || CLASSE_BLOCO.test(tk.classe);
      let bloco = null;
      if (ehBloco) {
        for (const e of pilha) if (e.bloco) e.bloco.folha = false;
        bloco = { textos: [], folha: true };
      }
      pilha.push({ nome: tk.nome, bloco });
      return;
    }
    const at = pilha.map((e) => e.nome).lastIndexOf(tk.nome);
    if (at < 0) return;
    while (pilha.length > at) { const e = pilha.pop(); if (e.bloco) fechar(e.bloco); }
  });
  while (pilha.length) { const e = pilha.pop(); if (e.bloco) fechar(e.bloco); }

  const saida = toks.map((t) => t.s).join("");
  // Trava: além dos espaços trocados e do <sem-quebra>, nada mudou.
  const sem = (x) => x.replaceAll(ABRE, "").replaceAll(FECHA, "").replace(/[\s\u00a0]+/g, "");
  if (sem(saida) !== sem(html)) throw new Error("colar: o HTML mudou além dos espaços");
  if (saida.split(NBSP).length - html.split(NBSP).length !== colas) throw new Error("colar: contagem de colas não bate");
  return { html: saida, colas };
}

function paginas(dir) {
  return readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? paginas(f) : n.endsWith(".html") ? [f] : [];
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dist = process.env.COLAR_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
  let total = 0, arquivos = 0;
  for (const f of paginas(dist)) {
    const orig = readFileSync(f, "utf8");
    const { html, colas } = colar(orig);
    if (colas) { writeFileSync(f, html); total += colas; arquivos++; }
  }
  console.log(`colar: ${total} palavra(s) com hífen coladas à anterior em ${arquivos} página(s)`);
}
