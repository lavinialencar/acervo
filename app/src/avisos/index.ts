// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Porta única dos avisos pras telas: depois de qualquer mudança em pendência
// (marcar evento, concluir, adiar, apagar, sync) e ao abrir o app, chama
// atualizarAvisos(). Erro aqui nunca derruba a tela: o prazo continua na
// Central, que é a fonte da verdade (schema.sql, decisão de 05/10/2026).
import { listarPendencias } from '../db';
import { reagendarAvisos } from './agendarAvisos';

export { pedirPermissaoAvisos, cancelarTodosOsAvisos, avisosDisponiveis } from './agendarAvisos';
export { gerarIcs } from './calendario';

export async function atualizarAvisos(): Promise<void> {
  try {
    const pendencias = await listarPendencias();
    await reagendarAvisos(pendencias);
  } catch (e) {
    console.warn('[avisos] não consegui reagendar', e);
  }
}
