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

// O mesmo guia pode valer pra duas pessoas (a CNH da mãe e a do pai): a
// marcação é o guia mais a pessoa (24/12/2026, parte 129). Sem pessoa, a chave
// é a de sempre, então tudo o que já estava marcado continua lido.
export function chaveDoPasso(passoId: string, donoId?: string | null): string {
  return donoId ? `${passoId}:${donoId}` : passoId;
}

export function idPendenciaDoPasso(guiaId: string, passoId: string, donoId?: string | null): string {
  return `guia:${guiaId}:${chaveDoPasso(passoId, donoId)}`;
}

// As linhas de uma marcação só, com a chave de sempre (sem a pessoa no fim):
// daqui pra frente o guia inteiro (estado, data do evento, passo de agora) faz a
// conta sem saber que existem outras. Quem é o dono vem da coluna pessoa_id,
// nunca do id.
export function pendenciasDoDono<T extends { id: string; pessoa_id?: string | null }>(linhas: T[], donoId: string | null): T[] {
  return linhas
    .filter((l) => (l.pessoa_id ?? null) === donoId)
    .map((l) => (donoId && l.id.endsWith(`:${donoId}`) ? { ...l, id: l.id.slice(0, -donoId.length - 1) } : l));
}

export function passosDoDono<T extends { passo_id: string; pessoa_id?: string | null }>(linhas: T[], donoId: string | null): T[] {
  return linhas
    .filter((l) => (l.pessoa_id ?? null) === donoId)
    .map((l) =>
      donoId && l.passo_id.endsWith(`:${donoId}`) ? { ...l, passo_id: l.passo_id.slice(0, -donoId.length - 1) } : l
    );
}

// De quem o guia já está marcado: "Da família" (nulo) primeiro, depois cada pessoa.
export function donosMarcados(
  guiaId: string,
  pendencias: { origem_guia_id?: string | null; pessoa_id?: string | null }[],
  passosFeitos: { guia_id: string; feito_em: string | null; pessoa_id?: string | null }[]
): (string | null)[] {
  const donos = new Set<string | null>();
  for (const p of pendencias) if (p.origem_guia_id === guiaId) donos.add(p.pessoa_id ?? null);
  for (const r of passosFeitos) if (r.guia_id === guiaId && r.feito_em) donos.add(r.pessoa_id ?? null);
  return [...donos].sort((a, b) => (a === null ? -1 : b === null ? 1 : 0));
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

export async function lerEstadosDoGuia(guia: Guia, donoId: string | null = null): Promise<Map<string, EstadoDoPasso>> {
  const [pendencias, feitos] = await Promise.all([
    listarPendencias({ incluirConcluidas: true }),
    listarPassosFeitos(guia.id),
  ]);
  return estadosDoGuia(
    guia,
    pendenciasDoDono(pendencias.filter((p) => p.origem_guia_id === guia.id), donoId),
    passosDoDono(feitos, donoId)
  );
}

// Marca ou desmarca. Devolve false quando o passo tem prazo e o evento ainda
// não foi marcado (não existe pendência pra concluir).
export async function marcarPassoFeito(
  guia: Guia,
  passo: PassoGuia,
  feito: boolean,
  donoId: string | null = null
): Promise<boolean> {
  if (!temPrazo(passo)) {
    await gravarPassoFeito(guia.id, chaveDoPasso(passo.id, donoId), feito, new Date(), donoId);
    return true;
  }
  const id = idPendenciaDoPasso(guia.id, passo.id, donoId);
  if (!(await buscarPendencia(id))) return false;
  if (feito) await concluirPendencia(id);
  else await reabrirPendencia(id);
  return true;
}
