// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { contarPrazos, marcarEvento, rotuloCriarPrazos } from './marcarEvento';
import { getGuia } from '../data/guias';
import { criarPendencia } from '../db';
import { Guia } from '../types/modelo';

jest.mock('../db', () => ({
  criarPendencia: jest.fn().mockResolvedValue(undefined),
}));

const criarPendenciaMock = criarPendencia as jest.Mock;

function guiaDeTeste(overrides: Partial<Guia> = {}): Guia {
  return {
    id: 'teste',
    evento: 'Evento de teste',
    titulo: 'Guia de teste',
    resumo: 'resumo',
    documentosProcurados: [],
    naoVerificado: [],
    passos: [],
    ...overrides,
  };
}

beforeEach(() => {
  criarPendenciaMock.mockClear();
});

describe('marcarEvento', () => {
  it('rejeita data de evento inválida', async () => {
    const guia = guiaDeTeste();
    await expect(marcarEvento(guia, '32/13/2026')).rejects.toThrow(
      'Data do evento inválida. Use o formato AAAA-MM-DD.'
    );
    expect(criarPendenciaMock).not.toHaveBeenCalled();
  });

  it('não gera pendência para passo sem prazo relativo (informativo)', async () => {
    const guia = guiaDeTeste({
      passos: [
        {
          id: 'passo-informativo',
          titulo: 'Passo informativo',
          tipoPrazo: 'sem_prazo',
          descricao: 'd',
          fonte: 'f',
          consultadoEm: '2026-01-01',
        },
      ],
    });

    const geradas = await marcarEvento(guia, '2026-01-10');

    expect(geradas).toBe(0);
    expect(criarPendenciaMock).not.toHaveBeenCalled();
  });

  it('soma prazoDiasAPartirDoEvento à data do evento', async () => {
    const guia = guiaDeTeste({
      passos: [
        {
          id: 'passo-em-dias',
          titulo: 'Passo em dias',
          tipoPrazo: 'legal',
          descricao: 'd',
          fonte: 'f',
          consultadoEm: '2026-01-01',
          prazoDiasAPartirDoEvento: 10,
        },
      ],
    });

    const geradas = await marcarEvento(guia, '2026-01-10');

    const esperado = new Date('2026-01-10T00:00:00');
    esperado.setDate(esperado.getDate() + 10);

    expect(geradas).toBe(1);
    expect(criarPendenciaMock).toHaveBeenCalledTimes(1);
    expect(criarPendenciaMock.mock.calls[0][0]).toMatchObject({
      titulo: 'Passo em dias',
      tipo_prazo: 'legal',
      data_vencimento: esperado.toISOString(),
      origem_no_id: null,
    });
  });

  it('soma prazoMesesAPartirDoEvento à data do evento, sem converter mês em dias fixos', async () => {
    const guia = guiaDeTeste({
      titulo: 'Guia de inventário',
      passos: [
        {
          id: 'abrir-inventario',
          titulo: 'Abrir inventário',
          tipoPrazo: 'legal',
          descricao: 'd',
          fonte: 'CPC art. 611',
          consultadoEm: '2026-01-01',
          prazoMesesAPartirDoEvento: 2,
        },
      ],
    });

    // janeiro tem 31 dias e março tem 31, mas o prazo em meses deve navegar
    // pelo calendário (31/01 + 2 meses = 31/03), não somar 60 dias fixos.
    const geradas = await marcarEvento(guia, '2026-01-31');

    const esperado = new Date('2026-01-31T00:00:00');
    esperado.setMonth(esperado.getMonth() + 2);

    expect(geradas).toBe(1);
    expect(criarPendenciaMock.mock.calls[0][0].data_vencimento).toBe(esperado.toISOString());
  });

  it('ignora passo se os dois campos de prazo estiverem presentes ao mesmo tempo (contrato do modelo)', async () => {
    // modelo.ts documenta que os dois campos nunca devem coexistir no mesmo
    // passo; o motor usa dias quando ambos vierem preenchidos.
    const guia = guiaDeTeste({
      passos: [
        {
          id: 'passo-ambiguo',
          titulo: 'Passo ambíguo',
          tipoPrazo: 'legal',
          descricao: 'd',
          fonte: 'f',
          consultadoEm: '2026-01-01',
          prazoDiasAPartirDoEvento: 5,
          prazoMesesAPartirDoEvento: 1,
        },
      ],
    });

    await marcarEvento(guia, '2026-01-10');

    const esperadoPorDias = new Date('2026-01-10T00:00:00');
    esperadoPorDias.setDate(esperadoPorDias.getDate() + 5);

    expect(criarPendenciaMock.mock.calls[0][0].data_vencimento).toBe(esperadoPorDias.toISOString());
  });

  it('conta só os passos com prazo relativo, ignorando os informativos', async () => {
    const guia = guiaDeTeste({
      passos: [
        { id: 'com-dias', titulo: 'Com dias', tipoPrazo: 'legal', descricao: 'd', fonte: 'f', consultadoEm: '2026-01-01', prazoDiasAPartirDoEvento: 1 },
        { id: 'informativo-1', titulo: 'Informativo 1', tipoPrazo: 'sem_prazo', descricao: 'd', fonte: 'f', consultadoEm: '2026-01-01' },
        { id: 'com-meses', titulo: 'Com meses', tipoPrazo: 'regulamento', descricao: 'd', fonte: 'f', consultadoEm: '2026-01-01', prazoMesesAPartirDoEvento: 1 },
        { id: 'informativo-2', titulo: 'Informativo 2', tipoPrazo: 'sem_prazo', descricao: 'd', fonte: 'f', consultadoEm: '2026-01-01' },
      ],
    });

    const geradas = await marcarEvento(guia, '2026-01-10');

    expect(geradas).toBe(2);
    expect(criarPendenciaMock).toHaveBeenCalledTimes(2);
  });

  it('monta o id da pendência com o id fixo do passo, guia:<guia>:<passo> (sem a data: decisão de 26/11/2026, marcar de novo sobrescreve; sem o título desde 01/12/2026)', async () => {
    const guia = guiaDeTeste({
      id: 'guia-teste',
      passos: [
        {
          id: 'passo-com-espaco',
          titulo: 'Passo Com Espaço',
          tipoPrazo: 'legal',
          descricao: 'd',
          fonte: 'f',
          consultadoEm: '2026-01-01',
          prazoDiasAPartirDoEvento: 1,
        },
      ],
    });

    await marcarEvento(guia, '2026-01-10');

    expect(criarPendenciaMock.mock.calls[0][0].id).toBe('guia:guia-teste:passo-com-espaco');
  });

  it('marcar o mesmo guia de novo, com outra data, gera o mesmo id (sobrescreve em vez de duplicar)', async () => {
    const guia = guiaDeTeste({
      id: 'guia-teste',
      passos: [
        {
          id: 'passo',
          titulo: 'Passo',
          tipoPrazo: 'legal',
          descricao: 'd',
          fonte: 'f',
          consultadoEm: '2026-01-01',
          prazoDiasAPartirDoEvento: 1,
        },
      ],
    });

    await marcarEvento(guia, '2026-01-10');
    await marcarEvento(guia, '2026-03-20');

    expect(criarPendenciaMock.mock.calls[0][0].id).toBe(criarPendenciaMock.mock.calls[1][0].id);
  });

  it('a descrição da pendência é só a fonte do passo (DESIGN.md V2: o card mostra só a fonte)', async () => {
    const guia = guiaDeTeste({
      titulo: 'Guia Tal',
      passos: [
        {
          id: 'passo',
          titulo: 'Passo',
          tipoPrazo: 'legal',
          descricao: 'd',
          fonte: 'Lei X, art. Y',
          consultadoEm: '2026-01-01',
          prazoDiasAPartirDoEvento: 1,
        },
      ],
    });

    await marcarEvento(guia, '2026-01-10');

    expect(criarPendenciaMock.mock.calls[0][0].descricao).toBe('Lei X, art. Y');
  });
});

describe('botão de marcar o evento diz o que faz (auditoria de 30/11/2026, P20)', () => {
  it('conta só os passos com prazo, os mesmos que viram pendência', () => {
    const filho = getGuia('filho')!;
    const comPrazo = filho.passos.filter(
      (p) => p.prazoDiasAPartirDoEvento != null || p.prazoMesesAPartirDoEvento != null
    ).length;
    expect(contarPrazos(filho)).toBe(comPrazo);
    expect(contarPrazos(filho)).toBe(3);
  });

  it('"Criar os 3 prazos", no singular quando é um só', () => {
    expect(rotuloCriarPrazos(3)).toBe('Criar os 3 prazos');
    expect(rotuloCriarPrazos(1)).toBe('Criar o prazo');
  });
});
