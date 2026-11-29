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

// Área Documentos (29/11/2026): foto ou PDF de um documento, em bytes. No
// navegador do celular o mesmo campo oferece tirar a foto na hora.
export interface ArquivoEscolhido {
  nome: string;
  mime: string;
  bytes: Uint8Array;
}

const MIME_POR_EXTENSAO: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  heic: 'image/heic',
  webp: 'image/webp',
  pdf: 'application/pdf',
};

export function mimeDoArquivo(nome: string, mimeInformado?: string | null): string {
  if (mimeInformado && mimeInformado !== 'application/octet-stream') return mimeInformado;
  const ext = nome.split('.').pop()?.toLowerCase() ?? '';
  return MIME_POR_EXTENSAO[ext] ?? (mimeInformado || 'application/octet-stream');
}

export async function escolherArquivoDeDocumento(): Promise<ArquivoEscolhido | null> {
  if (Platform.OS === 'web') {
    const doc = (globalThis as unknown as { document: any }).document;
    return new Promise((resolver) => {
      const campo = doc.createElement('input');
      campo.type = 'file';
      campo.accept = 'image/*,application/pdf';
      campo.onchange = async () => {
        const arquivo = campo.files?.[0];
        if (!arquivo) return resolver(null);
        resolver({
          nome: arquivo.name,
          mime: mimeDoArquivo(arquivo.name, arquivo.type),
          bytes: new Uint8Array(await arquivo.arrayBuffer()),
        });
      };
      campo.oncancel = () => resolver(null);
      campo.click();
    });
  }
  const r = await DocumentPicker.getDocumentAsync({
    type: ['image/*', 'application/pdf'],
    copyToCacheDirectory: true,
    multiple: false,
  });
  const asset = r.canceled ? null : r.assets?.[0];
  if (!asset) return null;
  return {
    nome: asset.name,
    mime: mimeDoArquivo(asset.name, asset.mimeType),
    bytes: await new File(asset.uri).bytes(),
  };
}
