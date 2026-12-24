// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import { guias } from '../data/guias';
import type { Guia } from '../types/modelo';
import { corDaPessoa, corDoGuia, corDoPrazo, textoSobre } from './cores';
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
  expect(corDoGuia('filho')).toBe('blocoAmarelo');
  expect(corDoGuia('rescisao')).toBe('no');
  expect(corDoGuia('mudanca-endereco')).toBe('blocoRosa');
  expect(corDoGuia('pensao-morte-inventario')).toBe('blocoCinza');
  expect(corDoGuia(null)).toBe('blocoLilasClaro');
});

it('o azul fica só pro próximo prazo: nenhum prazo menor é azul', () => {
  for (const g of guias) expect(coresDosPrazos(g, null)).not.toContain('no');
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

it('a validade do documento tem a cor da família dele', () => {
  const p = { id: 'doc:d1:validade', origem_guia_id: null, origem_no_id: 'd1' };
  expect(corDoPrazo(p, () => 'RG ou CIN')).toBe('blocoLilas');
  expect(corDoPrazo(p, () => 'Passaporte')).toBe('blocoRosa');
  expect(corDoPrazo(p, () => null)).toBe('blocoLilasClaro');
  expect(corDoPrazo(p, () => 'CNH')).toBe('blocoVerde');
});

it('as quatro primeiras pessoas têm cores diferentes', () => {
  expect(new Set([0, 1, 2, 3].map(corDaPessoa)).size).toBe(4);
  expect(corDaPessoa(4)).toBe(corDaPessoa(0));
});

it('o texto é branco só no azul', () => {
  expect(textoSobre('no')).toBe('#FFFFFF');
  expect(textoSobre('blocoAmarelo')).toBe('#15171C');
});
