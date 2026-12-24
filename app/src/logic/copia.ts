// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Cópia de segurança em um arquivo só (29/11/2026). Serve pra três coisas:
// guardar uma cópia fora do aparelho, porque o navegador pode apagar os
// dados do web app; trocar de celular sem sync; e passar do web app pro app
// de loja. Leva as pessoas e os pets, os prazos e os documentos com a foto ou o PDF. A ficha de
// emergência fica de fora de propósito ("nunca sai deste aparelho",
// DECISOES.md 05/10/2026), mesmo sendo a própria pessoa exportando.
//
// Desde 24/12/2026 (parte 131) o arquivo é uma página que abre sem o Acervo
// (paginaDaCopia.ts e leituraDaCopia.ts); a cópia em .json de antes continua entrando.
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
import { aplicarRegistroDaCopia, buscarRegistro, listarPrazosDeSaude, listarSaude } from '../db/saude';
import { base64ParaBytes, bytesParaBase64 } from './base64';
import { abrirCopia, FonteDaCopia, fonteDeTexto } from './leituraDaCopia';
import { doseDaProxima, ehDeSaude, type RegistroSaude } from './saude';

export const FORMATO_COPIA = 'acervo-copia';
// Versão 3 (01/12/2026): leva também os passos feitos sem prazo do guia
// (tabela passos_feitos). Versão 4 (24/12/2026): leva as pessoas e os pets, com
// a foto e a data de falecimento, e de quem é cada documento e cada prazo. Lê as
// versões 1, 2 e 3.
export const VERSAO_COPIA = 4;
// A cópia da saúde (24/12/2026, parte 133) é outro arquivo: a comum abre em qualquer navegador sem senha, e vai pra
// parente, contador e nuvem. Um Acervo de antes não conhece a versão 5 e recusa, em vez de importar sem a saúde e
// ficar calado.
export const VERSAO_COPIA_DA_SAUDE = 5;

export interface ArquivoNaCopia {
  id: string;
  nome: string;
  mime: string;
  // Em bytes, desde 24/12/2026: a importação confere que o arquivo chegou inteiro.
  tamanho?: number;
  // O dia em que o PDF da carteira de vacinação foi baixado.
  baixadoEm?: string | null;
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
  // Só na cópia da saúde.
  saude?: RegistroSaude[];
}

async function arquivoNaCopia(id: string, semBytes: boolean): Promise<ArquivoNaCopia | null> {
  const lido = await lerArquivo(id);
  return lido
    ? { id, nome: lido.nome, mime: lido.mime, tamanho: lido.bytes.length, base64: semBytes ? '' : bytesParaBase64(lido.bytes) }
    : null;
}

export async function lerBase64(id: string): Promise<string> {
  const lido = await lerArquivo(id);
  if (!lido) throw new Error('Uma foto ou um PDF não abriu. Tente de novo.');
  return bytesParaBase64(lido.bytes);
}

// A cópia inteira ou, com `soDe`, a de uma pessoa só: o perfil dela, os
// documentos, os prazos e os passos dela, no mesmo formato, que volta pelo mesmo
// "Importar uma cópia". Com `semBytes`, as fotos e os PDFs ficam no banco e quem
// escreve o arquivo lê um de cada vez (exportarDados.ts).
export async function montarCopia(
  agora: Date = new Date(),
  soDe?: string,
  { semBytes = false }: { semBytes?: boolean } = {}
): Promise<Copia> {
  const pessoas: PessoaNaCopia[] = [];
  for (const { fotoId, ...p } of await listarPessoas()) {
    if (soDe && p.id !== soDe) continue;
    pessoas.push({ ...p, foto: fotoId ? await arquivoNaCopia(fotoId, semBytes) : null });
  }
  const documentos: DocumentoNaCopia[] = [];
  for (const d of await listarDocumentos()) {
    if (soDe && d.donoId !== soDe) continue;
    const arquivos: ArquivoNaCopia[] = [];
    for (const a of d.arquivos) {
      const lido = semBytes
        ? { id: a.id, nome: a.nome, mime: a.mime, tamanho: a.tamanho, base64: '' }
        : await arquivoNaCopia(a.id, false);
      if (lido) arquivos.push(a.baixadoEm ? { ...lido, baixadoEm: a.baixadoEm } : lido);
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

// Os registros de saúde da família inteira, arquivado incluído, com as pessoas deles e o aviso de cada próxima dose. As
// fotos e os PDFs da carteira vão na cópia comum, com os documentos.
export async function montarCopiaDaSaude(agora: Date = new Date(), { semBytes = false }: { semBytes?: boolean } = {}): Promise<Copia> {
  const saude = await listarSaude(undefined, { comArquivados: true });
  const donos = new Set(saude.map((r) => r.pessoaId));
  const pessoas: PessoaNaCopia[] = [];
  for (const { fotoId, ...p } of await listarPessoas()) {
    if (donos.has(p.id)) pessoas.push({ ...p, foto: fotoId ? await arquivoNaCopia(fotoId, semBytes) : null });
  }
  return {
    formato: FORMATO_COPIA,
    versao: VERSAO_COPIA_DA_SAUDE,
    exportadoEm: agora.toISOString(),
    pessoas,
    pendencias: await listarPrazosDeSaude(),
    documentos: [],
    passosFeitos: [],
    saude,
  };
}

export interface ResultadoImportacao {
  pessoas: number;
  pendencias: number;
  documentos: number;
  passosFeitos: number;
  saude: number;
  // Era a cópia da saúde.
  daSaude: boolean;
}

// O aviso da próxima dose só entra se a dose que ficou aqui ainda tem essa data: o registro deste aparelho pode ser mais
// novo que o da cópia.
async function avisoAindaVale(p: PendenciaRow): Promise<boolean> {
  const dose = await buscarRegistro(doseDaProxima(p.id) ?? '');
  if (!dose?.proxima || dose.arquivadoEm) return false;
  return Math.abs(new Date(`${dose.proxima}T00:00:00`).getTime() - new Date(p.data_vencimento).getTime()) < 86_400_000;
}

// Aceita a página, a cópia em .json e a primeira de todas (só pendências, de
// antes de 29/11/2026). Nada é apagado: o que já está no aparelho e é mais novo
// que a cópia fica. Arquivo cortado para aqui, antes de gravar qualquer coisa.
export async function aplicarCopia(entrada: string | FonteDaCopia): Promise<ResultadoImportacao> {
  const lida = await abrirCopia(typeof entrada === 'string' ? fonteDeTexto(entrada) : entrada);
  const dados = lida.dados as (Partial<Copia> & { pendencias?: unknown; documentos?: unknown }) | null;
  const comBytes = async (a: ArquivoNaCopia) => ({
    id: a.id,
    nome: a.nome,
    mime: a.mime,
    baixadoEm: a.baixadoEm ?? null,
    bytes: base64ParaBytes(await lida.base64De(a)),
  });
  if (!dados || !Array.isArray(dados.pendencias)) {
    throw new Error('Esse arquivo não é uma cópia do Acervo.');
  }
  if (dados.formato != null && dados.formato !== FORMATO_COPIA) {
    throw new Error('Esse arquivo não é uma cópia do Acervo.');
  }
  if ((dados.versao ?? 1) > VERSAO_COPIA_DA_SAUDE) {
    throw new Error('Essa cópia veio de uma versão mais nova do Acervo. Atualize o app e tente de novo.');
  }
  // As pessoas primeiro: documento e prazo dizem de quem são.
  let pessoas = 0;
  for (const p of (Array.isArray(dados.pessoas) ? dados.pessoas : []) as PessoaNaCopia[]) {
    if (!p?.id || !p.nome || !p.atualizado_em) continue;
    if (await aplicarPessoaDaCopia(p, p.foto ? await comBytes(p.foto) : null)) pessoas++;
  }
  // Documentos antes das pendências: a pendência de validade aponta pro
  // documento (origem_no_id) e precisa achá-lo já gravado.
  let documentos = 0;
  for (const d of (Array.isArray(dados.documentos) ? dados.documentos : []) as DocumentoNaCopia[]) {
    const arquivos = [];
    for (const a of d.arquivos ?? []) arquivos.push(await comBytes(a));
    if (await aplicarDocumentoDaCopia(d, arquivos)) documentos++;
  }
  // Os registros de saúde antes dos avisos deles.
  let saude = 0;
  for (const r of (Array.isArray(dados.saude) ? dados.saude : []) as RegistroSaude[]) {
    if (await aplicarRegistroDaCopia(r)) saude++;
  }
  let pendencias = 0;
  for (const p of dados.pendencias as PendenciaRow[]) {
    if (!p?.id || !p.titulo || !p.data_vencimento || !p.atualizado_em) continue;
    if (ehDeSaude(p) && !(await avisoAindaVale(p))) continue;
    await aplicarPendenciaDoSync(p);
    pendencias++;
  }
  // Passos feitos sem prazo: só a cópia versão 3 traz.
  let passosFeitos = 0;
  for (const r of (Array.isArray(dados.passosFeitos) ? dados.passosFeitos : []) as PassoFeitoRow[]) {
    if (await aplicarPassoFeitoDeFora(r)) passosFeitos++;
  }
  return { pessoas, pendencias, documentos, passosFeitos, saude, daSaude: Array.isArray(dados.saude) };
}
