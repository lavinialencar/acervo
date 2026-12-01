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

export function textoApagarTudo(prazos: number, documentos: number): string {
  if (prazos === 0 && documentos === 0) return 'Não tem prazo nem documento guardado neste aparelho.';
  const r = resumoCopia({ prazos, documentos });
  return `${r[0].toUpperCase()}${r.slice(1)} saem deste aparelho. Faça a cópia antes.`;
}
