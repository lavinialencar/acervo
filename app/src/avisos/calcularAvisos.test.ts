// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { calcularAvisos, PendenciaParaAviso } from './calcularAvisos';

// Datas locais, do mesmo jeito que marcarEvento grava o vencimento
// (meia-noite local convertida pra ISO).
function venceEm(ano: number, mes: number, dia: number): string {
  return new Date(ano, mes - 1, dia).toISOString();
}

function pendencia(over: Partial<PendenciaParaAviso> = {}): PendenciaParaAviso {
  return {
    id: 'filho-registro',
    titulo: 'Registro de nascimento',
    data_vencimento: venceEm(2026, 12, 20),
    concluida_em: null,
    ...over,
  };
}

const agora = new Date(2026, 11, 1, 12, 0); // 01/12/2026, meio-dia

describe('calcularAvisos', () => {
  it('prazo de guia: avisa 7 dias antes, na véspera e no dia, sempre às 9h', () => {
    const avisos = calcularAvisos([pendencia()], agora);
    expect(avisos.map((a) => [a.diasAntes, a.quando.getDate(), a.quando.getHours()])).toEqual([
      [7, 13, 9],
      [1, 19, 9],
      [0, 20, 9],
    ]);
  });

  it('o texto diz quanto falta e a data, sem conselho', () => {
    const [sete, vespera, dia] = calcularAvisos([pendencia()], agora);
    expect(sete.titulo).toBe('Registro de nascimento');
    expect(sete.corpo).toBe('Vence em 7 dias, 20/12/2026. Toque pra ver o que fazer.');
    expect(vespera.corpo).toBe('Vence amanhã, 20/12/2026. Toque pra ver o que fazer.');
    expect(dia.corpo).toBe('Vence hoje, 20/12/2026. Toque pra ver o que fazer.');
  });

  it('a próxima dose é a data anotada, e não um vencimento', () => {
    const corpos = calcularAvisos([pendencia({ id: 'vac:1:proxima' })], agora).map((a) => a.corpo);
    expect(corpos).toEqual([
      'A data anotada é daqui a 7 dias, 20/12/2026. Toque pra ver qual é.',
      'A data anotada é amanhã, 20/12/2026. Toque pra ver qual é.',
      'A data anotada é hoje, 20/12/2026. Toque pra ver qual é.',
    ]);
  });

  it('validade de documento avisa com mais folga: 30 dias, 7 dias e o dia', () => {
    const avisos = calcularAvisos(
      [pendencia({ id: 'doc:abc:validade', titulo: 'Vence: CNH', data_vencimento: venceEm(2027, 3, 10) })],
      agora
    );
    expect(avisos.map((a) => a.diasAntes)).toEqual([30, 7, 0]);
  });

  it('não agenda aviso que já passou (prazo curto, como o teste do pezinho)', () => {
    const avisos = calcularAvisos([pendencia({ data_vencimento: venceEm(2026, 12, 4) })], agora);
    expect(avisos.map((a) => a.diasAntes)).toEqual([1, 0]);
  });

  it('o aviso do próprio dia some depois das 9h desse dia', () => {
    const noDia = new Date(2026, 11, 20, 10, 0);
    expect(calcularAvisos([pendencia()], noDia)).toEqual([]);
  });

  it('pendência concluída não avisa', () => {
    expect(calcularAvisos([pendencia({ concluida_em: '2026-12-02T10:00:00.000Z' })], agora)).toEqual([]);
  });

  it('id estável por pendência e antecedência, pra reagendar sem duplicar', () => {
    const ids = calcularAvisos([pendencia()], agora).map((a) => a.id);
    expect(ids).toEqual(['prazo:filho-registro:7', 'prazo:filho-registro:1', 'prazo:filho-registro:0']);
  });

  it('passou do limite: ficam os mais próximos', () => {
    const longe = pendencia({ id: 'longe', data_vencimento: venceEm(2027, 6, 1) });
    const perto = pendencia({ id: 'perto', data_vencimento: venceEm(2026, 12, 10) });
    const avisos = calcularAvisos([longe, perto], agora, 2);
    expect(avisos.map((a) => a.pendenciaId)).toEqual(['perto', 'perto']);
  });

  it('ignora data inválida sem quebrar o resto', () => {
    const avisos = calcularAvisos([pendencia({ id: 'ruim', data_vencimento: 'sem data' }), pendencia()], agora);
    expect(avisos).toHaveLength(3);
  });
});
