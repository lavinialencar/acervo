// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { diasAte } from './prazo';

// O mês da Central (01/01/2027, parte 156). Só conta e texto; quem desenha é
// components/CalendarioDoMes.tsx. Dia é sempre o local: `data_vencimento` vem de
// toISOString(), e o dia em UTC pode ser o seguinte no Brasil à noite.

export const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const SEMANA_INTEIRA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

export interface Mes {
  ano: number;
  // De 0 a 11, como no Date.
  mes: number;
}

// Sempre seis fileiras: ao passar de mês, o que vem embaixo não sobe nem desce.
const DIAS_NA_TELA = 42;

export const mesDe = (d: Date): Mes => ({ ano: d.getFullYear(), mes: d.getMonth() });
const numeroDoMes = ({ ano, mes }: Mes): number => ano * 12 + mes;
export const mesmoMes = (a: Mes, b: Mes): boolean => numeroDoMes(a) === numeroDoMes(b);
export const mesAntes = (a: Mes, b: Mes): boolean => numeroDoMes(a) < numeroDoMes(b);
export const outroMes = ({ ano, mes }: Mes, passo: number): Mes => mesDe(new Date(ano, mes + passo, 1));

export const nomeDoMes = ({ ano, mes }: Mes): string => `${MESES[mes]} de ${ano}`;
// O vizinho leva o ano só quando ele muda: "dezembro de 2026" ao lado de janeiro de 2027.
export const nomeDoVizinho = (vizinho: Mes, deste: Mes): string => (vizinho.ano === deste.ano ? MESES[vizinho.mes] : nomeDoMes(vizinho));

export const mesmoDia = (a: Date, b: Date): boolean => diasAte(a.toISOString(), b) === 0;
export const diaFalado = (d: Date): string => `${SEMANA_INTEIRA[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`;

export interface DiaDoMes<T> {
  data: Date;
  doMes: boolean;
  hoje: boolean;
  passou: boolean;
  prazos: T[];
}

export function diasDoMes<T extends { data_vencimento: string }>(mes: Mes, prazos: T[], hoje: Date = new Date()): DiaDoMes<T>[] {
  const comeco = 1 - new Date(mes.ano, mes.mes, 1).getDay();
  const porDia = new Map<string, T[]>();
  for (const p of prazos) {
    const chave = new Date(p.data_vencimento).toDateString();
    porDia.set(chave, [...(porDia.get(chave) ?? []), p]);
  }
  return Array.from({ length: DIAS_NA_TELA }, (_, i) => {
    const data = new Date(mes.ano, mes.mes, comeco + i);
    const falta = diasAte(data.toISOString(), hoje);
    return { data, doMes: data.getMonth() === mes.mes, hoje: falta === 0, passou: falta < 0, prazos: porDia.get(data.toDateString()) ?? [] };
  });
}

export const prazosDoMes = <T extends { data_vencimento: string }>(mes: Mes, prazos: T[]): T[] =>
  prazos.filter((p) => mesmoMes(mesDe(new Date(p.data_vencimento)), mes));

// Até onde dá pra andar: do primeiro ao último mês com prazo, com o de hoje sempre dentro.
export function limitesDoCalendario(prazos: { data_vencimento: string }[], hoje: Date = new Date()): { primeiro: Mes; ultimo: Mes } {
  const meses = [mesDe(hoje), ...prazos.map((p) => mesDe(new Date(p.data_vencimento)))].sort((a, b) => numeroDoMes(a) - numeroDoMes(b));
  return { primeiro: meses[0], ultimo: meses[meses.length - 1] };
}

// O próximo mês com prazo depois deste, pro mês vazio dizer pra onde ir.
export function proximoMesComPrazo(mes: Mes, prazos: { data_vencimento: string }[]): Mes | null {
  return (
    prazos
      .map((p) => mesDe(new Date(p.data_vencimento)))
      .filter((m) => mesAntes(mes, m))
      .sort((a, b) => numeroDoMes(a) - numeroDoMes(b))[0] ?? null
  );
}
