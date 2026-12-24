// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Cópia de segurança em um arquivo só (29/11/2026). Serve pra três coisas:
// guardar uma cópia fora do aparelho, porque o navegador pode apagar os
// dados do web app; trocar de celular sem sync; e passar do web app pro app
// de loja. Leva as pessoas e os pets, os prazos e os documentos com a foto ou o PDF. A ficha de
// emergência fica de fora de propósito ("nunca sai deste aparelho",
// DECISOES.md 05/10/2026), mesmo sendo a própria pessoa exportando.
import {
  aplicarPassoFeitoDeFora,
  aplicarPendenciaDoSync,
  listarPassosFeitos,
  listarPendenciasParaSync,
  PassoFeitoRow,
  PendenciaRow,
} from '../db';
import { aplicarDocumentoDaCopia, lerArquivo, listarDocumentos } from '../db/documentos';
import { aplicarPessoaDaCopia, DadosPessoa, listarPessoas } from '../db/pessoas';
import { base64ParaBytes, bytesParaBase64 } from './base64';

export const FORMATO_COPIA = 'acervo-copia';
// Versão 3 (01/12/2026): leva também os passos feitos sem prazo do guia
// (tabela passos_feitos). Versão 4 (24/12/2026): leva as pessoas e os pets, com
// a foto e a data de falecimento, e de quem é cada documento e cada prazo. Lê as
// versões 1, 2 e 3.
export const VERSAO_COPIA = 4;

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
  numero?: string | null;
  donoId?: string | null;
  criado_em: string;
  atualizado_em: string;
  arquivos: ArquivoNaCopia[];
}

export interface PessoaNaCopia extends DadosPessoa {
  id: string;
  criado_em: string;
  atualizado_em: string;
  foto: ArquivoNaCopia | null;
}

export interface Copia {
  formato: typeof FORMATO_COPIA;
  versao: number;
  exportadoEm: string;
  pessoas: PessoaNaCopia[];
  pendencias: PendenciaRow[];
  documentos: DocumentoNaCopia[];
  passosFeitos: PassoFeitoRow[];
}

async function arquivoNaCopia(id: string): Promise<ArquivoNaCopia | null> {
  const lido = await lerArquivo(id);
  return lido ? { id, nome: lido.nome, mime: lido.mime, base64: bytesParaBase64(lido.bytes) } : null;
}

// A cópia inteira ou, com `soDe`, a de uma pessoa só: o perfil dela, os
// documentos, os prazos e os passos dela, no mesmo formato, que volta pelo mesmo
// "Importar uma cópia".
export async function montarCopia(agora: Date = new Date(), soDe?: string): Promise<Copia> {
  const pessoas: PessoaNaCopia[] = [];
  for (const { fotoId, ...p } of await listarPessoas()) {
    if (soDe && p.id !== soDe) continue;
    pessoas.push({ ...p, foto: fotoId ? await arquivoNaCopia(fotoId) : null });
  }
  const documentos: DocumentoNaCopia[] = [];
  for (const d of await listarDocumentos()) {
    if (soDe && d.donoId !== soDe) continue;
    const arquivos: ArquivoNaCopia[] = [];
    for (const a of d.arquivos) {
      const lido = await arquivoNaCopia(a.id);
      if (lido) arquivos.push(lido);
    }
    documentos.push({
      id: d.id,
      nome: d.nome,
      tipoDocumento: d.tipoDocumento,
      validade: d.validade ?? null,
      observacao: d.observacao ?? null,
      numero: d.numero ?? null,
      donoId: d.donoId ?? null,
      criado_em: d.criado_em,
      atualizado_em: d.atualizado_em,
      arquivos,
    });
  }
  const dela = (l: { pessoa_id?: string | null }) => !soDe || l.pessoa_id === soDe;
  return {
    formato: FORMATO_COPIA,
    versao: VERSAO_COPIA,
    exportadoEm: agora.toISOString(),
    pessoas,
    pendencias: (await listarPendenciasParaSync()).filter(dela),
    documentos,
    passosFeitos: (await listarPassosFeitos(undefined, { incluirDeFalecidos: true })).filter(dela),
  };
}

export interface ResultadoImportacao {
  pessoas: number;
  pendencias: number;
  documentos: number;
  passosFeitos: number;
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
  // As pessoas primeiro: documento e prazo dizem de quem são.
  let pessoas = 0;
  for (const p of (Array.isArray(dados.pessoas) ? dados.pessoas : []) as PessoaNaCopia[]) {
    if (!p?.id || !p.nome || !p.atualizado_em) continue;
    const foto = p.foto ? { id: p.foto.id, nome: p.foto.nome, mime: p.foto.mime, bytes: base64ParaBytes(p.foto.base64) } : null;
    if (await aplicarPessoaDaCopia(p, foto)) pessoas++;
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
  // Passos feitos sem prazo: só a cópia versão 3 traz.
  let passosFeitos = 0;
  for (const r of (Array.isArray(dados.passosFeitos) ? dados.passosFeitos : []) as PassoFeitoRow[]) {
    if (await aplicarPassoFeitoDeFora(r)) passosFeitos++;
  }
  return { pessoas, pendencias, documentos, passosFeitos };
}
