// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Gera app/src/components/desenhosGerados.ts a partir dos desenhos à mão do
// site e das pranchas aprovadas (app/scripts/desenhos-fonte.json, grade de 400).
// No site a tremida vem do filtro `seco`; o react-native-svg não tem filtro,
// então aqui ela vai para dentro do caminho: cada reta vira uma curva que sai
// um pouco da linha e cada curva ganha um desvio pequeno, sempre com a mesma
// semente por desenho, pra sair igual toda vez. Uso: node app/scripts/gerar-desenhos.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const fonte = JSON.parse(readFileSync(join(aqui, 'desenhos-fonte.json'), 'utf8'));

function semente(texto) {
  let h = 2166136261;
  for (const c of texto) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}
function sorteio(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const num = (n) => Number(n.toFixed(1)).toString();

// Lê um "d" de SVG e devolve segmentos absolutos: M, L, C, Q, Z.
function segmentos(d) {
  const tokens = d.match(/[MmLlHhVvCcSsQqTtZz]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g);
  const out = [];
  let i = 0, cmd = null, x = 0, y = 0, sx = 0, sy = 0, ultimoC = null;
  const n = () => parseFloat(tokens[i++]);
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++];
    const rel = cmd === cmd.toLowerCase();
    const C = cmd.toUpperCase();
    if (C === 'Z') { out.push({ t: 'Z' }); x = sx; y = sy; ultimoC = null; continue; }
    if (C === 'M') { x = (rel ? x : 0) + n(); y = (rel ? y : 0) + n(); sx = x; sy = y; out.push({ t: 'M', x, y }); cmd = rel ? 'l' : 'L'; ultimoC = null; continue; }
    if (C === 'L') { x = (rel ? x : 0) + n(); y = (rel ? y : 0) + n(); out.push({ t: 'L', x, y }); ultimoC = null; continue; }
    if (C === 'H') { x = (rel ? x : 0) + n(); out.push({ t: 'L', x, y }); ultimoC = null; continue; }
    if (C === 'V') { y = (rel ? y : 0) + n(); out.push({ t: 'L', x, y }); ultimoC = null; continue; }
    if (C === 'C' || C === 'S') {
      let x1, y1;
      if (C === 'C') { x1 = (rel ? x : 0) + n(); y1 = (rel ? y : 0) + n(); }
      else if (ultimoC) { x1 = 2 * x - ultimoC[0]; y1 = 2 * y - ultimoC[1]; }
      else { x1 = x; y1 = y; }
      const x2 = (rel ? x : 0) + n(), y2 = (rel ? y : 0) + n();
      const ex = (rel ? x : 0) + n(), ey = (rel ? y : 0) + n();
      out.push({ t: 'C', x1, y1, x2, y2, x: ex, y: ey });
      ultimoC = [x2, y2]; x = ex; y = ey; continue;
    }
    if (C === 'Q') {
      const x1 = (rel ? x : 0) + n(), y1 = (rel ? y : 0) + n();
      const ex = (rel ? x : 0) + n(), ey = (rel ? y : 0) + n();
      out.push({ t: 'Q', x1, y1, x: ex, y: ey }); x = ex; y = ey; ultimoC = null; continue;
    }
    throw new Error(`comando de caminho sem suporte: ${cmd}`);
  }
  return out;
}

function tremer(segs, r) {
  const j = (a) => (r() * 2 - 1) * a;
  let px = 0, py = 0, inicio = null;
  const partes = [];
  for (const s of segs) {
    if (s.t === 'M') { px = s.x + j(1); py = s.y + j(1); inicio = [px, py]; partes.push(`M${num(px)} ${num(py)}`); continue; }
    if (s.t === 'Z') { partes.push('Z'); if (inicio) [px, py] = inicio; continue; }
    const ex = s.x + j(1.2), ey = s.y + j(1.2);
    if (s.t === 'L') {
      const dx = ex - px, dy = ey - py, len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len, a = Math.min(3.2, len * 0.025);
      const o1 = j(a), o2 = j(a);
      partes.push(`C${num(px + dx / 3 + nx * o1)} ${num(py + dy / 3 + ny * o1)} ${num(px + (2 * dx) / 3 + nx * o2)} ${num(py + (2 * dy) / 3 + ny * o2)} ${num(ex)} ${num(ey)}`);
    } else if (s.t === 'C') {
      partes.push(`C${num(s.x1 + j(1.8))} ${num(s.y1 + j(1.8))} ${num(s.x2 + j(1.8))} ${num(s.y2 + j(1.8))} ${num(ex)} ${num(ey)}`);
    } else if (s.t === 'Q') {
      partes.push(`Q${num(s.x1 + j(1.8))} ${num(s.y1 + j(1.8))} ${num(ex)} ${num(ey)}`);
    }
    px = ex; py = ey;
  }
  return partes.join('');
}

const K = 0.5523;
function retangulo(x, y, w, h, rx) {
  const r = Math.min(rx || 0, w / 2, h / 2), k = r * K;
  return `M${x + r} ${y}L${x + w - r} ${y}C${x + w - r + k} ${y} ${x + w} ${y + r - k} ${x + w} ${y + r}` +
    `L${x + w} ${y + h - r}C${x + w} ${y + h - r + k} ${x + w - r + k} ${y + h} ${x + w - r} ${y + h}` +
    `L${x + r} ${y + h}C${x + r - k} ${y + h} ${x} ${y + h - r + k} ${x} ${y + h - r}` +
    `L${x} ${y + r}C${x} ${y + r - k} ${x + r - k} ${y} ${x + r} ${y}Z`;
}
// Círculo de traço: quatro quartos e um passo além do começo, como mão que
// não fecha certinho.
function circulo(cx, cy, r) {
  const k = r * K;
  return `M${cx + r} ${cy}C${cx + r} ${cy + k} ${cx + k} ${cy + r} ${cx} ${cy + r}` +
    `C${cx - k} ${cy + r} ${cx - r} ${cy + k} ${cx - r} ${cy}` +
    `C${cx - r} ${cy - k} ${cx - k} ${cy - r} ${cx} ${cy - r}` +
    `C${cx + k} ${cy - r} ${cx + r} ${cy - k} ${cx + r} ${cy + r * 0.12}`;
}

const attr = (tag, nome) => {
  const m = tag.match(new RegExp(`\\b${nome}="([^"]*)"`));
  return m ? m[1] : null;
};
function papelDoNo(tag) {
  const cor = attr(tag, 'fill') || (attr(tag, 'style') || '').replace('fill:', '');
  if (/--no\)/.test(cor) || /4051B5|3A4DE8/i.test(cor)) return 'no';
  if (/--nn\)/.test(cor)) return 'familia';
  if (/E2A33B|--ambar/i.test(cor)) return 'ambar';
  if (/1F9D6C|--verde/i.test(cor)) return 'verde';
  return 'no';
}

const saida = {};
for (const [nome, { descricao, svg }] of Object.entries(fonte)) {
  const r = sorteio(semente(nome));
  const grupos = [];
  for (const g of svg.matchAll(/<g\b([^>]*)>(.*?)<\/g>/gs)) {
    const largura = parseFloat(attr(g[1], 'stroke-width'));
    const caminhos = [];
    for (const el of g[2].matchAll(/<(path|rect|circle)\b([^>]*)\/?>/g)) {
      const [, tipo, a] = el;
      let d;
      if (tipo === 'path') d = attr(a, 'd');
      else if (tipo === 'rect') d = retangulo(+attr(a, 'x'), +attr(a, 'y'), +attr(a, 'width'), +attr(a, 'height'), +(attr(a, 'rx') || 0));
      else d = circulo(+attr(a, 'cx'), +attr(a, 'cy'), +attr(a, 'r'));
      // Um "d" com vários M vira um caminho só; a tremida é por segmento.
      caminhos.push(tremer(segmentos(d), r));
    }
    grupos.push({ largura, caminhos });
  }
  const nos = [];
  const semGrupos = svg.replace(/<g\b[^>]*>.*?<\/g>/gs, '');
  for (const c of semGrupos.matchAll(/<circle\b([^>]*)\/?>/g)) {
    nos.push({ cx: +attr(c[1], 'cx'), cy: +attr(c[1], 'cy'), r: +attr(c[1], 'r'), papel: papelDoNo(c[1]) });
  }
  saida[nome] = { descricao, grupos, nos };
}

const ts = `// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// GERADO por app/scripts/gerar-desenhos.mjs a partir de app/scripts/desenhos-fonte.json.
// Não editar à mão: mude a fonte e rode o script de novo.

export type PapelDoNo = 'no' | 'familia' | 'ambar' | 'verde';
export interface DesenhoGerado {
  descricao: string;
  grupos: { largura: number; caminhos: string[] }[];
  nos: { cx: number; cy: number; r: number; papel: PapelDoNo }[];
}

export const DESENHOS = ${JSON.stringify(saida, null, 2)} as const satisfies Record<string, DesenhoGerado>;

export type NomeDesenho = keyof typeof DESENHOS;
`;
writeFileSync(join(aqui, '..', 'src', 'components', 'desenhosGerados.ts'), ts);
console.log('desenhos:', Object.keys(saida).join(', '));
