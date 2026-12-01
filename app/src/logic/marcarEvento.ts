// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { Guia } from '../types/modelo';
import { criarPendencia } from '../db';
import { idPendenciaDoPasso } from './passoFeito';

// Núcleo do "motor de guias por evento" (docs/pesquisa/hub-vida-adulta-v1.md,
// "Telas da v1", item 3): marcar quando o evento aconteceu gera, sozinho, as
// pendências com data real na central. Só os passos com prazo relativo claro
// (prazoDiasAPartirDoEvento ou prazoMesesAPartirDoEvento) viram pendência; os
// demais são informativos.
//
// O id da pendência NÃO leva a data do evento (decisão de 26/11/2026,
// DECISOES.md): marcar o mesmo guia de novo sempre sobrescreve a marcação
// anterior (criarPendencia faz INSERT OR REPLACE), em vez de deixar um
// segundo conjunto de pendências esquecido na Central com a data errada.
// Quantos prazos com data o guia cria ao marcar o evento: os mesmos passos
// que marcarEvento transforma em pendência.
export function contarPrazos(guia: Guia): number {
  return guia.passos.filter(
    (p) => p.prazoDiasAPartirDoEvento != null || p.prazoMesesAPartirDoEvento != null
  ).length;
}

// Botão que diz o que acontece (auditoria de 30/11/2026, P20; texto igual nas
// três direções visuais): "Criar os 3 prazos", em vez de "Confirmar".
export function rotuloCriarPrazos(quantidade: number): string {
  return quantidade === 1 ? 'Criar o prazo' : `Criar os ${quantidade} prazos`;
}

export async function marcarEvento(guia: Guia, dataEventoISO: string): Promise<number> {
  const dataEvento = new Date(dataEventoISO + 'T00:00:00');
  if (Number.isNaN(dataEvento.getTime())) {
    throw new Error('Data do evento inválida. Use o formato AAAA-MM-DD.');
  }

  let geradas = 0;
  for (const passo of guia.passos) {
    if (passo.prazoDiasAPartirDoEvento == null && passo.prazoMesesAPartirDoEvento == null) continue;

    const vencimento = new Date(dataEvento);
    if (passo.prazoDiasAPartirDoEvento != null) {
      vencimento.setDate(vencimento.getDate() + passo.prazoDiasAPartirDoEvento);
    } else if (passo.prazoMesesAPartirDoEvento != null) {
      vencimento.setMonth(vencimento.getMonth() + passo.prazoMesesAPartirDoEvento);
    }

    await criarPendencia({
      // Desde 01/12/2026 o id vem do id fixo do passo (guia:<guia>:<passo>),
      // não do título: é a mesma chave do "feito" do guia.
      id: idPendenciaDoPasso(guia.id, passo.id),
      titulo: passo.titulo,
      // Só a fonte (DESIGN.md V2, seção 7, card de prazo); o guia de origem
      // fica em origem_guia_id e aparece no detalhe da pendência.
      descricao: passo.fonte,
      data_vencimento: vencimento.toISOString(),
      tipo_prazo: passo.tipoPrazo,
      origem_no_id: null,
      origem_guia_id: guia.id,
    });
    geradas++;
  }
  return geradas;
}
