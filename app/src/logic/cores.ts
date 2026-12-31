// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import { getGuia } from '../data/guias';
import type { PendenciaRow } from '../db';
import { corBase, corTema } from '../theme/tokensGerados';
import { ehValidadeDeDocumento } from './acervo';
import { familiaDoDocumento, type FamiliaDocumento } from './familiaDocumento';
import { passosNaOrdem } from './guiaCartoes';
import { idPendenciaDoPasso } from './passoFeito';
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

// Desde 31/12/2026 (parte 153) o bloco comum é cinza claro, e a cor de bloco fica no que
// importa primeiro na tela e no quadro pequeno do desenho.
export type FundoDeBloco = CorDeBloco | 'fosco';

// Os dois fundos escuros: em cima deles o texto e o traço são brancos e a pintura é amarela.
export const ehEscura = (cor: FundoDeBloco): boolean => cor === 'no' || cor === 'blocoNoite';

// O texto que se lê em cima da cor: branco nas escuras, tinta em todas as outras.
export function textoSobre(cor: FundoDeBloco): string {
  return ehEscura(cor) ? corBase.papel : corBase.tinta;
}

// A mesma tabela do site (`tema` em design/tokens.json).
export function corDoGuia(guiaId: string | null | undefined): CorDeBloco {
  const cor = guiaId ? corTema[CATEGORIA_DO_GUIA[guiaId] as keyof typeof corTema] : undefined;
  return cor && cor !== 'noEscuro' ? cor : 'blocoLilasClaro';
}

// O fundo do quadro com o desenho, na lista da Central e nos passos do guia (parte 153):
// dois tons claros que se alternam na ordem do tempo do guia. O passo tem o mesmo tom nos
// dois lugares, e concluir um prazo não troca a cor dos outros. Luto é sempre cinza.
const QUADROS: CorDeBloco[] = ['blocoLilasClaro', 'blocoClaro'];

// O alto dos formulários é um azul claro só, pra o que chama na tela ser a pergunta e o
// botão dela (parte 153). Marcar um falecimento é no cinza.
export const COR_DO_FORMULARIO = 'blocoClaro';
export function corDoTopo(guiaId: string): CorDeBloco {
  return corDoGuia(guiaId) === 'blocoCinza' ? 'blocoCinza' : COR_DO_FORMULARIO;
}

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
  identidade: 'blocoLilasClaro',
  transito: 'blocoClaro',
  viagem: 'blocoClaro',
  registro: 'blocoLilasClaro',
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
  if (ehDeSaude(p)) return 'blocoClaro';
  const guia = p.origem_guia_id ? getGuia(p.origem_guia_id) : undefined;
  if (!guia) return 'blocoLilasClaro';
  const passo = guia.passos.find((x) => idPendenciaDoPasso(guia.id, x.id, p.pessoa_id ?? null) === p.id);
  return corDoPasso(guia.id, passo?.id);
}

// O tom do passo, o mesmo no guia e na Central.
export function corDoPasso(guiaId: string, passoId: string | undefined): CorDeBloco {
  if (corDoGuia(guiaId) === 'blocoCinza') return 'blocoCinza';
  const guia = getGuia(guiaId);
  const vez = guia ? passosNaOrdem(guia).findIndex((x) => x.id === passoId) : 0;
  return QUADROS[Math.max(0, vez) % QUADROS.length];
}

// O rosto sem foto: a inicial em cima da cor da vez em que o perfil foi criado. As
// quatro primeiras pessoas da família têm quatro azuis, do claro ao quase preto.
const RODA_DAS_PESSOAS: CorDeBloco[] = ['blocoMedio', 'no', 'blocoClaro', 'blocoNoite'];
export function corDaPessoa(vez: number): CorDeBloco {
  return RODA_DAS_PESSOAS[vez % RODA_DAS_PESSOAS.length];
}
