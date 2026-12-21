// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Gera app/src/components/iconesTemaGerados.ts com os 18 ícones de tema dos
// cartões de guia do site (site/src/data/icones.ts, grade de 48, DESIGN.md
// seções 7 e 8) e o tema de cada guia do app (o campo `tema` dos guias do
// site que usam aquele guia do app). Parte 111, 21/12/2026: a lista de Guias
// do app ganha o mesmo ícone à esquerda do título.
//
// No site a tremida e o grão vêm do filtro `seco-fino`; o react-native-svg
// não tem filtro, então, como em gerar-desenhos.mjs, a tremida vai pra dentro
// do caminho (cada reta vira uma curva que sai um pouco da linha, cada curva
// ganha um desvio pequeno, com a mesma semente por ícone). O grão não tem
// como ir: fica só a tremida.
//
// Uso (Node 22.18 ou mais novo, que lê o .ts do site direto):
//   node app/scripts/gerar-icones-tema.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..', '..');
const { icones } = await import(join(raiz, 'site', 'src', 'data', 'icones.ts'));

const TINTA = '#15171C';
const PAPEL_DA_COR = { '#4051B5': 'no', '#1F9D6C': 'verde', '#E2A33B': 'ambar' };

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
const num = (n) => Number(n.toFixed(2)).toString();

// Arco de SVG (A) em curvas cúbicas, pela conversão do apêndice F.6 do SVG.
function arcoEmCurvas(x1, y1, rx, ry, rotGraus, grande, horario, x2, y2) {
  const fi = (rotGraus * Math.PI) / 180;
  const cos = Math.cos(fi), sen = Math.sin(fi);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
  const xl = cos * dx + sen * dy, yl = -sen * dx + cos * dy;
  rx = Math.abs(rx); ry = Math.abs(ry);
  const l = (xl * xl) / (rx * rx) + (yl * yl) / (ry * ry);
  if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
  const sinal = grande === horario ? -1 : 1;
  const num_ = rx * rx * ry * ry - rx * rx * yl * yl - ry * ry * xl * xl;
  const fator = sinal * Math.sqrt(Math.max(0, num_ / (rx * rx * yl * yl + ry * ry * xl * xl)));
  const cxl = (fator * rx * yl) / ry, cyl = (-fator * ry * xl) / rx;
  const cx = cos * cxl - sen * cyl + (x1 + x2) / 2, cy = sen * cxl + cos * cyl + (y1 + y2) / 2;
  const ang = (ux, uy, vx, vy) => {
    const a = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    return a;
  };
  let t1 = ang(1, 0, (xl - cxl) / rx, (yl - cyl) / ry);
  let dt = ang((xl - cxl) / rx, (yl - cyl) / ry, (-xl - cxl) / rx, (-yl - cyl) / ry);
  if (!horario && dt > 0) dt -= 2 * Math.PI;
  if (horario && dt < 0) dt += 2 * Math.PI;
  const partes = Math.ceil(Math.abs(dt) / (Math.PI / 2));
  const passo = dt / partes;
  const k = (4 / 3) * Math.tan(passo / 4);
  const ponto = (t) => [cx + rx * Math.cos(t) * cos - ry * Math.sin(t) * sen, cy + rx * Math.cos(t) * sen + ry * Math.sin(t) * cos];
  const derivada = (t) => [-rx * Math.sin(t) * cos - ry * Math.cos(t) * sen, -rx * Math.sin(t) * sen + ry * Math.cos(t) * cos];
  const out = [];
  for (let i = 0; i < partes; i++) {
    const a = t1 + i * passo, b = a + passo;
    const [ax, ay] = ponto(a), [bx, by] = ponto(b);
    const [dax, day] = derivada(a), [dbx, dby] = derivada(b);
    out.push({ t: 'C', x1: ax + k * dax, y1: ay + k * day, x2: bx - k * dbx, y2: by - k * dby, x: bx, y: by });
  }
  return out;
}

// Lê um "d" de SVG e devolve segmentos absolutos: M, L, C, Q, Z (o A vira C).
function segmentos(d) {
  const tokens = d.match(/[MmLlHhVvCcSsQqAaZz]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g);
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
    if (C === 'A') {
      const rx = n(), ry = n(), rot = n(), grande = n(), horario = n();
      const ex = (rel ? x : 0) + n(), ey = (rel ? y : 0) + n();
      out.push(...arcoEmCurvas(x, y, rx, ry, rot, grande, horario, ex, ey));
      x = ex; y = ey; ultimoC = null; continue;
    }
    throw new Error(`comando de caminho sem suporte: ${cmd}`);
  }
  return out;
}

const K = 0.5523;
function retangulo(x, y, w, h, rx) {
  const r = Math.min(rx || 0, w / 2, h / 2), k = r * K;
  return `M${x + r} ${y}L${x + w - r} ${y}C${x + w - r + k} ${y} ${x + w} ${y + r - k} ${x + w} ${y + r}` +
    `L${x + w} ${y + h - r}C${x + w} ${y + h - r + k} ${x + w - r + k} ${y + h} ${x + w - r} ${y + h}` +
    `L${x + r} ${y + h}C${x + r - k} ${y + h} ${x} ${y + h - r + k} ${x} ${y + h - r}` +
    `L${x} ${y + r}C${x} ${y + r - k} ${x + r - k} ${y} ${x + r} ${y}Z`;
}
// Elipse (e círculo) de traço: quatro quartos e um passo além do começo, como
// mão que não fecha certinho (o mesmo de gerar-desenhos.mjs).
function elipse(cx, cy, rx, ry) {
  const kx = rx * K, ky = ry * K;
  return `M${cx + rx} ${cy}C${cx + rx} ${cy + ky} ${cx + kx} ${cy + ry} ${cx} ${cy + ry}` +
    `C${cx - kx} ${cy + ry} ${cx - rx} ${cy + ky} ${cx - rx} ${cy}` +
    `C${cx - rx} ${cy - ky} ${cx - kx} ${cy - ry} ${cx} ${cy - ry}` +
    `C${cx + kx} ${cy - ry} ${cx + rx} ${cy - ky} ${cx + rx} ${cy + ry * 0.12}`;
}

// rotate(a cx cy) aplicado nos pontos (o único transform dos ícones, no martelo).
function girar(segs, a, cx, cy) {
  const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  const p = (x, y) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c];
  return segs.map((g) => {
    if (g.t === 'Z') return g;
    const o = { ...g };
    [o.x, o.y] = p(g.x, g.y);
    if ('x1' in g) [o.x1, o.y1] = p(g.x1, g.y1);
    if ('x2' in g) [o.x2, o.y2] = p(g.x2, g.y2);
    return o;
  });
}

// A tremida, na medida da grade de 48: o fim de cada trecho sai até 0,3 do
// lugar e o meio da reta até 0,7 (cerca de 0,2 e 0,45 px num ícone de 30 a 44
// px), pra o desenho ler como feito à mão sem desmanchar a calculadora e as
// barras do boleto.
function tremer(segs, r) {
  const j = (a) => (r() * 2 - 1) * a;
  let px = 0, py = 0, inicio = null;
  const partes = [];
  for (const s of segs) {
    if (s.t === 'M') { px = s.x + j(0.25); py = s.y + j(0.25); inicio = [px, py]; partes.push(`M${num(px)} ${num(py)}`); continue; }
    if (s.t === 'Z') { partes.push('Z'); if (inicio) [px, py] = inicio; continue; }
    const ex = s.x + j(0.3), ey = s.y + j(0.3);
    if (s.t === 'L') {
      const dx = ex - px, dy = ey - py, len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len, a = Math.min(0.7, len * 0.035);
      const o1 = j(a), o2 = j(a);
      partes.push(`C${num(px + dx / 3 + nx * o1)} ${num(py + dy / 3 + ny * o1)} ${num(px + (2 * dx) / 3 + nx * o2)} ${num(py + (2 * dy) / 3 + ny * o2)} ${num(ex)} ${num(ey)}`);
    } else if (s.t === 'C') {
      partes.push(`C${num(s.x1 + j(0.4))} ${num(s.y1 + j(0.4))} ${num(s.x2 + j(0.4))} ${num(s.y2 + j(0.4))} ${num(ex)} ${num(ey)}`);
    } else if (s.t === 'Q') {
      partes.push(`Q${num(s.x1 + j(0.4))} ${num(s.y1 + j(0.4))} ${num(ex)} ${num(ey)}`);
    }
    px = ex; py = ey;
  }
  return partes.join('');
}

const attr = (a, nome) => {
  const m = a.match(new RegExp(`(?:^|\\s)${nome}="([^"]*)"`));
  return m ? m[1] : null;
};

// Lê o SVG de um ícone (o que o G, o F, o ponto e o nó de icones.ts montam):
// grupos com traço (com o transform de dentro), círculos cheios de tinta
// (pontos) e círculos cheios de cor (o nó).
function lerIcone(nome, svg) {
  const r = sorteio(semente(nome));
  const tracos = [], pontos = [], nos = [];
  const pilha = [];
  for (const m of svg.matchAll(/<(\/?)(\w+)((?:\s+[\w-]+="[^"]*")*)\s*(\/?)>/g)) {
    const [, fecha, tag, a, sozinha] = m;
    if (tag === 'g') {
      if (fecha) { pilha.pop(); continue; }
      const pai = pilha[pilha.length - 1] ?? {};
      const giro = attr(a, 'transform')?.match(/rotate\(([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\)/);
      pilha.push({
        traco: attr(a, 'stroke') ?? pai.traco,
        largura: attr(a, 'stroke-width') ?? pai.largura,
        ponta: attr(a, 'stroke-linecap') ?? pai.ponta,
        giros: [...(pai.giros ?? []), ...(giro ? [giro.slice(1).map(Number)] : [])],
      });
      if (sozinha) pilha.pop();
      continue;
    }
    if (fecha) continue;
    const grupo = pilha[pilha.length - 1];
    if (!grupo || !grupo.traco) {
      // Fora de grupo de traço: só círculo cheio (ponto de tinta ou o nó).
      if (tag !== 'circle') throw new Error(`${nome}: <${tag}> fora de grupo de traço`);
      const c = { cx: +attr(a, 'cx'), cy: +attr(a, 'cy'), r: +attr(a, 'r') };
      const cheio = attr(a, 'fill');
      if (cheio === TINTA) pontos.push(c);
      else if (PAPEL_DA_COR[cheio]) nos.push({ ...c, papel: PAPEL_DA_COR[cheio] });
      else throw new Error(`${nome}: círculo com cor desconhecida ${cheio}`);
      continue;
    }
    let d;
    if (tag === 'path') d = attr(a, 'd');
    else if (tag === 'rect') d = retangulo(+attr(a, 'x'), +attr(a, 'y'), +attr(a, 'width'), +attr(a, 'height'), +(attr(a, 'rx') || 0));
    else if (tag === 'circle') d = elipse(+attr(a, 'cx'), +attr(a, 'cy'), +attr(a, 'r'), +attr(a, 'r'));
    else if (tag === 'ellipse') d = elipse(+attr(a, 'cx'), +attr(a, 'cy'), +attr(a, 'rx'), +attr(a, 'ry'));
    else throw new Error(`${nome}: <${tag}> sem suporte`);
    let segs = segmentos(d);
    for (const [ang, cx, cy] of [...grupo.giros].reverse()) segs = girar(segs, ang, cx, cy);
    const largura = +(attr(a, 'stroke-width') ?? grupo.largura);
    if (!largura) throw new Error(`${nome}: traço sem largura`);
    tracos.push({ largura, ponta: (grupo.ponta ?? 'round') === 'butt' ? 'butt' : 'round', d: tremer(segs, r) });
  }
  if (nos.length !== 1) throw new Error(`${nome}: ${nos.length} nós (o ícone tem um nó, sempre)`);
  return { tracos, pontos, nos };
}

const saida = {};
for (const [nome, { tema, objeto, svg }] of Object.entries(icones)) saida[nome] = { tema, objeto, ...lerIcone(nome, svg) };

// O tema de cada guia do app: o do guia do site que importa aquele guia do app.
// Um guia do app que aparece em dois guias do site com temas diferentes precisa
// de escolha aqui.
const ESCOLHA = {
  // "Perdi documento ou fui vítima de golpe": no site são dois guias
  // (documentos e golpe); no app a grade do + chama ele de "Caí num golpe",
  // com o celular, então fica o celular com alerta.
  'perda-documentos-golpe': 'golpe',
};
const dirSite = join(raiz, 'site', 'src', 'guias');
const dirApp = join(raiz, 'app', 'src', 'data', 'guias');
const temasPorGuia = {};
for (const arq of readdirSync(dirSite).filter((a) => a.endsWith('.ts'))) {
  const texto = readFileSync(join(dirSite, arq), 'utf8');
  const doApp = texto.match(/from "\.\.\/\.\.\/\.\.\/app\/src\/data\/guias\/(\w+)"/);
  const tema = texto.match(/^\s*tema: "(\w+)"/m);
  if (!doApp || !tema) continue;
  const id = readFileSync(join(dirApp, `${doApp[1]}.ts`), 'utf8').match(/^\s*id: ['"]([\w-]+)['"]/m)[1];
  (temasPorGuia[id] ??= new Set()).add(tema[1]);
}
const temaDoGuia = {};
for (const [id, temas] of Object.entries(temasPorGuia).sort()) {
  if (temas.size > 1 && !ESCOLHA[id]) throw new Error(`${id} tem ${[...temas].join(' e ')} no site: escolha um em ESCOLHA`);
  const tema = ESCOLHA[id] ?? [...temas][0];
  if (!saida[tema]) throw new Error(`${id}: tema ${tema} sem ícone`);
  temaDoGuia[id] = tema;
}

const ts = `// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// GERADO por app/scripts/gerar-icones-tema.mjs a partir de site/src/data/icones.ts
// e dos guias do site (site/src/guias). Não editar à mão: rode o script de novo.

export type PapelDoNoTema = 'no' | 'verde' | 'ambar';
export interface IconeTemaGerado {
  tema: string;
  objeto: string;
  tracos: { largura: number; ponta: 'round' | 'butt'; d: string }[];
  pontos: { cx: number; cy: number; r: number }[];
  nos: { cx: number; cy: number; r: number; papel: PapelDoNoTema }[];
}

export const ICONES_TEMA = ${JSON.stringify(saida, null, 2)} as const satisfies Record<string, IconeTemaGerado>;

export type TemaIcone = keyof typeof ICONES_TEMA;

// O tema de cada guia do app (id do guia), como nos guias do site.
export const TEMA_DO_GUIA: Record<string, TemaIcone> = ${JSON.stringify(temaDoGuia, null, 2)};
`;
writeFileSync(join(raiz, 'app', 'src', 'components', 'iconesTemaGerados.ts'), ts);
console.log(`ícones: ${Object.keys(saida).length}; guias com tema: ${Object.keys(temaDoGuia).length}`);
