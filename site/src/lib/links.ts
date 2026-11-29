// Link de um guia pra outro dentro do texto das perguntas e dos cuidados (só do site; o app
// não lê esses campos). Sintaxe no texto: [trecho](/guias/slug). O build quebra se o slug
// não for guia do site (scripts/conferir.mjs).
const LINK = /\[([^\]]+)\]\(\/guias\/([a-z0-9-]+)\)/g;

export type Parte = { texto: string; slug?: string };

// Pedaços do texto, na ordem, pra página montar os <a>.
export function partes(texto: string): Parte[] {
  const saida: Parte[] = [];
  let fim = 0;
  for (const m of texto.matchAll(LINK)) {
    if (m.index! > fim) saida.push({ texto: texto.slice(fim, m.index) });
    saida.push({ texto: m[1], slug: m[2] });
    fim = m.index! + m[0].length;
  }
  if (fim < texto.length) saida.push({ texto: texto.slice(fim) });
  return saida;
}

// Texto sem a marcação, pro dado estruturado e pra busca.
export const semLinks = (texto: string) => texto.replace(LINK, "$1");

// Markdown com o endereço completo, pro .md e pro llms-full.txt.
export const comLinksAbsolutos = (texto: string, base: string) =>
  texto.replace(LINK, (_, t, s) => `[${t}](${base}/guias/${s})`);
