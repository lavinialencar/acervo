// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Pessoas e pets da família (24/12/2026, fase 1A do arquivo da vida).
//
// - Cada um é um nó do grafo (`nos`, tipo 'pessoa'), como desenhado em
//   05/10/2026. Nome, perfil, parentesco livre, espécie, nascimento e
//   falecimento ficam em `dados` (JSON). Nenhum dado de saúde mora aqui.
// - A foto vai na tabela `arquivos`, como a do documento, e a lista leva só o id
//   dela: os bytes são lidos pelo desenho, um por vez.
// - De quem é cada coisa: `donoId` no documento e `pessoa_id` no prazo e no
//   passo feito. Sem dono é "Da família".
// - Cadastrar gente e pet nunca é cobrado nem limitado (parte 114).
import * as Crypto from 'expo-crypto';
import type { Perfil } from '../types/modelo';
import { getDb } from './index';
import { apagarSaudeDe } from './saude';
import { ehUf } from '../logic/campanhas';
import { ordenarPessoas } from '../logic/pessoas';
import { dataBr } from '../logic/validadeDocumento';

export interface DadosPessoa {
  nome: string;
  perfil: Perfil;
  parentesco: string | null;
  especie: string | null;
  nascimento: string | null; // AAAA-MM-DD
  falecimento: string | null; // AAAA-MM-DD
  // Os documentos essenciais que ela marcou "Não tem" (logic/pessoas.ts).
  naoTem: string[];
  // Campanhas de vacinação (logic/campanhas.ts): o estado onde mora, se ela disse, e o aviso desligado.
  uf: string | null;
  semCampanhas: boolean;
}

export interface PessoaGuardada extends DadosPessoa {
  id: string;
  criado_em: string;
  atualizado_em: string;
  fotoId: string | null;
  // Quantos perfis foram criados antes: a cor do rosto sai daqui (logic/cores.ts).
  vez: number;
}

export interface FotoDaPessoa {
  nome: string;
  mime: string;
  bytes: Uint8Array;
}

const PERFIS: Perfil[] = ['titular', 'conjuge', 'filho', 'pai_mae', 'pet', 'outro'];

function dataValida(iso: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) && !Number.isNaN(new Date(iso + 'T00:00:00').getTime());
}

// O objeto inteiro, campo a campo: o que entra no banco é só o que está aqui.
function limpar(d: Partial<DadosPessoa>): DadosPessoa {
  const nome = d.nome?.trim() ?? '';
  if (!nome) throw new Error('Falta o nome.');
  if (!d.perfil || !PERFIS.includes(d.perfil)) throw new Error('Falta dizer quem é.');
  for (const data of [d.nascimento, d.falecimento]) {
    if (data && !dataValida(data)) throw new Error('Data inválida. Confira dia, mês e ano.');
  }
  if (d.nascimento && d.falecimento && d.falecimento < d.nascimento) {
    throw new Error(`Confira a data: ela é antes do nascimento, ${dataBr(d.nascimento)}.`);
  }
  return {
    nome,
    perfil: d.perfil,
    parentesco: d.perfil === 'pet' || d.perfil === 'titular' ? null : d.parentesco?.trim() || null,
    especie: d.perfil === 'pet' ? d.especie?.trim() || null : null,
    nascimento: d.nascimento || null,
    falecimento: d.falecimento || null,
    naoTem: Array.isArray(d.naoTem) ? d.naoTem.filter((x) => typeof x === 'string') : [],
    uf: ehUf(d.uf) ? d.uf : null,
    semCampanhas: d.semCampanhas === true,
  };
}

interface NoRow {
  id: string;
  dados: string;
  criado_em: string;
  atualizado_em: string;
  vez: number;
}

const CAMPOS = `SELECT id, dados, criado_em, atualizado_em,
  (SELECT COUNT(*) FROM nos antes WHERE antes.tipo = 'pessoa' AND antes.criado_em < nos.criado_em) AS vez FROM nos`;

async function fotoDe(id: string): Promise<string | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ id: string }>('SELECT id FROM arquivos WHERE no_id = ? ORDER BY criado_em DESC', [id]);
  return row?.id ?? null;
}

async function montar(row: NoRow): Promise<PessoaGuardada> {
  return {
    ...limpar(JSON.parse(row.dados) as DadosPessoa),
    id: row.id,
    criado_em: row.criado_em,
    atualizado_em: row.atualizado_em,
    fotoId: await fotoDe(row.id),
    vez: row.vez,
  };
}

export async function listarPessoas(): Promise<PessoaGuardada[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<NoRow>(`${CAMPOS} WHERE tipo = 'pessoa'`);
  return ordenarPessoas(await Promise.all(rows.map(montar)));
}

export async function buscarPessoa(id: string): Promise<PessoaGuardada | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<NoRow>(`${CAMPOS} WHERE id = ? AND tipo = 'pessoa'`, [id]);
  return row ? montar(row) : null;
}

async function gravar(id: string, dados: DadosPessoa, criadoEm: string, atualizadoEm: string): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO nos (id, tipo, dados, criado_em, atualizado_em) VALUES (?, 'pessoa', ?, ?, ?)
     ON CONFLICT (id) DO UPDATE SET dados = excluded.dados, atualizado_em = excluded.atualizado_em`,
    [id, JSON.stringify(dados), criadoEm, atualizadoEm]
  );
}

// Só os campos que vieram mudam; o resto fica como estava (editar o nome não
// apaga o falecimento nem o "Não tem").
export async function salvarPessoa(d: Partial<DadosPessoa> & { id?: string }): Promise<string> {
  const { id: idDado, ...campos } = d;
  const existente = idDado ? await buscarPessoa(idDado) : null;
  const dados = limpar({ ...(existente ?? {}), ...campos });
  if (dados.perfil === 'titular') {
    const outro = (await listarPessoas()).find((p) => p.perfil === 'titular' && p.id !== idDado);
    if (outro) throw new Error(`"Eu" já é ${outro.nome}.`);
  }
  const agora = new Date().toISOString();
  const id = idDado ?? Crypto.randomUUID();
  await gravar(id, dados, existente?.criado_em ?? agora, agora);
  return id;
}

export async function trocarFoto(id: string, foto: FotoDaPessoa | null): Promise<void> {
  const pessoa = await buscarPessoa(id);
  if (!pessoa) throw new Error('Perfil não encontrado.');
  const db = await getDb();
  const agora = new Date().toISOString();
  await db.runAsync('DELETE FROM arquivos WHERE no_id = ?', [id]);
  if (foto) {
    await db.runAsync(
      'INSERT INTO arquivos (id, no_id, nome, mime, tamanho, conteudo, criado_em) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [Crypto.randomUUID(), id, foto.nome, foto.mime, foto.bytes.length, foto.bytes, agora]
    );
  }
  await db.runAsync("UPDATE nos SET atualizado_em = ? WHERE id = ? AND tipo = 'pessoa'", [agora, id]);
}

// Data nula tira o registro: os prazos voltam, porque nenhum foi apagado
// (db/index.ts, listarPendencias).
export async function registrarFalecimento(id: string, data: string | null): Promise<void> {
  await salvarPessoa({ id, falecimento: data });
}

export async function marcarNaoTem(id: string, essencialId: string, naoTem: boolean): Promise<void> {
  const pessoa = await buscarPessoa(id);
  if (!pessoa) return;
  const outros = pessoa.naoTem.filter((x) => x !== essencialId);
  await salvarPessoa({ id, naoTem: naoTem ? [...outros, essencialId] : outros });
}

// Apagar o perfil é escolha da pessoa, nunca automático. Os documentos ficam no
// Acervo, sem dono, com o aviso de validade; os prazos dos guias marcados pra
// ela saem junto, porque o id deles leva a pessoa. Vacina, saúde e a ficha de emergência dela também saem:
// "Da família" não tem ficha.
export async function apagarPessoa(id: string): Promise<void> {
  const db = await getDb();
  const agora = new Date().toISOString();
  const docs = await db.getAllAsync<{ id: string; dados: string }>("SELECT id, dados FROM nos WHERE tipo = 'documento'");
  for (const doc of docs) {
    const dados = JSON.parse(doc.dados) as { donoId?: string | null };
    if (dados.donoId !== id) continue;
    await db.runAsync('UPDATE nos SET dados = ?, atualizado_em = ? WHERE id = ?', [
      JSON.stringify({ ...dados, donoId: null }),
      agora,
      doc.id,
    ]);
  }
  await apagarSaudeDe(id);
  await db.runAsync('DELETE FROM pendencias WHERE pessoa_id = ? AND origem_guia_id IS NOT NULL', [id]);
  await db.runAsync('UPDATE pendencias SET pessoa_id = NULL, atualizado_em = ? WHERE pessoa_id = ?', [agora, id]);
  await db.runAsync('DELETE FROM passos_feitos WHERE pessoa_id = ?', [id]);
  await db.runAsync('DELETE FROM fichas_emergencia WHERE pessoa_id = ?', [id]);
  await db.runAsync('DELETE FROM arquivos WHERE no_id = ?', [id]);
  await db.runAsync("DELETE FROM nos WHERE id = ? AND tipo = 'pessoa'", [id]);
}

// Vinda de uma cópia: mesmo id e mesmas datas, e só entra se for mais nova que
// a daqui (a regra do documento). Se já existe um "Eu" neste aparelho, a que
// chega entra como outra pessoa, em vez de travar a importação.
export async function aplicarPessoaDaCopia(
  p: Partial<DadosPessoa> & { id: string; criado_em: string; atualizado_em: string },
  foto: (FotoDaPessoa & { id: string }) | null
): Promise<boolean> {
  const db = await getDb();
  const local = await db.getFirstAsync<{ atualizado_em: string }>("SELECT atualizado_em FROM nos WHERE id = ? AND tipo = 'pessoa'", [p.id]);
  if (local && local.atualizado_em >= p.atualizado_em) return false;
  const dados = limpar(p);
  if (dados.perfil === 'titular' && (await listarPessoas()).some((x) => x.perfil === 'titular' && x.id !== p.id)) {
    dados.perfil = 'outro';
  }
  await gravar(p.id, dados, p.criado_em, p.atualizado_em);
  await db.runAsync('DELETE FROM arquivos WHERE no_id = ?', [p.id]);
  if (foto) {
    await db.runAsync(
      'INSERT OR REPLACE INTO arquivos (id, no_id, nome, mime, tamanho, conteudo, criado_em) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [foto.id, p.id, foto.nome, foto.mime, foto.bytes.length, foto.bytes, p.atualizado_em]
    );
  }
  return true;
}
