// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Área Documentos (29/11/2026, pedido dela: "Sim, os dois", avisos e
// Documentos antes da loja). Estava no recorte aprovado da v0.1
// (docs/pesquisa/hub-vida-adulta-v1.md) e a ficha de loja já promete
// "guarda sua papelada".
//
// Desenho:
// - O documento é um nó do grafo (`nos`, tipo 'documento'), como decidido em
//   05/10/2026. Nome, tipo, validade e observação ficam em `dados` (JSON).
// - A foto ou o PDF fica na tabela `arquivos`, dentro do próprio banco: o
//   mesmo caminho no app de loja e no web app, e "Apagar todos os dados"
//   leva junto. Nunca sincroniza.
// - Validade anotada vira pendência na Central (id `doc:<id>:validade`), com
//   aviso 30 dias antes, 7 dias antes e no dia (app/src/avisos). Tirar a
//   validade apaga a pendência; trocar o nome atualiza o título.
import { ehAntigo, nomeDeAntigo } from '../logic/carteira';
import * as Crypto from 'expo-crypto';
import { getDb } from './index';
import { ordenarPorVencimento } from '../logic/validadeDocumento';

export const TIPOS_DOCUMENTO = [
  'RG ou CIN',
  'CPF',
  'CNH',
  'Passaporte',
  'Título de eleitor',
  'Certidão de nascimento',
  'Certidão de casamento',
  'Carteira de trabalho',
  'Documento do carro (CRLV)',
  'Comprovante de residência',
  'Apólice de seguro',
  'Contrato',
  // Os 4 abaixo entraram em 23/12/2026 (arquivo da vida, partes 113, 114 e
  // 119): a carteirinha abre sem internet na recepção, e o RG Animal é o do
  // SinPatinhas, com o QR dele.
  'Carteirinha do plano de saúde',
  'Cartão do SUS',
  'Carteira de vacinação',
  'RG Animal',
  // A declaração de matrícula, o histórico ou o boletim (24/12/2026, o lugar da
  // escola no perfil do filho, parte 119).
  'Documento da escola',
  // Os do bicho (01/01/2027, parte 160). Só aparecem pra quem tem pet: ver
  // logic/tiposDeDocumento.ts.
  'Atestado de saúde animal',
  'Certificado Veterinário Internacional (CVI)',
  'Passaporte de cão ou gato',
  'Comprovante do microchip',
  'Comprovante de castração',
  'Pedigree ou termo de adoção',
  'Receita ou exame do pet',
  'Outro',
] as const;

export const MIMES_ACEITOS = ['image/jpeg', 'image/png', 'image/heic', 'image/webp', 'application/pdf'];
export const TAMANHO_MAXIMO_BYTES = 15 * 1024 * 1024;

export interface DadosDocumento {
  nome: string;
  tipoDocumento: string;
  validade?: string | null; // AAAA-MM-DD
  observacao?: string | null;
  // O número da carteirinha, do cartão ou do RG, pra ler e copiar no balcão.
  numero?: string | null;
  // De quem é (db/pessoas.ts). Nulo é "Da família".
  donoId?: string | null;
}

// O objeto que vai pro banco, campo a campo. Um lugar só: campo novo que
// faltasse aqui se perderia ao editar ou ao importar a cópia.
function dadosPraGravar(d: DadosDocumento): DadosDocumento {
  return {
    nome: d.nome.trim(),
    tipoDocumento: d.tipoDocumento,
    validade: d.validade || null,
    observacao: d.observacao?.trim() || null,
    numero: d.numero?.trim() || null,
    donoId: d.donoId || null,
  };
}

export interface ArquivoInfo {
  id: string;
  nome: string;
  mime: string;
  tamanho: number;
  // AAAA-MM-DD, só no PDF da carteira de vacinação.
  baixadoEm?: string | null;
}

export interface Documento extends DadosDocumento {
  id: string;
  criado_em: string;
  atualizado_em: string;
  arquivos: ArquivoInfo[];
}

export function idPendenciaDeValidade(documentoId: string): string {
  return `doc:${documentoId}:validade`;
}

function validarDados(d: DadosDocumento): void {
  if (!d.nome || !d.nome.trim()) throw new Error('Dê um nome pro documento.');
  if (d.validade != null && d.validade !== '') {
    const ok = /^\d{4}-\d{2}-\d{2}$/.test(d.validade) && !Number.isNaN(new Date(d.validade + 'T00:00:00').getTime());
    if (!ok) throw new Error('Data de validade inválida. Escolha pelo calendário.');
  }
}

async function sincronizarPendenciaDeValidade(id: string, d: DadosDocumento, agora: string): Promise<void> {
  const db = await getDb();
  const idPendencia = idPendenciaDeValidade(id);
  if (!d.validade) {
    await db.runAsync('DELETE FROM pendencias WHERE id = ?', [idPendencia]);
    return;
  }
  // Meia-noite local do dia da validade, igual marcarEvento faz com prazo de guia.
  const vencimento = new Date(d.validade + 'T00:00:00').toISOString();
  const existente = await db.getFirstAsync<{ data_vencimento: string; concluida_em: string | null; criado_em: string }>(
    'SELECT data_vencimento, concluida_em, criado_em FROM pendencias WHERE id = ?',
    [idPendencia]
  );
  // Validade nova (documento renovado) reabre a pendência; mesma validade
  // mantém o "concluída" de quem já resolveu.
  const concluida = existente && existente.data_vencimento === vencimento ? existente.concluida_em : null;
  await db.runAsync(
    `INSERT OR REPLACE INTO pendencias (id, titulo, descricao, data_vencimento, tipo_prazo, origem_no_id, origem_guia_id, pessoa_id, concluida_em, criado_em, atualizado_em)
     VALUES (?, ?, ?, ?, 'regulamento', ?, NULL, ?, ?, ?, ?)`,
    [
      idPendencia,
      `Vence: ${d.nome.trim()}`,
      'Data de validade que você anotou neste documento.',
      vencimento,
      id,
      d.donoId ?? null,
      concluida,
      existente?.criado_em ?? agora,
      agora,
    ]
  );
}

export async function salvarDocumento(d: DadosDocumento & { id?: string }): Promise<string> {
  validarDados(d);
  const db = await getDb();
  const agora = new Date().toISOString();
  const id = d.id ?? Crypto.randomUUID();
  const dados = dadosPraGravar(d);
  const existente = await db.getFirstAsync<{ criado_em: string }>(
    "SELECT criado_em FROM nos WHERE id = ? AND tipo = 'documento'",
    [id]
  );
  await db.runAsync(
    `INSERT OR REPLACE INTO nos (id, tipo, dados, criado_em, atualizado_em) VALUES (?, 'documento', ?, ?, ?)`,
    [id, JSON.stringify(dados), existente?.criado_em ?? agora, agora]
  );
  await sincronizarPendenciaDeValidade(id, dados, agora);
  return id;
}

async function arquivosDe(documentoId: string): Promise<ArquivoInfo[]> {
  const db = await getDb();
  const todos = await db.getAllAsync<ArquivoInfo>(
    'SELECT id, nome, mime, tamanho, baixado_em AS baixadoEm FROM arquivos WHERE no_id = ? ORDER BY criado_em ASC',
    [documentoId]
  );
  // O de antes da renovação vem depois do novo.
  return [...todos.filter((a) => !ehAntigo(a)), ...todos.filter(ehAntigo)];
}

interface NoRow {
  id: string;
  dados: string;
  criado_em: string;
  atualizado_em: string;
}

async function montar(row: NoRow): Promise<Documento> {
  const dados = JSON.parse(row.dados) as DadosDocumento;
  return { ...dados, id: row.id, criado_em: row.criado_em, atualizado_em: row.atualizado_em, arquivos: await arquivosDe(row.id) };
}

export async function listarDocumentos(): Promise<Documento[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<NoRow>("SELECT id, dados, criado_em, atualizado_em FROM nos WHERE tipo = 'documento'");
  const docs = await Promise.all(rows.map(montar));
  return ordenarPorVencimento(docs);
}

export async function buscarDocumento(id: string): Promise<Documento | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<NoRow>(
    "SELECT id, dados, criado_em, atualizado_em FROM nos WHERE id = ? AND tipo = 'documento'",
    [id]
  );
  return row ? montar(row) : null;
}

export async function anexarArquivo(
  documentoId: string,
  arquivo: { nome: string; mime: string; bytes: Uint8Array; baixadoEm?: string | null }
): Promise<string> {
  if (!MIMES_ACEITOS.includes(arquivo.mime)) {
    throw new Error('Esse tipo de arquivo não entra. Use foto (JPG, PNG, HEIC) ou PDF.');
  }
  if (arquivo.bytes.length > TAMANHO_MAXIMO_BYTES) {
    throw new Error('Arquivo grande demais (máximo de 15 MB). Tente uma foto com menos resolução.');
  }
  const db = await getDb();
  const doc = await db.getFirstAsync<{ id: string }>("SELECT id FROM nos WHERE id = ? AND tipo = 'documento'", [documentoId]);
  if (!doc) throw new Error('Documento não encontrado.');
  const id = Crypto.randomUUID();
  await db.runAsync(
    'INSERT INTO arquivos (id, no_id, nome, mime, tamanho, conteudo, criado_em, baixado_em) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [id, documentoId, arquivo.nome, arquivo.mime, arquivo.bytes.length, arquivo.bytes, new Date().toISOString(), arquivo.baixadoEm ?? null]
  );
  return id;
}

export async function lerArquivo(arquivoId: string): Promise<{ nome: string; mime: string; bytes: Uint8Array } | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ nome: string; mime: string; conteudo: Uint8Array }>(
    'SELECT nome, mime, conteudo FROM arquivos WHERE id = ?',
    [arquivoId]
  );
  return row ? { nome: row.nome, mime: row.mime, bytes: new Uint8Array(row.conteudo) } : null;
}

export async function removerArquivo(arquivoId: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM arquivos WHERE id = ?', [arquivoId]);
}

// Documento renovado com foto nova: a de antes sai, ou fica com outro nome, no fim da lista (parte 170). Chamar depois de
// anexar a nova: se o anexo falhar, a de antes continua como estava.
export async function aposentarArquivos(arquivos: ArquivoInfo[], oQueFazer: 'guardar' | 'tirar'): Promise<void> {
  const db = await getDb();
  for (const [i, a] of arquivos.entries()) {
    if (oQueFazer === 'tirar') await removerArquivo(a.id);
    else await db.runAsync('UPDATE arquivos SET nome = ? WHERE id = ?', [nomeDeAntigo(a.nome, i + 1), a.id]);
  }
}

export async function apagarDocumento(id: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM arquivos WHERE no_id = ?', [id]);
  await db.runAsync('DELETE FROM pendencias WHERE id = ?', [idPendenciaDeValidade(id)]);
  await db.runAsync("DELETE FROM nos WHERE id = ? AND tipo = 'documento'", [id]);
}

// ---- A carteira de vacinação do perfil (DECISOES parte 135) ----

export const TIPO_CARTEIRA = 'Carteira de vacinação';

export const carteirasDe = (documentos: Documento[], pessoaId: string): Documento[] =>
  documentos.filter((d) => d.tipoDocumento === TIPO_CARTEIRA && d.donoId === pessoaId);

// Guarda a foto ou o PDF na carteira do perfil, que é o documento essencial dele;
// sem carteira ainda, ela nasce aqui. Entram todos ou nenhum.
export async function guardarNaCarteira(
  pessoaId: string,
  arquivos: { nome: string; mime: string; bytes: Uint8Array; baixadoEm?: string | null }[]
): Promise<string[]> {
  const [carteira] = carteirasDe(await listarDocumentos(), pessoaId);
  const id = await salvarDocumento(carteira ?? { nome: TIPO_CARTEIRA, tipoDocumento: TIPO_CARTEIRA, donoId: pessoaId });
  const ids: string[] = [];
  try {
    for (const a of arquivos) ids.push(await anexarArquivo(id, a));
    return ids;
  } catch (e) {
    if (!carteira) await apagarDocumento(id);
    else for (const arquivo of ids) await removerArquivo(arquivo);
    throw e;
  }
}

// O dia em que o PDF foi baixado. O documento conta como mexido, pra data ir
// junto na próxima cópia.
export async function anotarBaixadoEm(documentoId: string, arquivoId: string, dia: string | null): Promise<void> {
  const db = await getDb();
  await db.runAsync('UPDATE arquivos SET baixado_em = ? WHERE id = ?', [dia, arquivoId]);
  const doc = await buscarDocumento(documentoId);
  if (doc) await salvarDocumento(doc);
}

// Importar vários de uma vez (24/12/2026, DECISOES parte 132). Cada arquivo é lido na vez dele, porque 20 fotos juntas
// não cabem na memória do navegador do celular. Se um falhar no meio, os que já entraram saem: ou o lote inteiro fica
// guardado, ou nada. Devolve os ids, pro "Desfazer".
export async function guardarVarios(
  lote: { dados: DadosDocumento; arquivos: { nome: string; mime: string; ler: () => Promise<Uint8Array> }[] }[],
  aoGuardar?: (feitos: number) => void
): Promise<string[]> {
  const ids: string[] = [];
  try {
    for (const { dados, arquivos } of lote) {
      aoGuardar?.(ids.length);
      const id = await salvarDocumento(dados);
      ids.push(id);
      for (const a of arquivos) await anexarArquivo(id, { nome: a.nome, mime: a.mime, bytes: await a.ler() });
    }
    return ids;
  } catch (e) {
    await apagarVarios(ids);
    throw e;
  }
}

export async function apagarVarios(ids: string[]): Promise<void> {
  for (const id of ids) await apagarDocumento(id);
}

// O nome do documento que já guarda este mesmo arquivo, byte a byte; nulo se nenhum. O tamanho corta quase todos antes
// de ler o conteúdo.
export async function documentoComArquivoIgual(bytes: Uint8Array): Promise<string | null> {
  const db = await getDb();
  const mesmos = await db.getAllAsync<{ id: string; no_id: string }>('SELECT id, no_id FROM arquivos WHERE tamanho = ?', [bytes.length]);
  for (const { id, no_id } of mesmos) {
    const guardado = await lerArquivo(id);
    if (!guardado || guardado.bytes.some((b, i) => b !== bytes[i])) continue;
    const doc = await buscarDocumento(no_id);
    if (doc) return doc.nome;
  }
  return null;
}

// Cópia de segurança (Ajustes > Exportar / Importar, 29/11/2026): grava um
// documento vindo de uma cópia, com o mesmo id e as mesmas datas. Só
// sobrescreve se a cópia for mais nova (mesma regra do sync); os arquivos do
// documento são trocados pelos da cópia.
export async function aplicarDocumentoDaCopia(
  doc: DadosDocumento & { id: string; criado_em: string; atualizado_em: string },
  arquivos: { id: string; nome: string; mime: string; bytes: Uint8Array; baixadoEm?: string | null }[]
): Promise<boolean> {
  validarDados(doc);
  const db = await getDb();
  const local = await db.getFirstAsync<{ atualizado_em: string }>(
    "SELECT atualizado_em FROM nos WHERE id = ? AND tipo = 'documento'",
    [doc.id]
  );
  if (local && local.atualizado_em >= doc.atualizado_em) return false;
  const dados = dadosPraGravar(doc);
  await db.runAsync(
    `INSERT OR REPLACE INTO nos (id, tipo, dados, criado_em, atualizado_em) VALUES (?, 'documento', ?, ?, ?)`,
    [doc.id, JSON.stringify(dados), doc.criado_em, doc.atualizado_em]
  );
  await db.runAsync('DELETE FROM arquivos WHERE no_id = ?', [doc.id]);
  for (const a of arquivos) {
    await db.runAsync(
      'INSERT OR REPLACE INTO arquivos (id, no_id, nome, mime, tamanho, conteudo, criado_em, baixado_em) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [a.id, doc.id, a.nome, a.mime, a.bytes.length, a.bytes, doc.atualizado_em, a.baixadoEm ?? null]
    );
  }
  return true;
}
