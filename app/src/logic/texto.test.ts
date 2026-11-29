// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { semViuva } from './texto';

describe('semViuva', () => {
  it('junta as duas últimas palavras com espaço que não quebra', () => {
    expect(semViuva('Filho: do parto ao primeiro ano')).toBe('Filho: do parto ao primeiro ano');
  });
  it('uma palavra só fica como está', () => {
    expect(semViuva('Ajustes')).toBe('Ajustes');
  });
});
