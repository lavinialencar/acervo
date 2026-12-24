// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { Platform } from 'react-native';
import type { FotoJpeg } from './pdf';

// A foto como o PDF aceita: JPEG de três cores, já de pé. No navegador ela é redesenhada em até 1600 px, o bastante pra
// ler a etiqueta impressa em meia folha. No app de loja só entra a que já é JPEG; a leitura do celular vem com o
// binário novo. Foto que não abre volta nula, e quem chama diz quantas ficaram de fora.
const LADO = 1600;

export function medirJpeg(bytes: Uint8Array): { largura: number; altura: number; cores: number } | null {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  for (let i = 2; i + 9 < bytes.length; ) {
    if (bytes[i] !== 0xff) return null;
    const marca = bytes[i + 1];
    // SOF: onde o arquivo diz o tamanho da imagem (menos DHT, JPG e DAC, que ficam na mesma faixa).
    if (marca >= 0xc0 && marca <= 0xcf && marca !== 0xc4 && marca !== 0xc8 && marca !== 0xcc) {
      return { altura: (bytes[i + 5] << 8) | bytes[i + 6], largura: (bytes[i + 7] << 8) | bytes[i + 8], cores: bytes[i + 9] };
    }
    i += 2 + ((bytes[i + 2] << 8) | bytes[i + 3]);
  }
  return null;
}

export async function fotoParaPdf(foto: { mime: string; bytes: Uint8Array }): Promise<FotoJpeg | null> {
  if (Platform.OS !== 'web') {
    const medida = medirJpeg(foto.bytes);
    return medida?.cores === 3 ? { bytes: foto.bytes, largura: medida.largura, altura: medida.altura } : null;
  }
  try {
    const janela = globalThis as any;
    const imagem = await janela.createImageBitmap(new Blob([foto.bytes as BlobPart], { type: foto.mime }), { imageOrientation: 'from-image' });
    const escala = Math.min(1, LADO / Math.max(imagem.width, imagem.height));
    const tela = janela.document.createElement('canvas');
    tela.width = Math.max(1, Math.round(imagem.width * escala));
    tela.height = Math.max(1, Math.round(imagem.height * escala));
    const pincel = tela.getContext('2d');
    pincel.fillStyle = '#FFFFFF';
    pincel.fillRect(0, 0, tela.width, tela.height);
    pincel.drawImage(imagem, 0, 0, tela.width, tela.height);
    imagem.close();
    const jpeg: Blob | null = await new Promise((pronto) => tela.toBlob(pronto, 'image/jpeg', 0.82));
    return jpeg ? { bytes: new Uint8Array(await jpeg.arrayBuffer()), largura: tela.width, altura: tela.height } : null;
  } catch {
    return null;
  }
}
