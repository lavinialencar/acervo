// Trava do site: roda depois do `astro build` e quebra o build se um guia fere as regras
// fixas do Acervo (DECISOES.md, 29/11/2026). Lê o Markdown gerado de cada guia
// (dist/guias/<slug>.md, com tipo de prazo e fonte por passo) e o código-fonte dos guias.
// Erro quebra o build; aviso só aparece. Uso: `npm run conferir` (ou dentro do `npm run build`).
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = process.env.CONFERIR_DIST ?? join(raiz, "dist");
const erros = [];
const avisos = [];
const erro = (onde, msg) => erros.push(`${onde}: ${msg}`);
const aviso = (onde, msg) => avisos.push(`${onde}: ${msg}`);

if (!existsSync(join(dist, "guias"))) {
  console.error("conferir: rode o build antes (dist/guias não existe)");
  process.exit(1);
}

// 1. Travessão: nunca, em lugar nenhum do texto (regra dela).
const TRAVESSAO = /[–—]/;
// 2. Conselho: o site informa, não aconselha.
const CONSELHO = [
  /\bvocê deve\b/i, /\bvoce deve\b/i, /\bvale a pena\b/i, /\brecomendamos\b/i, /\baconselhamos\b/i,
  /\bsugerimos\b/i, /\bo ideal é\b/i, /\bnão deixe de\b/i, /\bnão perca\b/i, /\bo melhor é\b/i,
];
// 3. Fonte que é tribunal nunca sustenta "prazo da lei" (súmula não é lei).
const LEI = /\bLei\b|Lei Complementar|\bLC\b|\bCDC\b|\bCLT\b|\bCTB\b|Constituição|\bCF\b|\bADCT\b|Código|Decreto-Lei/;
const TRIBUNAL = /súmula|\bSTJ\b|\bSTF\b|\bTST\b|\btese\b|\bADI\b|\bADPF\b|jurisprud|acórdão|tribunal/i;

const hoje = new Date().toISOString().slice(0, 10);
const srcGuias = join(raiz, "src", "guias");
const arquivos = readdirSync(srcGuias).filter((f) => f.endsWith(".ts") && f !== "index.ts");
const slugs = new Set(arquivos.map((f) => f.replace(/\.ts$/, "")));
const desenhos = readFileSync(join(raiz, "src", "data", "desenhos.ts"), "utf8");
const chavesDesenho = new Set([...desenhos.matchAll(/^\s{2}([a-z]+): \[/gm)].map((m) => m[1]));
const ordens = new Map();

for (const arq of arquivos) {
  const slug = arq.replace(/\.ts$/, "");
  const fonte = readFileSync(join(srcGuias, arq), "utf8");
  const onde = `src/guias/${arq}`;

  fonte.split("\n").forEach((linha, i) => {
    if (TRAVESSAO.test(linha)) erro(`${onde}:${i + 1}`, "travessão (— ou –); use vírgula, dois-pontos ou ponto");
  });

  const desenho = fonte.match(/desenho:\s*"([^"]+)"/)?.[1];
  if (desenho && !chavesDesenho.has(desenho)) erro(onde, `desenho "${desenho}" não existe em src/data/desenhos.ts`);

  const rel = fonte.match(/relacionados:\s*\[([^\]]*)\]/)?.[1];
  for (const r of rel ? [...rel.matchAll(/"([^"]+)"/g)].map((m) => m[1]) : []) {
    if (!slugs.has(r)) erro(onde, `relacionado "${r}" não é guia do site`);
  }
  for (const m of fonte.matchAll(/\]\(\/guias\/([a-z0-9-]+)\)/g)) {
    if (!slugs.has(m[1])) erro(onde, `link "/guias/${m[1]}" no texto não é guia do site`);
  }

  const ordem = fonte.match(/ordem:\s*(\d+)/)?.[1];
  if (ordem) ordens.set(ordem, [...(ordens.get(ordem) ?? []), slug]);

  const titulo = fonte.match(/tituloSeo:\s*"([^"]*)"/)?.[1] ?? "";
  if (titulo.length > 60) erro(onde, `tituloSeo com ${titulo.length} caracteres, o máximo é 60 (acima de 51 o título sai sem "| Acervo")`);
  const descricao = fonte.match(/descricao:\s*"((?:[^"\\]|\\.)*)"/)?.[1] ?? "";
  if (descricao.length > 165) aviso(onde, `descricao com ${descricao.length} caracteres (alvo: até 155)`);

  // O Markdown gerado tem o texto final de cada passo, com tipo de prazo e fonte.
  const md = join(dist, "guias", `${slug}.md`);
  if (!existsSync(md)) { erro(onde, "o build não gerou dist/guias/" + slug + ".md"); continue; }
  const texto = readFileSync(md, "utf8");
  const linhas = texto.split("\n");

  linhas.forEach((l, i) => {
    if (TRAVESSAO.test(l)) erro(`${slug}.md:${i + 1}`, "travessão (— ou –) no texto final (pode vir do guia do app)");
    for (const re of CONSELHO) if (re.test(l)) erro(`${slug}.md:${i + 1}`, `soa como conselho ("${l.match(re)[0]}"): o site informa, não aconselha`);
  });

  const conferido = texto.match(/Conferido na fonte oficial em: (\d{4}-\d{2}-\d{2})/)?.[1];
  if (conferido && conferido > hoje) erro(onde, `conferidoEm ${conferido} está no futuro`);

  // Rótulos da linha do tempo: curtos (o selo divide a linha com eles no celular).
  for (const m of texto.matchAll(/^- \*\*(.+?)\*\*: /gm)) {
    if (m[1].length > 24)
      aviso(onde, `rótulo da linha do tempo longo: "${m[1]}" (${m[1].length} caracteres)`);
  }

  // Passos: bloco "### título" com "- Tipo de prazo:" e "- Fonte:".
  let bloco = null;
  let semLink = 0;
  const fecha = () => {
    if (!bloco || !bloco.tipo) return;
    if (!bloco.fonte) erro(`${slug}.md:${bloco.linha}`, `passo "${bloco.titulo}" sem fonte`);
    else if (/^prazo da lei/.test(bloco.tipo) && TRIBUNAL.test(bloco.fonte) && !LEI.test(bloco.fonte))
      erro(`${slug}.md:${bloco.linha}`, `passo "${bloco.titulo}" marcado como prazo da lei com fonte só de tribunal: use "regulamento" ou "sem_prazo"`);
    else if (/^prazo da lei/.test(bloco.tipo) && TRIBUNAL.test(bloco.fonte))
      aviso(`${slug}.md:${bloco.linha}`, `passo "${bloco.titulo}" é prazo da lei com fonte mista (lei e tribunal): confira que a lei sustenta o prazo`);
    else if (/lida na íntegra/.test(bloco.fonte) && !/https?:\/\//.test(bloco.fonte)) semLink++;
  };
  linhas.forEach((l, i) => {
    if (l.startsWith("#")) { fecha(); bloco = l.startsWith("### ") ? { titulo: l.slice(4), linha: i + 1 } : null; return; }
    if (!bloco) return;
    if (l.startsWith("- Tipo de prazo: ")) bloco.tipo = l.slice(17);
    if (l.startsWith("- Fonte: ")) bloco.fonte = l.slice(9);
  });
  fecha();
  // Sumário na barra (23/12/2026, DECISOES.md parte 127): cada parte tem nome e resumo curtos, a âncora existe e todo número
  // do resumo está na própria seção (se o valor mudar no passo e não no resumo, o build para).
  const pagina = join(dist, "guias", slug, "index.html");
  const html = readFileSync(existsSync(pagina) ? pagina : join(dist, "guias", `${slug}.html`), "utf8");
  const limpo = (h) => h.replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;|\u00a0/g, " ").replace(/\s+/g, " ").trim();
  const indice = html.match(/<ol id="sum-lista"[\s\S]*?<\/ol>/)?.[0] ?? "";
  const partes = [...indice.matchAll(/<a href="#([^"]+)"[\s\S]*?<strong[^>]*>([\s\S]*?)<\/strong><span[^>]*>([\s\S]*?)<\/span><\/a>/g)];
  if (partes.length < 3) erro(onde, `sumário com ${partes.length} parte(s)`);
  for (const [, id, n, r] of partes) {
    const nome = limpo(n), resumo = limpo(r), ini = html.search(new RegExp(`<section[^>]* id="${id}"|<section id="${id}"`));
    if (ini < 0) { erro(onde, `sumário aponta pra "#${id}", que não existe`); continue; }
    if (nome.length > 34) erro(onde, `sumário: nome de "${id}" com ${nome.length} caracteres (até 34)`);
    if (!resumo || resumo.length > 52 || /\.$/.test(resumo)) erro(onde, `sumário: resumo de "${id}" precisa ter de 1 a 52 caracteres, sem ponto final ("${resumo}")`);
    if (id === "documentos" || id === "perguntas") continue;
    const secao = limpo(html.slice(ini, html.indexOf("</section>", ini)));
    for (const num of resumo.match(/\d+(?:[.,]\d+)*/g) ?? [])
      if (!new RegExp(`(?<!\\d)${num.replace(".", "\\.")}(?!\\d)`).test(secao)) erro(onde, `sumário: "${resumo}" cita ${num}, que não está na seção "${id}"`);
  }
  if (semLink) aviso(onde, `${semLink} passo(s) lido(s) sem link da fonte (vêm do app, que guarda só o nome da norma)`);
}

for (const [ordem, lista] of ordens) if (lista.length > 1) aviso("src/guias", `ordem ${ordem} repetida: ${lista.join(", ")}`);

// Linha de interface é reta (regra dela, 29/11/2026): filtro de tremida só nas ilustrações.
for (const pasta of ["styles", "components", "layouts", "pages"]) {
  const dir = join(raiz, "src", pasta);
  if (!existsSync(dir)) continue;
  for (const arq of readdirSync(dir, { recursive: true }).map(String)) {
    if (!/\.(css|astro)$/.test(arq) || /Filtros\.astro$|Desenho\.astro$/.test(arq)) continue;
    readFileSync(join(dir, arq), "utf8").split("\n").forEach((l, i) => {
      // exceção dela (01/12/2026, DECISOES.md parte 40): o círculo desenhado do marcador numerado é desenho
      if (/^\.marcador::after\{/.test(l.trim())) return;
      if (/filter\s*:\s*url\(#|filter="url\(#/.test(l)) erro(`src/${pasta}/${arq}:${i + 1}`, "filtro de tremida em elemento de interface: linha do tempo, nó e divisor são retos");
    });
  }
}

// Novidades e categorias: sem travessão, e todo guia citado existe.
for (const arq of ["novidades.ts", "categorias.ts"]) {
  const t = readFileSync(join(raiz, "src", "data", arq), "utf8");
  t.split("\n").forEach((l, i) => { if (TRAVESSAO.test(l)) erro(`src/data/${arq}:${i + 1}`, "travessão (— ou –)"); });
  if (arq === "novidades.ts")
    for (const m of t.matchAll(/guias:\s*\[([^\]]*)\]/g))
      for (const s of [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]))
        if (!slugs.has(s)) erro(`src/data/${arq}`, `novidade cita "${s}", que não é guia do site`);
  // Cada novidade tem página própria (04/12/2026): slug escrito à mão, único e limpo, e o resumo de uma frase.
  if (arq === "novidades.ts") {
    const blocos = t.split(/\n  \{\n/).slice(1);
    const vistos = new Set();
    blocos.forEach((b) => {
      const slug = b.match(/slug:\s*"([^"]*)"/)?.[1];
      const resumo = b.match(/resumo:\s*"([^"]*)"/)?.[1] ?? "";
      const titulo = b.match(/titulo:\s*"([^"]*)"/)?.[1] ?? "?";
      const seo = b.match(/tituloSeo:\s*"([^"]*)"/)?.[1];
      if (!slug) return erro(`src/data/${arq}`, `novidade "${titulo}" sem slug`);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 48) erro(`src/data/${arq}`, `slug "${slug}": só minúscula sem acento, número e hífen, até 48 caracteres`);
      if (vistos.has(slug)) erro(`src/data/${arq}`, `slug "${slug}" repetido`);
      vistos.add(slug);
      if (resumo.length < 40 || resumo.length > 160) erro(`src/data/${arq}`, `novidade "${slug}": resumo com ${resumo.length} caracteres (de 40 a 160, uma frase)`);
      if (/;/.test(resumo) || /\.\s+[A-ZÁÉÍÓÚÂÊÔÃÕ]/.test(resumo)) erro(`src/data/${arq}`, `novidade "${slug}": o resumo é uma frase só`);
      if (titulo.length > 60 && !seo) erro(`src/data/${arq}`, `novidade "${slug}": título com ${titulo.length} caracteres pede tituloSeo de até 60`);
    });
  }
}

// Todas as páginas do build: link interno e âncora que não levam a lugar nenhum, e o básico de cada página
// (idioma, título, descrição, um <h1> só, imagem com alt). Arquivo de verificação do Google não é página.
const paginas = [];
const anda = (d) => { for (const f of readdirSync(d, { withFileTypes: true })) { const p = join(d, f.name); if (f.isDirectory()) anda(p); else if (f.name.endsWith(".html") && !/^google[0-9a-f]+\.html$/.test(f.name)) paginas.push(p); } };
anda(dist);
const idsDe = new Map(paginas.map((p) => [p, new Set([...readFileSync(p, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const destino = (u) => {
  const c = u.split("#")[0].split("?")[0];
  return [join(dist, c), join(dist, c + ".html"), join(dist, c, "index.html")].find((x) => existsSync(x) && statSync(x).isFile()) || null;
};
let links = 0;
for (const p of paginas) {
  const h = readFileSync(p, "utf8");
  const pag = "/" + p.slice(dist.length + 1).replace(/\.html$/, "").replace(/(^|\/)index$/, "");
  if (!/<html[^>]*\slang="pt-BR"/.test(h)) erro(pag, 'página sem lang="pt-BR"');
  if (!/<title>[^<]+<\/title>/.test(h)) erro(pag, "página sem <title>");
  // Título: no máximo 60 caracteres e nunca ponto médio (·) como separador (regra dela, 29/11/2026).
  const titulo = (h.match(/<title>([^<]*)<\/title>/)?.[1] ?? "")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  if (titulo.includes("·")) erro(pag, `título com ponto médio (·): "${titulo}"; monte com comMarca() de src/data/titulo.ts`);
  if (titulo.length > 60) erro(pag, `título com ${titulo.length} caracteres, o máximo é 60: "${titulo}"`);
  if (!/<meta name="description" content="[^"]{20,}"/.test(h)) erro(pag, "página sem descrição");
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) erro(pag, `${h1} títulos <h1> (o certo é 1)`);
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(m[0])) erro(pag, "imagem sem alt");
  for (const m of h.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (u.startsWith("#")) { if (u.length > 1 && !idsDe.get(p).has(decodeURIComponent(u.slice(1)))) erro(pag, `âncora quebrada ${u}`); continue; }
    if (!u.startsWith("/") || u.startsWith("//")) continue;
    links++;
    const a = destino(u);
    if (!a) { erro(pag, `link interno quebrado ${u}`); continue; }
    const hash = u.split("#")[1];
    if (hash && idsDe.has(a) && !idsDe.get(a).has(decodeURIComponent(hash))) erro(pag, `âncora quebrada ${u}`);
  }
}

// Link de chegada: todo guia precisa de caminho vindo de outros guias (texto ou "Veja também").
// Guia novo entra por último no "Veja também" e pode ficar sem link nenhum (29/11/2026).
const chegam = new Map([...slugs].map((s) => [s, new Set()]));
for (const s of slugs) {
  const arq = join(dist, "guias", s + ".html");
  if (!existsSync(arq)) continue;
  for (const m of readFileSync(arq, "utf8").matchAll(/href="\/guias\/([a-z0-9-]+)"/g))
    if (m[1] !== s && chegam.has(m[1])) chegam.get(m[1]).add(s);
}
const comoLigar = "ponha o guia nos relacionados de guias do mesmo assunto ou use [trecho](/guias/slug) no texto";
for (const [s, de] of chegam) {
  if (de.size === 0) erro(`src/guias/${s}.ts`, `nenhum outro guia linka pra este; ${comoLigar}`);
  else if (de.size < 3) aviso(`src/guias/${s}.ts`, `só ${de.size} guia(s) linkam pra este, o mínimo é 3; ${comoLigar}`);
}

// Endereço antigo: depois da troca pro domínio próprio (acervodocs.com), nada do build pode
// apontar pro acervo-1ys.pages.dev, que só redireciona. Vale pra página, sitemap, llms e JSON.
const ANTIGO = "acervo-1ys.pages.dev";
const textos = [];
const andaTudo = (d) => { for (const f of readdirSync(d, { withFileTypes: true })) { const p = join(d, f.name); if (f.isDirectory()) andaTudo(p); else if (/\.(html|xml|txt|json|md)$/.test(f.name)) textos.push(p); } };
andaTudo(dist);
for (const p of textos) if (readFileSync(p, "utf8").includes(ANTIGO)) erro("/" + p.slice(dist.length + 1), `aponta pro endereço antigo ${ANTIGO}`);

for (const a of avisos) console.warn("  aviso  " + a);
for (const e of erros) console.error("  ERRO   " + e);
console.log(`conferir: ${slugs.size} guias, ${paginas.length} páginas, ${links} links internos, ${erros.length} erro(s), ${avisos.length} aviso(s)`);
process.exit(erros.length ? 1 : 0);
