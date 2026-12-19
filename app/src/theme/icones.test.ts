// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import fs from 'fs';
import path from 'path';

// Trava do favicon (19/12/2026, DECISOES.md parte 101, pedido dela "o favicon
// precisa ser o mesmo no site e app"): o site e o app servem os mesmos
// arquivos de ícone, byte a byte, e declaram os mesmos links na página.
// site/scripts/gerar-marca.mjs escreve o favicon.svg nos dois, mas os PNG só no
// site; a cópia do app é feita à mão e este teste pega quando ela fica pra trás.
const raiz = path.join(__dirname, '../../..');
const doSite = (arq: string) => fs.readFileSync(path.join(raiz, 'site/public', arq));
const doApp = (arq: string) => fs.readFileSync(path.join(raiz, 'app/public', arq));

// rel e href de cada <link> de ícone, na ordem em que aparecem
const linksDeIcone = (html: string) =>
  [...html.matchAll(/<link\s[^>]*rel="(icon|apple-touch-icon)"[^>]*>/g)].map((m) => {
    const href = /href="([^"]+)"/.exec(m[0]);
    return `${m[1]} ${href ? href[1] : ''}`;
  });

describe('ícones do app e do site', () => {
  it.each(['favicon.svg', 'apple-touch-icon.png', 'icone-512.png'])('%s é o mesmo arquivo nos dois', (arq) => {
    expect(doApp(arq).equals(doSite(arq))).toBe(true);
  });

  it('a página do app e a do site declaram os mesmos ícones', () => {
    const app = linksDeIcone(fs.readFileSync(path.join(raiz, 'app/public/index.html'), 'utf8'));
    const site = linksDeIcone(fs.readFileSync(path.join(raiz, 'site/src/layouts/Base.astro'), 'utf8'));
    expect(app).toEqual(['icon /favicon.svg', 'apple-touch-icon /apple-touch-icon.png']);
    expect(site).toEqual(app);
  });
});
