import { Guia } from '../types/modelo';
import { criarPendencia } from '../db';

// Núcleo do "motor de guias por evento" (docs/pesquisa/hub-vida-adulta-v1.md,
// "Telas da v1", item 3): marcar quando o evento aconteceu gera, sozinho, as
// pendências com data real na central. Só os passos com prazo relativo claro
// (prazoDiasAPartirDoEvento ou prazoMesesAPartirDoEvento) viram pendência; os
// demais são informativos.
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
      id: `${guia.id}-${passo.titulo}-${dataEventoISO}`.replace(/\s+/g, '-').toLowerCase(),
      titulo: passo.titulo,
      descricao: `Guia "${guia.titulo}" · ${passo.fonte}`,
      data_vencimento: vencimento.toISOString(),
      tipo_prazo: passo.tipoPrazo,
      origem_no_id: null,
    });
    geradas++;
  }
  return geradas;
}
