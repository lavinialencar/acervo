// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Abre o seletor de arquivo do sistema e devolve o texto do arquivo escolhido
// (29/11/2026, "Importar uma cópia"). Nada de digitar caminho: no app de loja
// é o seletor do celular; no web app, o do navegador. Devolve null se a
// pessoa desistir.
import { Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';

export async function escolherArquivoDeTexto(): Promise<string | null> {
  if (Platform.OS === 'web') {
    const doc = (globalThis as unknown as { document: any }).document;
    return new Promise((resolver) => {
      const campo = doc.createElement('input');
      campo.type = 'file';
      campo.accept = '.json,application/json';
      campo.onchange = async () => {
        const arquivo = campo.files?.[0];
        resolver(arquivo ? await arquivo.text() : null);
      };
      campo.oncancel = () => resolver(null);
      campo.click();
    });
  }
  const r = await DocumentPicker.getDocumentAsync({
    type: ['application/json', 'text/plain', '*/*'],
    copyToCacheDirectory: true,
    multiple: false,
  });
  if (r.canceled || !r.assets?.[0]) return null;
  return new File(r.assets[0].uri).text();
}
