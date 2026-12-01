// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { Guia, PassoGuia } from '../types/modelo';
import type { PendenciaRow } from '../db';
import { diasAte } from './prazo';
import { EstadoDoPasso, idPendenciaDoPasso, temPrazo } from './passoFeito';

// O guia em cartões (DESIGN.md seção 7, M2, tela final aprovada em
// 01/12/2026): um cartão por passo, com o prazo em número grande à esquerda,
// "1 de 8 feitos" e o dia do evento no topo, e o passo de agora em contorno
// azul. Só conta e texto; a tela desenha.

const dd = (n: number) => String(n).padStart(2, '0');

function diasDoPrazo(passo: PassoGuia): number {
  if (passo.prazoDiasAPartirDoEvento != null) return passo.prazoDiasAPartirDoEvento;
  if (passo.prazoMesesAPartirDoEvento != null) return passo.prazoMesesAPartirDoEvento * 30.5;
  return Number.POSITIVE_INFINITY;
}

// Na ordem do tempo: primeiro os passos com prazo, do mais curto pro mais
// longo; depois os sem prazo, na ordem do guia.
export function passosNaOrdem(guia: Guia): PassoGuia[] {
  return guia.passos
    .map((p, i) => ({ p, i }))
    .sort((a, b) => diasDoPrazo(a.p) - diasDoPrazo(b.p) || a.i - b.i)
    .map((x) => x.p);
}

// O bloco da esquerda: "15 dias", "2 meses", "1 ano". Sem prazo, nada.
export function blocoDoPrazo(passo: PassoGuia): { numero: string; unidade: string } | null {
  if (passo.prazoDiasAPartirDoEvento != null) {
    const n = passo.prazoDiasAPartirDoEvento;
    return { numero: String(n), unidade: n === 1 ? 'dia' : 'dias' };
  }
  if (passo.prazoMesesAPartirDoEvento != null) {
    const m = passo.prazoMesesAPartirDoEvento;
    if (m % 12 === 0) return { numero: String(m / 12), unidade: m === 12 ? 'ano' : 'anos' };
    return { numero: String(m), unidade: m === 1 ? 'mês' : 'meses' };
  }
  return null;
}

// A data do evento sai das pendências do guia: vencimento menos o prazo do
// passo. Sem evento marcado, null.
export function dataDoEvento(guia: Guia, pendencias: Pick<PendenciaRow, 'id' | 'data_vencimento'>[]): Date | null {
  const porId = new Map(pendencias.map((p) => [p.id, p]));
  for (const passo of guia.passos) {
    if (!temPrazo(passo)) continue;
    const pend = porId.get(idPendenciaDoPasso(guia.id, passo.id));
    if (!pend) continue;
    const v = new Date(pend.data_vencimento);
    const d = new Date(v.getFullYear(), v.getMonth(), v.getDate());
    if (passo.prazoDiasAPartirDoEvento != null) d.setDate(d.getDate() - passo.prazoDiasAPartirDoEvento);
    else d.setMonth(d.getMonth() - passo.prazoMesesAPartirDoEvento!);
    return d;
  }
  return null;
}

// "Dia 11 do bebê": quantos dias desde o evento.
export function diasDesde(evento: Date, hoje: Date = new Date()): number {
  return -diasAte(new Date(evento.getFullYear(), evento.getMonth(), evento.getDate(), 12).toISOString(), hoje);
}

// A frase de cada cartão, embaixo do nome do passo.
export function fraseDoPasso(
  passo: PassoGuia,
  estado: EstadoDoPasso,
  pendencia: Pick<PendenciaRow, 'data_vencimento'> | undefined,
  hoje: Date = new Date()
): string | null {
  if (estado === 'feito') return 'Feito';
  if (pendencia) {
    const v = new Date(pendencia.data_vencimento);
    const dias = diasAte(pendencia.data_vencimento, hoje);
    const curta = `${dd(v.getDate())}/${dd(v.getMonth() + 1)}`;
    const longa = `${curta}/${v.getFullYear()}`;
    if (dias < -1) return `Passou há ${-dias} dias, em ${longa}.`;
    if (dias === -1) return `Passou ontem, em ${longa}.`;
    if (dias === 0) return 'Vence hoje.';
    if (dias === 1) return 'Vence amanhã.';
    return `Até ${v.getFullYear() === hoje.getFullYear() ? curta : longa}. Faltam ${dias} dias.`;
  }
  const bloco = blocoDoPrazo(passo);
  return bloco ? `Até ${bloco.numero} ${bloco.unidade} depois do evento.` : null;
}

// O passo de agora: o primeiro, na ordem do tempo, que está aberto e ainda
// vence; se todos os abertos já passaram, o primeiro aberto com data.
export function passoDeAgora(
  guia: Guia,
  estados: Map<string, EstadoDoPasso>,
  pendencias: Pick<PendenciaRow, 'id' | 'data_vencimento'>[],
  hoje: Date = new Date()
): string | null {
  const porId = new Map(pendencias.map((p) => [p.id, p]));
  const abertosComData = passosNaOrdem(guia).filter(
    (p) => estados.get(p.id) === 'aberto' && porId.has(idPendenciaDoPasso(guia.id, p.id))
  );
  const vindo = abertosComData.find(
    (p) => diasAte(porId.get(idPendenciaDoPasso(guia.id, p.id))!.data_vencimento, hoje) >= 0
  );
  return (vindo ?? abertosComData[0])?.id ?? null;
}
