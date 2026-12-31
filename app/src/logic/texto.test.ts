// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { hifenQueNaoQuebra, notaQueCabe, parentesesJuntos, semViuva, tituloQueCabe } from './texto';

describe('semViuva', () => {
  it('junta as duas últimas palavras com espaço que não quebra', () => {
    expect(semViuva('Filho: do parto ao primeiro ano')).toBe('Filho: do parto ao primeiro ano');
  });
  it('uma palavra só fica como está', () => {
    expect(semViuva('Ajustes')).toBe('Ajustes');
  });
});

describe('hifenQueNaoQuebra', () => {
  it('troca o hífen entre letras pelo que não quebra', () => {
    expect(hifenQueNaoQuebra('Licença e salário-maternidade')).toBe('Licença e salário\u2011maternidade');
  });
  it('não mexe em hífen solto nem entre números', () => {
    expect(hifenQueNaoQuebra('Lei 8.213-91 - art. 71')).toBe('Lei 8.213-91 - art. 71');
  });
});

describe('tituloQueCabe', () => {
  it('cola a última dupla só quando ela cabe na coluna', () => {
    expect(tituloQueCabe('Pedir a pensão: demais dependentes', 148, 16)).toEqual({ texto: 'Pedir a pensão: demais dependentes', letra: 16 });
    expect(tituloQueCabe('Atualizar o CRLV, mesmo município', 148, 16).texto).toBe(semViuva('Atualizar o CRLV, mesmo município'));
    expect(tituloQueCabe('Atualizar o CRLV, mesmo município', 113, 16).texto).toBe('Atualizar o CRLV, mesmo município');
  });

  it('diminui a letra até a palavra mais comprida entrar inteira, com piso', () => {
    expect(tituloQueCabe('Responsabilidade do condutor', 113, 16).letra).toBe(12);
    expect(tituloQueCabe('Pedir o arrependimento', 113, 16).letra).toBe(13);
    // Coluna de celular de 320: em 18 o "s" caía sozinho na linha de baixo.
    expect(tituloQueCabe('Documentos', 107, 18).letra).toBe(17);
    expect(tituloQueCabe('Salário-maternidade', 148, 16).letra).toBe(16);
  });

  it('palavra composta que não cabe numa linha volta a partir no hífen', () => {
    const titulo = hifenQueNaoQuebra('Licença e salário-maternidade');
    expect(tituloQueCabe(titulo, 260, 18).texto).toContain('salário\u2011maternidade');
    expect(tituloQueCabe(titulo, 106, 16).texto).toContain('salário-maternidade');
  });
});

describe('notaQueCabe', () => {
  it('parte na vírgula, nunca no meio da data', () => {
    expect(notaQueCabe('Ana Lima, vence em 21/01/2027')).toBe('Ana Lima, vence\u00a0em\u00a021/01/2027');
    // em 320 px o pedaço inteiro não cabe, e só a data desce
    expect(notaQueCabe('Ana Lima, vence em 21/01/2027', 126)).toBe('Ana Lima, vence em\u00a021/01/2027');
    expect(notaQueCabe('passou em 28/12/2026, há 3 dias')).toBe('passou\u00a0em\u00a028/12/2026, há\u00a03\u00a0dias');
  });
  it('sem data, só não deixa palavra sozinha', () => {
    expect(notaQueCabe('O que fazer em cada evento da vida')).toBe('O que fazer em cada evento da\u00a0vida');
  });
});

describe('parentesesJuntos', () => {
  it('o que está entre parênteses desce inteiro', () => {
    expect(parentesesJuntos('Registro de nascimento (DNV e certidão)')).toBe('Registro de nascimento (DNV\u00a0e\u00a0certidão)');
  });
});
