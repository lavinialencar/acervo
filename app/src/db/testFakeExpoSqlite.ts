// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Substituto de teste pro módulo nativo `expo-sqlite`, usado só via
// `jest.mock('expo-sqlite', () => require('./testFakeExpoSqlite'))`.
// Usa o `node:sqlite` de verdade (banco em memória), não um mock de método
// por método: assim o teste roda a mesma SQL que o app roda de verdade
// (CHECK, UPSERT, ALTER TABLE duplicada incluídos), só troca o driver nativo
// pelo driver embutido do Node.
//
// `tsconfig.json` deixa "types" só com "jest" de propósito, pra não vazar
// tipo global do Node pro código do app (que roda no Hermes, não no Node).
// A referência abaixo pega o tipo de `node:sqlite` só neste arquivo de teste.
/// <reference types="node" />
import { DatabaseSync } from 'node:sqlite';

class BancoFalso {
  private db = new DatabaseSync(':memory:');

  async execAsync(sql: string): Promise<void> {
    this.db.exec(sql);
  }

  async runAsync(sql: string, params: unknown[] = []): Promise<void> {
    this.db.prepare(sql).run(...(params as never[]));
  }

  async getFirstAsync<T>(sql: string, params: unknown[] = []): Promise<T | undefined> {
    return this.db.prepare(sql).get(...(params as never[])) as T | undefined;
  }

  async getAllAsync<T>(sql: string, params: unknown[] = []): Promise<T[]> {
    return this.db.prepare(sql).all(...(params as never[])) as T[];
  }
}

export async function openDatabaseAsync(_nome: string): Promise<BancoFalso> {
  return new BancoFalso();
}
