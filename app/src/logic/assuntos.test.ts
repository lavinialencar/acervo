// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));
jest.mock('expo-crypto', () => ({ randomUUID: () => 'x' }));

import { DESENHOS } from '../components/desenhosGerados';
import { guias } from '../data/guias';
import { ASSUNTOS, guiasDoAssunto } from './assuntos';

describe('assuntos da aba Guias', () => {
  it('todo guia do app cai num assunto só, e nenhum assunto fica vazio', () => {
    const contas = ASSUNTOS.filter((a) => a.id !== 'todos').map((a) => guiasDoAssunto(guias, a.id).length);
    expect(contas.every((n) => n > 0)).toBe(true);
    expect(contas.reduce((a, b) => a + b, 0)).toBe(guias.length);
  });
  it('"Todos" é a lista de sempre, na mesma ordem; o assunto não reordena', () => {
    expect(guiasDoAssunto(guias, 'todos')).toEqual(guias);
    const casa = guiasDoAssunto(guias, 'casa').map((g) => g.id);
    expect(casa).toEqual(guias.map((g) => g.id).filter((id) => casa.includes(id)));
    expect(casa).toContain('aluguel');
  });
  it('oito quadros, com desenho que existe, e só o luto em cinza', () => {
    expect(ASSUNTOS.map((a) => a.nome)).toEqual(['Todos', 'Família', 'Casa', 'Trabalho', 'Trânsito', 'Consumo', 'Documentos', 'Luto']);
    for (const a of ASSUNTOS) expect(DESENHOS[a.desenho]).toBeDefined();
    expect(ASSUNTOS.filter((a) => a.luto).map((a) => a.nome)).toEqual(['Luto']);
  });
});
