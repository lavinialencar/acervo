// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { hifenQueNaoQuebra, semViuva, tituloQueCabe } from './texto';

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
