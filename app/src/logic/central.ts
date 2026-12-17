// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { diasAte } from './prazo';

// A conta da Central (DESIGN.md seção 7): os dias em grupos ("Passou do
// prazo", "Esta semana", "Mais pra frente") numa linha do tempo, cada um com o
// número do dia. O resumo do próximo prazo no topo saiu em 17/12/2026, com a
// direção 2 que ela escolheu. Só conta e texto; a tela desenha.

export type GrupoCentral = 'passou' | 'semana' | 'depois';

export const ROTULO_GRUPO: Record<GrupoCentral, string> = {
  passou: 'Passou do prazo',
  semana: 'Esta semana',
  depois: 'Mais pra frente',
};

const SEMANA_CURTA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const SEMANA_LONGA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES_CURTO = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const MES_LONGO = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

// Esta semana: hoje e os 6 dias seguintes.
export function grupoDoPrazo(dias: number): GrupoCentral {
  if (dias < 0) return 'passou';
  if (dias <= 6) return 'semana';
  return 'depois';
}

// Embaixo do número do dia, na linha do tempo da Central (17/12/2026, a do
// R08 que ela escolheu): o dia da semana sempre e, fora desta semana, o mês
// ("01 / sex / jan"). Em outro ano, o ano vem junto do mês ("mar 2031"), pra
// validade longa não parecer deste ano.
export function diaNaLinha(
  iso: string,
  grupo: GrupoCentral,
  hoje: Date = new Date()
): { numero: string; semana: string; mes: string } {
  const d = new Date(iso);
  const mes = MES_CURTO[d.getMonth()];
  return {
    numero: String(d.getDate()).padStart(2, '0'),
    semana: SEMANA_CURTA[d.getDay()],
    mes: grupo === 'semana' ? '' : d.getFullYear() === hoje.getFullYear() ? mes : `${mes} ${d.getFullYear()}`,
  };
}

// Linha acima do título: "Segunda, 30 de novembro".
export function hojePorExtenso(hoje: Date = new Date()): string {
  return `${SEMANA_LONGA[hoje.getDay()]}, ${hoje.getDate()} de ${MES_LONGO[hoje.getMonth()]}`;
}

export interface Separado<T> {
  grupo: GrupoCentral;
  itens: T[];
}

// Separa as pendências (já em ordem de data) nos três grupos, sem grupo vazio.
export function separarEmGrupos<T extends { data_vencimento: string }>(
  pendencias: T[],
  hoje: Date = new Date()
): Separado<T>[] {
  const grupos: Record<GrupoCentral, T[]> = { passou: [], semana: [], depois: [] };
  for (const p of pendencias) grupos[grupoDoPrazo(diasAte(p.data_vencimento, hoje))].push(p);
  return (['passou', 'semana', 'depois'] as GrupoCentral[])
    .filter((g) => grupos[g].length > 0)
    .map((g) => ({ grupo: g, itens: grupos[g] }));
}

// "Passou há 6 dias, em 24/11/2026" numa linha só, com maiúscula no começo.
export function comMaiuscula(texto: string): string {
  return texto ? texto[0].toUpperCase() + texto.slice(1) : texto;
}
