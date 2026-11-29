// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// D1 de mentira em cima do SQLite de verdade do Node (node:sqlite), pra
// testar o Worker sem subir o wrangler: roda as mesmas migrations e a mesma
// SQL. Fica fora de src/ de propósito (não vai pro deploy).
import { DatabaseSync } from 'node:sqlite';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export function criarD1(dirMigrations: string) {
  const db = new DatabaseSync(':memory:');
  for (const f of readdirSync(dirMigrations).filter((x) => x.endsWith('.sql')).sort()) {
    db.exec(readFileSync(join(dirMigrations, f), 'utf8'));
  }
  const preparar = (sql: string, args: unknown[] = []) => ({
    bind: (...novos: unknown[]) => preparar(sql, novos),
    async first<T>(): Promise<T | null> {
      return (db.prepare(sql).get(...(args as never[])) as T) ?? null;
    },
    async run() {
      db.prepare(sql).run(...(args as never[]));
      return { success: true };
    },
    async all<T>() {
      return { results: db.prepare(sql).all(...(args as never[])) as T[] };
    },
  });
  return {
    sqlite: db,
    prepare: (sql: string) => preparar(sql),
    async batch(stmts: { run: () => Promise<unknown> }[]) {
      for (const s of stmts) await s.run();
    },
  };
}
