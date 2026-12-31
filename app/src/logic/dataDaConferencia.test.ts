// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import fs from 'fs';
import path from 'path';
import { guias } from '../data/guias';
import { dataBr } from './validadeDocumento';

// 31/12/2026: a tela do passo dizia "Conferido em 30/12/2026" pra fonte lida em 31/12. A data do guia não tem hora
// ("2026-12-31"), e new Date() lê isso como meia-noite no horário UTC, que no Brasil ainda é o dia anterior.
// DECISOES.md, parte 151.
describe('data da conferência', () => {
  it('sai com o mesmo dia escrito no guia, em todos os passos', () => {
    const passos = guias.flatMap((g) => g.passos.map((p) => ({ onde: `${g.id}: ${p.titulo}`, dia: p.consultadoEm })));
    expect(passos.length).toBeGreaterThan(300);
    const errados = passos.filter((p) => !/^\d{4}-\d{2}-\d{2}$/.test(p.dia) || dataBr(p.dia) !== p.dia.split('-').reverse().join('/'));
    expect(errados).toEqual([]);
  });

  it('nenhuma tela passa consultadoEm por new Date()', () => {
    const src = path.join(__dirname, '..');
    const arquivos = (fs.readdirSync(src, { recursive: true }) as string[]).filter((f) => /\.tsx?$/.test(f) && !/\.test\./.test(f));
    const erradas = arquivos.filter((f) => /new Date\([^)]*consultadoEm/.test(fs.readFileSync(path.join(src, f), 'utf8')));
    expect(erradas).toEqual([]);
  });
});
