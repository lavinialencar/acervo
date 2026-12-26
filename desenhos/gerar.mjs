// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Fonte única dos desenhos do Acervo (DESIGN.md seção 8, 24/12/2026).
// Junta a coleção Freehand (colecao.mjs), os desenhos próprios passados no
// pincel (proprios.mjs) e as cenas com gente (cenas/*.svg) e grava os mesmos
// caminhos nos dois lugares que desenham:
//   site/src/data/tracos.ts e site/src/data/cenas.ts
//   app/src/components/desenhosGerados.ts e app/src/components/cenasGeradas.ts
// O site leva tudo (só vai pra página o que ela usa); o app leva só o que usa,
// porque lá tudo entra no pacote.
// Uso: npm install && npm run gerar, dentro de desenhos/.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import svgpath from 'svgpath';
import { svgPathProperties } from 'svg-path-properties';
import { colecao } from './colecao.mjs';
import { proprios } from './proprios.mjs';
import { gesto } from './pincel.mjs';
import { estante } from './estante.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');
const icones = createRequire(import.meta.url)('@iconify-json/streamline-freehand-color/icons.json').icons;

const caixa = (ds) => {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const d of ds) {
    const p = new svgPathProperties(d), l = p.getTotalLength(), n = Math.max(24, Math.round(l / 4));
    for (let i = 0; i <= n; i++) {
      const q = p.getPointAtLength((l * i) / n);
      x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y); x1 = Math.max(x1, q.x); y1 = Math.max(y1, q.y);
    }
  }
  return [x0, y0, x1, y1];
};

const curto = (d) => svgpath(d).rel().round(2).toString();

const tracos = {};
for (const [nome, [id, descricao, tira = []]] of Object.entries(colecao)) {
  const corpo = icones[id]?.body;
  if (!corpo) throw new Error(`a coleção não tem o ícone "${id}" (${nome})`);
  const t = { descricao, tinta: [], cor: [] };
  if (/fill-rule="evenodd"/.test(corpo)) t.regra = 'evenodd';
  [...corpo.matchAll(/<path ([^>]*?)d="([^"]+)"/g)].forEach(([, a, d], i) => {
    if (tira.includes(i)) return;
    t[/0c6fff/i.test(a) ? 'cor' : 'tinta'].push(curto(d));
  });
  tracos[nome] = t;
}
// Os próprios crescem até encher a grade, como os da coleção, antes de passar
// no pincel: assim a espessura do traço é a mesma em todos.
for (const [nome, { d, tinta, cor }] of Object.entries(proprios)) {
  if (tracos[nome]) throw new Error(`"${nome}" está na coleção e nos próprios`);
  const [x0, y0, x1, y1] = caixa([...tinta, ...cor]);
  const s = Math.min(1.3, 43.6 / Math.max(x1 - x0, y1 - y0));
  const ajusta = (p) => svgpath(p).translate(-(x0 + x1) / 2, -(y0 + y1) / 2).scale(s).translate(24, 24).toString();
  tracos[nome] = {
    descricao: d,
    tinta: tinta.map((p, i) => curto(gesto(ajusta(p), `${nome}t${i}`))),
    cor: cor.map((p, i) => curto(gesto(ajusta(p), `${nome}c${i}`))),
  };
}

// Cenas: gente desenhada à mão (Open Doodles, CC0), numa grade de uns 1000,
// cortada no tamanho do desenho. Cada SVG de cenas/ tem o corpo em branco (pra
// pessoa ficar em cima de qualquer cor), a parte pintada em azul e a tinta. As
// folhas voando vêm num <g class="folha"> cada uma, pra se mexerem sozinhas.
const DESCRICAO = {
  orbita: 'pessoa meditando, com os papéis em volta',
  papelada: 'pessoa cercada de papéis voando',
  celular: 'pessoa deitada mexendo no celular',
  leitura: 'pessoa lendo ao lado de uma pilha de livros',
  guardar: 'pessoa arrumando uma caixa',
  bicho: 'pessoa fazendo carinho num cachorro',
  planta: 'pessoa abraçando um vaso de planta',
  sentada: 'pessoa sentada no chão, olhando de lado',
  queda: 'pessoa caindo devagar',
};
const cenas = {};
for (const [nome, descricao] of Object.entries(DESCRICAO)) {
  const svg = readFileSync(join(aqui, 'cenas', `${nome}.svg`), 'utf8');
  const cena = { descricao, papel: [], tinta: [], cor: [], folhas: [] };
  // Cada caminho tem a cor nele mesmo ou no grupo em volta.
  let doGrupo = '', folha = null;
  for (const m of svg.matchAll(/<g class="(folha)"|<g fill="([^"]+)"|<path([^>]*)>|(<\/g>)/g)) {
    if (m[1]) { cena.folhas.push((folha = ['', ''])); continue; }
    if (m[2]) { doGrupo = m[2]; continue; }
    if (m[4]) { folha = null; continue; }
    const pega = (n) => m[3].match(new RegExp(`(?:^|\\s)${n}="([^"]*)"`))?.[1];
    const [tx, ty] = (pega('transform')?.match(/-?[\d.]+/g) ?? [0, 0]).map(Number);
    const tinge = pega('fill') ?? doGrupo;
    const d = svgpath(pega('d')).abs().translate(tx, ty).toString();
    if (folha) folha[/^#fff/i.test(tinge) ? 0 : 1] += d;
    else cena[/4051B5/i.test(tinge) ? 'cor' : /^#fff/i.test(tinge) ? 'papel' : 'tinta'].push(d);
  }
  if (!cena.tinta.length || !cena.cor.length) throw new Error(`cena "${nome}" sem tinta ou sem cor`);
  const [x0, y0, x1, y1] = caixa([...cena.tinta, ...cena.cor, ...cena.folhas.map((f) => f[1])]).map(Math.round);
  // Ponto inteiro numa grade de uns 950: na tela dá no máximo meio pixel.
  const enxuga = (d) => svgpath(d).translate(4 - x0, 4 - y0).round(0).rel().toString();
  cena.caixa = [x1 - x0 + 8, y1 - y0 + 8];
  for (const k of ['papel', 'tinta', 'cor']) cena[k] = cena[k].map(enxuga);
  cena.folhas = cena.folhas.map((f) => f.map(enxuga));
  for (const k of ['papel', 'folhas']) if (!cena[k].length) delete cena[k];
  cenas[nome] = cena;
}

// Corpo em branco dos ícones que ficam em cima de um bloco de cor (corpos.json).
const corpos = JSON.parse(readFileSync(join(aqui, 'corpos.json'), 'utf8'));
for (const [nome, d] of Object.entries(corpos)) { if (!tracos[nome]) throw new Error(`corpos.json tem "${nome}", que não é ícone`); tracos[nome].papel = d; }

const cabeca = (o) => `// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// GERADO por desenhos/gerar.mjs. Não editar à mão: mude em desenhos/ e rode de novo.
${o}
`;
const TIPO_TRACO = `// Ícones: Freehand, da Streamline (streamlinehq.com), CC BY 4.0, com as cores trocadas pelas do Acervo;
// os que a coleção não tem são próprios. Grade de 24, contorno preenchido.
// papel: o corpo em branco, só nos que ficam em cima de um bloco de cor.
export interface Traco { descricao: string; tinta: string[]; cor: string[]; regra?: "evenodd"; papel?: string }`;
const TIPO_CENA = `// Cenas: Open Doodles, de Pablo Stanley (opendoodles.com), CC0, com as cores trocadas pelas do Acervo.
export interface Cena { descricao: string; caixa: [number, number]; papel?: string[]; tinta: string[]; cor: string[]; folhas?: string[][] }`;
const TIPO_ESTANTE = `// A estante da vida, a arte da abertura do app: o arranjo dos nichos e as linhas do móvel (desenhos/estante.mjs).
import type { corBase } from '../theme/tokensGerados';
import type { NomeCena } from './cenasGeradas';
import type { NomeDesenho } from './desenhosGerados';
type Cor = keyof typeof corBase;
export type Peca =
  | { cena: NomeCena; x: number; base: number; s: number; cor: Cor }
  // meio: o centro da folha na cena dela, pra girar em volta dele.
  | { folha: number; x: number; y: number; s: number; rot: number; meio: number[] }
  | { icone: NomeDesenho; x: number; y: number; tam: number; cor: Cor }
  | { etiqueta: number[] }
  | { frente: number[]; cor: Cor };
export interface Estante { caixa: [number, number]; nichos: { x: number; y: number; w: number; h: number; fundo: Cor; pecas: Peca[] }[]; linhas: string[] }`;
const grava = (arq, txt) => { writeFileSync(join(raiz, arq), txt); console.log(arq, Math.round(txt.length / 1024) + ' KB'); };

const NO_APP = {
  desenhos: [
    // telas, blocos e a grade do +
    'casa', 'calendario', 'maleta', 'pasta', 'documento', 'caixaAberta', 'lupa', 'lixeira', 'celular', 'alerta', 'aparelho', 'sapatinho', 'flor', 'carro',
    // temas dos guias que ainda não estão acima
    'mamadeira', 'urso', 'aliancas', 'moedas', 'martelo', 'vela', 'chave', 'recibo', 'cofrinho', 'bengala', 'calculadora', 'identidade', 'estetoscopio', 'volante', 'triangulo', 'sacola',
    'livro', 'coracao',
    // o que o passo do guia pede (app/src/logic/desenhoDoPasso.ts) e os blocos do perfil (parte 144)
    'arquivo', 'prazo', 'carimbo', 'urna', 'passaporte', 'diploma', 'lampada', 'casas', 'cadeado', 'acordo',
  ],
  cenas: ['papelada', 'celular', 'leitura', 'guardar', 'bicho', 'planta', 'sentada'],
};
const so = (o, nomes) => Object.fromEntries(nomes.map((n) => { if (!o[n]) throw new Error(`falta "${n}"`); return [n, o[n]]; }));
const linhas = (o) => `{\n${Object.entries(o).map(([n, v]) => `  ${n}: ${JSON.stringify(v)},`).join('\n')}\n}`;
const uniao = (o) => Object.keys(o).map((n) => `'${n}'`).join(' | ');
const ts = (tipo, nomeTipo, Tipo, LISTA, o) => cabeca(tipo) + `export type ${nomeTipo} = ${uniao(o)};
export const ${LISTA}: Record<${nomeTipo}, ${Tipo}> = ${linhas(o)};
`;
grava('site/src/data/tracos.ts', ts(TIPO_TRACO, 'NomeTraco', 'Traco', 'TRACOS', tracos));
grava('site/src/data/cenas.ts', ts(TIPO_CENA, 'NomeCena', 'Cena', 'CENAS', cenas));
grava('app/src/components/desenhosGerados.ts', ts(TIPO_TRACO, 'NomeDesenho', 'Traco', 'DESENHOS', so(tracos, NO_APP.desenhos)));
grava('app/src/components/cenasGeradas.ts', ts(TIPO_CENA, 'NomeCena', 'Cena', 'CENAS', so(cenas, NO_APP.cenas)));
const estantes = estante();
for (const { nichos } of Object.values(estantes)) for (const { pecas } of nichos) for (const p of pecas) {
  if (!('folha' in p)) continue;
  const [x0, y0, x1, y1] = caixa([cenas.papelada.folhas[p.folha][1]]);
  p.meio = [Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2)];
}
grava('app/src/components/estanteGerada.ts', cabeca(TIPO_ESTANTE) + `export const ESTANTE: Record<'grande' | 'celular', Estante> = ${linhas(estantes)};
`);
console.log(Object.keys(tracos).length, 'ícones:', Object.keys(colecao).length, 'da coleção e', Object.keys(proprios).length, 'próprios;', Object.keys(cenas).length, 'cenas');
