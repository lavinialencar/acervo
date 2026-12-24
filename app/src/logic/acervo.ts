// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { Guia } from '../types/modelo';
import type { NomeDesenho } from '../components/desenhosGerados';
import type { PendenciaRow, PassoFeitoRow } from '../db';
import { EVENTOS_DA_GRADE, nomeDoEvento } from './eventosGrade';
import { donosMarcados, estadosDoGuia, passosDoDono, pendenciasDoDono, progresso } from './passoFeito';
import { FamiliaDocumento, familiaDoDocumento } from './familiaDocumento';
import { semAcento } from './buscaGuias';
import { ehDeSaude } from './saude';
import { situacaoValidade } from './validadeDocumento';

// A aba Acervo e a linha do tempo da Central (17/12/2026, direção 2 do painel
// https://claude.ai/artifact/SQqsH55U4KXktdbyivwhQ8, escolhida por ela: "Direção
// 2"). Só conta e texto; as telas desenham.

// Desenho de cada guia, entre os do app (DESIGN.md seção 8). Os 6 da grade
// do + usam o desenho de lá; os outros vão pelo assunto; o que sobra fica com
// o documento.
const DESENHO_DO_GUIA: Record<string, NomeDesenho> = {
  'pre-natal': 'sapatinho',
  'licenca-paternidade': 'sapatinho',
  'salario-maternidade': 'sapatinho',
  'guarda-compartilhada': 'sapatinho',
  'pensao-alimenticia': 'sapatinho',
  'pensao-por-morte': 'flor',
  testamento: 'vela',
  sinistro: 'carro',
  'cnh-vencida': 'carro',
  'transferencia-veiculo': 'carro',
  aluguel: 'casa',
  'financiamento-consorcio-imovel': 'casa',
  usucapiao: 'casa',
  'corte-energia': 'casa',
  'cancelamento-servicos': 'sacola',
  'compra-arrependimento-defeito': 'sacola',
  'seguro-desemprego': 'maleta',
  fgts: 'cofrinho',
  'aviso-previo': 'maleta',
  'carteira-trabalho-digital': 'maleta',
  'decimo-terceiro': 'maleta',
  'falta-justificada': 'maleta',
  'abono-salarial': 'maleta',
  'renda-autonomo': 'maleta',
  'marca-e-sociedade': 'maleta',
  aposentadoria: 'maleta',
  'auxilio-incapacidade': 'maleta',
  'prova-de-vida': 'maleta',
};
const DA_GRADE = new Map(EVENTOS_DA_GRADE.map((e) => [e.guiaId, e.desenho]));

export function desenhoDoGuia(guiaId: string | null | undefined): NomeDesenho {
  if (!guiaId) return 'documento';
  return DA_GRADE.get(guiaId) ?? DESENHO_DO_GUIA[guiaId] ?? 'documento';
}

// Validade de documento vira pendência com id "doc:<id>:validade"
// (app/src/db/documentos.ts). Na linha do tempo ela fala do documento, não do
// selo: "CNH da Ana vence", "Documento guardado no Acervo".
export function ehValidadeDeDocumento(p: Pick<PendenciaRow, 'id'>): boolean {
  return p.id.startsWith('doc:') && p.id.endsWith(':validade');
}

export function tituloNaLinha(p: Pick<PendenciaRow, 'id' | 'titulo'>): string {
  if (ehValidadeDeDocumento(p) && p.titulo.startsWith('Vence: ')) return `${p.titulo.slice(7).trim()} vence`;
  return p.titulo;
}

// O desenho do nó da linha do tempo: o do guia de onde o prazo veio; na
// validade de documento, o carro pra documento de trânsito e o documento pros
// outros; na próxima dose, o da carteira.
export function desenhoDaPendencia(
  p: Pick<PendenciaRow, 'id' | 'origem_guia_id' | 'origem_no_id'>,
  tipoDoDocumento: (documentoId: string) => string | null | undefined = () => null
): NomeDesenho {
  if (ehValidadeDeDocumento(p)) {
    return p.origem_no_id && familiaDoDocumento(tipoDoDocumento(p.origem_no_id)) === 'transito' ? 'carro' : 'documento';
  }
  if (ehDeSaude(p)) return 'documento';
  if (p.origem_guia_id) return desenhoDoGuia(p.origem_guia_id);
  return 'calendario';
}

export interface GuiaAberto {
  guia: Guia;
  nome: string;
  // De quem é a marcação: o mesmo guia aparece uma vez pra cada pessoa.
  donoId: string | null;
  feitos: number;
  total: number;
}

// "Seus guias": o guia em que a pessoa já mexeu (marcou o evento ou um passo)
// e que ainda tem passo por fazer. Ordem: o que tem o prazo aberto mais perto
// primeiro; os sem prazo aberto no fim, pelo nome.
export function guiasAbertos(
  guias: Guia[],
  pendencias: Pick<PendenciaRow, 'id' | 'concluida_em' | 'origem_guia_id' | 'data_vencimento' | 'pessoa_id'>[],
  passosFeitos: Pick<PassoFeitoRow, 'guia_id' | 'passo_id' | 'feito_em' | 'pessoa_id'>[]
): GuiaAberto[] {
  const abertos: (GuiaAberto & { proximo: string | null })[] = [];
  for (const guia of guias) {
    for (const donoId of donosMarcados(guia.id, pendencias, passosFeitos)) {
      const dele = pendenciasDoDono(pendencias.filter((p) => p.origem_guia_id === guia.id), donoId);
      const feitosDele = passosDoDono(passosFeitos.filter((r) => r.guia_id === guia.id), donoId);
      const { feitos, total } = progresso(estadosDoGuia(guia, dele, feitosDele));
      if (total === 0 || feitos >= total) continue;
      const proximo = dele.filter((p) => !p.concluida_em).map((p) => p.data_vencimento).sort()[0] ?? null;
      abertos.push({ guia, nome: nomeDoEvento(guia), donoId, feitos, total, proximo });
    }
  }
  return abertos
    .sort((a, b) => {
      if (a.proximo && b.proximo && a.proximo !== b.proximo) return a.proximo < b.proximo ? -1 : 1;
      if (a.proximo && !b.proximo) return -1;
      if (!a.proximo && b.proximo) return 1;
      return a.nome.localeCompare(b.nome, 'pt-BR');
    })
    .map(({ proximo: _p, ...resto }) => resto);
}

// O mesmo texto do topo do guia (DESIGN.md seção 7, M2): "1 de 8 feitos".
export function textoFeitos(feitos: number, total: number): string {
  return `${feitos} de ${total} feitos`;
}

export interface ResumoAcervo {
  documentos: number;
  prazosDaLei: number;
  guiasAbertos: number;
  venceEmBreve: number;
}

// Os 4 blocos do topo da aba Acervo. Prazo da lei conta o que está aberto,
// inclusive o que já passou (a tela dele mostra os dois). "Vence em breve" é
// documento com validade de hoje a 30 dias, a mesma janela do aviso.
export function resumoDoAcervo(
  documentos: { validade?: string | null; donoId?: string | null }[],
  pendenciasAbertas: Pick<PendenciaRow, 'tipo_prazo'>[],
  quantosGuiasAbertos: number,
  hoje: Date = new Date(),
  // Quem morreu não gera aviso de validade (logic/pessoas.ts, ehDeFalecido).
  semAviso: (d: { donoId?: string | null }) => boolean = () => false
): ResumoAcervo {
  return {
    documentos: documentos.length,
    prazosDaLei: pendenciasAbertas.filter((p) => p.tipo_prazo === 'legal').length,
    guiasAbertos: quantosGuiasAbertos,
    venceEmBreve: documentos.filter((d) => vencePerto(d.validade, hoje) && !semAviso(d)).length,
  };
}

export function vencePerto(validade: string | null | undefined, hoje: Date = new Date()): boolean {
  return situacaoValidade(validade, hoje)?.tom === 'atencao';
}

export const ROTULO_FAMILIA: Record<FamiliaDocumento, string> = {
  identidade: 'Identidade',
  transito: 'Trânsito',
  viagem: 'Viagem',
  registro: 'Registro civil',
  outros: 'Outros',
};

const ORDEM_FAMILIA: FamiliaDocumento[] = ['identidade', 'transito', 'viagem', 'registro', 'outros'];

export interface GrupoFamilia<T> {
  familia: FamiliaDocumento;
  documentos: T[];
}

// "Documentos por tipo": só as famílias que têm documento, na ordem da
// carteira.
export function documentosPorFamilia<T extends { nome: string; tipoDocumento?: string | null }>(
  documentos: T[]
): GrupoFamilia<T>[] {
  return ORDEM_FAMILIA.map((familia) => ({
    familia,
    documentos: documentos.filter((d) => familiaDoDocumento(d.tipoDocumento) === familia),
  })).filter((g) => g.documentos.length > 0);
}

// "RG da Ana", "RG da Ana e CPF", "RG da Ana, CPF e mais 2".
export function nomesDaFamilia(nomes: string[]): string {
  if (nomes.length <= 2) return nomes.join(' e ');
  return `${nomes[0]}, ${nomes[1]} e mais ${nomes.length - 2}`;
}

// Busca do Acervo nos prazos abertos: pelo começo de cada palavra do título e
// da fonte, sem acento, como a busca de documentos.
export function buscarPrazos<T extends Pick<PendenciaRow, 'id' | 'titulo' | 'descricao'>>(pendencias: T[], texto: string): T[] {
  const termos = semAcento(texto).split(/[^a-z0-9]+/).filter(Boolean);
  if (termos.length === 0) return [];
  return pendencias.filter((p) => {
    const palavras = semAcento(`${tituloNaLinha(p)} ${p.descricao ?? ''}`).split(/[^a-z0-9]+/).filter(Boolean);
    return termos.every((t) => palavras.some((w) => w.startsWith(t)));
  });
}
