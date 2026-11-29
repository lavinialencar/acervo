// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Web app (29/11/2026): o navegador guarda dado de site em modo "melhor
// esforço" e pode apagar sozinho quando falta espaço. Pedir armazenamento
// persistente tira o Acervo dessa limpeza onde o navegador aceitar (no
// iPhone, a chance é maior com o app na tela de início). Não substitui a
// cópia: por isso Ajustes tem "Exportar meus dados" e "Importar uma cópia".
import { Platform } from 'react-native';

export async function pedirGuardaPermanente(): Promise<boolean> {
  if (Platform.OS !== 'web') return true; // no app de loja o dado já é do app
  const storage = (globalThis as unknown as { navigator?: { storage?: any } }).navigator?.storage;
  if (!storage?.persist) return false;
  try {
    if (await storage.persisted?.()) return true;
    return await storage.persist();
  } catch {
    return false;
  }
}
