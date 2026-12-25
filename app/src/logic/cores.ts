// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import { getGuia } from '../data/guias';
import type { PendenciaRow } from '../db';
import { corBase, corTema } from '../theme/tokensGerados';
import type { PassoGuia } from '../types/modelo';
import { ehValidadeDeDocumento } from './acervo';
import { familiaDoDocumento, type FamiliaDocumento } from './familiaDocumento';
import { idPendenciaDoPasso, temPrazo } from './passoFeito';
import { ehDeSaude } from './saude';

// A cor de cada bloco (24/12/2026, parte 139). A cor sai do que a coisa é, nunca
// do lugar dela na tela: quando um prazo é concluído, os outros não trocam de cor.

export type CorDeBloco =
  | 'no'
  | 'blocoNoite'
  | 'blocoMedio'
  | 'blocoCeu'
  | 'blocoClaro'
  | 'blocoLilasClaro'
  | 'blocoCinza';

// Os dois fundos escuros: em cima deles o texto e o traço são brancos e a pintura é amarela.
export const ehEscura = (cor: CorDeBloco): boolean => cor === 'no' || cor === 'blocoNoite';

// O texto que se lê em cima da cor: branco nas escuras, tinta em todas as outras.
export function textoSobre(cor: CorDeBloco): string {
  return ehEscura(cor) ? corBase.papel : corBase.tinta;
}

// A mesma tabela do site (`tema` em design/tokens.json).
export function corDoGuia(guiaId: string | null | undefined): CorDeBloco {
  const cor = guiaId ? corTema[CATEGORIA_DO_GUIA[guiaId] as keyof typeof corTema] : undefined;
  return cor && cor !== 'noEscuro' ? cor : 'blocoLilasClaro';
}

// Um evento só pode pôr oito prazos na Central, e oito blocos da mesma cor viram
// uma parede. Então cada passo com prazo tem a cor dele: o primeiro do guia leva a
// do assunto e os seguintes andam na roda. As escuras ficam fora: a mais forte da
// tela é sempre a do próximo prazo (25/12/2026, parte 141).
const RODA: CorDeBloco[] = ['blocoMedio', 'blocoLilasClaro', 'blocoCeu', 'blocoClaro'];
// Luto não entra na roda.
const RODA_DO_LUTO: CorDeBloco[] = ['blocoCinza', 'blocoLilasClaro'];

// O cartão do documento tem a cor da família dele, a mesma na carteira e na lista por
// tipo. É o único lugar do app fora do azul: "o documentos fica como está" (parte 141).
export type CorDeDocumento = 'docIdentidade' | 'docTransito' | 'docViagem' | 'docRegistro' | 'docOutros';
export const COR_DA_FAMILIA: Record<FamiliaDocumento, CorDeDocumento> = {
  identidade: 'docIdentidade',
  transito: 'docTransito',
  viagem: 'docViagem',
  registro: 'docRegistro',
  outros: 'docOutros',
};
// A validade que vence é um prazo como os outros, então na Central ela é azul.
const COR_DA_VALIDADE: Record<FamiliaDocumento, CorDeBloco> = {
  identidade: 'blocoCeu',
  transito: 'blocoClaro',
  viagem: 'blocoMedio',
  registro: 'blocoCinza',
  outros: 'blocoLilasClaro',
};

export function corDoDocumento(tipo: string | null | undefined): CorDeDocumento {
  return COR_DA_FAMILIA[familiaDoDocumento(tipo)];
}

type Prazo = Pick<PendenciaRow, 'id' | 'origem_guia_id' | 'origem_no_id'> & { pessoa_id?: string | null };

export function corDoPrazo(
  p: Prazo,
  tipoDoDocumento: (documentoId: string) => string | null | undefined = () => null
): CorDeBloco {
  if (ehValidadeDeDocumento(p)) {
    return COR_DA_VALIDADE[familiaDoDocumento(p.origem_no_id ? tipoDoDocumento(p.origem_no_id) : null)];
  }
  if (ehDeSaude(p)) return 'blocoCeu';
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
  // As escuras não estão na roda: começam no azul médio, a cor vizinha.
  const comeco = Math.max(0, RODA.indexOf(doAssunto));
  return RODA[(comeco + passo) % RODA.length];
}

// O rosto sem foto: a inicial em cima da cor da vez em que o perfil foi criado. As
// quatro primeiras pessoas da família têm quatro azuis, do claro ao quase preto.
const RODA_DAS_PESSOAS: CorDeBloco[] = ['blocoMedio', 'no', 'blocoClaro', 'blocoNoite'];
export function corDaPessoa(vez: number): CorDeBloco {
  return RODA_DAS_PESSOAS[vez % RODA_DAS_PESSOAS.length];
}
