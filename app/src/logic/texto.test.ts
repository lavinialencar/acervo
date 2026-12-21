// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { hifenQueNaoQuebra, semViuva } from './texto';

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
