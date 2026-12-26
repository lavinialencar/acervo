// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import { guias } from '../data/guias';
import type { Guia } from '../types/modelo';
import { corDaPessoa, corDoDocumento, corDoGuia, corDoPrazo, corDoTopo, coresDosPassos, corNaLista, ehEscura, textoSobre } from './cores';
import { passosNaOrdem } from './guiaCartoes';
import { prazosDoEvento } from './marcarEvento';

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
  for (const g of guias) {
    for (const pessoa of [null, 'p1']) {
      const cores = coresDosPrazos(g, pessoa);
      cores.slice(1).forEach((c, i) => expect(c).not.toBe(cores[i]));
    }
  }
});

it('luto não ganha cor viva', () => {
  for (const g of guias.filter((x) => CATEGORIA_DO_GUIA[x.id] === 'perda-e-luto')) {
    for (const c of coresDosPrazos(g, 'p1')) expect(['blocoCinza', 'blocoLilasClaro']).toContain(c);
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
  expect(corDoPrazo(p, () => 'RG ou CIN')).toBe('blocoCeu');
  expect(corDoPrazo(p, () => 'Passaporte')).toBe('blocoMedio');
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

describe('guias em blocos (parte 144)', () => {
  it('na lista, dois guias seguidos nunca têm a mesma cor, e nenhum menor é escuro', () => {
    const cores = guias.map((g) => corNaLista(g.id));
    cores.forEach((c, i) => {
      expect(ehEscura(c)).toBe(false);
      if (i > 0 && c !== 'blocoCinza') expect(c).not.toBe(cores[i - 1]);
    });
  });

  it('luto é cinza na lista e no topo; o topo dos outros nunca é escuro', () => {
    for (const g of guias) {
      const deLuto = corDoGuia(g.id) === 'blocoCinza';
      expect(corNaLista(g.id) === 'blocoCinza').toBe(deLuto);
      expect(corDoTopo(g.id) === 'blocoCinza').toBe(deLuto);
      expect(ehEscura(corDoTopo(g.id))).toBe(false);
    }
  });

  it('cada passo tem uma cor clara', () => {
    for (const g of guias) {
      const passos = passosNaOrdem(g);
      const cores = coresDosPassos(g.id, passos);
      expect(cores).toHaveLength(passos.length);
      for (const c of cores) expect(ehEscura(c)).toBe(false);
    }
  });
});
