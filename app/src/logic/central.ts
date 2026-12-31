// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { diasAte } from './prazo';

// A conta da Central: um prazo ganha o bloco grande e os outros vêm em lista, em
// duas partes, "Vem aí" e "A data já passou" (31/12/2026, parte 153; de 24 a 31/12
// eram blocos menores). Só conta e texto; a tela desenha.

export interface OrdemDaCentral<T> {
  destaque: T | null;
  // Do mais perto pro mais longe.
  vemAi: T[];
  // Do que passou por último pro mais antigo.
  jaPassou: T[];
}

// Quem ganha o bloco grande é o próximo prazo, de hoje em diante: é o que ainda dá
// tempo de fazer. Se todos já passaram, é o que passou por último. Sem o bloco
// (`comBloco` falso, a lista ao lado de um prazo aberto), todos vão pra lista.
export function ordemDaCentral<T extends { data_vencimento: string }>(emOrdem: T[], hoje: Date = new Date(), comBloco = true): OrdemDaCentral<T> {
  const passou = (p: T) => diasAte(p.data_vencimento, hoje) < 0;
  const destaque = comBloco ? (emOrdem.find((p) => !passou(p)) ?? emOrdem[emOrdem.length - 1] ?? null) : null;
  const outros = emOrdem.filter((p) => p !== destaque);
  return { destaque, vemAi: outros.filter((p) => !passou(p)), jaPassou: outros.filter(passou).reverse() };
}

// Quantos do que já passou ficam à vista antes do "Ver os 5". Esconder um só não
// compensa o toque pra ver.
export function quantosAVista(total: number, cabem: number): number {
  return total > cabem + 1 ? cabem : total;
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

// O tempo na ponta da linha: o número em cima e a unidade embaixo. Sem o "há", que o
// título "A data já passou" e o "passou em" da linha já dizem.
export function partesDoTempo(tempo: string): { numero: string; unidade: string | null } {
  const partes = tempo.match(/^(?:há )?(\d+) (\D+)$/);
  return partes ? { numero: partes[1], unidade: partes[2] } : { numero: tempo, unidade: null };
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
