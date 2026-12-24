// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { isoDeData, lerTresCampos, type CampoDaData } from './dataTresCampos';

// A data que a pessoa lembra (24/12/2026, DECISOES parte 135): "2009", "maio de
// 2009" ou o dia inteiro. Uma cirurgia antiga ou o começo de um remédio quase
// nunca tem dia certo, e obrigar a inventar um seria guardar um dado errado.
// Guardada como AAAA, AAAA-MM ou AAAA-MM-DD, que também ordena sozinha.

export function ehDataIncompleta(valor: string): boolean {
  const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(valor);
  if (!m) return false;
  return lerTresCampos(m[3] ?? '01', m[2] ?? '01', m[1], { podeSerFutura: true }).iso !== undefined;
}

export interface DataLida {
  iso: string | null;
  // Em branco vale; pela metade ou no futuro, não.
  valida: boolean;
  erro?: string;
  campo?: CampoDaData;
}

export function lerDataIncompleta(dia: string, mes: string, ano: string, hoje: Date = new Date()): DataLida {
  if (!dia && !mes && !ano) return { iso: null, valida: true };
  const errada = (erro: string, campo?: CampoDaData): DataLida => ({ iso: null, valida: false, erro, campo });
  if (!ano) return errada('Escreva pelo menos o ano.', 'ano');
  if (dia && !mes) return errada('Com o dia, escreva o mês também.', 'mes');
  const lida = lerTresCampos(dia || '1', mes || '1', ano, { podeSerFutura: true });
  if (!lida.iso) return errada(lida.erro!, lida.campo);
  const iso = dia ? lida.iso : mes ? lida.iso.slice(0, 7) : lida.iso.slice(0, 4);
  if (iso > isoDeData(hoje).slice(0, iso.length)) return errada('A data não pode ser depois de hoje.');
  return { iso, valida: true };
}

export function camposDaDataIncompleta(iso: string | null): Record<CampoDaData, string> {
  const [ano = '', mes = '', dia = ''] = (iso ?? '').split('-');
  return { dia, mes, ano };
}

// "12/05/2009", "05/2009" ou "2009".
export function dataIncompletaBr(iso: string): string {
  return iso.split('-').reverse().join('/');
}

// Só responde quando dá pra saber: "2009" e "maio de 2009" empatam.
export function compararDatas(a: string, b: string): number {
  const n = Math.min(a.length, b.length);
  const [x, y] = [a.slice(0, n), b.slice(0, n)];
  return x < y ? -1 : x > y ? 1 : 0;
}
