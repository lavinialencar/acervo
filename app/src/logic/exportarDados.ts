// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { listarPendenciasParaSync } from '../db';
import { salvarArquivo } from './salvarArquivo';

// Ajustes > Exportar meus dados (25/11/2026). Exporta só as pendências: a
// ficha de emergência fica de fora de propósito, pra manter a promessa
// "nunca sai deste aparelho" (DECISOES.md 05/10, README princípio 2) mesmo
// quando é a própria pessoa exportando pra si.
export async function exportarDados(): Promise<void> {
  const pendencias = await listarPendenciasParaSync();
  const conteudo = JSON.stringify(
    { exportadoEm: new Date().toISOString(), pendencias },
    null,
    2
  );

  await salvarArquivo(
    `acervo-pendencias-${Date.now()}.json`,
    conteudo,
    'application/json',
    'Exportar dados do Acervo'
  );
}
