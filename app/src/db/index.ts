import * as SQLite from 'expo-sqlite';
import { TipoPrazo } from '../types/modelo';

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
      return db;
    });
  }
  return dbPromise;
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
  `);
}

export interface PendenciaRow {
  id: string;
  titulo: string;
  descricao: string | null;
  data_vencimento: string;
  tipo_prazo: TipoPrazo;
  origem_no_id: string | null;
  concluida_em: string | null;
  criado_em: string;
  atualizado_em: string;
}

export async function listarPendencias(opts: { incluirConcluidas?: boolean } = {}): Promise<PendenciaRow[]> {
  const db = await getDb();
  const where = opts.incluirConcluidas ? '' : 'WHERE concluida_em IS NULL';
  return db.getAllAsync<PendenciaRow>(
    `SELECT * FROM pendencias ${where} ORDER BY data_vencimento ASC`
  );
}

// Pro sync (ver app/src/sync/clienteSync.ts): todas, inclusive concluída,
// porque o outro aparelho precisa saber que foi concluída também.
export async function listarPendenciasParaSync(): Promise<PendenciaRow[]> {
  const db = await getDb();
  return db.getAllAsync<PendenciaRow>('SELECT * FROM pendencias');
}

export async function criarPendencia(
  p: Omit<PendenciaRow, 'criado_em' | 'concluida_em' | 'atualizado_em'>
): Promise<void> {
  const db = await getDb();
  const agora = new Date().toISOString();
  await db.runAsync(
    `INSERT OR REPLACE INTO pendencias (id, titulo, descricao, data_vencimento, tipo_prazo, origem_no_id, concluida_em, criado_em, atualizado_em)
     VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?)`,
    [p.id, p.titulo, p.descricao, p.data_vencimento, p.tipo_prazo, p.origem_no_id, agora, agora]
  );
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

  await db.runAsync(
    `INSERT OR REPLACE INTO pendencias (id, titulo, descricao, data_vencimento, tipo_prazo, origem_no_id, concluida_em, criado_em, atualizado_em)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      p.id,
      p.titulo,
      p.descricao,
      p.data_vencimento,
      p.tipo_prazo,
      p.origem_no_id,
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
