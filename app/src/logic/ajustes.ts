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
// "7 Calendars", "None"): quantos prazos o arquivo leva hoje. "Por vir"
// (17/12/2026, parte 87) porque o arquivo só leva o que ainda vem, e a linha
// de Apagar conta todos: "5 por vir" aqui e "6 prazos" lá não brigam. Zero
// fica "Nenhum": "Nenhum por vir" quebrava "Pôr no calendário" a 360 px.
export function textoPrazosNoCalendario(quantos: number): string {
  if (quantos <= 0) return 'Nenhum';
  return `${quantos} por vir`;
}

// A linha "Cópia da saúde" (24/12/2026, parte 135) diz por que ela é outro arquivo e quando foi a última.
export function textoCopiaDaSaude(ultimaIso: string | null, hoje: Date = new Date()): string {
  const porque = 'Doses e ficha vão num arquivo separado, porque a cópia não tem senha.';
  if (!ultimaIso) return `${porque} Você ainda não fez nenhuma.`;
  const dias = -diasAte(ultimaIso, hoje);
  return `${porque} A última foi ${dias <= 0 ? 'hoje' : dias === 1 ? 'ontem' : `há ${dias} dias`}.`;
}

export function textoApagarTudo(prazos: number, documentos: number, pessoas = 0, saude = 0): string {
  if (prazos === 0 && documentos === 0 && pessoas === 0) return 'Não tem prazo nem documento guardado neste aparelho.';
  const r = resumoCopia({ pessoas, prazos, documentos });
  return `${r[0].toUpperCase()}${r.slice(1)} saem deste aparelho${saude > 0 ? ', com as vacinas e a ficha de saúde. Faça as duas cópias antes' : '. Faça a cópia antes'}.`;
}
