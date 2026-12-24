// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Entrega um arquivo gerado no aparelho pra própria pessoa (29/11/2026):
// no app de loja abre o menu de compartilhar do sistema; no web app baixa o
// arquivo pelo navegador. Nada passa por servidor nos dois caminhos. Usado
// pelo "Exportar meus dados" e pelo "Pôr os prazos no meu calendário".
import { Platform } from 'react-native';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

//
// Arquivo grande chega em pedaços (24/12/2026): no navegador, cada pedaço vira
// Blob na hora e sai da memória da página.
export type Escritor = (escrever: (pedaco: string) => void) => Promise<void>;

export async function salvarArquivo(
  nome: string,
  conteudo: string | Uint8Array | Escritor,
  mimeType: string,
  tituloDialogo: string
): Promise<void> {
  if (Platform.OS === 'web') {
    const doc = (globalThis as unknown as { document: any }).document;
    const partes: Blob[] = [];
    const guardar = (pedaco: string | Uint8Array) => partes.push(new Blob([pedaco as BlobPart]));
    if (typeof conteudo === 'function') await conteudo(guardar);
    else guardar(conteudo);
    const blob = new Blob(partes, { type: mimeType });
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

  const partes: string[] = [];
  if (typeof conteudo === 'function') await conteudo((pedaco) => partes.push(pedaco));
  const arquivo = new File(Paths.cache, nome);
  await arquivo.write(typeof conteudo === 'function' ? partes.join('') : conteudo);
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(arquivo.uri, { mimeType, dialogTitle: tituloDialogo });
  }
}

// Área Documentos (29/11/2026): mostra a foto ou o PDF guardado. No web app
// abre numa aba nova quando o navegador sabe mostrar (PDF, JPG, PNG, WebP);
// HEIC e o resto descem como arquivo. No app de loja abre o menu do sistema,
// que já mostra a prévia e deixa enviar pra quem precisar.
const ABRE_NO_NAVEGADOR = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

export async function abrirArquivo(nome: string, mime: string, bytes: Uint8Array): Promise<void> {
  if (Platform.OS === 'web') {
    const global = globalThis as unknown as { document: any; open?: (u: string, alvo: string) => unknown };
    const blob = new Blob([bytes as BlobPart], { type: mime });
    const url = URL.createObjectURL(blob);
    const aba = ABRE_NO_NAVEGADOR.includes(mime) && global.open ? global.open(url, '_blank') : null;
    if (!aba) {
      const link = global.document.createElement('a');
      link.href = url;
      link.download = nome;
      global.document.body.appendChild(link);
      link.click();
      link.remove();
    }
    // A aba nova precisa do endereço vivo enquanto carrega.
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    return;
  }

  const arquivo = new File(Paths.cache, nome);
  if (arquivo.exists) arquivo.delete();
  await arquivo.write(bytes);
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(arquivo.uri, { mimeType: mime, dialogTitle: nome });
  }
}
