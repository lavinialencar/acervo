// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import { getGuia } from '../data/guias';
import type { PendenciaRow } from '../db';
import { corBase, corTema } from '../theme/tokensGerados';
import type { PassoGuia } from '../types/modelo';
import { ehValidadeDeDocumento } from './acervo';
import { familiaDoDocumento } from './familiaDocumento';
import { idPendenciaDoPasso, temPrazo } from './passoFeito';
import { ehDeSaude } from './saude';

// A cor de cada bloco (24/12/2026, parte 139). A cor sai do que a coisa é, nunca
// do lugar dela na tela: quando um prazo é concluído, os outros não trocam de cor.

export type CorDeBloco =
  | 'no'
  | 'blocoAmarelo'
  | 'blocoRosa'
  | 'blocoVerde'
  | 'blocoLilas'
  | 'blocoLilasClaro'
  | 'blocoCinza';

// O texto que se lê em cima da cor: branco só no azul, tinta em todas as outras.
export function textoSobre(cor: CorDeBloco): string {
  return cor === 'no' ? corBase.papel : corBase.tinta;
}

// A mesma tabela do site (`tema` em design/tokens.json).
export function corDoGuia(guiaId: string | null | undefined): CorDeBloco {
  const cor = guiaId ? corTema[CATEGORIA_DO_GUIA[guiaId] as keyof typeof corTema] : undefined;
  return cor && cor !== 'noEscuro' ? cor : 'blocoLilasClaro';
}

// Um evento só pode pôr oito prazos na Central, e oito blocos da mesma cor viram
// uma parede. Então cada passo com prazo tem a cor dele: o primeiro do guia leva a
// do assunto e os seguintes andam na roda. O azul fica fora, é do próximo prazo.
const RODA: CorDeBloco[] = ['blocoAmarelo', 'blocoVerde', 'blocoRosa', 'blocoLilas'];
// Luto não entra na roda colorida.
const RODA_DO_LUTO: CorDeBloco[] = ['blocoCinza', 'blocoLilasClaro'];

type Prazo = Pick<PendenciaRow, 'id' | 'origem_guia_id' | 'origem_no_id'> & { pessoa_id?: string | null };

export function corDoPrazo(
  p: Prazo,
  tipoDoDocumento: (documentoId: string) => string | null | undefined = () => null
): CorDeBloco {
  if (ehValidadeDeDocumento(p)) {
    const deTransito = p.origem_no_id && familiaDoDocumento(tipoDoDocumento(p.origem_no_id)) === 'transito';
    return deTransito ? 'blocoVerde' : 'blocoLilas';
  }
  if (ehDeSaude(p)) return 'blocoVerde';
  const guia = p.origem_guia_id ? getGuia(p.origem_guia_id) : undefined;
  if (!guia) return 'blocoLilasClaro';
  const passo = guia.passos.find((x) => idPendenciaDoPasso(guia.id, x.id, p.pessoa_id ?? null) === p.id);
  return corDoPasso(guia.id, passo?.id);
}

// A cor do prazo de um passo, a mesma no guia e na Central. A roda anda na ordem
// das datas, que é a ordem em que os blocos aparecem.
export function corDoPasso(guiaId: string, passoId: string | undefined): CorDeBloco {
  const dias = (x: PassoGuia) => x.prazoDiasAPartirDoEvento ?? (x.prazoMesesAPartirDoEvento ?? 0) * 30.4;
  const comPrazo = (getGuia(guiaId)?.passos ?? []).filter(temPrazo).sort((a, b) => dias(a) - dias(b));
  const passo = Math.max(0, comPrazo.findIndex((x) => x.id === passoId));
  const doAssunto = corDoGuia(guiaId);
  if (doAssunto === 'blocoCinza') return RODA_DO_LUTO[passo % RODA_DO_LUTO.length];
  // Azul e lilás claro não estão na roda: começam no lilás, a cor vizinha.
  const comeco = RODA.includes(doAssunto) ? RODA.indexOf(doAssunto) : RODA.indexOf('blocoLilas');
  return RODA[(comeco + passo) % RODA.length];
}

// O rosto sem foto: a inicial em cima da cor da vez em que o perfil foi criado. As
// quatro primeiras pessoas da família têm quatro cores diferentes.
export function corDaPessoa(vez: number): CorDeBloco {
  return RODA[vez % RODA.length];
}
