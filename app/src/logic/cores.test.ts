// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import { guias } from '../data/guias';
import type { Guia } from '../types/modelo';
import { corDaPessoa, corDoDocumento, corDoGuia, corDoPasso, corDoPrazo, corDoTopo, ehEscura, textoSobre } from './cores';
import { passosNaOrdem } from './guiaCartoes';
import { prazosDoEvento } from './marcarEvento';
import { idPendenciaDoPasso } from './passoFeito';

jest.mock('../db', () => ({}));

// Os prazos do jeito que o evento grava, da família e de uma pessoa.
const coresDosPrazos = (guia: Guia, pessoa: string | null) =>
  prazosDoEvento(guia, '2026-12-24', pessoa)
    .sort((a, b) => a.vencimentoIso.localeCompare(b.vencimentoIso))
    .map((p) => corDoPrazo({ id: p.id, origem_guia_id: guia.id, origem_no_id: null, pessoa_id: pessoa }));

it('todo guia do app tem assunto e cor', () => {
  for (const g of guias) {
    expect(CATEGORIA_DO_GUIA[g.id]).toBeDefined();
    expect(corDoGuia(g.id)).toBeDefined();
  }
});

it('a cor do assunto é a mesma do site', () => {
  expect(corDoGuia('filho')).toBe('no');
  expect(corDoGuia('rescisao')).toBe('blocoNoite');
  expect(corDoGuia('mudanca-endereco')).toBe('blocoCeu');
  expect(corDoGuia('pensao-morte-inventario')).toBe('blocoCinza');
  expect(corDoGuia(null)).toBe('blocoLilasClaro');
});

it('a cor escura fica só pro próximo prazo: nenhum prazo menor é escuro', () => {
  for (const g of guias) for (const c of coresDosPrazos(g, null)) expect(textoSobre(c)).toBe('#15171C');
});

it('dois prazos seguidos do mesmo guia nunca têm a mesma cor', () => {
  // Luto fica de fora: ali é tudo cinza (o teste seguinte).
  for (const g of guias.filter((x) => corDoGuia(x.id) !== 'blocoCinza')) {
    for (const pessoa of [null, 'p1']) {
      const cores = coresDosPrazos(g, pessoa);
      cores.slice(1).forEach((c, i) => expect(c).not.toBe(cores[i]));
    }
  }
});

it('luto não ganha cor viva', () => {
  for (const g of guias.filter((x) => CATEGORIA_DO_GUIA[x.id] === 'perda-e-luto')) {
    for (const c of coresDosPrazos(g, 'p1')) expect(c).toBe('blocoCinza');
  }
});

it('o cartão do documento tem a cor da família dele', () => {
  expect(corDoDocumento('RG ou CIN')).toBe('docIdentidade');
  expect(corDoDocumento('Passaporte')).toBe('docViagem');
  expect(corDoDocumento('CNH')).toBe('docTransito');
  expect(corDoDocumento(null)).toBe('docOutros');
});

it('a validade que vence é azul como os outros prazos', () => {
  const p = { id: 'doc:d1:validade', origem_guia_id: null, origem_no_id: 'd1' };
  expect(corDoPrazo(p, () => 'RG ou CIN')).toBe('blocoLilasClaro');
  expect(corDoPrazo(p, () => 'Passaporte')).toBe('blocoClaro');
  expect(corDoPrazo(p, () => null)).toBe('blocoLilasClaro');
  expect(corDoPrazo(p, () => 'CNH')).toBe('blocoClaro');
});

it('as quatro primeiras pessoas têm cores diferentes', () => {
  expect(new Set([0, 1, 2, 3].map(corDaPessoa)).size).toBe(4);
  expect(corDaPessoa(4)).toBe(corDaPessoa(0));
});

it('o texto é branco só nas escuras', () => {
  expect(textoSobre('no')).toBe('#FFFFFF');
  expect(textoSobre('blocoNoite')).toBe('#FFFFFF');
  expect(textoSobre('blocoMedio')).toBe('#15171C');
});

describe('lista e blocos (parte 153)', () => {
  it('luto é cinza no topo; o topo dos outros nunca é escuro', () => {
    for (const g of guias) {
      const deLuto = corDoGuia(g.id) === 'blocoCinza';
      expect(corDoTopo(g.id) === 'blocoCinza').toBe(deLuto);
      expect(ehEscura(corDoTopo(g.id))).toBe(false);
    }
  });

  it('cada passo tem um tom claro, diferente do vizinho, e o mesmo da Central', () => {
    for (const g of guias) {
      const cores = passosNaOrdem(g).map((p) => corDoPasso(g.id, p.id));
      const deLuto = corDoGuia(g.id) === 'blocoCinza';
      cores.forEach((c, i) => {
        expect(ehEscura(c)).toBe(false);
        if (i > 0 && !deLuto) expect(c).not.toBe(cores[i - 1]);
      });
      for (const p of prazosDoEvento(g, '2026-12-24', 'p1')) {
        const passo = g.passos.find((x) => idPendenciaDoPasso(g.id, x.id, 'p1') === p.id)!;
        expect(corDoPrazo({ id: p.id, origem_guia_id: g.id, origem_no_id: null, pessoa_id: 'p1' })).toBe(corDoPasso(g.id, passo.id));
      }
    }
  });
});
