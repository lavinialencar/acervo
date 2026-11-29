// Imagem de compartilhamento (1200x630) de cada guia: é o que aparece quando alguém manda o
// link no WhatsApp, no Facebook ou no X. O texto vira desenho vetorial com a Inter de verdade
// (opentype.js lendo o .woff do @fontsource), então sai igual em qualquer máquina, sem
// depender de fonte instalada. O sharp transforma o SVG em PNG no build.
import opentype from "opentype.js";
import sharp from "sharp";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import type { GuiaSite } from "../data/tipos";
import { desenhoSvg } from "../data/desenhos";
import { dataBR } from "../data/tipos";

const req = createRequire(import.meta.url);
const carregar = (peso: number) => {
  const arq = req.resolve(`@fontsource/inter/files/inter-latin-${peso}-normal.woff`);
  const b = readFileSync(arq);
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const F800 = carregar(800), F600 = carregar(600);

const TINTA = "#15171C", NO = "#3A4DE8", FRACO = "#5B5F68";
const corNo: Record<string, string> = { legal: "#B3261E", regulamento: "#E2A33B", pratica: "#1F9D6C", sem_prazo: "#B9BCC4" };

function texto(fonte: opentype.Font, s: string, x: number, y: number, tam: number, cor: string, espaco = 0) {
  // letter-spacing negativo como no site (-0.035em no título)
  let cx = x, d = "";
  const glifos = fonte.stringToGlyphs(s);
  glifos.forEach((gl, i) => {
    d += gl.getPath(cx, y, tam).toPathData(2);
    cx += (gl.advanceWidth! / fonte.unitsPerEm) * tam + espaco * tam;
    if (i < glifos.length - 1) cx += (fonte.getKerningValue(gl, glifos[i + 1]) / fonte.unitsPerEm) * tam;
  });
  return `<path d="${d}" fill="${cor}"/>`;
}
const largura = (fonte: opentype.Font, s: string, tam: number, espaco = 0) =>
  fonte.getAdvanceWidth(s, tam) + espaco * tam * s.length;

function quebrar(fonte: opentype.Font, s: string, tam: number, max: number, espaco: number) {
  const linhas: string[] = [];
  let atual = "";
  for (const p of s.split(" ")) {
    const tenta = atual ? `${atual} ${p}` : p;
    if (largura(fonte, tenta, tam, espaco) > max && atual) { linhas.push(atual); atual = p; } else atual = tenta;
  }
  if (atual) linhas.push(atual);
  // equilibra: procura a menor largura que mantém o mesmo número de linhas (sem palavra órfã)
  let lo = 0, hi = max, melhor = linhas;
  while (hi - lo > 4) {
    const meio = (lo + hi) / 2, t: string[] = [];
    let a = "";
    for (const p of s.split(" ")) {
      const tenta = a ? `${a} ${p}` : p;
      if (largura(fonte, tenta, tam, espaco) > meio && a) { t.push(a); a = p; } else a = tenta;
    }
    if (a) t.push(a);
    if (t.length <= linhas.length && t.every((l) => largura(fonte, l, tam, espaco) <= max)) { melhor = t; hi = meio; } else lo = meio;
  }
  return melhor;
}

const filtros = `<defs>
  <filter id="seco" x="-14%" y="-14%" width="128%" height="128%"><feTurbulence type="fractalNoise" baseFrequency="0.020" numOctaves="3" seed="29" result="r1"/><feDisplacementMap in="SourceGraphic" in2="r1" scale="4.5" xChannelSelector="R" yChannelSelector="G"/></filter>
  <filter id="seco-fino" x="-14%" y="-14%" width="128%" height="128%"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="11" result="r1"/><feDisplacementMap in="SourceGraphic" in2="r1" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs>`;

const marca = `<g transform="translate(72 58) scale(0.46)">
  <g stroke="${TINTA}" stroke-width="5" stroke-linecap="round"><line x1="27" y1="33" x2="55" y2="21"/><line x1="27" y1="33" x2="31" y2="67"/><line x1="31" y1="67" x2="67" y2="75"/><line x1="55" y1="21" x2="75" y2="47"/><line x1="75" y1="47" x2="67" y2="75"/></g>
  <circle cx="27" cy="33" r="11" fill="${NO}"/><circle cx="55" cy="21" r="8" fill="${TINTA}"/><circle cx="75" cy="47" r="9" fill="#1F9D6C"/><circle cx="67" cy="75" r="10" fill="#E2A33B"/><circle cx="31" cy="67" r="8" fill="${TINTA}"/>
</g>`;

export async function gerarOg(g: GuiaSite): Promise<Buffer> {
  const W = 1200, H = 630, X = 72, MAXT = 700;
  let tam = 68, linhas = quebrar(F800, g.pergunta, tam, MAXT, -0.035);
  while (linhas.length > 3 && tam > 48) { tam -= 4; linhas = quebrar(F800, g.pergunta, tam, MAXT, -0.035); }
  const alt = tam * 1.06;
  const topoT = 190;
  const titulo = linhas.map((l, i) => texto(F800, l, X, topoT + i * alt, tam, TINTA, -0.035)).join("");

  // mini linha do tempo, quando o guia tem uma
  let linha = "";
  const marcos = (g.linha?.marcos ?? []).slice(0, 4);
  if (marcos.length >= 2) {
    const y = 448, x0 = X + 14, passo = (MAXT - 40) / (marcos.length - 1);
    linha += `<path d="M${x0} ${y}H${x0 + passo * (marcos.length - 1)}" stroke="${TINTA}" stroke-width="5" stroke-linecap="round"/>`;
    marcos.forEach((m, i) => {
      const cx = x0 + passo * i;
      linha += `<circle cx="${cx}" cy="${y}" r="15" fill="#fff" stroke="${TINTA}" stroke-width="4.5"/><circle cx="${cx}" cy="${y}" r="8" fill="${corNo[m.tipoPrazo]}"/>`;
      const q = m.quando.length > 14 ? m.quando.slice(0, 13) + "…" : m.quando;
      const w = largura(F800, q, 26, -0.02);
      const tx = i === 0 ? cx - 15 : i === marcos.length - 1 ? cx + 15 - w : cx - w / 2;
      linha += texto(F800, q, tx, y + 52, 26, TINTA, -0.02);
    });
  }

  const conferido = texto(F600, `Fonte oficial em cada passo · conferido em ${dataBR(g.conferidoEm)}`, X, H - 48, 22, FRACO);
  const [, desenho] = desenhoSvg(g.desenho);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${filtros}
  <rect width="${W}" height="${H}" fill="#fff"/>
  <rect x="${W - 72 - 300}" y="72" width="300" height="300" rx="30" fill="#F4F4F6"/>
  <svg x="${W - 72 - 300 + 30}" y="102" width="240" height="240" viewBox="0 0 400 400">${desenho}</svg>
  ${marca}
  ${texto(F800, "Acervo", 122, 92, 30, TINTA, -0.025)}
  ${titulo}
  ${linha}
  ${conferido}
  <rect x="0" y="${H - 10}" width="${W}" height="10" fill="${NO}"/>
</svg>`;
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
