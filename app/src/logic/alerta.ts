// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Mesmo jeito de chamar do Alert.alert do React Native, mas que funciona no
// web app (29/11/2026). No navegador, o Alert do react-native-web não faz
// nada: "Apagar todos os dados" não tinha como ser confirmado e a mensagem de
// "pendências criadas" sumia. No navegador vira window.confirm (quando há uma
// ação pra confirmar) ou window.alert (quando é só aviso).
import { Alert, AlertButton, Platform } from 'react-native';

export function alerta(titulo: string, mensagem?: string, botoes?: AlertButton[]): void {
  if (Platform.OS !== 'web') {
    Alert.alert(titulo, mensagem, botoes);
    return;
  }
  const janela = globalThis as unknown as { alert: (t: string) => void; confirm: (t: string) => boolean };
  const texto = mensagem ? `${titulo}\n\n${mensagem}` : titulo;
  const acao = botoes?.find((b) => b.style !== 'cancel' && b.onPress);
  if (!acao) {
    janela.alert(texto);
    return;
  }
  const pergunta = botoes!.some((b) => b.style === 'cancel') ? texto : `${texto}\n\n${acao.text}?`;
  if (janela.confirm(pergunta)) acao.onPress!();
}
