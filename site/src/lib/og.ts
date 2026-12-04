// Imagem de compartilhamento (1200x630) de cada guia: é o que aparece quando alguém manda o
// link no WhatsApp, no Facebook ou no X. Identidade V2: título em Rubik 600, rótulos em Inter,
// símbolo "a." no bloco. O texto vira desenho vetorial com a fonte de verdade (opentype.js
// lendo o .woff do @fontsource), então sai igual em qualquer máquina. O sharp faz o PNG.
import opentype from "opentype.js";
import sharp from "sharp";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import type { GuiaSite } from "../data/tipos";
import type { Novidade } from "../data/novidades";
import { rotNovidade } from "./novidade";
import { desenhoSvg } from "../data/desenhos";
import { dataBR } from "../data/tipos";
import { RUBIK, simboloConteudo, nomeEmCurva } from "./marca";

const req = createRequire(import.meta.url);
const carregar = (peso: number) => {
  const arq = req.resolve(`@fontsource/inter/files/inter-latin-${peso}-normal.woff`);
  const b = readFileSync(arq);
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const F700 = carregar(700), F600 = carregar(600);

const TINTA = "#15171C", FRACO = "#5B5F68";
const corNo: Record<string, string> = { legal: TINTA, regulamento: "#E2A33B", pratica: "#1F9D6C", sem_prazo: "#B9BCC4" };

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

// símbolo de 40 px e o nome em minúscula, no canto de cima
const marca = `<svg x="72" y="56" width="40" height="40" viewBox="0 0 400 400">${simboloConteudo(40)}</svg><path d="${nomeEmCurva(124, 88, 30)}" fill="${TINTA}"/>`;

export async function gerarOg(g: GuiaSite): Promise<Buffer> {
  const W = 1200, H = 630, X = 72, MAXT = 700;
  let tam = 66, linhas = quebrar(RUBIK, g.pergunta, tam, MAXT, -0.02);
  while (linhas.length > 3 && tam > 48) { tam -= 4; linhas = quebrar(RUBIK, g.pergunta, tam, MAXT, -0.02); }
  const alt = tam * 1.06;
  const topoT = 190;
  const titulo = linhas.map((l, i) => texto(RUBIK, l, X, topoT + i * alt, tam, TINTA, -0.02)).join("");

  // mini linha do tempo, quando o guia tem uma
  let linha = "";
  const marcos = (g.linha?.marcos ?? []).slice(0, 4);
  if (marcos.length >= 2) {
    const y = 478, x0 = X + 14, passo = (MAXT - 40) / (marcos.length - 1);
    linha += `<path d="M${x0} ${y}H${x0 + passo * (marcos.length - 1)}" stroke="${TINTA}" stroke-width="3" stroke-linecap="round"/>`;
    marcos.forEach((m, i) => {
      const cx = x0 + passo * i;
      linha += `<circle cx="${cx}" cy="${y}" r="13" fill="${corNo[m.tipoPrazo]}"/>`;
      const q = m.quando.length > 14 ? m.quando.slice(0, 13) + "…" : m.quando;
      const w = largura(F700, q, 26, -0.02);
      const tx = i === 0 ? cx - 15 : i === marcos.length - 1 ? cx + 15 - w : cx - w / 2;
      linha += texto(F700, q, tx, y - 30, 26, TINTA, -0.02);
    });
  }

  const conferido = texto(F600, `Fonte oficial em cada passo. Conferido em ${dataBR(g.conferidoEm)}.`, X, H - 48, 22, FRACO);
  const [, desenho] = desenhoSvg(g.desenho);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${filtros}
  <rect width="${W}" height="${H}" fill="#fff"/>
  <rect x="${W - 72 - 300}" y="72" width="300" height="300" rx="30" fill="#F4F4F6"/>
  <svg x="${W - 72 - 300 + 30}" y="102" width="240" height="240" viewBox="0 0 400 400">${desenho}</svg>
  ${marca}
  ${titulo}
  ${linha}
  ${conferido}
</svg>`;
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

// Imagem de compartilhamento de uma mudança do "O que mudou" (04/12/2026): o símbolo em cima, o tipo num selo,
// o título em Rubik até 3 linhas na largura toda e, embaixo, a data. Sem desenho: o assunto é o título.
// o rótulo vem do mesmo lugar da lista e do post (rotNovidade); aqui só as cores do selo
const corTipo: Record<Novidade["tipo"], [string, string]> = {
  correcao: ["#F4F4F6", TINTA],
  prazo: ["#FBF1DE", "#8A5A0B"],
  novo: ["#ECEEF8", "#2D3980"],
};
export async function gerarOgNovidade(n: Novidade): Promise<Buffer> {
  const W = 1200, H = 630, X = 72, MAXT = W - 2 * X;
  const rot = rotNovidade[n.tipo], [fundo, cor] = corTipo[n.tipo];
  const ws = largura(F700, rot, 24);
  const selo = `<rect x="${X}" y="150" width="${Math.round(ws + 32)}" height="44" rx="8" fill="${fundo}"/>` + texto(F700, rot, X + 16, 180, 24, cor);
  let tam = 66, linhas = quebrar(RUBIK, n.titulo, tam, MAXT, -0.02);
  while (linhas.length > 3 && tam > 40) { tam -= 4; linhas = quebrar(RUBIK, n.titulo, tam, MAXT, -0.02); }
  const alt = tam * 1.08, topoT = 194 + 36 + tam;
  const titulo = linhas.map((l, i) => texto(RUBIK, l, X, topoT + i * alt, tam, TINTA, -0.02)).join("");
  const pe = texto(F600, `O que mudou nos guias do Acervo, em ${dataBR(n.data)}.`, X, H - 48, 22, FRACO);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#fff"/>
  ${marca}
  ${selo}
  ${titulo}
  <path d="M${X} ${H - 96}H${W - X}" stroke="#E4E4E8" stroke-width="2"/>
  ${pe}
</svg>`;
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
