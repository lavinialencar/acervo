// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Liga a conta de calcularAvisos.ts nas notificações locais do aparelho (app
// de loja). Nada sai do aparelho: é o próprio sistema que toca na hora certa,
// sem servidor. No web app não existe agendamento local (a API de
// Notification Triggers foi abandonada), por isso lá o caminho é o arquivo de
// calendário (calendario.ts).
//
// Estratégia: reconciliar, não remendar. A cada mudança (marcar evento,
// concluir, adiar, apagar, sync, abrir o app) cancela todos os avisos de
// prazo e agenda de novo a partir do banco. Com no máximo 60 avisos, isso é
// barato e nunca deixa aviso órfão de pendência já concluída ou apagada.
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { notificacoesDeCampanha } from '../logic/campanhas';
import { calcularAvisos, LIMITE_AVISOS, PendenciaParaAviso } from './calcularAvisos';

export const ID_CANAL_PRAZOS = 'prazos';
const PREFIXO = 'prazo:';

export function avisosDisponiveis(): boolean {
  return Platform.OS === 'ios' || Platform.OS === 'android';
}

// Pedido de permissão só na hora que faz sentido (depois de marcar um evento
// ou guardar um documento com validade), nunca na abertura: a primeira
// abertura promete "sem conta nem permissão pedida".
export async function pedirPermissaoAvisos(): Promise<boolean> {
  if (!avisosDisponiveis()) return false;
  const atual = await Notifications.getPermissionsAsync();
  if (atual.status === 'granted') return true;
  if (atual.canAskAgain === false) return false;
  const pedido = await Notifications.requestPermissionsAsync();
  return pedido.status === 'granted';
}

export async function reagendarAvisos(
  pendencias: PendenciaParaAviso[],
  agora: Date = new Date(),
  campanhas: ReturnType<typeof notificacoesDeCampanha> = []
): Promise<{ agendados: number; semPermissao: boolean }> {
  if (!avisosDisponiveis()) return { agendados: 0, semPermissao: false };

  const permissao = await Notifications.getPermissionsAsync();
  if (permissao.status !== 'granted') return { agendados: 0, semPermissao: true };

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(ID_CANAL_PRAZOS, {
      name: 'Prazos',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  const agendadas = await Notifications.getAllScheduledNotificationsAsync();
  for (const n of agendadas) {
    if (n.identifier.startsWith(PREFIXO)) {
      await Notifications.cancelScheduledNotificationAsync(n.identifier);
    }
  }

  // A campanha de vacinação (parte 161) entra na mesma fila: se passar do limite do
  // iOS, ficam de fora os avisos mais distantes, dos dois.
  const avisos = [
    ...calcularAvisos(pendencias, agora).map((a) => ({ ...a, data: { pendenciaId: a.pendenciaId } as Record<string, string> })),
    ...campanhas.map((c) => ({ ...c, data: { vacinasDe: c.pessoaId } as Record<string, string> })),
  ]
    .sort((a, b) => a.quando.getTime() - b.quando.getTime())
    .slice(0, LIMITE_AVISOS);
  for (const a of avisos) {
    await Notifications.scheduleNotificationAsync({
      identifier: a.id,
      content: {
        title: a.titulo,
        body: a.corpo,
        data: a.data,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: a.quando,
        channelId: ID_CANAL_PRAZOS,
      },
    });
  }
  return { agendados: avisos.length, semPermissao: false };
}

export async function cancelarTodosOsAvisos(): Promise<void> {
  if (!avisosDisponiveis()) return;
  const agendadas = await Notifications.getAllScheduledNotificationsAsync();
  for (const n of agendadas) {
    if (n.identifier.startsWith(PREFIXO)) {
      await Notifications.cancelScheduledNotificationAsync(n.identifier);
    }
  }
}
