// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { diasAte } from './prazo';

// Data em três campos (DESIGN.md seção 7, X2, 30/11/2026): dia, mês e ano
// digitados, com atalhos Hoje e Ontem. Substitui o campo de data do
// navegador, que mudava de formato conforme o aparelho (auditoria, P21).

// O campo que o erro aponta, pra marcar só ele (auditoria de 21/12/2026, item
// 17). "Depois de hoje" não aponta nenhum: a data inteira é que está errada.
export type CampoDaData = 'dia' | 'mes' | 'ano';
export type ResultadoData =
  | { iso: string; erro?: undefined; campo?: undefined }
  | { iso?: undefined; erro: string; campo?: CampoDaData };

const doisDigitos = (n: number) => String(n).padStart(2, '0');

export function isoDeData(d: Date): string {
  return `${d.getFullYear()}-${doisDigitos(d.getMonth() + 1)}-${doisDigitos(d.getDate())}`;
}

export function camposDeData(d: Date): { dia: string; mes: string; ano: string } {
  return { dia: doisDigitos(d.getDate()), mes: doisDigitos(d.getMonth() + 1), ano: String(d.getFullYear()) };
}

// A fila dos últimos dias (parte 168), do mais antigo até hoje.
const NO_QUADRO = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const POR_EXTENSO = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
export type DiaDaFila = { iso: string; dia: number; curto: string; extenso: string };
export function ultimosDias(hoje: Date, quantos = 7): DiaDaFila[] {
  return Array.from({ length: quantos }, (_, i) => {
    const atras = quantos - 1 - i;
    const d = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - atras);
    const semana = POR_EXTENSO[d.getDay()];
    return {
      iso: isoDeData(d),
      dia: d.getDate(),
      curto: atras === 0 ? 'hoje' : NO_QUADRO[d.getDay()],
      extenso: atras === 0 ? `Hoje, ${semana}` : atras === 1 ? `Ontem, ${semana}` : `${semana[0].toUpperCase()}${semana.slice(1)}`,
    };
  });
}

// Lê os três campos. Erro em frase curta, que diz o que arrumar.
export function lerTresCampos(
  dia: string,
  mes: string,
  ano: string,
  { podeSerFutura = false, hoje = new Date() }: { podeSerFutura?: boolean; hoje?: Date } = {}
): ResultadoData {
  const d = Number(dia), m = Number(mes), a = Number(ano);
  if (!dia.trim() || !mes.trim() || !ano.trim()) {
    return { erro: 'Preencha dia, mês e ano.', campo: !dia.trim() ? 'dia' : !mes.trim() ? 'mes' : 'ano' };
  }
  if (!Number.isInteger(d) || d < 1 || d > 31) return { erro: 'O dia vai de 1 a 31.', campo: 'dia' };
  if (!Number.isInteger(m) || m < 1 || m > 12) return { erro: 'O mês vai de 1 a 12.', campo: 'mes' };
  if (!/^\d{4}$/.test(ano.trim()) || a < 1900 || a > 2100) return { erro: 'Escreva o ano com 4 números, como 2026.', campo: 'ano' };
  const data = new Date(a, m - 1, d);
  if (data.getFullYear() !== a || data.getMonth() !== m - 1 || data.getDate() !== d) {
    return { erro: 'Esse dia não existe nesse mês.', campo: 'dia' };
  }
  const iso = isoDeData(data);
  if (!podeSerFutura && diasAte(new Date(a, m - 1, d, 12).toISOString(), hoje) > 0) {
    return { erro: 'A data não pode ser depois de hoje.' };
  }
  return { iso };
}

// Validade de documento digitada nos três campos (21/12/2026): pode ficar
// vazia ("Sem validade") ou ser uma data que existe, no passado ou no futuro.
// Pela metade não vale: a pergunta da validade não deixa continuar e diz por
// escrito o que falta, em vez de virar "sem validade" calada.
export function lerValidade(dia: string, mes: string, ano: string, podeSerFutura = true): { iso: string | null; valida: boolean; lida: ResultadoData | null } {
  if (!dia && !mes && !ano) return { iso: null, valida: true, lida: null };
  const lida = lerTresCampos(dia, mes, ano, { podeSerFutura });
  return { iso: lida.iso ?? null, valida: Boolean(lida.iso), lida };
}

// Como cada prazo aparece na prévia: "até 04/12", "hoje", "passou há 6 dias".
export function textoNaPrevia(vencimentoIso: string, hoje: Date = new Date()): string {
  const dias = diasAte(vencimentoIso, hoje);
  const v = new Date(vencimentoIso);
  const curta = `${doisDigitos(v.getDate())}/${doisDigitos(v.getMonth() + 1)}`;
  const data = v.getFullYear() === hoje.getFullYear() ? curta : `${curta}/${v.getFullYear()}`;
  if (dias < -1) return `passou há ${-dias} dias`;
  if (dias === -1) return 'passou ontem';
  if (dias === 0) return 'hoje';
  return `até ${data}`;
}
