// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Cifra de ponta a ponta do sync (decisão de 22-23/11/2026, DECISOES.md): o
// servidor de sync nunca vê o conteúdo, só o blob cifrado. AES-256-GCM via
// @noble/ciphers (puro JS, auditado, sem dependência nativa) e aleatoriedade
// de verdade via expo-crypto.
import { gcm } from '@noble/ciphers/aes.js';
import * as Crypto from 'expo-crypto';

export const TAMANHO_CHAVE_BYTES = 32; // AES-256
const TAMANHO_NONCE_BYTES = 12; // padrão recomendado pro GCM

export async function gerarChave(): Promise<Uint8Array> {
  return await Crypto.getRandomBytesAsync(TAMANHO_CHAVE_BYTES);
}

export async function cifrar(dados: string, chave: Uint8Array): Promise<Uint8Array> {
  const nonce = await Crypto.getRandomBytesAsync(TAMANHO_NONCE_BYTES);
  const textoClaro = new TextEncoder().encode(dados);
  const cifrado = gcm(chave, nonce).encrypt(textoClaro);
  // nonce vai junto do blob (não é segredo, só precisa ser único por cifragem)
  const blob = new Uint8Array(nonce.length + cifrado.length);
  blob.set(nonce, 0);
  blob.set(cifrado, nonce.length);
  return blob;
}

export function decifrar(blob: Uint8Array, chave: Uint8Array): string {
  const nonce = blob.slice(0, TAMANHO_NONCE_BYTES);
  const cifrado = blob.slice(TAMANHO_NONCE_BYTES);
  const textoClaro = gcm(chave, nonce).decrypt(cifrado);
  return new TextDecoder().decode(textoClaro);
}
