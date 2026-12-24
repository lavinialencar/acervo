// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import fs from 'fs';
import path from 'path';
import { guias } from '../data/guias';
import { ICONES_TEMA, TEMA_DO_GUIA } from '../components/iconesTemaGerados';
import { DESENHOS } from '../components/desenhosGerados';
import { CENAS } from '../components/cenasGeradas';

// Trava dos ícones de tema da lista de Guias (21/12/2026, parte 111): os mesmos
// 18 do site, e cada guia do app com o tema que o site dá a ele. O site quebra o
// build com guia sem tema (site/src/data/icones.ts); aqui é este teste. Se
// falhar, rode node app/scripts/gerar-icones-tema.mjs.
const raiz = path.join(__dirname, '../../..');

describe('ícones de tema dos guias', () => {
  it('todo guia do app tem um tema com ícone', () => {
    const sem = guias.filter((g) => !TEMA_DO_GUIA[g.id] || !ICONES_TEMA[TEMA_DO_GUIA[g.id]]).map((g) => g.id);
    expect(sem).toEqual([]);
  });

  it('o app tem os mesmos temas do site', () => {
    const site = fs.readFileSync(path.join(raiz, 'site/src/data/icones.ts'), 'utf8');
    const temasDoSite = [...site.matchAll(/^ {2}(\w+): \{ tema:/gm)].map((m) => m[1]).sort();
    expect(temasDoSite.length).toBe(18);
    expect(Object.keys(ICONES_TEMA).sort()).toEqual(temasDoSite);
  });

  it('o tema de cada guia é um dos que os guias do site dão a ele', () => {
    const dir = path.join(raiz, 'site/src/guias');
    const doSite: Record<string, Set<string>> = {};
    for (const arq of fs.readdirSync(dir).filter((a) => a.endsWith('.ts'))) {
      const texto = fs.readFileSync(path.join(dir, arq), 'utf8');
      const doApp = texto.match(/from "\.\.\/\.\.\/\.\.\/app\/src\/data\/guias\/(\w+)"/);
      const tema = texto.match(/^\s*tema: "(\w+)"/m);
      if (!doApp || !tema) continue;
      const appTexto = fs.readFileSync(path.join(raiz, 'app/src/data/guias', `${doApp[1]}.ts`), 'utf8');
      const id = appTexto.match(/^\s*id: ['"]([\w-]+)['"]/m)![1];
      (doSite[id] ??= new Set()).add(tema[1]);
    }
    for (const [id, tema] of Object.entries(TEMA_DO_GUIA)) {
      expect({ id, ok: doSite[id]?.has(tema) ?? false }).toEqual({ id, ok: true });
    }
  });

  it('o desenho de cada tema é o mesmo do site', () => {
    const site = fs.readFileSync(path.join(raiz, 'site/src/data/icones.ts'), 'utf8');
    const doSite = Object.fromEntries([...site.matchAll(/^ {2}(\w+): \{ tema: .*traco: "(\w+)"/gm)].map((m) => [m[1], m[2]]));
    expect(ICONES_TEMA).toEqual(doSite);
  });

  it('todo desenho tem traço preto e uma parte pintada, e nada além disso', () => {
    for (const [nome, d] of Object.entries({ ...DESENHOS, ...CENAS })) {
      expect({ nome, tinta: d.tinta.length > 0, cor: d.cor.length > 0 }).toEqual({ nome, tinta: true, cor: true });
      for (const c of [...d.tinta, ...d.cor]) expect(c).toMatch(/^[Mm]/);
    }
  });

  it('dois temas nunca usam o mesmo desenho', () => {
    const usados = Object.values(ICONES_TEMA);
    expect(new Set(usados).size).toBe(usados.length);
  });
});
