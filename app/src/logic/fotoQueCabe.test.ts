// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { fotoQueCabe } from './fotoQueCabe';

const EM_PE = { largura: 340, altura: 500 };
it('foto deitada em tela em pé gira e cresce', () => {
  const f = fotoQueCabe({ largura: 1600, altura: 1000 }, EM_PE);
  expect(f).toEqual({ largura: 500, altura: 312, girada: true });
  expect(f.altura).toBeLessThanOrEqual(EM_PE.largura);
});
it('foto em pé, ou tela deitada, fica como está', () => {
  expect(fotoQueCabe({ largura: 1000, altura: 1600 }, EM_PE)).toEqual({ largura: 312, altura: 500, girada: false });
  expect(fotoQueCabe({ largura: 1600, altura: 1000 }, { largura: 1000, altura: 500 })).toEqual({ largura: 800, altura: 500, girada: false });
});
