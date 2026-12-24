// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Orquestra o pareamento e a sincronização de verdade: chama o servidor
// (sync-server/), cifra/decifra (criptografia.ts) e grava no banco local
// (../db). A chave de cifra e o token do aparelho ficam no cofre do sistema
// (Keychain/Keystore) no app de loja, e no armazenamento do site no web app
// (guardaSegura.ts).
import { apagarGuardado, guardar, lerGuardado } from './guardaSegura';
import { cifrar, decifrar } from './criptografia';
import { gerarCodigoPareamento, interpretarCodigoPareamento, calcularVerificador, CodigoPareamento } from './pareamento';
import { paraBase32, deBase32 } from './base32';
import {
  aplicarPassoFeitoDeFora,
  aplicarPendenciaDoSync,
  listarPassosFeitos,
  listarPendenciasParaSync,
  PassoFeitoRow,
  PendenciaRow,
} from '../db';

// Preenchido depois que o servidor for publicado de verdade (passo manual
// dela, ver sync-server/README.md). Até lá, sincronizar() falha com erro de
// rede claro, não silenciosamente.
export const SYNC_API_BASE_URL = 'https://acervo-sync.SUBSTITUIR-DEPOIS-DO-DEPLOY.workers.dev';

// Enquanto o endereço tiver o marcador, o servidor não está no ar: a entrada da sincronização some dos
// Ajustes (06/12/2026, o app abriu ao público no navegador e não pode levar a uma tela que falha).
export const SYNC_NO_AR = !SYNC_API_BASE_URL.includes('SUBSTITUIR');

const CHAVE_SECURE_STORE = 'acervo_sync_estado';

interface EstadoPareamento {
  householdId: string;
  chaveBase32: string;
  deviceToken: string;
}

async function lerEstado(): Promise<EstadoPareamento | null> {
  const bruto = await lerGuardado(CHAVE_SECURE_STORE);
  return bruto ? (JSON.parse(bruto) as EstadoPareamento) : null;
}

async function salvarEstado(estado: EstadoPareamento): Promise<void> {
  await guardar(CHAVE_SECURE_STORE, JSON.stringify(estado));
}

// A casa deste aparelho (o código aleatório do pareamento), ou null se não
// pareou. É o "cliente" da compra no RevenueCat (app/src/pagamento).
export async function casaAtual(): Promise<string | null> {
  return (await lerEstado())?.householdId ?? null;
}

// Pergunta ao servidor se a casa tem acesso ao sync pago (29/11/2026).
export interface EstadoAcesso {
  cobranca: boolean;
  temAcesso: boolean;
  plano?: 'assinatura' | 'vitalicio' | 'cortesia' | null;
  validoAte?: string | null;
}

export async function consultarAcesso(baseUrl: string = SYNC_API_BASE_URL): Promise<EstadoAcesso | null> {
  const estado = await lerEstado();
  if (!estado) return null;
  const r = await fetch(`${baseUrl}/acesso`, { headers: { Authorization: `Bearer ${estado.deviceToken}` } });
  if (!r.ok) throw await erroDoServidor(r, 'conferir');
  return (await r.json()) as EstadoAcesso;
}

export async function estaPareado(): Promise<boolean> {
  return (await lerEstado()) != null;
}

export async function desparear(): Promise<void> {
  await apagarGuardado(CHAVE_SECURE_STORE);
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
// O servidor oficial cobra pela sincronização (29/11/2026): casa sem
// assinatura nem vitalício recebe 402. A tela usa este erro pra mostrar a
// oferta, não um "erro de código". Os dados continuam no aparelho.
export class ErroSemAcesso extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = 'ErroSemAcesso';
  }
}

async function erroDoServidor(r: Response, acao: string): Promise<Error> {
  let mensagem: string | undefined;
  try {
    mensagem = ((await r.json()) as { erro?: string }).erro;
  } catch {
    // corpo sem JSON: fica a mensagem genérica
  }
  if (r.status === 402) {
    return new ErroSemAcesso(mensagem ?? 'A sincronização é paga: assinatura ou vitalício, pra todos os aparelhos do seu Acervo.');
  }
  if (r.status === 503 && mensagem) return new Error(mensagem);
  return new Error(`Não consegui ${acao} a sincronização (código ${r.status}).`);
}

export async function sincronizar(baseUrl: string = SYNC_API_BASE_URL): Promise<ResultadoSincronizacao> {
  const estado = await lerEstado();
  if (!estado) {
    throw new Error('Este aparelho ainda não foi pareado.');
  }
  const chave = deBase32(estado.chaveBase32);

  const pendencias = await listarPendenciasParaSync();
  // Passos feitos sem prazo vão no mesmo pacote cifrado (01/12/2026). Pacote
  // antigo, sem o campo, continua valendo.
  const passosFeitos = await listarPassosFeitos(undefined, { incluirDeFalecidos: true });
  const blobParaEnviar = await cifrar(JSON.stringify({ pendencias, passosFeitos }), chave);

  const envio = await fetch(`${baseUrl}/sync`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${estado.deviceToken}` },
    // Uint8Array é um BodyInit válido em tempo de execução (RN e fetch
    // padrão); o cast é só porque a tipagem de lib deste projeto não inclui
    // o DOM completo.
    body: blobParaEnviar as unknown as BodyInit,
  });
  if (!envio.ok) {
    throw await erroDoServidor(envio, 'enviar');
  }

  const baixa = await fetch(`${baseUrl}/sync`, {
    headers: { Authorization: `Bearer ${estado.deviceToken}` },
  });
  if (baixa.status === 204) {
    return { enviadas: pendencias.length, recebidas: 0 };
  }
  if (!baixa.ok) {
    throw await erroDoServidor(baixa, 'baixar');
  }

  const blobRecebido = new Uint8Array(await baixa.arrayBuffer());
  const textoRecebido = decifrar(blobRecebido, chave);
  const { pendencias: pendenciasRecebidas, passosFeitos: feitosRecebidos = [] } = JSON.parse(textoRecebido) as {
    pendencias: PendenciaRow[];
    passosFeitos?: PassoFeitoRow[];
  };

  for (const pendencia of pendenciasRecebidas) {
    await aplicarPendenciaDoSync(pendencia);
  }
  for (const feito of feitosRecebidos) {
    await aplicarPassoFeitoDeFora(feito);
  }

  return { enviadas: pendencias.length, recebidas: pendenciasRecebidas.length };
}
