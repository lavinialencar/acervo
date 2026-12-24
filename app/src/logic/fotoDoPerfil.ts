// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { Platform } from 'react-native';
import type { ArquivoEscolhido } from './escolherArquivo';

// A foto do perfil é um rosto de até 104 px na tela. A foto do celular tem uns
// 5 MB; no navegador ela é cortada no quadrado do meio e guardada em 512 px, sem
// sair do aparelho. O corte também prova que o navegador sabe mostrar a foto: a
// HEIC do iPhone não abre no Chrome, e a pessoa lê isso na hora.
const LADO = 512;

export async function prepararFotoDoPerfil(foto: ArquivoEscolhido): Promise<ArquivoEscolhido> {
  if (Platform.OS !== 'web') return foto;
  const janela = globalThis as unknown as {
    document: any;
    createImageBitmap: (b: Blob, o: { imageOrientation: 'from-image' }) => Promise<{ width: number; height: number; close: () => void }>;
  };
  // A câmera do celular grava deitado e anota o giro: 'from-image' aplica.
  const imagem = await janela.createImageBitmap(new Blob([foto.bytes as BlobPart], { type: foto.mime }), {
    imageOrientation: 'from-image',
  });
  const corte = Math.min(imagem.width, imagem.height);
  const lado = Math.min(LADO, corte);
  const tela = janela.document.createElement('canvas');
  tela.width = lado;
  tela.height = lado;
  const pincel = tela.getContext('2d');
  // PNG com fundo transparente ficaria preto no JPEG.
  pincel.fillStyle = '#FFFFFF';
  pincel.fillRect(0, 0, lado, lado);
  pincel.drawImage(imagem, (imagem.width - corte) / 2, (imagem.height - corte) / 2, corte, corte, 0, 0, lado, lado);
  imagem.close();
  const jpeg: Blob | null = await new Promise((pronto) => tela.toBlob(pronto, 'image/jpeg', 0.86));
  if (!jpeg) throw new Error('A foto não pôde ser lida.');
  return { nome: 'foto-do-perfil.jpg', mime: 'image/jpeg', bytes: new Uint8Array(await jpeg.arrayBuffer()) };
}
