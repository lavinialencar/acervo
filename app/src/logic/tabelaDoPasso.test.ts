// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { textoComTabela } from './tabelaDoPasso';
import { getGuia } from '../data/guias';

describe('textoComTabela', () => {
  it('sem tabela, devolve o texto como está', () => {
    expect(textoComTabela('Só o texto.')).toBe('Só o texto.');
  });

  it('com tabela, põe uma fileira por linha depois do texto', () => {
    const t = textoComTabela('A tabela:', {
      colunas: ['Idade', 'Duração'],
      linhas: [
        ['Menos de 22 anos', '3 anos'],
        ['45 anos ou mais', 'Vitalícia'],
      ],
    });
    expect(t).toBe('A tabela:\nMenos de 22 anos: 3 anos\n45 anos ou mais: Vitalícia');
  });

  it('o app continua mostrando as 6 faixas de idade da pensão por morte', () => {
    const passo = getGuia('pensao-por-morte')?.passos.find((p) => p.id === 'a-tabela-pela-idade-pra-obitos-desde-2021');
    const t = textoComTabela(passo!.descricao, passo!.tabela);
    for (const trecho of ['Menos de 22 anos: 3 anos', 'De 42 a 44 anos: 20 anos', '45 anos ou mais: Vitalícia', '1º de janeiro de 2021']) {
      expect(t).toContain(trecho);
    }
  });
});
