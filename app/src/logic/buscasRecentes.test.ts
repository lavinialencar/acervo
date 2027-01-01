// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { comBusca, lerBuscas } from './buscasRecentes';

describe('buscas recentes', () => {
  it('a mais nova vem na frente e não repete', () => {
    expect(comBusca(['cnh', 'passaporte'], '  Passaporte ')).toEqual(['Passaporte', 'cnh']);
    expect(comBusca(['certidao'], 'certidão')).toEqual(['certidão']);
  });
  it('guarda cinco', () => {
    expect(comBusca(['a1', 'a2', 'a3', 'a4', 'a5'], 'a6')).toEqual(['a6', 'a1', 'a2', 'a3', 'a4']);
  });
  it('uma letra só não entra', () => {
    expect(comBusca(['cnh'], 'c ')).toEqual(['cnh']);
  });
  it('o que está guardado errado vira lista vazia', () => {
    expect(lerBuscas(null)).toEqual([]);
    expect(lerBuscas('{')).toEqual([]);
    expect(lerBuscas('{"a":1}')).toEqual([]);
    expect(lerBuscas('["cnh",3]')).toEqual(['cnh']);
  });
});
