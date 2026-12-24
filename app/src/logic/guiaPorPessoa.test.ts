// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));
let mockContador = 0;
jest.mock('expo-crypto', () => ({ randomUUID: () => `uuid-${++mockContador}` }));

import { listarPassosFeitos, listarPendencias } from '../db';
import { getGuia, guias } from '../data/guias';
import { guiasAbertos } from './acervo';
import { dataDoEvento, passoDeAgora } from './guiaCartoes';
import { marcarEvento } from './marcarEvento';
import {
  donosMarcados,
  estadosDoGuia,
  lerEstadosDoGuia,
  marcarPassoFeito,
  passosDoDono,
  pendenciasDoDono,
  progresso,
  temPrazo,
} from './passoFeito';

// O mesmo guia marcado pra duas pessoas e, antes de tudo isso, sem ninguém
// (24/12/2026): cada marcação com a data, os passos e o andamento dela.
describe('guia por pessoa', () => {
  const guia = getGuia('filho')!;
  const comPrazo = guia.passos.find(temPrazo)!;
  const semPrazo = guia.passos.find((p) => !temPrazo(p))!;

  it('três marcações, sem uma apagar a outra', async () => {
    const n = await marcarEvento(guia, '2026-12-01');
    await marcarEvento(guia, '2026-12-05', 'ana');
    await marcarEvento(guia, '2026-12-10', 'joao');
    await marcarEvento(guia, '2026-12-11', 'joao'); // mudar a data troca só a dele
    expect(await listarPendencias()).toHaveLength(n * 3);

    await marcarPassoFeito(guia, comPrazo, true, 'ana');
    await marcarPassoFeito(guia, semPrazo, true, 'ana');
    expect(progresso(await lerEstadosDoGuia(guia, 'ana')).feitos).toBe(2);
    expect(progresso(await lerEstadosDoGuia(guia, 'joao')).feitos).toBe(0);
    expect(progresso(await lerEstadosDoGuia(guia)).feitos).toBe(0);
    await marcarPassoFeito(guia, comPrazo, false, 'ana');
    expect(progresso(await lerEstadosDoGuia(guia, 'ana')).feitos).toBe(1);

    const todas = await listarPendencias({ incluirConcluidas: true });
    const feitos = await listarPassosFeitos();
    expect(donosMarcados(guia.id, todas, feitos)).toEqual([null, 'ana', 'joao']);
    const dia = (dono: string | null) => dataDoEvento(guia, pendenciasDoDono(todas, dono))!.getDate();
    expect([dia(null), dia('ana'), dia('joao')]).toEqual([1, 5, 11]);
    const doJoao = pendenciasDoDono(todas, 'joao');
    expect(passoDeAgora(guia, estadosDoGuia(guia, doJoao, passosDoDono(feitos, 'joao')), doJoao, new Date(2026, 11, 12))).not.toBeNull();

    const abertos = guiasAbertos(guias, todas, feitos);
    expect(abertos.map((g) => [g.guia.id, g.donoId, g.feitos]).sort()).toEqual([
      ['filho', 'ana', 1],
      ['filho', 'joao', 0],
      ['filho', null, 0],
    ].sort());
  });

  it('nenhum id de passo tem dois pontos, que separam a pessoa', () => {
    for (const g of guias) for (const p of g.passos) expect(p.id).not.toContain(':');
  });
});
