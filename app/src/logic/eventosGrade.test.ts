// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { getGuia } from '../data/guias';
import { aconteceHaPouco, acaoDoEvento, EVENTOS_DA_GRADE, nomeDoEvento, perguntaDaData } from './eventosGrade';

jest.mock('../db', () => ({ criarPendencia: jest.fn() }));

describe('grade do + (DESIGN.md seção 7, X1)', () => {
  it('todo evento da grade aponta pra um guia que existe', () => {
    for (const e of EVENTOS_DA_GRADE) expect(getGuia(e.guiaId)).toBeDefined();
  });

  it('são os seis da tela aprovada, na mesma ordem', () => {
    expect(EVENTOS_DA_GRADE.map((e) => e.nome)).toEqual([
      'Bebê nasceu',
      'Alguém morreu',
      'Recebi uma multa',
      'Caí num golpe',
      'Mudei de casa',
      'Saí do emprego',
    ]);
  });

  it('a pergunta da data: a do guia primeiro, depois a da grade, depois a geral', () => {
    expect(perguntaDaData(getGuia('rescisao')!)).toBe('Qual foi o último dia do contrato?');
    expect(perguntaDaData(getGuia('filho')!)).toBe('Quando o bebê nasceu?');
    expect(perguntaDaData(getGuia('fgts')!)).toBe('Quando aconteceu?');
    expect(nomeDoEvento(getGuia('filho')!)).toBe('Bebê nasceu');
  });

  it('guia sem prazo com data abre o guia em vez de marcar', () => {
    expect(acaoDoEvento(getGuia('filho')!)).toBe('Marcar');
    expect(acaoDoEvento(getGuia('multa')!)).toBe('Ver o guia');
    expect(acaoDoEvento(getGuia('perda-documentos-golpe')!)).toBe('Ver o guia');
  });

  it('a fila dos sete dias só entra no que acabou de acontecer', () => {
    expect(['rescisao', 'filho', 'mudanca-endereco'].map((id) => aconteceHaPouco(getGuia(id)!))).toEqual([true, true, true]);
    expect(['cnh-vencida', 'ferias', 'cadastro-unico'].map((id) => aconteceHaPouco(getGuia(id)!))).toEqual([false, false, false]);
  });
});
