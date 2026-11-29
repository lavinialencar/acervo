// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { montarCopia } from './copia';
import { salvarArquivo } from './salvarArquivo';

// Ajustes > Exportar meus dados (25/11/2026). Desde 29/11/2026 sai a cópia
// completa (pendências e documentos com a foto ou o PDF, ver copia.ts), que
// volta pelo "Importar uma cópia". A ficha de emergência continua de fora de
// propósito, pra manter a promessa "nunca sai deste aparelho" (DECISOES.md
// 05/10, README princípio 2) mesmo quando é a própria pessoa exportando.
export async function exportarDados(agora: Date = new Date()): Promise<void> {
  const copia = await montarCopia(agora);
  const dia = agora.toISOString().slice(0, 10);
  await salvarArquivo(`acervo-copia-${dia}.json`, JSON.stringify(copia), 'application/json', 'Exportar dados do Acervo');
}
