// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Como dizer o vencimento de uma pendência (30/11/2026, auditoria do app):
// a Central e o detalhe diziam "vence em 20/11/2026" mesmo com o prazo já
// passado, e não diziam quantos dias faltam. O que passou é dito em palavra,
// pra urgência não depender só de cor: "passou há 5 dias", como nas três
// direções visuais. Nunca "atrasado": a pesquisa de identidade em momento
// sensível pede evitar culpa e pressão em quem está numa dificuldade.
// "Venceu" fica só na validade de documento.
//
// O dia que conta é o dia local: data_vencimento vem de toISOString(), e o
// dia em UTC pode ser o dia seguinte no Brasil à noite.

export interface SituacaoPrazo {
  texto: string;
  passou: boolean;
}

function diaLocal(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function dataBR(d: Date): string {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
}

export function diasAte(iso: string, hoje: Date = new Date()): number {
  const vencimento = diaLocal(new Date(iso));
  // Arredondar cobre a hora a mais ou a menos do horário de verão.
  return Math.round((vencimento.getTime() - diaLocal(hoje).getTime()) / 86_400_000);
}

export function situacaoPrazo(iso: string, hoje: Date = new Date()): SituacaoPrazo {
  const data = dataBR(diaLocal(new Date(iso)));
  const dias = diasAte(iso, hoje);
  if (dias === -1) return { texto: `passou ontem, em ${data}`, passou: true };
  if (dias < 0) return { texto: `passou há ${-dias} dias, em ${data}`, passou: true };
  if (dias === 0) return { texto: `vence hoje, ${data}`, passou: false };
  if (dias === 1) return { texto: `vence amanhã, ${data}`, passou: false };
  return { texto: `vence em ${data}, faltam ${dias} dias`, passou: false };
}

export function contarQuePassaram(datas: string[], hoje: Date = new Date()): number {
  return datas.filter((iso) => diasAte(iso, hoje) < 0).length;
}

// Subtítulo da Central, no tom do grupo "Passou do prazo" das direções.
export function subtituloCentral(total: number, passaram: number): string {
  if (total === 0) return 'O que vence, ordenado por data';
  const base = `${total} coisa${total > 1 ? 's' : ''} pra resolver`;
  if (passaram === 0) return base;
  return `${base}, ${passaram === 1 ? '1 prazo já passou' : `${passaram} prazos já passaram`}`;
}
