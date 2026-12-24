// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Pincel: cada gesto da mão (um "d" de SVG) vira o contorno de um traço de
// pincel, fino na ponta e grosso no meio, na mesma família dos ícones Freehand.
import { getStroke } from 'perfect-freehand';
import { svgPathProperties } from 'svg-path-properties';

const sem = (t) => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const sorteio = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// Desenhado na grade de 48 e gravado na de 24, a da coleção.
const n = (v) => +(v / 2).toFixed(3);
// Curva pelos pontos do contorno: o meio entre dois pontos fica na linha, e o
// próprio ponto puxa a curva. Com T cada passo leva só o meio.
const paraCaminho = (p) => {
  if (p.length < 4) return '';
  const meio = (i) => `${n((p[i % p.length][0] + p[(i + 1) % p.length][0]) / 2)} ${n((p[i % p.length][1] + p[(i + 1) % p.length][1]) / 2)}`;
  const m0 = meio(p.length - 1);
  return `M${m0}Q${n(p[0][0])} ${n(p[0][1])} ${meio(0)}T${p.slice(1).map((_, i) => meio(i + 1)).join(' ')}Z`;
};
// Ramer-Douglas-Peucker: o contorno sai com um ponto a cada passo; aqui ficam só
// os que fazem falta (0,07 na grade de 48 não aparece na tela).
function simplifica(p, tol) {
  if (p.length < 3) return p;
  const [ax, ay] = p[0], [bx, by] = p[p.length - 1], l = Math.hypot(bx - ax, by - ay);
  let maior = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const [x, y] = p[i];
    const dist = l < 1e-6 ? Math.hypot(x - ax, y - ay) : Math.abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / l;
    if (dist > maior) { maior = dist; k = i; }
  }
  if (maior <= tol) return [p[0], p[p.length - 1]];
  return [...simplifica(p.slice(0, k + 1), tol).slice(0, -1), ...simplifica(p.slice(k), tol)];
}
// Um "d" por gesto da mão. `t` é a espessura máxima na grade de 48.
export function gesto(d, chave, t = 1.85) {
  const r = sorteio(sem(chave)); const pr = new svgPathProperties(d); const L = pr.getTotalLength(); const N = Math.max(8, Math.round(L / 2));
  const f1 = 0.9 + r() * 0.8, f2 = r() * 6.28, f3 = r() * 6.28, amp = Math.min(0.55, L * 0.018); const meio = 0.35 + r() * 0.3; const pts = [];
  for (let i = 0; i <= N; i++) { const u = i / N; const q = pr.getPointAtLength(u * L), tg = pr.getTangentAtLength(Math.min(L - 0.01, Math.max(0.01, u * L))); const w = amp * Math.sin(f1 * u * 6.28 + f2);
    const sobe = Math.min(1, u / meio), desce = Math.min(1, (1 - u) / (1 - meio)); const env = Math.pow(Math.min(sobe, desce), 0.55); const p = 0.42 + 0.5 * env + 0.08 * Math.sin(u * 9 + f3); pts.push([q.x - tg.y * w, q.y + tg.x * w, Math.max(0.3, Math.min(1, p))]); }
  const c = getStroke(pts, { size: t, thinning: 0.62, smoothing: 0.6, streamline: 0.2, simulatePressure: false, last: true }); return paraCaminho(simplifica(c, 0.07));
}
