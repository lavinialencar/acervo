// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { diasAte } from './prazo';

// A conta da Central nova (DESIGN.md seção 7, M1, camada de telas de
// 30/11/2026): o resumo do próximo prazo no topo e os dias em grupos
// ("Passou do prazo", "Esta semana", "Mais pra frente"), cada um com o número
// do dia grande. Só conta e texto; a tela desenha.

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

// O que fica embaixo do número do dia: o dia da semana quando é esta semana
// (como na tela aprovada, "04 sex"); o mês nos outros grupos ("24 nov"),
// porque fora da semana o dia da semana não situa ninguém. Em outro ano, o
// ano vem junto ("mar 2031"), pra validade longa não parecer deste ano.
export function diaNaLinha(
  iso: string,
  grupo: GrupoCentral,
  hoje: Date = new Date()
): { numero: string; embaixo: string } {
  const d = new Date(iso);
  const mes = MES_CURTO[d.getMonth()];
  return {
    numero: String(d.getDate()).padStart(2, '0'),
    embaixo:
      grupo === 'semana'
        ? SEMANA_CURTA[d.getDay()]
        : d.getFullYear() === hoje.getFullYear()
          ? mes
          : `${mes} ${d.getFullYear()}`,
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

export interface ResumoProximo<T> {
  pendencia: T;
  dias: number;
  rotulo: string;
}

// O cartão do topo: o próximo prazo da lei que ainda não passou. Sem prazo da
// lei pela frente, o próximo de qualquer tipo ("Próximo prazo"). Se tudo já
// passou, não tem resumo: o grupo "Passou do prazo" mostra.
export function proximoPrazo<T extends { data_vencimento: string; tipo_prazo: string }>(
  pendencias: T[],
  hoje: Date = new Date()
): ResumoProximo<T> | null {
  const futuras = pendencias
    .map((p) => ({ p, dias: diasAte(p.data_vencimento, hoje) }))
    .filter((x) => x.dias >= 0)
    .sort((a, b) => a.dias - b.dias);
  const daLei = futuras.find((x) => x.p.tipo_prazo === 'legal');
  if (daLei) return { pendencia: daLei.p, dias: daLei.dias, rotulo: 'Próximo prazo da lei' };
  if (futuras[0]) return { pendencia: futuras[0].p, dias: futuras[0].dias, rotulo: 'Próximo prazo' };
  return null;
}

// "Passou há 6 dias, em 24/11/2026" numa linha só, com maiúscula no começo.
export function comMaiuscula(texto: string): string {
  return texto ? texto[0].toUpperCase() + texto.slice(1) : texto;
}
