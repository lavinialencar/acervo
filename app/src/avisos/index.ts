// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Porta única dos avisos pras telas: depois de qualquer mudança em pendência
// (marcar evento, concluir, adiar, apagar, sync) e ao abrir o app, chama
// atualizarAvisos(). Erro aqui nunca derruba a tela: o prazo continua na
// Central, que é a fonte da verdade (schema.sql, decisão de 05/10/2026).
import { listarPendencias, PendenciaRow } from '../db';
import { listarPessoas } from '../db/pessoas';
import { donoDe, tituloComDono } from '../logic/pessoas';
import { reagendarAvisos } from './agendarAvisos';
import { gerarIcs } from './calendario';
import { salvarArquivo } from '../logic/salvarArquivo';

export { pedirPermissaoAvisos, cancelarTodosOsAvisos, avisosDisponiveis } from './agendarAvisos';

// O que gera aviso, com o nome de quem é no título: a notificação e o evento do
// calendário mostram só ele. Quem morreu já ficou de fora em listarPendencias.
async function pendenciasComNome(): Promise<PendenciaRow[]> {
  const [pendencias, pessoas] = await Promise.all([listarPendencias(), listarPessoas()]);
  return pendencias.map((p) => ({ ...p, titulo: tituloComDono(p.titulo, donoDe(pessoas, p.pessoa_id)) }));
}

export async function atualizarAvisos(): Promise<void> {
  try {
    const pendencias = await pendenciasComNome();
    await reagendarAvisos(pendencias);
  } catch (e) {
    console.warn('[avisos] não consegui reagendar', e);
  }
}

// Ajustes > "Pôr os prazos no meu calendário" (29/11/2026): o caminho do
// aviso no web app, e opção pra quem quer os prazos junto da agenda no app de
// loja. Devolve quantos prazos foram no arquivo (0: nada pra pôr).
export async function exportarCalendario(agora: Date = new Date()): Promise<number> {
  const pendencias = await pendenciasComNome();
  const ics = gerarIcs(pendencias, agora);
  const quantos = (ics.match(/BEGIN:VEVENT/g) ?? []).length;
  if (quantos === 0) return 0;
  await salvarArquivo('acervo-prazos.ics', ics, 'text/calendar', 'Pôr os prazos no calendário');
  return quantos;
}
