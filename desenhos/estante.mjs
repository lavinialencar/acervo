// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// A estante da vida (24/12/2026, escolha dela): a abertura do app. A tela vira
// um móvel de nichos e gavetas, e em cada nicho tem alguém vivendo um pedaço
// da papelada. Aqui fica só o arranjo: quem está em cada nicho, em que cor, e
// as linhas do móvel, passadas no pincel. As pessoas são as cenas de cenas/.
import { getStroke } from 'perfect-freehand';

let semente = 7;
const acaso = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);

// Linha de pincel: engrossa no meio e treme pouco. Um ponto a cada 14.
function linha(pts, largura) {
  const p = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    const l = Math.hypot(bx - ax, by - ay) || 1, n = Math.max(4, Math.round(l / 14));
    const fase = acaso() * 6, forca = 1.1 + acaso() * 0.9;
    for (let k = i ? 1 : 0; k <= n; k++) {
      const u = k / n, t = Math.sin(u * 5 + fase) * forca;
      p.push([ax + (bx - ax) * u - ((by - ay) / l) * t, ay + (by - ay) * u + ((bx - ax) / l) * t]);
    }
  }
  const N = p.length;
  const q = p.map(([x, y], i) => [x, y, 0.62 + 0.22 * Math.sin((i / N) * 7 + acaso() * 0.5) + (i < 2 || i > N - 3 ? -0.25 : 0)]);
  const c = getStroke(q, { size: largura, thinning: 0.55, smoothing: 0.5, streamline: 0.1, simulatePressure: false, last: true });
  return `M${c.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join('L')}Z`;
}

function monta([larg, alt], conteudo) {
  const nichos = [], linhas = [];
  const nicho = (x, y, w, h, fundo, ...pecas) => nichos.push({ x, y, w, h, fundo, pecas });
  const risca = (pts, largura = 18) => linhas.push(linha(pts, largura));
  // Gaveta fechada: etiqueta branca com o ícone e o puxador.
  const gaveta = (x, y, w, h, fundo, icone) => {
    const c = x + w / 2, t = Math.min(h * 0.46, 104), ey = y + h * 0.13, eh = t * 1.1, ex = c - t * 0.74, ew = t * 1.48;
    nicho(x, y, w, h, fundo, { etiqueta: [ex, ey, ew, eh] }, { icone, x: c, y: ey + t * 0.55, tam: t * 0.86, cor: 'no' });
    risca([[ex, ey], [ex + ew, ey + 1], [ex + ew + 1, ey + eh], [ex, ey + eh + 1], [ex, ey], [ex + ew * 0.05, ey]], 9);
    risca([[c - 46, y + h * 0.8], [c - 34, y + h * 0.88], [c + 34, y + h * 0.88], [c + 46, y + h * 0.8]], 12);
  };
  // Gaveta aberta: fundo preto, folhas em pé e a frente da gaveta por cima.
  const aberta = (x, y, w, h, fundo) => {
    const c = x + w / 2, a = y + h * 0.5;
    nicho(x, y, w, h, 'tinta',
      { folha: 1, x: c - w * 0.24, y: y + h * 0.36, s: 0.85, rot: -8 },
      { folha: 3, x: c + w * 0.06, y: y + h * 0.34, s: 0.95, rot: 6 },
      { folha: 4, x: c + w * 0.3, y: y + h * 0.36, s: 0.7, rot: 10 },
      { frente: [x - 4, a, w + 8, h * 0.5 + 10], cor: fundo },
      { etiqueta: [c - 52, a + h * 0.14, 104, 40] });
    risca([[x - 6, a], [x + w + 6, a]], 13);
    risca([[c - 52, a + h * 0.14], [c + 52, a + h * 0.14 + 1], [c + 53, a + h * 0.14 + 40], [c - 52, a + h * 0.14 + 41], [c - 52, a + h * 0.14], [c - 47, a + h * 0.14]], 8);
  };
  conteudo({ nicho, gaveta, aberta, risca });
  return { caixa: [larg, alt], nichos: nichos.map((n) => arredonda(n)), linhas };
}
const arredonda = (v) => (typeof v === 'number' ? Math.round(v * 1000) / 1000 : Array.isArray(v) ? v.map(arredonda) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, arredonda(x)])) : v);

export const estante = () => ({
  // computador e tablet: quadrada
  grande: monta([1300, 1300], ({ nicho, gaveta, aberta, risca }) => {
    nicho(0, 0, 600, 400, 'no', { cena: 'celular', x: 304, base: 388, s: 0.58, cor: 'amarelo' }, { folha: 4, x: 520, y: 80, s: 0.8, rot: 10 });
    gaveta(600, 0, 290, 200, 'blocoMedio', 'casa');
    gaveta(600, 200, 290, 200, 'blocoLilasClaro', 'carro');
    nicho(890, 0, 410, 400, 'blocoCeu', { cena: 'planta', x: 1096, base: 448, s: 0.55, cor: 'amarelo' });
    nicho(0, 400, 420, 438, 'blocoCeu', { cena: 'bicho', x: 212, base: 826, s: 0.56, cor: 'amarelo' });
    nicho(420, 400, 430, 438, 'blocoLilasClaro', { cena: 'guardar', x: 636, base: 822, s: 0.485, cor: 'amarelo' }, { folha: 5, x: 520, y: 470, s: 0.7, rot: -12 });
    nicho(850, 400, 450, 438, 'blocoNoite', { cena: 'leitura', x: 1074, base: 826, s: 0.5, cor: 'amarelo' });
    gaveta(0, 838, 300, 231, 'blocoMedio', 'coracao');
    aberta(0, 1069, 300, 231, 'no');
    nicho(300, 838, 560, 462, 'blocoClaro', { cena: 'papelada', x: 582, base: 1288, s: 0.56, cor: 'no' });
    nicho(860, 838, 440, 462, 'blocoMedio', { cena: 'sentada', x: 1080, base: 1286, s: 0.56, cor: 'amarelo' });
    for (const l of [[[0, 400], [1300, 400]], [[0, 838], [1300, 838]], [[600, 0], [600, 400]], [[890, 0], [890, 400]], [[600, 200], [890, 200]], [[420, 400], [420, 838]], [[850, 400], [850, 838]], [[300, 838], [300, 1300]], [[860, 838], [860, 1300]], [[0, 1069], [300, 1069]]]) risca(l);
  }),
  // celular: em pé, com menos nichos
  celular: monta([780, 1000], ({ nicho, gaveta, aberta, risca }) => {
    nicho(0, 0, 500, 330, 'no', { cena: 'celular', x: 252, base: 318, s: 0.48, cor: 'amarelo' });
    gaveta(500, 0, 280, 165, 'blocoMedio', 'casa');
    gaveta(500, 165, 280, 165, 'blocoLilasClaro', 'carro');
    nicho(0, 330, 370, 350, 'blocoCeu', { cena: 'bicho', x: 186, base: 670, s: 0.46, cor: 'amarelo' });
    nicho(370, 330, 410, 350, 'blocoNoite', { cena: 'guardar', x: 576, base: 666, s: 0.44, cor: 'amarelo' });
    gaveta(0, 680, 250, 160, 'blocoMedio', 'coracao');
    aberta(0, 840, 250, 160, 'no');
    nicho(250, 680, 530, 320, 'blocoClaro', { cena: 'papelada', x: 516, base: 990, s: 0.4, cor: 'no' });
    for (const l of [[[0, 330], [780, 330]], [[0, 680], [780, 680]], [[500, 0], [500, 330]], [[500, 165], [780, 165]], [[370, 330], [370, 680]], [[250, 680], [250, 1000]], [[0, 840], [250, 840]]]) risca(l, 15);
  }),
});
