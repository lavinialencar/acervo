// Símbolo e nome do Acervo, identidade V2 (DESIGN.md, seção 4): "a." minúsculo dentro de um
// bloco de cantos redondos, com o ponto azul como ponto final. O "a" e o nome viram curva a
// partir da Rubik 600 de verdade (opentype.js lendo o .woff do @fontsource), então o desenho
// não depende de fonte instalada em lugar nenhum. Grade de 400.
import opentype from "opentype.js";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

const req = createRequire(import.meta.url);
const ler = (caminho: string) => {
  const b = readFileSync(caminho);
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
export const carregarFonte = (pacote: string, arquivo: string) => ler(req.resolve(`${pacote}/files/${arquivo}`));
/** A letra da marca (o "a" do símbolo e o nome). Só desenho: nenhuma página baixa a Rubik. */
export const RUBIK = carregarFonte("@fontsource/rubik", "rubik-latin-600-normal.woff");
/** A letra dos títulos nas imagens de compartilhar: a mesma do site, DM Sans 700 (DECISOES.md parte 142). */
export const TITULO = ler("src/fontes/dm-sans-latin-700.woff"); // o build e o gerar-marca.mjs rodam de dentro de site/

export const TINTA = "#15171C";
export const NO = "#4051B5";

/** Texto em curva, com letter-spacing em em (negativo aperta). Devolve o atributo d. */
export function textoEmCurva(fonte: opentype.Font, s: string, x: number, base: number, tam: number, espaco = 0) {
  let cx = x, d = "";
  const glifos = fonte.stringToGlyphs(s);
  glifos.forEach((gl, i) => {
    d += gl.getPath(cx, base, tam).toPathData(2);
    cx += (gl.advanceWidth! / fonte.unitsPerEm) * tam + espaco * tam;
    if (i < glifos.length - 1) cx += (fonte.getKerningValue(gl, glifos[i + 1]) / fonte.unitsPerEm) * tam;
  });
  return d;
}
export const larguraTexto = (fonte: opentype.Font, s: string, tam: number, espaco = 0) =>
  fonte.getAdvanceWidth(s, tam) + espaco * tam * s.length;

const centrado = (s: string, tam: number, cx: number, base: number) =>
  textoEmCurva(RUBIK, s, cx - larguraTexto(RUBIK, s, tam) / 2, base, tam);

const A_NO_BLOCO = centrado("a", 250, 186, 276);
const A_SOLTO = centrado("a", 300, 180, 292);

/** Espessura do contorno do bloco pelo tamanho em que o símbolo vai aparecer (em px). */
export const espessura = (px: number) => (px >= 100 ? 20 : px >= 40 ? 26 : px >= 28 ? 34 : 42);

/** O símbolo dentro de uma grade de 400, sem a tag <svg>. */
export const simboloConteudo = (px = 400) =>
  `<rect x="40" y="40" width="320" height="320" rx="80" fill="none" stroke="${TINTA}" stroke-width="${espessura(px)}"/>` +
  `<path d="${A_NO_BLOCO}" fill="${TINTA}"/><circle cx="284" cy="250" r="26" fill="${NO}"/>`;

/** Só a letra e o ponto, pro ícone do app: a máscara do ícone já faz o papel do bloco. */
export const iconeConteudo = () => `<path d="${A_SOLTO}" fill="${TINTA}"/><circle cx="296" cy="261" r="31" fill="${NO}"/>`;

export const simboloSvg = (px: number, attrs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 400 400"${attrs ? " " + attrs : ""}>${simboloConteudo(px)}</svg>`;

/** Nome "acervo" em curva, em minúscula. */
export const nomeEmCurva = (x: number, base: number, tam: number) => textoEmCurva(RUBIK, "acervo", x, base, tam, -0.01);
export const larguraNome = (tam: number) => larguraTexto(RUBIK, "acervo", tam, -0.01);
