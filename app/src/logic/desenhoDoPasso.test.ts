// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { DESENHOS } from '../components/desenhosGerados';
import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import { guias } from '../data/guias';
import { desenhosDosPassos } from './desenhoDoPasso';
import { passosNaOrdem } from './guiaCartoes';

jest.mock('../db', () => ({}));

it('todo desenho escolhido existe no app, um por passo', () => {
  for (const g of guias) {
    const titulos = passosNaOrdem(g).map((p) => p.titulo);
    const desenhos = desenhosDosPassos(CATEGORIA_DO_GUIA[g.id], titulos);
    expect(desenhos).toHaveLength(titulos.length);
    for (const d of desenhos) if (d) expect(Object.keys(DESENHOS)).toContain(d);
  }
});

it('dois passos seguidos nunca têm o mesmo desenho', () => {
  for (const g of guias) {
    const desenhos = desenhosDosPassos(CATEGORIA_DO_GUIA[g.id], passosNaOrdem(g).map((p) => p.titulo));
    desenhos.forEach((d, i) => {
      if (d && i > 0) expect(d).not.toBe(desenhos[i - 1]);
    });
  }
});
