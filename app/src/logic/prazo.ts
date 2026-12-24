// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Quantos dias faltam pra um prazo, pelo dia local: data_vencimento vem de
// toISOString(), e o dia em UTC pode ser o dia seguinte no Brasil à noite. Como
// dizer isso em palavra mora em logic/central.ts.

function diaLocal(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function diasAte(iso: string, hoje: Date = new Date()): number {
  const vencimento = diaLocal(new Date(iso));
  // Arredondar cobre a hora a mais ou a menos do horário de verão.
  return Math.round((vencimento.getTime() - diaLocal(hoje).getTime()) / 86_400_000);
}
