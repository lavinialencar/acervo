// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Equivalente Android da "tela de bloqueio" (DECISOES.md, 22-23/11/2026):
// Android não tem API madura e universal de widget de tela de bloqueio
// (voltou a existir só no Android 16 QPR2, dez/2025, e nem todo aparelho
// adota). Notificação fixa (sticky/ongoing) já aparece na tela de bloqueio
// na configuração padrão da maioria dos Android, sem depender de API nova.
// No iOS o equivalente é o widget de verdade (ver app/ios ou docs do
// @bacons/apple-targets quando essa parte entrar).
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const ID_CANAL = 'ficha-emergencia';
const ID_NOTIFICACAO = 'ficha-emergencia';

export interface DadosFichaParaNotificacao {
  nome?: string;
  tipoSanguineo?: string;
  alergias?: string;
  contatoNome?: string;
  contatoTelefone?: string;
}

async function garantirCanal(): Promise<void> {
  await Notifications.setNotificationChannelAsync(ID_CANAL, {
    name: 'Ficha de emergência',
    importance: Notifications.AndroidImportance.MAX,
    lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
  });
}

function montarCorpo(dados: DadosFichaParaNotificacao): string {
  const linhas = [
    dados.tipoSanguineo ? `Tipo sanguíneo: ${dados.tipoSanguineo}` : null,
    dados.alergias ? `Alergias: ${dados.alergias}` : null,
    dados.contatoNome
      ? `Contato: ${dados.contatoNome}${dados.contatoTelefone ? ', ' + dados.contatoTelefone : ''}`
      : null,
  ].filter((linha): linha is string => linha != null);
  return linhas.length > 0 ? linhas.join('\n') : 'Toque pra ver a ficha completa.';
}

export async function mostrarNotificacaoFichaEmergencia(dados: DadosFichaParaNotificacao): Promise<void> {
  if (Platform.OS !== 'android') return; // iOS usa o widget de tela de bloqueio, não notificação

  const permissao = await Notifications.requestPermissionsAsync();
  if (permissao.status !== 'granted') return;

  await garantirCanal();

  await Notifications.scheduleNotificationAsync({
    identifier: ID_NOTIFICACAO,
    content: {
      title: dados.nome ? `Ficha de emergência de ${dados.nome}` : 'Ficha de emergência',
      body: montarCorpo(dados),
      sticky: true,
      autoDismiss: false,
      sound: false,
    },
    trigger: { channelId: ID_CANAL },
  });
}

export async function removerNotificacaoFichaEmergencia(): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.dismissNotificationAsync(ID_NOTIFICACAO).catch(() => {});
  await Notifications.cancelScheduledNotificationAsync(ID_NOTIFICACAO).catch(() => {});
}
