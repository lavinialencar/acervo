// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Base64 de bytes, sem depender de atob/btoa (que trabalham com texto e não
// existem igual em todo motor JavaScript). Usado pra levar a foto ou o PDF de
// um documento dentro da cópia em JSON ("Exportar meus dados").
const ALFABETO = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

export function bytesParaBase64(bytes: Uint8Array): string {
  let saida = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const a = bytes[i];
    const b = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const c = i + 2 < bytes.length ? bytes[i + 2] : 0;
    const n = (a << 16) | (b << 8) | c;
    saida += ALFABETO[(n >> 18) & 63] + ALFABETO[(n >> 12) & 63];
    saida += i + 1 < bytes.length ? ALFABETO[(n >> 6) & 63] : '=';
    saida += i + 2 < bytes.length ? ALFABETO[n & 63] : '=';
  }
  return saida;
}

export function base64ParaBytes(texto: string): Uint8Array {
  const limpo = texto.replace(/[^A-Za-z0-9+/]/g, '');
  const bytes = new Uint8Array(Math.floor((limpo.length * 3) / 4));
  let j = 0;
  for (let i = 0; i < limpo.length; i += 4) {
    const n =
      (ALFABETO.indexOf(limpo[i]) << 18) |
      (ALFABETO.indexOf(limpo[i + 1]) << 12) |
      ((i + 2 < limpo.length ? ALFABETO.indexOf(limpo[i + 2]) : 0) << 6) |
      (i + 3 < limpo.length ? ALFABETO.indexOf(limpo[i + 3]) : 0);
    bytes[j++] = (n >> 16) & 255;
    if (i + 2 < limpo.length) bytes[j++] = (n >> 8) & 255;
    if (i + 3 < limpo.length) bytes[j++] = n & 255;
  }
  return bytes.slice(0, j);
}
