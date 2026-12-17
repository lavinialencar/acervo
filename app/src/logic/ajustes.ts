// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { diasAte } from './prazo';
import { resumoCopia } from './resumoCopia';

// Ajustes que explicam cada linha (DESIGN.md seção 7, X3, tela final aprovada
// em 01/12/2026): o cartão do topo lembra da cópia e diz quando foi a última;
// "Apagar todos os dados" diz quantos itens saem e pede a cópia antes.

export function textoUltimaCopia(ultimaIso: string | null, hoje: Date = new Date()): string {
  if (!ultimaIso) return 'Faça uma cópia de vez em quando. Você ainda não fez nenhuma.';
  const dias = -diasAte(ultimaIso, hoje);
  if (dias <= 0) return 'Faça uma cópia de vez em quando. A última foi hoje.';
  if (dias === 1) return 'Faça uma cópia de vez em quando. A última foi ontem.';
  return `Faça uma cópia de vez em quando. A última foi há ${dias} dias.`;
}

// Valor de agora à direita da linha "Pôr no calendário" (R54, Fantastical:
// "7 Calendars", "None"): quantos prazos o arquivo leva hoje.
export function textoPrazosNoCalendario(quantos: number): string {
  if (quantos <= 0) return 'Nenhum';
  return quantos === 1 ? '1 prazo' : `${quantos} prazos`;
}

export function textoApagarTudo(prazos: number, documentos: number): string {
  if (prazos === 0 && documentos === 0) return 'Não tem prazo nem documento guardado neste aparelho.';
  const r = resumoCopia({ prazos, documentos });
  return `${r[0].toUpperCase()}${r.slice(1)} saem deste aparelho. Faça a cópia antes.`;
}
