// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Como dizer o vencimento de uma pendência (30/11/2026, auditoria do app):
// a Central e o detalhe diziam "vence em 20/11/2026" mesmo com o prazo já
// passado, e não diziam quantos dias faltam. Mesmo vocabulário da validade de
// documento ("venceu em", "vence hoje", "vence amanhã"), com a palavra
// "atrasado" no que passou, pra urgência não depender só de cor.
//
// O dia que conta é o dia local: data_vencimento vem de toISOString(), e o
// dia em UTC pode ser o dia seguinte no Brasil à noite.

export interface SituacaoPrazo {
  texto: string;
  atrasado: boolean;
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
  if (dias < 0) {
    const atraso = -dias;
    return { texto: `venceu em ${data}, atrasado há ${atraso} ${atraso === 1 ? 'dia' : 'dias'}`, atrasado: true };
  }
  if (dias === 0) return { texto: `vence hoje, ${data}`, atrasado: false };
  if (dias === 1) return { texto: `vence amanhã, ${data}`, atrasado: false };
  return { texto: `vence em ${data}, faltam ${dias} dias`, atrasado: false };
}

export function contarAtrasadas(datas: string[], hoje: Date = new Date()): number {
  return datas.filter((iso) => diasAte(iso, hoje) < 0).length;
}
