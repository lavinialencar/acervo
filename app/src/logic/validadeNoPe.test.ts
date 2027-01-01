// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { documentosDaCentral, validadeNoPe } from './validadeDocumento';

const hoje = new Date(2027, 0, 1, 21, 30);

test('a data aparece inteira e o rótulo diz se já passou', () => {
  expect(validadeNoPe('2027-01-22', hoje)).toEqual({ rotulo: 'vale até', data: '22/01/2027', dias: 21 });
  expect(validadeNoPe('2027-01-01', hoje)).toEqual({ rotulo: 'vale até', data: '01/01/2027', dias: 0 });
  expect(validadeNoPe('2026-12-31', hoje)).toEqual({ rotulo: 'venceu em', data: '31/12/2026', dias: -1 });
});

test('sem data, ou com data que não existe, é sem validade', () => {
  expect(validadeNoPe(null, hoje)).toEqual({ rotulo: 'sem validade', data: null, dias: null });
  expect(validadeNoPe('xx', hoje).data).toBeNull();
});

test('na Central, quem ainda vale vem antes do vencido e do sem validade', () => {
  const docs = [{ id: 'vencido', validade: '2020-01-01' }, { id: 'sem', validade: null }, { id: 'longe', validade: '2031-03-02' }, { id: 'perto', validade: '2027-03-26' }];
  expect(documentosDaCentral(docs, hoje).map((d) => d.id)).toEqual(['perto', 'longe', 'vencido', 'sem']);
});
