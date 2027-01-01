// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import * as SQLite from 'expo-sqlite';
import { TipoPrazo } from '../types/modelo';
import { ehDeSaude } from '../logic/saude';
import { avisarMudanca } from './mudancas';

// Banco local, sem cifra na v0.1 (a decisão de 05/10/2026 pede SQLCipher ou
// equivalente antes de dado real do usuário entrar; ver docs/pesquisa/hub-vida-adulta-v1.md,
// seção "Arquitetura". Fica registrado como pendência de segurança antes do lançamento.)
const DB_NAME = 'acervo.db';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync(DB_NAME).then(async (db) => {
      await db.execAsync('PRAGMA journal_mode = WAL;');
      await migrar(db);
      avisarAoGravar(db);
      return db;
    });
  }
  return dbPromise;
}

// Toda gravação passa por runAsync ou execAsync (as leituras usam getAllAsync
// e getFirstAsync): depois de cada uma, o aviso de mudança (db/mudancas.ts).
// Fica aqui, num lugar só, pra nenhuma gravação nova esquecer de avisar.
function avisarAoGravar(db: SQLite.SQLiteDatabase): void {
  const run = db.runAsync.bind(db) as (...args: unknown[]) => Promise<unknown>;
  const exec = db.execAsync.bind(db);
  db.runAsync = (async (...args: unknown[]) => {
    const resultado = await run(...args);
    avisarMudanca();
    return resultado;
  }) as typeof db.runAsync;
  db.execAsync = async (sql: string) => {
    await exec(sql);
    avisarMudanca();
  };
}

async function migrar(db: SQLite.SQLiteDatabase): Promise<void> {
  // v0.1: schema aplicado direto. Quando houver usuários reais, isso precisa
  // virar migrações versionadas (tabela `schema_migrations`).
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS nos (
      id TEXT PRIMARY KEY,
      tipo TEXT NOT NULL CHECK (tipo IN ('pessoa', 'item', 'documento', 'evento', 'regra', 'orgao')),
      dados TEXT NOT NULL,
      criado_em TEXT NOT NULL,
      atualizado_em TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_nos_tipo ON nos (tipo);

    CREATE TABLE IF NOT EXISTS arestas (
      id TEXT PRIMARY KEY,
      de_id TEXT NOT NULL REFERENCES nos (id) ON DELETE CASCADE,
      para_id TEXT NOT NULL REFERENCES nos (id) ON DELETE CASCADE,
      relacao TEXT NOT NULL,
      criado_em TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_arestas_de ON arestas (de_id);
    CREATE INDEX IF NOT EXISTS idx_arestas_para ON arestas (para_id);

    CREATE TABLE IF NOT EXISTS pendencias (
      id TEXT PRIMARY KEY,
      titulo TEXT NOT NULL,
      descricao TEXT,
      data_vencimento TEXT NOT NULL,
      tipo_prazo TEXT NOT NULL CHECK (tipo_prazo IN ('legal', 'regulamento', 'pratica', 'sem_prazo')),
      origem_no_id TEXT REFERENCES nos (id) ON DELETE SET NULL,
      concluida_em TEXT,
      criado_em TEXT NOT NULL,
      atualizado_em TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_pendencias_vencimento ON pendencias (data_vencimento);

    CREATE TABLE IF NOT EXISTS ficha_emergencia (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      ativa INTEGER NOT NULL DEFAULT 0,
      dados TEXT NOT NULL DEFAULT '{}',
      atualizado_em TEXT NOT NULL
    );

    -- A ficha de emergência de cada pessoa da família (01/01/2027, parte 159).
    -- A de cima continua sendo a de quem usa o aparelho, a única que pode ir
    -- pra tela de bloqueio. Também nunca sincroniza nem entra na cópia.
    CREATE TABLE IF NOT EXISTS fichas_emergencia (
      pessoa_id TEXT PRIMARY KEY,
      dados TEXT NOT NULL DEFAULT '{}',
      atualizado_em TEXT NOT NULL
    );

    -- Chave-valor pra configuração geral do app (tela de Ajustes, 25/11/2026):
    -- onboarding_visto, tema. Nunca dado pessoal, por isso não entra no sync.
    CREATE TABLE IF NOT EXISTS config (
      chave TEXT PRIMARY KEY,
      valor TEXT NOT NULL
    );

    -- Arquivos dos documentos (29/11/2026): foto ou PDF guardado dentro do
    -- próprio banco, o mesmo caminho no app de loja e no web app. Nunca entra
    -- no sync (o sync leva só texto, DECISOES.md 22-23/11/2026).
    CREATE TABLE IF NOT EXISTS arquivos (
      id TEXT PRIMARY KEY,
      no_id TEXT NOT NULL,
      nome TEXT NOT NULL,
      mime TEXT NOT NULL,
      tamanho INTEGER NOT NULL,
      conteudo BLOB NOT NULL,
      criado_em TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_arquivos_no ON arquivos (no_id);

    -- Passo feito no guia (01/12/2026, decisão B do coordenador): só pro
    -- passo SEM prazo com data. Passo com prazo vive na pendência (concluída
    -- = feito), nunca nos dois lugares. Desmarcar deixa feito_em nulo, com
    -- atualizado_em novo, pra o sync saber que desmarcou.
    CREATE TABLE IF NOT EXISTS passos_feitos (
      guia_id TEXT NOT NULL,
      passo_id TEXT NOT NULL,
      feito_em TEXT,
      atualizado_em TEXT NOT NULL,
      PRIMARY KEY (guia_id, passo_id)
    );

    -- Vacina e saúde de cada perfil (24/12/2026, DECISOES parte 135): condição,
    -- alergia, remédio, dose e cirurgia, um por linha (db/saude.ts). Fora do
    -- grafo de propósito: nada daqui entra na sincronização nem na cópia comum.
    CREATE TABLE IF NOT EXISTS saude (
      id TEXT PRIMARY KEY,
      pessoa_id TEXT NOT NULL,
      tipo TEXT NOT NULL,
      dados TEXT NOT NULL,
      arquivado_em TEXT,
      criado_em TEXT NOT NULL,
      atualizado_em TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_saude_pessoa ON saude (pessoa_id);
  `);

  // Coluna nova em banco que já existia antes de 25/11/2026 (detalhe da
  // pendência precisa saber de qual guia ela veio pra linkar de volta).
  // ALTER falha com "duplicate column" se já rodou antes; é o esperado.
  try {
    await db.execAsync('ALTER TABLE pendencias ADD COLUMN origem_guia_id TEXT;');
  } catch {
    // coluna já existe, segue o jogo
  }

  // De quem é o prazo e o passo feito (24/12/2026, pessoas e pets). Nulo é "Da
  // casa": tudo o que foi guardado antes continua valendo, sem dono.
  for (const tabela of ['pendencias', 'passos_feitos']) {
    try {
      await db.execAsync(`ALTER TABLE ${tabela} ADD COLUMN pessoa_id TEXT;`);
    } catch {
      // coluna já existe
    }
  }

  // O dia em que o PDF foi baixado do Meu SUS (24/12/2026): ele é um retrato
  // daquele dia, e a tela de vacinas diz qual.
  try {
    await db.execAsync('ALTER TABLE arquivos ADD COLUMN baixado_em TEXT;');
  } catch {
    // coluna já existe
  }

  // Identidade V2 (29/11/2026): o card da Central mostra só a fonte. Pendência
  // criada antes guardava 'Guia "Nome" · fonte' na descrição; fica só a fonte.
  await db.execAsync(
    `UPDATE pendencias SET descricao = substr(descricao, instr(descricao, '" · ') + 4)
     WHERE descricao LIKE 'Guia "%" · %';`
  );
}

// Guias > "ainda não temos esse guia" (25/11/2026): guarda o pedido local,
// sem servidor nenhum por trás ainda — por isso o texto do botão nunca
// promete aviso, só confirma que foi guardado neste aparelho.
export async function salvarPedidoGuia(texto: string): Promise<void> {
  const anteriorStr = await lerConfig('pedidos_guia');
  const anterior: string[] = anteriorStr ? JSON.parse(anteriorStr) : [];
  anterior.push(texto);
  await salvarConfig('pedidos_guia', JSON.stringify(anterior));
}

export async function lerConfig(chave: string): Promise<string | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ valor: string }>('SELECT valor FROM config WHERE chave = ?', [chave]);
  return row?.valor ?? null;
}

export async function salvarConfig(chave: string, valor: string): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO config (chave, valor) VALUES (?, ?)
     ON CONFLICT (chave) DO UPDATE SET valor = excluded.valor`,
    [chave, valor]
  );
}

export interface PendenciaRow {
  id: string;
  titulo: string;
  descricao: string | null;
  data_vencimento: string;
  tipo_prazo: TipoPrazo;
  origem_no_id: string | null;
  origem_guia_id?: string | null;
  // De quem é: o id em `nos` (db/pessoas.ts). Nulo é "Da família".
  pessoa_id?: string | null;
  concluida_em: string | null;
  criado_em: string;
  atualizado_em: string;
}

// Quem morreu não gera aviso nem aparece na lista do que falta fazer
// (DECISOES.md, parte 114). A regra mora aqui, num lugar só: a Central, os
// avisos, o calendário e os contadores leem por esta função. Nada é apagado,
// então tirar o registro traz tudo de volta. O histórico do perfil pede com
// `incluirDeFalecidos`.
export async function listarPendencias(
  opts: { incluirConcluidas?: boolean; incluirDeFalecidos?: boolean } = {}
): Promise<PendenciaRow[]> {
  const db = await getDb();
  const where = opts.incluirConcluidas ? '' : 'WHERE concluida_em IS NULL';
  const todas = await db.getAllAsync<PendenciaRow>(
    `SELECT * FROM pendencias ${where} ORDER BY data_vencimento ASC`
  );
  return opts.incluirDeFalecidos ? todas : semOsDeFalecidos(todas);
}

async function semOsDeFalecidos<T extends { pessoa_id?: string | null }>(linhas: T[]): Promise<T[]> {
  const db = await getDb();
  const pessoas = await db.getAllAsync<{ id: string; dados: string }>("SELECT id, dados FROM nos WHERE tipo = 'pessoa'");
  const falecidos = new Set(
    pessoas.filter((p) => (JSON.parse(p.dados) as { falecimento?: string | null }).falecimento).map((p) => p.id)
  );
  return falecidos.size === 0 ? linhas : linhas.filter((l) => !l.pessoa_id || !falecidos.has(l.pessoa_id));
}

// Pro sync (ver app/src/sync/clienteSync.ts): todas, inclusive concluída,
// porque o outro aparelho precisa saber que foi concluída também. A cópia comum
// lê daqui também. O prazo da próxima dose nunca sai por nenhum dos dois: dado de
// saúde fica no aparelho (DECISOES.md, 12/11/2026 e parte 135).
export async function listarPendenciasParaSync(): Promise<PendenciaRow[]> {
  const db = await getDb();
  return (await db.getAllAsync<PendenciaRow>('SELECT * FROM pendencias')).filter((p) => !ehDeSaude(p));
}

export async function criarPendencia(
  p: Omit<PendenciaRow, 'criado_em' | 'concluida_em' | 'atualizado_em'>
): Promise<void> {
  const db = await getDb();
  const agora = new Date().toISOString();
  await db.runAsync(
    `INSERT OR REPLACE INTO pendencias (id, titulo, descricao, data_vencimento, tipo_prazo, origem_no_id, origem_guia_id, pessoa_id, concluida_em, criado_em, atualizado_em)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?)`,
    [
      p.id,
      p.titulo,
      p.descricao,
      p.data_vencimento,
      p.tipo_prazo,
      p.origem_no_id,
      p.origem_guia_id ?? null,
      p.pessoa_id ?? null,
      agora,
      agora,
    ]
  );
}

export async function buscarPendencia(id: string): Promise<PendenciaRow | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<PendenciaRow>('SELECT * FROM pendencias WHERE id = ?', [id]);
  return row ?? null;
}

export async function concluirPendencia(id: string): Promise<void> {
  const db = await getDb();
  const agora = new Date().toISOString();
  await db.runAsync(`UPDATE pendencias SET concluida_em = ?, atualizado_em = ? WHERE id = ?`, [
    agora,
    agora,
    id,
  ]);
}

// Desmarcar um passo feito que tem prazo reabre a pendência dele.
export async function reabrirPendencia(id: string): Promise<void> {
  const db = await getDb();
  const agora = new Date().toISOString();
  await db.runAsync(`UPDATE pendencias SET concluida_em = NULL, atualizado_em = ? WHERE id = ?`, [agora, id]);
}

export async function adiarPendencia(id: string, novaDataIso: string): Promise<void> {
  const db = await getDb();
  const agora = new Date().toISOString();
  await db.runAsync(`UPDATE pendencias SET data_vencimento = ?, atualizado_em = ? WHERE id = ?`, [
    novaDataIso,
    agora,
    id,
  ]);
}

export async function apagarPendencia(id: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM pendencias WHERE id = ?', [id]);
}

// Grava uma pendência vinda de outro aparelho pelo sync. Só sobrescreve se a
// versão recebida for mais nova (last-write-wins por atualizado_em); nunca
// mexe se a nossa já é mais recente ou igual.
export async function aplicarPendenciaDoSync(p: PendenciaRow): Promise<void> {
  const db = await getDb();
  const local = await db.getFirstAsync<{ atualizado_em: string }>(
    'SELECT atualizado_em FROM pendencias WHERE id = ?',
    [p.id]
  );
  if (local && local.atualizado_em >= p.atualizado_em) return;

  // A pendência pode apontar pra um nó que não veio junto (ex.: validade de
  // documento: o documento não sincroniza). Sem o nó aqui, fica sem origem em
  // vez de quebrar a gravação.
  let origemNo = p.origem_no_id ?? null;
  if (origemNo) {
    const no = await db.getFirstAsync<{ id: string }>('SELECT id FROM nos WHERE id = ?', [origemNo]);
    if (!no) origemNo = null;
  }

  await db.runAsync(
    `INSERT OR REPLACE INTO pendencias (id, titulo, descricao, data_vencimento, tipo_prazo, origem_no_id, origem_guia_id, pessoa_id, concluida_em, criado_em, atualizado_em)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      p.id,
      p.titulo,
      p.descricao,
      p.data_vencimento,
      p.tipo_prazo,
      origemNo,
      p.origem_guia_id ?? null,
      p.pessoa_id ?? null,
      p.concluida_em,
      p.criado_em,
      p.atualizado_em,
    ]
  );
}

export interface FichaEmergenciaRow {
  ativa: 0 | 1;
  dados: string;
  atualizado_em: string;
}

// Ajustes > Apagar todos os dados (25/11/2026). Zera pendências, ficha de
// emergência, documentos, pessoas e pets, vacina e saúde, os arquivos deles e config; nunca mexe no pareamento de sync (desparear é ação
// separada, já existe em app/src/sync/clienteSync.ts).
export async function apagarTodosOsDados(): Promise<void> {
  const db = await getDb();
  await db.execAsync(
    'DELETE FROM pendencias; DELETE FROM ficha_emergencia; DELETE FROM fichas_emergencia; DELETE FROM arquivos; DELETE FROM nos; DELETE FROM arestas; DELETE FROM config; DELETE FROM passos_feitos; DELETE FROM saude;'
  );
}

export async function lerFichaEmergencia(): Promise<FichaEmergenciaRow | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<FichaEmergenciaRow>(
    'SELECT ativa, dados, atualizado_em FROM ficha_emergencia WHERE id = 1'
  );
  return row ?? null;
}

export async function salvarFichaEmergencia(ativa: boolean, dados: Record<string, string>): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO ficha_emergencia (id, ativa, dados, atualizado_em) VALUES (1, ?, ?, ?)
     ON CONFLICT (id) DO UPDATE SET ativa = excluded.ativa, dados = excluded.dados, atualizado_em = excluded.atualizado_em`,
    [ativa ? 1 : 0, JSON.stringify(dados), new Date().toISOString()]
  );
}

// A ficha de outra pessoa da família (parte 159). Não tem `ativa`: a tela de
// bloqueio é de quem usa o aparelho.
export async function lerFichaDaPessoa(pessoaId: string): Promise<{ dados: string; atualizado_em: string } | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ dados: string; atualizado_em: string }>(
    'SELECT dados, atualizado_em FROM fichas_emergencia WHERE pessoa_id = ?',
    [pessoaId]
  );
  return row ?? null;
}

export async function salvarFichaDaPessoa(pessoaId: string, dados: Record<string, string>): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO fichas_emergencia (pessoa_id, dados, atualizado_em) VALUES (?, ?, ?)
     ON CONFLICT (pessoa_id) DO UPDATE SET dados = excluded.dados, atualizado_em = excluded.atualizado_em`,
    [pessoaId, JSON.stringify(dados), new Date().toISOString()]
  );
}

// Passos feitos sem prazo (tabela passos_feitos). Ver app/src/logic/passoFeito.ts
// pra regra de qual lugar guarda cada passo.
export interface PassoFeitoRow {
  guia_id: string;
  // O id do passo, com ":<pessoa>" no fim quando o guia é de alguém
  // (logic/passoFeito.ts, chaveDoPasso).
  passo_id: string;
  pessoa_id?: string | null;
  feito_em: string | null;
  atualizado_em: string;
}

// Como nas pendências, o guia de quem morreu sai de "Seus guias"; a cópia e a
// sincronização pedem tudo.
export async function listarPassosFeitos(
  guiaId?: string,
  opts: { incluirDeFalecidos?: boolean } = {}
): Promise<PassoFeitoRow[]> {
  const db = await getDb();
  const todos = await (guiaId
    ? db.getAllAsync<PassoFeitoRow>('SELECT * FROM passos_feitos WHERE guia_id = ?', [guiaId])
    : db.getAllAsync<PassoFeitoRow>('SELECT * FROM passos_feitos'));
  return opts.incluirDeFalecidos ? todos : semOsDeFalecidos(todos);
}

export async function gravarPassoFeito(
  guiaId: string,
  passoId: string,
  feito: boolean,
  agora: Date = new Date(),
  pessoaId: string | null = null
): Promise<void> {
  const db = await getDb();
  const iso = agora.toISOString();
  await db.runAsync(
    `INSERT OR REPLACE INTO passos_feitos (guia_id, passo_id, pessoa_id, feito_em, atualizado_em) VALUES (?, ?, ?, ?, ?)`,
    [guiaId, passoId, pessoaId, feito ? iso : null, iso]
  );
}

// Vindo da cópia ou do sync: só grava se for mais novo que o daqui
// (last-write-wins por atualizado_em, como a pendência).
export async function aplicarPassoFeitoDeFora(r: PassoFeitoRow): Promise<boolean> {
  if (!r?.guia_id || !r.passo_id || !r.atualizado_em) return false;
  const db = await getDb();
  const local = await db.getFirstAsync<{ atualizado_em: string }>(
    'SELECT atualizado_em FROM passos_feitos WHERE guia_id = ? AND passo_id = ?',
    [r.guia_id, r.passo_id]
  );
  if (local && local.atualizado_em >= r.atualizado_em) return false;
  await db.runAsync(
    `INSERT OR REPLACE INTO passos_feitos (guia_id, passo_id, pessoa_id, feito_em, atualizado_em) VALUES (?, ?, ?, ?, ?)`,
    [r.guia_id, r.passo_id, r.pessoa_id ?? null, r.feito_em ?? null, r.atualizado_em]
  );
  return true;
}

