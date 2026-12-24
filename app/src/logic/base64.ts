// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Base64 de bytes, sem depender de atob/btoa (que trabalham com texto e não
// existem igual em todo motor JavaScript). Usado pra levar a foto ou o PDF de
// um documento dentro da cópia em JSON ("Exportar meus dados").
const ALFABETO = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const LETRA = Uint8Array.from(ALFABETO, (l) => l.charCodeAt(0));
const VALOR = new Uint8Array(128).fill(255);
LETRA.forEach((codigo, valor) => {
  VALOR[codigo] = valor;
});
const IGUAL = 61; // "=", o enchimento do fim
const POR_VEZ = 0x8000;

// Os códigos das letras num vetor só, e o texto de uma vez no fim: somando texto
// de 4 em 4 letras, uma cópia com 280 MB de fotos derrubava a página (24/12/2026).
export function bytesParaBase64(bytes: Uint8Array): string {
  const letras = new Uint8Array(Math.ceil(bytes.length / 3) * 4);
  let j = 0;
  for (let i = 0; i < bytes.length; i += 3) {
    const temB = i + 1 < bytes.length;
    const temC = i + 2 < bytes.length;
    const n = (bytes[i] << 16) | ((temB ? bytes[i + 1] : 0) << 8) | (temC ? bytes[i + 2] : 0);
    letras[j++] = LETRA[(n >> 18) & 63];
    letras[j++] = LETRA[(n >> 12) & 63];
    letras[j++] = temB ? LETRA[(n >> 6) & 63] : IGUAL;
    letras[j++] = temC ? LETRA[n & 63] : IGUAL;
  }
  const partes: string[] = [];
  for (let i = 0; i < letras.length; i += POR_VEZ) {
    partes.push(String.fromCharCode.apply(null, letras.subarray(i, i + POR_VEZ) as unknown as number[]));
  }
  return partes.join('');
}

// Pula o que não é do alfabeto (quebra de linha, "=" do fim).
export function base64ParaBytes(texto: string): Uint8Array {
  const bytes = new Uint8Array(Math.floor((texto.length * 3) / 4) + 3);
  let j = 0;
  let junto = 0;
  let quantas = 0;
  for (let i = 0; i < texto.length; i++) {
    const codigo = texto.charCodeAt(i);
    const valor = codigo < 128 ? VALOR[codigo] : 255;
    if (valor === 255) continue;
    junto = (junto << 6) | valor;
    quantas++;
    if (quantas === 4) {
      bytes[j++] = (junto >> 16) & 255;
      bytes[j++] = (junto >> 8) & 255;
      bytes[j++] = junto & 255;
      junto = 0;
      quantas = 0;
    }
  }
  if (quantas === 2) bytes[j++] = (junto >> 4) & 255;
  if (quantas === 3) {
    bytes[j++] = (junto >> 10) & 255;
    bytes[j++] = (junto >> 2) & 255;
  }
  return bytes.slice(0, j);
}
