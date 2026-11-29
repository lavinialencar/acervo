// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Orquestra o pareamento e a sincronização de verdade: chama o servidor
// (sync-server/), cifra/decifra (criptografia.ts) e grava no banco local
// (../db). A chave de cifra e o token do aparelho ficam no SecureStore do
// sistema (Keychain/Keystore), nunca em texto puro.
import * as SecureStore from 'expo-secure-store';
import { cifrar, decifrar } from './criptografia';
import { gerarCodigoPareamento, interpretarCodigoPareamento, calcularVerificador, CodigoPareamento } from './pareamento';
import { paraBase32, deBase32 } from './base32';
import { listarPendenciasParaSync, aplicarPendenciaDoSync, PendenciaRow } from '../db';

// Preenchido depois que o servidor for publicado de verdade (passo manual
// dela, ver sync-server/README.md). Até lá, sincronizar() falha com erro de
// rede claro, não silenciosamente.
export const SYNC_API_BASE_URL = 'https://acervo-sync.SUBSTITUIR-DEPOIS-DO-DEPLOY.workers.dev';

const CHAVE_SECURE_STORE = 'acervo_sync_estado';

interface EstadoPareamento {
  householdId: string;
  chaveBase32: string;
  deviceToken: string;
}

async function lerEstado(): Promise<EstadoPareamento | null> {
  const bruto = await SecureStore.getItemAsync(CHAVE_SECURE_STORE);
  return bruto ? (JSON.parse(bruto) as EstadoPareamento) : null;
}

async function salvarEstado(estado: EstadoPareamento): Promise<void> {
  await SecureStore.setItemAsync(CHAVE_SECURE_STORE, JSON.stringify(estado));
}

export async function estaPareado(): Promise<boolean> {
  return (await lerEstado()) != null;
}

export async function desparear(): Promise<void> {
  await SecureStore.deleteItemAsync(CHAVE_SECURE_STORE);
}

// Primeiro aparelho de uma "casa": cria o pareamento e devolve o código pra
// mostrar na tela, pro segundo aparelho digitar.
export async function parearComoPrimeiroAparelho(
  baseUrl: string = SYNC_API_BASE_URL
): Promise<{ codigoParaCompartilhar: string }> {
  const { codigo, dados } = await gerarCodigoPareamento();

  const resposta = await fetch(`${baseUrl}/pareamento/iniciar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ householdId: dados.householdId, verificador: calcularVerificador(dados.chave) }),
  });
  if (!resposta.ok) {
    throw new Error(`Não consegui iniciar o pareamento (código ${resposta.status}).`);
  }
  const { deviceToken } = (await resposta.json()) as { deviceToken: string };

  await salvarEstado({
    householdId: dados.householdId,
    chaveBase32: paraBase32(dados.chave),
    deviceToken,
  });

  return { codigoParaCompartilhar: codigo };
}

// Segundo aparelho (e seguintes): entra numa casa já existente a partir do
// código que o primeiro aparelho mostrou.
export async function parearComCodigo(codigo: string, baseUrl: string = SYNC_API_BASE_URL): Promise<void> {
  const dados: CodigoPareamento = interpretarCodigoPareamento(codigo);

  const resposta = await fetch(`${baseUrl}/pareamento/entrar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ householdId: dados.householdId, verificador: calcularVerificador(dados.chave) }),
  });
  if (!resposta.ok) {
    throw new Error(`Código não encontrado ou inválido (código ${resposta.status}).`);
  }
  const { deviceToken } = (await resposta.json()) as { deviceToken: string };

  await salvarEstado({
    householdId: dados.householdId,
    chaveBase32: paraBase32(dados.chave),
    deviceToken,
  });
}

export interface ResultadoSincronizacao {
  enviadas: number;
  recebidas: number;
}

// Envia o estado local e baixa o do outro aparelho, mesclando por
// atualizado_em (ver aplicarPendenciaDoSync em ../db). Nunca toca na ficha de
// emergência, ela não participa do sync (decisão de 05/10/2026).
export async function sincronizar(baseUrl: string = SYNC_API_BASE_URL): Promise<ResultadoSincronizacao> {
  const estado = await lerEstado();
  if (!estado) {
    throw new Error('Este aparelho ainda não foi pareado.');
  }
  const chave = deBase32(estado.chaveBase32);

  const pendencias = await listarPendenciasParaSync();
  const blobParaEnviar = await cifrar(JSON.stringify({ pendencias }), chave);

  const envio = await fetch(`${baseUrl}/sync`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${estado.deviceToken}` },
    // Uint8Array é um BodyInit válido em tempo de execução (RN e fetch
    // padrão); o cast é só porque a tipagem de lib deste projeto não inclui
    // o DOM completo.
    body: blobParaEnviar as unknown as BodyInit,
  });
  if (!envio.ok) {
    throw new Error(`Não consegui enviar a sincronização (código ${envio.status}).`);
  }

  const baixa = await fetch(`${baseUrl}/sync`, {
    headers: { Authorization: `Bearer ${estado.deviceToken}` },
  });
  if (baixa.status === 204) {
    return { enviadas: pendencias.length, recebidas: 0 };
  }
  if (!baixa.ok) {
    throw new Error(`Não consegui baixar a sincronização (código ${baixa.status}).`);
  }

  const blobRecebido = new Uint8Array(await baixa.arrayBuffer());
  const textoRecebido = decifrar(blobRecebido, chave);
  const { pendencias: pendenciasRecebidas } = JSON.parse(textoRecebido) as { pendencias: PendenciaRow[] };

  for (const pendencia of pendenciasRecebidas) {
    await aplicarPendenciaDoSync(pendencia);
  }

  return { enviadas: pendencias.length, recebidas: pendenciasRecebidas.length };
}
