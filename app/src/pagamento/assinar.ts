// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// O caminho inteiro da assinatura, do toque em "assinar" ao sync liberado
// (29/11/2026). Quem ainda não pareou vira o primeiro aparelho da casa na
// hora (sem conta, sem e-mail), porque a compra é da casa.
import { casaAtual, parearComoPrimeiroAparelho } from '../sync/clienteSync';
import { comprar, OpcaoDeCompra, prepararCompras, ResultadoCompra, restaurarCompras } from './compras';

async function garantirCasa(): Promise<string> {
  let casa = await casaAtual();
  if (!casa) {
    await parearComoPrimeiroAparelho();
    casa = await casaAtual();
  }
  if (!casa) throw new Error('Não deu pra preparar a sincronização deste aparelho.');
  return casa;
}

export async function assinarSync(opcao: OpcaoDeCompra): Promise<ResultadoCompra> {
  const casa = await garantirCasa();
  await prepararCompras(casa);
  return comprar(opcao);
}

export async function restaurarSync(): Promise<boolean> {
  const casa = await casaAtual();
  if (!casa) return false; // sem casa pareada, não há o que restaurar aqui
  await prepararCompras(casa);
  return restaurarCompras();
}
