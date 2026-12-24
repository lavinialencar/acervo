// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Vacina e saúde por perfil (24/12/2026, DECISOES parte 135).
//
// - Mora na tabela `saude`, só dela: fora do grafo e fora da sincronização.
// - A foto e o PDF da carteira são o documento "Carteira de vacinação" do perfil
//   (db/documentos.ts), e não uma cópia aqui.
// - A próxima data que está no papel vira um prazo (id `vac:<registro>:proxima`).
//   O Acervo nunca calcula essa data.
// - Arquivar tira da lista e do aviso sem apagar.
import * as Crypto from 'expo-crypto';
import { getDb, type PendenciaRow } from './index';
import { isoDeData } from '../logic/dataTresCampos';
import {
  doseDaProxima,
  dosesAnteriores,
  ehDeSaude,
  FONTE_DA_PROXIMA,
  idDaProxima,
  limparSaude,
  TIPOS_SAUDE,
  TITULO_DA_PROXIMA,
  temDoseDepois,
  type DadosSaude,
  type RegistroSaude,
  type TipoSaude,
} from '../logic/saude';

interface SaudeRow {
  id: string;
  pessoa_id: string;
  tipo: TipoSaude;
  dados: string;
  arquivado_em: string | null;
  criado_em: string;
  atualizado_em: string;
}

const montar = (r: SaudeRow): RegistroSaude => ({
  ...limparSaude(r.tipo, JSON.parse(r.dados) as DadosSaude),
  id: r.id,
  pessoaId: r.pessoa_id,
  tipo: r.tipo,
  arquivadoEm: r.arquivado_em,
  criado_em: r.criado_em,
  atualizado_em: r.atualizado_em,
});

// Tudo de um perfil, ou de todos. Arquivado só vem quando se pede.
export async function listarSaude(pessoaId?: string, { comArquivados = false } = {}): Promise<RegistroSaude[]> {
  const db = await getDb();
  const linhas = await (pessoaId
    ? db.getAllAsync<SaudeRow>('SELECT * FROM saude WHERE pessoa_id = ? ORDER BY criado_em ASC', [pessoaId])
    : db.getAllAsync<SaudeRow>('SELECT * FROM saude ORDER BY criado_em ASC'));
  return linhas.filter((l) => comArquivados || !l.arquivado_em).map(montar);
}

export async function buscarRegistro(id: string): Promise<RegistroSaude | null> {
  const db = await getDb();
  const linha = await db.getFirstAsync<SaudeRow>('SELECT * FROM saude WHERE id = ?', [id]);
  return linha ? montar(linha) : null;
}

async function gravar(r: RegistroSaude): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO saude (id, pessoa_id, tipo, dados, arquivado_em, criado_em, atualizado_em) VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT (id) DO UPDATE SET pessoa_id = excluded.pessoa_id, dados = excluded.dados, arquivado_em = excluded.arquivado_em, atualizado_em = excluded.atualizado_em`,
    [r.id, r.pessoaId, r.tipo, JSON.stringify(limparSaude(r.tipo, r)), r.arquivadoEm, r.criado_em, r.atualizado_em]
  );
}

// O aviso segue a dose: mudou a data, o antigo sai e entra o novo. Data que já
// tinha passado quando foi anotada não vira aviso, nem a de uma dose que já tem
// outra depois: copiar a carteira antiga não pode encher a Central.
async function acertarAviso(r: RegistroSaude, hoje: Date): Promise<void> {
  if (r.tipo !== 'vacina') return;
  const db = await getDb();
  const id = idDaProxima(r.id);
  const vencimento = r.proxima ? new Date(r.proxima + 'T00:00:00').toISOString() : null;
  const existente = await db.getFirstAsync<PendenciaRow>('SELECT * FROM pendencias WHERE id = ?', [id]);
  if (vencimento && !r.arquivadoEm && existente?.data_vencimento === vencimento) return;
  if (existente) await db.runAsync('DELETE FROM pendencias WHERE id = ?', [id]);
  if (!vencimento || r.arquivadoEm || r.proxima! < isoDeData(hoje)) return;
  if (temDoseDepois(r, await listarSaude(r.pessoaId))) return;
  const agora = new Date().toISOString();
  await db.runAsync(
    `INSERT INTO pendencias (id, titulo, descricao, data_vencimento, tipo_prazo, origem_no_id, origem_guia_id, pessoa_id, concluida_em, criado_em, atualizado_em)
     VALUES (?, ?, ?, ?, 'pratica', NULL, NULL, ?, NULL, ?, ?)`,
    [id, TITULO_DA_PROXIMA, FONTE_DA_PROXIMA, vencimento, r.pessoaId, agora, agora]
  );
}

// A dose nova responde o aviso da anterior, que fica como feito.
async function responderAvisos(nova: RegistroSaude): Promise<number> {
  if (nova.tipo !== 'vacina') return 0;
  const db = await getDb();
  const agora = new Date().toISOString();
  let respondidos = 0;
  for (const antes of dosesAnteriores(nova, await listarSaude(nova.pessoaId))) {
    const aberto = await db.getFirstAsync<{ id: string }>('SELECT id FROM pendencias WHERE id = ? AND concluida_em IS NULL', [
      idDaProxima(antes.id),
    ]);
    if (!aberto) continue;
    await db.runAsync('UPDATE pendencias SET concluida_em = ?, atualizado_em = ? WHERE id = ?', [agora, agora, aberto.id]);
    respondidos++;
  }
  return respondidos;
}

export async function salvarRegistro(
  d: Partial<DadosSaude> & { id?: string; pessoaId: string; tipo: TipoSaude },
  hoje: Date = new Date()
): Promise<{ id: string; avisosRespondidos: number }> {
  const existente = d.id ? await buscarRegistro(d.id) : null;
  if (d.id && !existente) throw new Error('Esse registro não está mais aqui.');
  const agora = new Date().toISOString();
  const registro: RegistroSaude = {
    ...limparSaude(d.tipo, { ...(existente ?? {}), ...d }),
    id: d.id ?? Crypto.randomUUID(),
    pessoaId: d.pessoaId,
    tipo: d.tipo,
    arquivadoEm: existente?.arquivadoEm ?? null,
    criado_em: existente?.criado_em ?? agora,
    atualizado_em: agora,
  };
  await gravar(registro);
  // Mudar o lote não traz de volta um aviso que a pessoa já apagou.
  if (!existente || existente.proxima !== registro.proxima) await acertarAviso(registro, hoje);
  return { id: registro.id, avisosRespondidos: existente ? 0 : await responderAvisos(registro) };
}

// Várias de uma vez (as doses lidas da carteira): entram todas ou nenhuma. Da
// mais antiga pra mais nova, pra cada dose responder o aviso da que veio antes.
export async function salvarVarios(lote: (Partial<DadosSaude> & { pessoaId: string; tipo: TipoSaude })[]): Promise<string[]> {
  const ids: string[] = [];
  try {
    for (const d of [...lote].sort((a, b) => ((a.data ?? '') < (b.data ?? '') ? -1 : 1))) ids.push((await salvarRegistro(d)).id);
    return ids;
  } catch (e) {
    for (const id of ids) await apagarRegistro(id);
    throw e;
  }
}

export async function arquivarRegistro(id: string, arquivar: boolean): Promise<void> {
  const registro = await buscarRegistro(id);
  if (!registro) return;
  const agora = new Date().toISOString();
  const novo = { ...registro, arquivadoEm: arquivar ? agora : null, atualizado_em: agora };
  await gravar(novo);
  await acertarAviso(novo, new Date());
}

export async function apagarRegistro(id: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM pendencias WHERE id = ?', [idDaProxima(id)]);
  await db.runAsync('DELETE FROM saude WHERE id = ?', [id]);
}

// Junto com o perfil: registro de saúde sem dono não teria onde aparecer.
export async function apagarSaudeDe(pessoaId: string): Promise<void> {
  const db = await getDb();
  await db.runAsync("DELETE FROM pendencias WHERE pessoa_id = ? AND id LIKE 'vac:%'", [pessoaId]);
  await db.runAsync('DELETE FROM saude WHERE pessoa_id = ?', [pessoaId]);
}

// Quantos registros existem, arquivado incluído: é o que a cópia comum deixa de fora.
export async function contarSaude(pessoaId?: string): Promise<number> {
  return (await listarSaude(pessoaId, { comArquivados: true })).length;
}

// Só dentro do app: o prazo ganha o nome da vacina, lido do registro.
export async function comNomeDaDose(pendencias: PendenciaRow[]): Promise<PendenciaRow[]> {
  if (!pendencias.some(ehDeSaude)) return pendencias;
  const nomes = new Map((await listarSaude(undefined, { comArquivados: true })).map((r) => [r.id, r.nome]));
  return pendencias.map((p) => {
    const nome = nomes.get(doseDaProxima(p.id) ?? '');
    return nome ? { ...p, titulo: `Próxima dose: ${nome}` } : p;
  });
}

// Os prazos da saúde, que só a cópia da saúde leva.
export async function listarPrazosDeSaude(): Promise<PendenciaRow[]> {
  const db = await getDb();
  return db.getAllAsync<PendenciaRow>("SELECT * FROM pendencias WHERE id LIKE 'vac:%'");
}

// Vindo da cópia da saúde: mesmo id e mesmas datas, e só entra se for mais novo.
export async function aplicarRegistroDaCopia(r: RegistroSaude): Promise<boolean> {
  if (!r?.id || !r.pessoaId || !r.criado_em || !r.atualizado_em || !TIPOS_SAUDE.includes(r.tipo)) return false;
  const local = await buscarRegistro(r.id);
  if (local && local.atualizado_em >= r.atualizado_em) return false;
  const registro = { ...r, ...limparSaude(r.tipo, r), arquivadoEm: r.arquivadoEm ?? null };
  await gravar(registro);
  // Sem próxima data, ou arquivada, o aviso que existia aqui não vale mais.
  if (!registro.proxima || registro.arquivadoEm) {
    await (await getDb()).runAsync('DELETE FROM pendencias WHERE id = ?', [idDaProxima(r.id)]);
  }
  return true;
}
