// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { Guia, PassoGuia } from '../types/modelo';
import {
  buscarPendencia,
  concluirPendencia,
  gravarPassoFeito,
  listarPassosFeitos,
  listarPendencias,
  PendenciaRow,
  PassoFeitoRow,
  reabrirPendencia,
} from '../db';

// "1 de 8 feitos" no guia (DESIGN.md seção 7, M2; decisão B do coordenador
// em 01/12/2026). Uma fonte só por passo:
// 1. passo com prazo com data: a pendência dele (concluída = feito). Marcar
//    feito conclui; desmarcar reabre. Sem pendência (o evento ainda não foi
//    marcado), não tem o que marcar.
// 2. passo sem prazo: a tabela passos_feitos.
// A chave é o id fixo do passo, nunca o título nem a posição. Passo que saiu
// do guia sai da conta, sem erro.

export function temPrazo(passo: PassoGuia): boolean {
  return passo.prazoDiasAPartirDoEvento != null || passo.prazoMesesAPartirDoEvento != null;
}

export function idPendenciaDoPasso(guiaId: string, passoId: string): string {
  return `guia:${guiaId}:${passoId}`;
}

export type EstadoDoPasso = 'feito' | 'aberto' | 'sem-evento';

// O estado de cada passo do guia de hoje, a partir do que está guardado.
export function estadosDoGuia(
  guia: Guia,
  pendencias: Pick<PendenciaRow, 'id' | 'concluida_em'>[],
  feitosSemPrazo: Pick<PassoFeitoRow, 'passo_id' | 'feito_em'>[]
): Map<string, EstadoDoPasso> {
  const pendenciaPorId = new Map(pendencias.map((p) => [p.id, p]));
  const feitos = new Set(feitosSemPrazo.filter((r) => r.feito_em).map((r) => r.passo_id));
  const estados = new Map<string, EstadoDoPasso>();
  for (const passo of guia.passos) {
    if (temPrazo(passo)) {
      const p = pendenciaPorId.get(idPendenciaDoPasso(guia.id, passo.id));
      estados.set(passo.id, !p ? 'sem-evento' : p.concluida_em ? 'feito' : 'aberto');
    } else {
      estados.set(passo.id, feitos.has(passo.id) ? 'feito' : 'aberto');
    }
  }
  return estados;
}

export function progresso(estados: Map<string, EstadoDoPasso>): { feitos: number; total: number } {
  let feitos = 0;
  for (const e of estados.values()) if (e === 'feito') feitos++;
  return { feitos, total: estados.size };
}

export async function lerEstadosDoGuia(guia: Guia): Promise<Map<string, EstadoDoPasso>> {
  const [pendencias, feitos] = await Promise.all([
    listarPendencias({ incluirConcluidas: true }),
    listarPassosFeitos(guia.id),
  ]);
  return estadosDoGuia(
    guia,
    pendencias.filter((p) => p.origem_guia_id === guia.id),
    feitos
  );
}

// Marca ou desmarca. Devolve false quando o passo tem prazo e o evento ainda
// não foi marcado (não existe pendência pra concluir).
export async function marcarPassoFeito(guia: Guia, passo: PassoGuia, feito: boolean): Promise<boolean> {
  if (!temPrazo(passo)) {
    await gravarPassoFeito(guia.id, passo.id, feito);
    return true;
  }
  const id = idPendenciaDoPasso(guia.id, passo.id);
  if (!(await buscarPendencia(id))) return false;
  if (feito) await concluirPendencia(id);
  else await reabrirPendencia(id);
  return true;
}
