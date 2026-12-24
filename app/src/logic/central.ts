// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { diasAte } from './prazo';

// A conta da Central em blocos (24/12/2026, parte 139, a interface que ela
// escolheu): um prazo ganha o bloco grande e os outros vêm em blocos menores,
// cada um dizendo quanto tempo falta. Só conta e texto; a tela desenha.
// Substitui a linha do tempo de 17/12/2026 e os grupos "Passou do prazo", "Esta
// semana" e "Mais pra frente": o bloco já diz "amanhã", "19 dias" ou "há 6 dias".

export interface OrdemDaCentral<T> {
  destaque: T | null;
  outros: T[];
}

// Quem ganha o bloco grande é o próximo prazo, de hoje em diante: é o que ainda dá
// tempo de fazer. Se todos já passaram, é o que passou por último. O que passou
// vem logo depois do grande, antes dos que ainda vão chegar.
export function ordemDaCentral<T extends { data_vencimento: string }>(emOrdem: T[], hoje: Date = new Date()): OrdemDaCentral<T> {
  if (emOrdem.length === 0) return { destaque: null, outros: [] };
  const proximo = emOrdem.findIndex((p) => diasAte(p.data_vencimento, hoje) >= 0);
  const i = proximo === -1 ? emOrdem.length - 1 : proximo;
  return { destaque: emOrdem[i], outros: emOrdem.filter((_, j) => j !== i) };
}

const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;

// Meses inteiros entre dois dias, sem arredondar pra cima: 2 meses e 29 dias são 2.
function mesesEntre(de: Date, ate: Date): number {
  const meses = (ate.getFullYear() - de.getFullYear()) * 12 + ate.getMonth() - de.getMonth();
  return ate.getDate() < de.getDate() ? meses - 1 : meses;
}

// O tempo em letra grande: "hoje", "amanhã", "11 dias", "4 meses", "5 anos"; o que
// passou, "ontem" ou "há 6 dias". Até 90 dias conta em dias. A data inteira vem
// sempre embaixo, então o mês e o ano podem ser redondos.
export function tempoDoPrazo(iso: string, hoje: Date = new Date()): string {
  const dias = diasAte(iso, hoje);
  if (dias === 0) return 'hoje';
  if (dias === 1) return 'amanhã';
  if (dias === -1) return 'ontem';
  const n = Math.abs(dias);
  const alvo = new Date(iso);
  const meses = dias > 0 ? mesesEntre(hoje, alvo) : mesesEntre(alvo, hoje);
  const tempo = n <= 90 ? `${n} dias` : meses < 24 ? plural(meses, 'mês', 'meses') : plural(Math.floor(meses / 12), 'ano', 'anos');
  return dias < 0 ? `há ${tempo}` : tempo;
}

// A linha de baixo: "até 04/01/2027". No documento é a validade que vence; na dose
// anotada, só a data que está no papel, porque o Acervo não sabe se ela ainda vale.
// No bloco pequeno (`curta`) o que passou há menos de um ano fica sem o ano, que o
// "há 4 meses" em cima já diz: com ele, a linha partia no meio do celular.
export function dataDoPrazo(
  iso: string,
  tipo: 'prazo' | 'documento' | 'dose',
  hoje: Date = new Date(),
  curta = false
): string {
  const d = new Date(iso);
  const dias = diasAte(iso, hoje);
  const passou = dias < 0;
  const ano = curta && passou && dias > -330 && tipo !== 'dose' ? '' : `/${d.getFullYear()}`;
  const data = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}${ano}`;
  if (tipo === 'dose') return `anotada: ${data}`;
  if (tipo === 'documento') return passou ? `venceu em ${data}` : `vence em ${data}`;
  return passou ? `passou em ${data}` : `até ${data}`;
}

const SEMANA_CURTA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const MES_CURTO = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

// Como o leitor de tela diz a data: "04 jan, seg", com o ano quando não é o de hoje.
export function dataFalada(iso: string, hoje: Date = new Date()): string {
  const d = new Date(iso);
  const ano = d.getFullYear() === hoje.getFullYear() ? '' : ` ${d.getFullYear()}`;
  return `${String(d.getDate()).padStart(2, '0')} ${MES_CURTO[d.getMonth()]}${ano}, ${SEMANA_CURTA[d.getDay()]}`;
}
