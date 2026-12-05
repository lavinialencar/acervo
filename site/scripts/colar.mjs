// Linha órfã: roda depois do `astro build`, antes da trava. O `text-wrap: pretty` do navegador
// não segura a palavra sozinha na última linha em todo lugar: o Chrome deixou órfãs no ar em
// 01/12/2026 a 390 e 360 px (célula da tabela de prazos, rodapé, parágrafo do passo), e a
// palavra com hífen ("e-MEC", "má-fé.") ele nem conta como uma só. Aqui, em cada bloco de texto
// (p, li, summary, label, td, th, dd, dt, figcaption, blockquote e o inline que a folha de
// estilo põe em linha própria, listado em CLASSE_BLOCO), o espaço antes da última palavra vira
// espaço não separável (U+00A0): as duas últimas palavras descem juntas. A palavra com hífen
// ainda ganha <sem-quebra> (white-space: nowrap no global.css), pra não partir no hífen. Nenhum
// caractere visível é trocado (busca e cópia continuam iguais). Endereço, palavra longa, par
// longo e bloco de até 2 palavras ficam como estão. Antes disso, o número cola à unidade ("90 dias",
// "art. 50"), em qualquer texto da página.
// DECISOES.md, partes 29, 39, 63 e 65. Uso: `node scripts/colar.mjs` (já dentro do `npm run build`).
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const BLOCOS = new Set(["p", "li", "summary", "label", "td", "th", "dd", "dt", "figcaption", "blockquote", "h1", "h2", "h3", "h4"]);
// Título (h1 a h4) entra desde 04/12/2026: o `text-wrap: balance` deixava a última palavra sozinha a 360 e 390
// ("Como fazer / testamento", "O que é guarda / compartilhada"). O par colado no título tem teto próprio,
// medido a 360 px (h1 de 36 a 44 px, h2 de 24 a 30 px, h3 de 19 a 20 px, miolo de 278 a 328 px).
const TITULO = { h1: 16, h2: 22, h3: 24, h4: 24 };
// Elemento inline que a folha de estilo põe em linha própria (flex, block): o .botao, o "Onde fazer"
// (.onde), a data da fonte (.f-data), o título e o resumo do cartão da lista de guias (.lg-t, .lg-r: "DASN-/Simei"
// partia no hífen, 04/12/2026) e quem leva a classe "cola".
const CLASSE_BLOCO = /(?:^|\s)(?:m-t|m-fonte|botao|onde|f-data|lg-t|lg-r|cola)(?:\s|$)/;
const VAZIOS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
const NBSP = "\u00a0";
const ABRE = "<sem-quebra>", FECHA = "</sem-quebra>"; // elemento próprio: nenhuma regra de CSS por tag o pega
const MAX_PAR = 24; // penúltima + última palavra com hífen, em caracteres
const MAX_PAR_COMUM = 22; // penúltima + última palavra sem hífen, na célula de tabela (td, th): cabe na coluna estreita
const MAX_PAR_LARGO = 28; // o mesmo par fora da tabela, onde a linha tem a largura do miolo
const TABELA = new Set(["td", "th"]);
const MAX_COMUM = 14; // última palavra sem hífen mais longa que isso já enche a célula de tabela sozinha
const MAX_LONGA = 18; // fora da tabela a linha é larga: "responsabilidades." e "redirecionamento." colam (04/12/2026)
const ESPACO = /[ \t\r\n]/;

// Número e unidade: "até 3 / meses", "art. / 50" e "90 / dias" partiam a 390 px (revisão geral, 05/12/2026). O espaço
// entre o número e a unidade que vem depois (dias, meses, anos, horas...) e entre a abreviação que pede número
// (art., §, nº, R$, Lei, inciso...) e o número (ou o romano do inciso) vira U+00A0. Vale em todo texto fora do
// <head> e do svg, não só no bloco folha: o número parte em qualquer lugar. Só o espaço simples entra.
const UNIDADE = "dias?|m[eê]s|meses|anos?|horas?|semanas?|minutos?|parcelas?|vezes|sal[aá]rios?|km|kg|reais|pontos|%";
const ABREV = "arts?\\.|§§?|n[ºo°]\\.?|n\\.º|R\\$|Leis?|incisos?|al[ií]neas?|Decreto|Resolu[cç][aã]o|Portaria|S[uú]mula|Tema|RN|Provimento";
const NUM_UNIDADE = new RegExp(`(?<=\\d[º°ª]?)[ ](?=(?:${UNIDADE})(?![\\p{L}\\p{N}]))|(?<=(?<![\\p{L}\\p{N}])(?:${ABREV}))[ ](?=\\d|[IVXLC]+\\b)`, "gu");
// O número fecha um <strong> e a unidade vem no texto seguinte ("<strong>4</strong> dias").
const FIM_NUM = /\d[º°ª]?$/u, FIM_ABREV = new RegExp(`(?<![\\p{L}\\p{N}])(?:${ABREV})$`, "u");
const INICIO_UNIDADE = new RegExp(`^[ ](?:${UNIDADE})(?![\\p{L}\\p{N}])`, "u"), INICIO_NUM = /^[ ]\d/;
const INLINE = new Set(["a", "abbr", "b", "cite", "code", "em", "i", "mark", "q", "sem-quebra", "small", "span", "strong", "sub", "sup", "time"]);

// Comentário, conteúdo cru (script, style, textarea, pre) inteiro, tag com atributo entre aspas, texto.
const TOKEN = /<!--[\s\S]*?-->|<(script|style|textarea|pre)\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/\1\s*>|<\/?[a-zA-Z][^\s/>]*(?:[^>"']|"[^"]*"|'[^']*')*>|<![^>]*>|[^<]+|</g;

const nucleoDe = (palavra) => palavra.replace(/^[(«"“'¿¡]+/, "").replace(/[.,;:!?)»"”'…]+$/, "");
// Endereço: tem @, ://, www. ou letra-ponto-letras ("gov.br", "acervodocs.com/"). Número de lei ("15.371/2026)") não é.
const ehEndereco = (nucleo) => /@|:\/\/|www\.|[a-z]\.[a-z]{2,}/i.test(nucleo);

/** A última palavra pede cola com <sem-quebra>? Tem hífen, não é endereço nem palavra longa. */
export function pedeCola(palavra) {
  const nucleo = nucleoDe(palavra);
  if (!/[a-zà-ú0-9]-[a-zà-ú0-9]/i.test(nucleo)) return false;
  if (/[\/@]|\.[a-z]{2,}/i.test(nucleo)) return false;
  return nucleo.length <= 24;
}

/** A última palavra sem hífen pede cola? Tem letra ou número, não é endereço nem palavra longa. */
export function colaComum(palavra, max = MAX_COMUM) {
  const nucleo = nucleoDe(palavra);
  if (!/[a-zà-ú0-9]/i.test(nucleo) || ehEndereco(nucleo)) return false;
  return nucleo.length <= max;
}

/** Cola as duas últimas palavras de cada bloco folha. */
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

  // Número e unidade, antes da cola da última palavra: o par "90 dias" já chega a ela como uma palavra só.
  let unidades = 0;
  {
    let cabeca = 0, svg = 0, anterior = -1; // anterior: o último texto, se depois dele só veio tag inline
    toks.forEach((tk, i) => {
      if (tk.t === "tag") {
        if (tk.nome === "head" && !tk.auto) cabeca += tk.fecha ? -1 : 1;
        if (tk.nome === "svg" && !tk.auto) svg += tk.fecha ? -1 : 1;
        if (!INLINE.has(tk.nome)) anterior = -1;
        return;
      }
      if (tk.t !== "txt" || cabeca > 0 || svg > 0) { anterior = -1; return; }
      let s = tk.s;
      const ant = anterior >= 0 ? toks[anterior].s : "";
      if ((FIM_NUM.test(ant) && INICIO_UNIDADE.test(s)) || (FIM_ABREV.test(ant) && INICIO_NUM.test(s))) { s = NBSP + s.slice(1); unidades++; }
      tk.s = s.replace(NUM_UNIDADE, () => { unidades++; return NBSP; });
      anterior = i;
    });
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
    if (ini === 0) return;
    const ultima = tudo.slice(ini, fim);
    const tabela = TABELA.has(b.nome);
    const hifen = pedeCola(ultima);
    // Domínio curto sem caminho ("consumidor.gov.br") cola fora da tabela: cabe na linha como palavra comum.
    const dominio = !tabela && /^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(nucleoDe(ultima)) && nucleoDe(ultima).length <= 18;
    if (!hifen && !dominio && !colaComum(ultima, tabela ? MAX_COMUM : MAX_LONGA)) return;
    let ei = ini; // [ei, ini) é o espaço antes da última palavra
    while (ei > 0 && ESPACO.test(tudo[ei - 1])) ei--;
    if (ei === 0 || tudo.slice(0, ei).trim().split(/[ \t\r\n]+/).length < 2) return; // bloco de até 2 palavras
    let pi = ei; // [pi, ei) é a penúltima palavra
    while (pi > 0 && !ESPACO.test(tudo[pi - 1])) pi--;
    const penultima = tudo.slice(pi, ei);
    if (ehEndereco(nucleoDe(penultima))) return; // penúltima é endereço: não prende a ele
    // Penúltima com hífen também ganha <sem-quebra>: senão o par desce junto mas parte no hífen dela
    // ("pós-/parto imediato.", "e-/mail comum.", 04/12/2026).
    const penHifen = pedeCola(penultima);
    const limite = TITULO[b.nome] ?? (tabela ? (hifen ? MAX_PAR : MAX_PAR_COMUM) : Math.max(MAX_PAR, MAX_PAR_LARGO));
    if (fim - pi > limite) return; // par longo demais pra coluna: fica como está
    // Edições por texto: o espaço [ei, ini) vira um U+00A0 (mesmo dividido entre dois textos) e,
    // se a última palavra estiver inteira num texto só, ela ganha <sem-quebra> pra não partir no hífen.
    const edicoes = b.textos.map(() => []);
    let pos = 0, posto = false;
    b.textos.forEach((i, k) => {
      const a = pos, z = pos + partes[k].length;
      pos = z;
      const de = Math.max(ei, a), ate = Math.min(ini, z);
      if (de < ate) { edicoes[k].push([de - a, ate - a, posto ? "" : NBSP]); posto = true; }
      if (hifen && ini >= a && fim <= z) edicoes[k].push([ini - a, ini - a, ABRE], [fim - a, fim - a, FECHA]);
      if (penHifen && pi >= a && ei <= z) edicoes[k].push([pi - a, pi - a, ABRE], [ei - a, ei - a, FECHA]);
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
        bloco = { textos: [], folha: true, nome: tk.nome };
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
  if (saida.split(NBSP).length - html.split(NBSP).length !== colas + unidades) throw new Error("colar: contagem de colas não bate");
  return { html: saida, colas, unidades };
}

function paginas(dir) {
  return readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? paginas(f) : n.endsWith(".html") ? [f] : [];
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dist = process.env.COLAR_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
  let total = 0, numeros = 0, arquivos = 0;
  for (const f of paginas(dist)) {
    const orig = readFileSync(f, "utf8");
    const { html, colas, unidades } = colar(orig);
    if (colas || unidades) { writeFileSync(f, html); total += colas; numeros += unidades; arquivos++; }
  }
  console.log(`colar: ${total} última(s) palavra(s) coladas à anterior e ${numeros} número(s) colados à unidade em ${arquivos} página(s)`);
}
