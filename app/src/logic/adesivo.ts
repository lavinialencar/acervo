// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// O adesivo (parte 166): o recado amarelo complementar, recortado e contornado à mão. Papel branco em volta,
// traço de pincel que engrossa e afina e o amarelo por dentro. O site e o app desenham com esta mesma conta.
// A letra tem corpo 10 aqui; quem usa estica o desenho até o tamanho do texto.
const CORPO = 10;
const ALTURA = 1.74 * CORPO;
const LADO = 0.8 * CORPO;
const TINTA = 1.15;
const PAPEL = 2;
export const SOBRA = TINTA + PAPEL + 1; // quanto o papel e a sombra passam da caixa do texto
export const SOBRA_EM = SOBRA / CORPO;
export const LADO_EM = LADO / CORPO;
export const ALTURA_EM = ALTURA / CORPO;

// Largura aproximada da letra (Inter semibold). Só decide o comprimento do recorte: errar um pouco estica, não corta.
function larguraDoTexto(texto: string): number {
  let soma = 0;
  for (const l of texto) soma += /[ijl.,']/.test(l) ? 0.28 : /[ frt]/.test(l) ? 0.36 : /[mwMW]/.test(l) ? 0.88 : /[A-Z]/.test(l) ? 0.68 : /\d/.test(l) ? 0.63 : 0.58;
  return soma * CORPO;
}

type Recorte = { fora: number; tremor: number; semente: number };

// Um retângulo bem redondo com a borda tremida em ondas largas, como tesoura na mão.
function contorno(largura: number, altura: number, { fora, tremor, semente }: Recorte): string {
  let s = semente * 7919;
  const acaso = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const ondas = [2, 3, 5, 7].map((k) => ({ k, fase: acaso() * 2 * Math.PI, peso: (0.5 + acaso() * 0.5) / Math.sqrt(k) }));
  const W = largura / 2 + fora;
  const H = altura / 2 + fora;
  const R = Math.min(W, H) * 0.92;
  const pontos: [number, number][] = [];
  const reta = (x: number, y: number, ateX: number, ateY: number, n: number) => {
    for (let i = 0; i < n; i++) pontos.push([x + ((ateX - x) * i) / n, y + ((ateY - y) * i) / n]);
  };
  const canto = (x: number, y: number, comeco: number) => {
    for (let i = 0; i < 6; i++) pontos.push([x + R * Math.cos(comeco + (Math.PI / 12) * i), y + R * Math.sin(comeco + (Math.PI / 12) * i)]);
  };
  canto(W - R, -H + R, -Math.PI / 2);
  reta(W, -H + R, W, H - R, 1);
  canto(W - R, H - R, 0);
  reta(W - R, H, -W + R, H, 5);
  canto(-W + R, H - R, Math.PI / 2);
  reta(-W, H - R, -W, -H + R, 1);
  canto(-W + R, -H + R, Math.PI);
  reta(-W + R, -H, W - R, -H, 5);
  const n = pontos.length;
  const q = pontos.map(([x, y], i): [number, number] => {
    const desvio = ondas.reduce((t, o) => t + o.peso * Math.sin(o.k * (i / n) * 2 * Math.PI + o.fase), 0) * tremor;
    const l = Math.hypot(x / W, y / H) || 1;
    return [x + (desvio * (x / W)) / l, y + (desvio * (y / H)) / l];
  });
  const f = (v: number) => String(Math.round(v * 100) / 100);
  let d = `M${f(q[0][0])} ${f(q[0][1])}`;
  for (let i = 0; i < n; i++) {
    const [a, b, c, e] = [q[(i - 1 + n) % n], q[i], q[(i + 1) % n], q[(i + 2) % n]];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return `${d}Z`;
}

export function recorteDoAdesivo(texto: string): { caixa: string; papel: string; tinta: string; cor: string } {
  const largura = larguraDoTexto(texto) + LADO * 2;
  const n = (v: number) => Math.round(v * 100) / 100;
  return {
    caixa: `${n(-largura / 2 - SOBRA)} ${n(-ALTURA / 2 - SOBRA)} ${n(largura + SOBRA * 2)} ${n(ALTURA + SOBRA * 2)}`,
    papel: contorno(largura, ALTURA, { fora: TINTA + PAPEL, tremor: 0.68, semente: 5 }),
    tinta: contorno(largura, ALTURA, { fora: TINTA, tremor: 0.62, semente: 11 }),
    cor: contorno(largura, ALTURA, { fora: 0, tremor: 0.62, semente: 23 }),
  };
}
