// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Gera app/src/components/iconesTemaGerados.ts: que desenho faz cada um dos 18
// temas dos cartões de guia (site/src/data/icones.ts) e o tema de cada guia do
// app (o campo `tema` dos guias do site que usam aquele guia do app). Os
// desenhos em si saem de desenhos/gerar.mjs (parte 136, 24/12/2026).
//
// Uso (Node 22.18 ou mais novo, que lê o .ts do site direto):
//   node app/scripts/gerar-icones-tema.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..', '..');
const { icones } = await import(join(raiz, 'site', 'src', 'data', 'icones.ts'));

// O tema de cada guia do app: o do guia do site que importa aquele guia do app.
// Um guia do app que aparece em dois guias do site com temas diferentes precisa
// de escolha aqui.
const ESCOLHA = {
  // "Perdi documento ou fui vítima de golpe": no site são dois guias
  // (documentos e golpe); no app a grade do + chama ele de "Caí num golpe",
  // com o celular com alerta, então fica ele.
  'perda-documentos-golpe': 'golpe',
};
const dirSite = join(raiz, 'site', 'src', 'guias');
const dirApp = join(raiz, 'app', 'src', 'data', 'guias');
const temasPorGuia = {};
const categoriaDoGuia = {};
for (const arq of readdirSync(dirSite).filter((a) => a.endsWith('.ts'))) {
  const texto = readFileSync(join(dirSite, arq), 'utf8');
  const doApp = texto.match(/from "\.\.\/\.\.\/\.\.\/app\/src\/data\/guias\/(\w+)"/);
  const tema = texto.match(/^\s*tema: "(\w+)"/m);
  const categoria = texto.match(/^\s*categoria: "([\w-]+)"/m);
  if (!doApp || !tema) continue;
  const id = readFileSync(join(dirApp, `${doApp[1]}.ts`), 'utf8').match(/^\s*id: ['"]([\w-]+)['"]/m)[1];
  (temasPorGuia[id] ??= new Set()).add(tema[1]);
  if (!categoria) throw new Error(`${arq} sem categoria`);
  if ((categoriaDoGuia[id] ??= categoria[1]) !== categoria[1]) throw new Error(`${id} tem duas categorias no site`);
}
const temaDoGuia = {};
for (const [id, temas] of Object.entries(temasPorGuia).sort()) {
  if (temas.size > 1 && !ESCOLHA[id]) throw new Error(`${id} tem ${[...temas].join(' e ')} no site: escolha um em ESCOLHA`);
  const tema = ESCOLHA[id] ?? [...temas][0];
  if (!icones[tema]) throw new Error(`${id}: tema ${tema} sem ícone`);
  temaDoGuia[id] = tema;
}

const ts = `// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// GERADO por app/scripts/gerar-icones-tema.mjs a partir de site/src/data/icones.ts
// e dos guias do site (site/src/guias). Não editar à mão: rode o script de novo.
import type { NomeDesenho } from './desenhosGerados';

export type TemaIcone = ${Object.keys(icones).map((t) => `'${t}'`).join(' | ')};

// O desenho de cada tema.
export const ICONES_TEMA: Record<TemaIcone, NomeDesenho> = ${JSON.stringify(Object.fromEntries(Object.entries(icones).map(([t, i]) => [t, i.traco])), null, 2)};

// O tema de cada guia do app (id do guia), como nos guias do site.
export const TEMA_DO_GUIA: Record<string, TemaIcone> = ${JSON.stringify(temaDoGuia, null, 2)};

// O assunto de cada guia do app, o mesmo do site: dele sai a cor (logic/cores.ts).
export const CATEGORIA_DO_GUIA: Record<string, string> = ${JSON.stringify(Object.fromEntries(Object.entries(categoriaDoGuia).sort()), null, 2)};
`;
writeFileSync(join(raiz, 'app', 'src', 'components', 'iconesTemaGerados.ts'), ts);
console.log(`temas: ${Object.keys(icones).length}; guias com tema: ${Object.keys(temaDoGuia).length}`);
