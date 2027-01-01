// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { Platform } from 'react-native';

// Copiar um texto com um toque. Só no navegador: no app de loja o texto fica pra selecionar com
// o dedo, e o botão não aparece (precisaria de um módulo a mais).
type Area = { writeText: (texto: string) => Promise<void> } | undefined;
const area = (): Area => (Platform.OS === 'web' ? (globalThis as unknown as { navigator?: { clipboard?: Area } }).navigator?.clipboard : undefined);

export const podeCopiar = (): boolean => Boolean(area()?.writeText);

export async function copiar(texto: string): Promise<boolean> {
  try {
    await area()!.writeText(texto);
    return true;
  } catch {
    return false;
  }
}
