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

// Cenas: gente desenhada à mão (Open Doodles, CC0), grade de 1024 por 768,
// cortada no tamanho do desenho. Na `papelada` as folhas saem separadas da
// pessoa, pra caírem uma por uma no topo da home.
const DESCRICAO = {
  papelada: 'pessoa cercada de papéis voando',
  celular: 'pessoa deitada mexendo no celular',
  leitura: 'pessoa lendo ao lado de uma pilha de livros',
  guardar: 'pessoa arrumando uma caixa',
  bicho: 'pessoa fazendo carinho num cachorro',
  queda: 'pessoa caindo devagar',
};
const FOLHAS = [[0, 1, 2, 3, 17, 26], [4, 5, 6, 23], [7, 8, 9, 22], [10, 11], [12, 13, 21], [14, 15, 24]];
const cenas = {};
for (const [nome, descricao] of Object.entries(DESCRICAO)) {
  const svg = readFileSync(join(aqui, 'cenas', `${nome}.svg`), 'utf8');
  const cena = { descricao, tinta: [], cor: [] };
  // Cada desenho tem a cor no próprio caminho ou no grupo em volta dele.
  let doGrupo = '';
  for (const m of svg.matchAll(/<g fill="([^"]+)"|<path([^>]*)>/g)) {
    if (m[1]) { doGrupo = m[1]; continue; }
    const pega = (n) => m[2].match(new RegExp(`(?:^|\\s)${n}="([^"]*)"`))?.[1];
    const [tx, ty] = (pega('transform')?.match(/-?[\d.]+/g) ?? [0, 0]).map(Number);
    cena[/4051B5/i.test(pega('fill') ?? doGrupo) ? 'cor' : 'tinta'].push(svgpath(pega('d')).abs().translate(tx, ty).toString());
  }
  if (!cena.tinta.length || !cena.cor.length) throw new Error(`cena "${nome}" sem tinta ou sem cor`);
  if (nome === 'papelada') {
    const pedacos = cena.tinta[1].split(/(?=M)/);
    const naFolha = new Set(FOLHAS.flat());
    cena.folhas = FOLHAS.map((f) => f.map((i) => pedacos[i]).join(''));
    cena.tinta[1] = pedacos.filter((_, i) => !naFolha.has(i)).join('');
  }
  const [x0, y0, x1, y1] = caixa([...cena.tinta, ...cena.cor, ...(cena.folhas ?? [])]).map(Math.round);
  // Ponto inteiro numa grade de uns 950: na tela dá no máximo meio pixel.
  const enxuga = (d) => svgpath(d).translate(4 - x0, 4 - y0).round(0).rel().toString();
  cena.caixa = [x1 - x0 + 8, y1 - y0 + 8];
  for (const k of ['tinta', 'cor', 'folhas']) if (cena[k]) cena[k] = cena[k].map(enxuga);
  cenas[nome] = cena;
}

const cabeca = (o) => `// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// GERADO por desenhos/gerar.mjs. Não editar à mão: mude em desenhos/ e rode de novo.
${o}
`;
const TIPO_TRACO = `// Ícones: Freehand, da Streamline (streamlinehq.com), CC BY 4.0, com as cores trocadas pelas do Acervo;
// os que a coleção não tem são próprios. Grade de 24, contorno preenchido.
export interface Traco { descricao: string; tinta: string[]; cor: string[]; regra?: "evenodd" }`;
const TIPO_CENA = `// Cenas: Open Doodles, de Pablo Stanley (opendoodles.com), CC0, com as cores trocadas pelas do Acervo.
export interface Cena { descricao: string; caixa: [number, number]; tinta: string[]; cor: string[]; folhas?: string[] }`;
const grava = (arq, txt) => { writeFileSync(join(raiz, arq), txt); console.log(arq, Math.round(txt.length / 1024) + ' KB'); };

const NO_APP = {
  desenhos: [
    // telas, blocos e a grade do +
    'casa', 'calendario', 'maleta', 'pasta', 'documento', 'caixaAberta', 'lupa', 'lixeira', 'celular', 'alerta', 'aparelho', 'sapatinho', 'flor', 'carro',
    // temas dos guias que ainda não estão acima
    'mamadeira', 'urso', 'aliancas', 'moedas', 'martelo', 'vela', 'chave', 'recibo', 'cofrinho', 'bengala', 'calculadora', 'identidade', 'estetoscopio', 'volante', 'triangulo', 'sacola',
    // abas
    'gaveta', 'livro', 'ficha', 'ajustes',
  ],
  cenas: ['papelada', 'celular', 'leitura', 'guardar', 'bicho'],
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
console.log(Object.keys(tracos).length, 'ícones:', Object.keys(colecao).length, 'da coleção e', Object.keys(proprios).length, 'próprios;', Object.keys(cenas).length, 'cenas');
