// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Pareamento sem conta, sem e-mail, sem senha (mesma filosofia do app
// inteiro). O código de pareamento carrega DUAS coisas juntas:
//   - o id da "casa" (household), que o servidor usa só pra rotear o blob
//     cifrado entre os aparelhos pareados, nunca abre o conteúdo;
//   - a chave de cifra, que nunca é enviada ao servidor. Ela viaja só dentro
//     do código, de um aparelho pro outro (digitado ou por QR, decisão de UI
//     ainda pendente).
// Perder o código = perder acesso ao sync (não tem "esqueci a senha": o
// servidor não tem a chave pra recuperar).
import { paraBase32, deBase32 } from './base32';
import { gerarChave, TAMANHO_CHAVE_BYTES } from './criptografia';
import * as Crypto from 'expo-crypto';
import { hmac } from '@noble/hashes/hmac.js';
import { sha256 } from '@noble/hashes/sha2.js';
import { bytesToHex } from '@noble/hashes/utils.js';

const TAMANHO_HOUSEHOLD_ID_BYTES = 5; // 8 caracteres em base32

export interface CodigoPareamento {
  householdId: string; // o que o servidor vê
  chave: Uint8Array; // o que o servidor NUNCA vê
}

export async function gerarCodigoPareamento(): Promise<{ codigo: string; dados: CodigoPareamento }> {
  const householdIdBytes = await Crypto.getRandomBytesAsync(TAMANHO_HOUSEHOLD_ID_BYTES);
  const chave = await gerarChave();
  const householdId = paraBase32(householdIdBytes);
  const codigo = `ACV-${householdId}-${paraBase32(chave)}`;
  return { codigo, dados: { householdId, chave } };
}

// Prova de posse da chave, sem nunca enviar a chave em si pro servidor.
// Achado de segurança de 26/11/2026 (DECISOES.md): antes, `/pareamento/entrar`
// só checava o householdId, que o servidor já guarda e que não é o segredo
// (a chave é). Quem só descobrisse o householdId (print, cola parcial do
// código) conseguia entrar na casa e sobrescrever o blob sincronizado dos
// aparelhos de verdade. Agora os dois lados calculam este verificador a
// partir da chave, que nunca sai do aparelho: o servidor guarda só o
// verificador (HMAC, não reversível pra chave) e exige o mesmo valor pra
// deixar um aparelho novo entrar.
const CONTEXTO_VERIFICADOR = 'acervo-pareamento-verificador-v1';

export function calcularVerificador(chave: Uint8Array): string {
  return bytesToHex(hmac(sha256, chave, new TextEncoder().encode(CONTEXTO_VERIFICADOR)));
}

export function interpretarCodigoPareamento(codigo: string): CodigoPareamento {
  const partes = codigo
    .trim()
    .toUpperCase()
    .replace(/^ACV-?/, '')
    .split('-');
  const bruto = partes.join('');
  const householdIdLen = Math.ceil((TAMANHO_HOUSEHOLD_ID_BYTES * 8) / 5);
  const householdId = bruto.slice(0, householdIdLen);
  const chaveBase32 = bruto.slice(householdIdLen);
  const chave = deBase32(chaveBase32).slice(0, TAMANHO_CHAVE_BYTES);
  if (chave.length !== TAMANHO_CHAVE_BYTES) {
    throw new Error('Código de pareamento incompleto ou inválido.');
  }
  return { householdId, chave };
}
