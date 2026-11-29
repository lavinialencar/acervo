// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Entrega um arquivo gerado no aparelho pra própria pessoa (29/11/2026):
// no app de loja abre o menu de compartilhar do sistema; no web app baixa o
// arquivo pelo navegador. Nada passa por servidor nos dois caminhos. Usado
// pelo "Exportar meus dados" e pelo "Pôr os prazos no meu calendário".
import { Platform } from 'react-native';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

export async function salvarArquivo(
  nome: string,
  conteudo: string,
  mimeType: string,
  tituloDialogo: string
): Promise<void> {
  if (Platform.OS === 'web') {
    const doc = (globalThis as unknown as { document: any }).document;
    const blob = new Blob([conteudo], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = doc.createElement('a');
    link.href = url;
    link.download = nome;
    doc.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }

  const arquivo = new File(Paths.cache, nome);
  await arquivo.write(conteudo);
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(arquivo.uri, { mimeType, dialogTitle: tituloDialogo });
  }
}
