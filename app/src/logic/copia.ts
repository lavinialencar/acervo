// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Cópia de segurança em um arquivo só (29/11/2026). Serve pra três coisas:
// guardar uma cópia fora do aparelho, porque o navegador pode apagar os
// dados do web app; trocar de celular sem sync; e passar do web app pro app
// de loja. Leva pendências e documentos com a foto ou o PDF. A ficha de
// emergência fica de fora de propósito ("nunca sai deste aparelho",
// DECISOES.md 05/10/2026), mesmo sendo a própria pessoa exportando.
import { aplicarPendenciaDoSync, listarPendenciasParaSync, PendenciaRow } from '../db';
import { aplicarDocumentoDaCopia, lerArquivo, listarDocumentos } from '../db/documentos';
import { base64ParaBytes, bytesParaBase64 } from './base64';

export const FORMATO_COPIA = 'acervo-copia';
export const VERSAO_COPIA = 2;

export interface ArquivoNaCopia {
  id: string;
  nome: string;
  mime: string;
  base64: string;
}

export interface DocumentoNaCopia {
  id: string;
  nome: string;
  tipoDocumento: string;
  validade: string | null;
  observacao: string | null;
  criado_em: string;
  atualizado_em: string;
  arquivos: ArquivoNaCopia[];
}

export interface Copia {
  formato: typeof FORMATO_COPIA;
  versao: number;
  exportadoEm: string;
  pendencias: PendenciaRow[];
  documentos: DocumentoNaCopia[];
}

export async function montarCopia(agora: Date = new Date()): Promise<Copia> {
  const documentos: DocumentoNaCopia[] = [];
  for (const d of await listarDocumentos()) {
    const arquivos: ArquivoNaCopia[] = [];
    for (const a of d.arquivos) {
      const lido = await lerArquivo(a.id);
      if (lido) arquivos.push({ id: a.id, nome: lido.nome, mime: lido.mime, base64: bytesParaBase64(lido.bytes) });
    }
    documentos.push({
      id: d.id,
      nome: d.nome,
      tipoDocumento: d.tipoDocumento,
      validade: d.validade ?? null,
      observacao: d.observacao ?? null,
      criado_em: d.criado_em,
      atualizado_em: d.atualizado_em,
      arquivos,
    });
  }
  return {
    formato: FORMATO_COPIA,
    versao: VERSAO_COPIA,
    exportadoEm: agora.toISOString(),
    pendencias: await listarPendenciasParaSync(),
    documentos,
  };
}

export interface ResultadoImportacao {
  pendencias: number;
  documentos: number;
}

// Aceita a cópia atual e a antiga (só pendências, de antes de 29/11/2026).
// Nada é apagado: o que já está no aparelho e é mais novo que a cópia fica.
export async function aplicarCopia(texto: string): Promise<ResultadoImportacao> {
  let dados: Partial<Copia> & { pendencias?: unknown; documentos?: unknown };
  try {
    dados = JSON.parse(texto);
  } catch {
    throw new Error('Esse arquivo não é uma cópia do Acervo.');
  }
  if (!dados || !Array.isArray(dados.pendencias)) {
    throw new Error('Esse arquivo não é uma cópia do Acervo.');
  }
  if (dados.formato != null && dados.formato !== FORMATO_COPIA) {
    throw new Error('Esse arquivo não é uma cópia do Acervo.');
  }
  if ((dados.versao ?? 1) > VERSAO_COPIA) {
    throw new Error('Essa cópia veio de uma versão mais nova do Acervo. Atualize o app e tente de novo.');
  }
  // Documentos antes das pendências: a pendência de validade aponta pro
  // documento (origem_no_id) e precisa achá-lo já gravado.
  let documentos = 0;
  for (const d of (Array.isArray(dados.documentos) ? dados.documentos : []) as DocumentoNaCopia[]) {
    const gravou = await aplicarDocumentoDaCopia(
      d,
      (d.arquivos ?? []).map((a) => ({ id: a.id, nome: a.nome, mime: a.mime, bytes: base64ParaBytes(a.base64) }))
    );
    if (gravou) documentos++;
  }
  let pendencias = 0;
  for (const p of dados.pendencias as PendenciaRow[]) {
    if (!p?.id || !p.titulo || !p.data_vencimento || !p.atualizado_em) continue;
    await aplicarPendenciaDoSync(p);
    pendencias++;
  }
  return { pendencias, documentos };
}
