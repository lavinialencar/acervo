// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { Guia } from '../types/modelo';
import type { NomeDesenho } from '../components/desenhosGerados';
import { ICONES_TEMA, TEMA_DO_GUIA } from '../components/iconesTemaGerados';
import type { PendenciaRow, PassoFeitoRow } from '../db';
import { EVENTOS_DA_GRADE, nomeDoEvento } from './eventosGrade';
import { donosMarcados, estadosDoGuia, passosDoDono, pendenciasDoDono, progresso } from './passoFeito';
import { FamiliaDocumento, familiaDoDocumento } from './familiaDocumento';
import { semAcento } from './buscaGuias';
import { ehDeSaude } from './saude';
import { situacaoValidade, validadeNaFrase } from './validadeDocumento';

// A aba Acervo e a linha do tempo da Central (17/12/2026, direção 2 do painel
// https://claude.ai/artifact/SQqsH55U4KXktdbyivwhQ8, escolhida por ela: "Direção
// 2"). Só conta e texto; as telas desenham.

// Desenho de cada guia (DESIGN.md seção 8). Os 6 da grade do + usam o desenho de lá; os
// outros, o do tema, o mesmo da lista do site; o que sobra fica com o documento.
const DA_GRADE = new Map(EVENTOS_DA_GRADE.map((e) => [e.guiaId, e.desenho]));

export function desenhoDoGuia(guiaId: string | null | undefined): NomeDesenho {
  if (!guiaId) return 'documento';
  return DA_GRADE.get(guiaId) ?? ICONES_TEMA[TEMA_DO_GUIA[guiaId]] ?? 'documento';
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

// A linha de apoio da pasta de documentos (31/12/2026, parte 154). O que venceu ou vence
// em 30 dias vem na frente, com a data, pra a pasta fechada não esconder prazo: "CNH vence
// em 21 dias, Documento do carro". Com um documento só, ele e a validade. Recebe a lista já
// na ordem do que vence primeiro. A sigla entre parênteses do nome ("(CRLV)") não entra: ela
// caía sozinha na segunda linha.
export function resumoDaPasta(
  guardados: { nome: string; validade?: string | null; donoId?: string | null }[],
  hoje: Date = new Date(),
  // Validade de quem morreu não é aviso (logic/pessoas.ts, ehDeFalecido).
  semAviso: (d: { donoId?: string | null }) => boolean = () => false
): string {
  const documentos = guardados.map((d) => ({ ...d, nome: d.nome.replace(/\s*\([^()]*\)$/, '') || d.nome }));
  const dito = (d: (typeof documentos)[number]) => (semAviso(d) ? null : situacaoValidade(d.validade, hoje));
  if (documentos.length === 1) {
    const [d] = documentos;
    return dito(d) ? `${d.nome}, ${validadeNaFrase(d.validade, hoje)}` : d.nome;
  }
  const pressa = documentos.find((d) => ['atencao', 'vencido'].includes(dito(d)?.tom ?? ''));
  if (!pressa) return nomesDaFamilia(documentos.map((d) => d.nome));
  const outros = documentos.filter((d) => d !== pressa);
  const primeiro = `${pressa.nome} ${validadeNaFrase(pressa.validade, hoje)}`;
  return outros.length === 1 ? `${primeiro}, ${outros[0].nome}` : `${primeiro} e mais ${outros.length}`;
}

// O desenho de cada tipo de documento, na capa dele (parte 154). Tipo que não está aqui,
// inclusive "Outro", fica com o documento.
const DESENHO_DO_TIPO: Record<string, NomeDesenho> = {
  'RG ou CIN': 'identidade',
  CPF: 'identidade',
  CNH: 'volante',
  Passaporte: 'passaporte',
  'Título de eleitor': 'urna',
  'Certidão de nascimento': 'carimbo',
  'Certidão de casamento': 'aliancas',
  'Carteira de trabalho': 'maleta',
  'Documento do carro (CRLV)': 'carro',
  'Comprovante de residência': 'casa',
  Contrato: 'acordo',
  'Carteirinha do plano de saúde': 'estetoscopio',
  'Cartão do SUS': 'estetoscopio',
  'Carteira de vacinação': 'estetoscopio',
  'Documento da escola': 'diploma',
  'RG Animal': 'identidade',
  'Atestado de saúde animal': 'estetoscopio',
  'Certificado Veterinário Internacional (CVI)': 'carimbo',
  'Passaporte de cão ou gato': 'passaporte',
  'Comprovante do microchip': 'lupa',
  'Comprovante de castração': 'recibo',
  'Pedigree ou termo de adoção': 'diploma',
  'Receita ou exame do pet': 'estetoscopio',
};

export function desenhoDoTipo(tipo: string | null | undefined): NomeDesenho {
  return (tipo && DESENHO_DO_TIPO[tipo]) || 'documento';
}

// O desenho da pastinha de cada família, na aba Acervo (parte 155).
export const DESENHO_DA_FAMILIA: Record<FamiliaDocumento, NomeDesenho> = {
  identidade: 'identidade',
  transito: 'volante',
  viagem: 'passaporte',
  registro: 'carimbo',
  outros: 'pasta',
};

// O tipo no quadro de escolher (parte 155): sem a sigla entre parênteses, sem o que o desenho
// já diz, e com "de nascimento" descendo inteiro. O nome guardado e o lido em voz alta são os
// de sempre: ele é a chave da família, do desenho e dos documentos essenciais.
export function tipoNoQuadro(tipo: string): string {
  return tipo
    .replace(/\s*\([^()]*\)$/, '')
    .replace('Carteirinha do plano de saúde', 'Carteirinha do plano')
    .replace('Certificado Veterinário Internacional', 'CVI, pra sair do país')
    .replace('Atestado de saúde animal', 'Atestado de saúde')
    .replace('Receita ou exame do pet', 'Receita ou exame')
    .replace('Pedigree ou termo de adoção', 'Pedigree ou adoção')
    .replace(/ (de|do|da) (?=\S+$)/, ' $1\u00a0');
}

// A linha de cima do cartão (parte 155): de quem é. O tipo só entra quando o nome escrito não
// diz qual documento é: "Bia" em cima de "Certidão de nascimento", mas "Bia, certidão de
// nascimento" em cima de "Papel do cartório".
export function apoioDoCartao(nome: string, tipo: string | null | undefined, dono: string): string {
  if (!tipo || tipo === 'Outro') return dono;
  const curto = tipo.replace(/\s*\([^()]*\)$/, '');
  const palavras = (t: string) => semAcento(t).split(/[^a-z0-9]+/).filter((p) => p && !['de', 'do', 'da'].includes(p));
  const doNome = palavras(nome);
  // "RG ou CIN": qualquer um dos dois já diz.
  const jaDiz = curto.split(' ou ').some((t) => palavras(t).every((p) => doNome.includes(p)));
  if (jaDiz) return dono;
  // Sigla fica como é; o resto entra no meio da frase em minúscula.
  return `${dono}, ${/^\p{Lu}{2}/u.test(curto) ? curto : curto[0].toLowerCase() + curto.slice(1)}`;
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
