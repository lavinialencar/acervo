// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Compra do sync (29/11/2026, decisões dela: "Quero na estreia" e "Sim,
// RevenueCat"). O mesmo SDK cobre o iPhone (Apple), o Android (Google Play)
// e o web app (RevenueCat Web Billing, com a Stripe por trás).
//
// O "cliente" da compra é a casa: o householdId do pareamento, um código
// aleatório, sem nome nem e-mail. Assim a compra vale pra todos os aparelhos
// da casa, e o servidor de sync confere a mesma coisa no RevenueCat
// (sync-server/src/index.ts, fonteRevenueCat). Quem decide se sincroniza é o
// servidor; o que o app sabe aqui serve pra mostrar a tela certa.
import { Platform } from 'react-native';
import Purchases, { PACKAGE_TYPE, PURCHASES_ERROR_CODE, PurchasesPackage } from 'react-native-purchases';
import { ACESSO_SYNC, CHAVES_REVENUECAT } from './chaves';

export type TipoPlano = 'mensal' | 'anual' | 'vitalicio';

export interface OpcaoDeCompra {
  tipo: TipoPlano;
  preco: string; // já no formato da loja, ex.: "R$ 10,00"
  pacote: PurchasesPackage;
}

function chaveDaPlataforma(): string {
  if (Platform.OS === 'ios') return CHAVES_REVENUECAT.ios;
  if (Platform.OS === 'android') return CHAVES_REVENUECAT.android;
  if (Platform.OS === 'web') return CHAVES_REVENUECAT.web;
  return '';
}

export function comprasDisponiveis(): boolean {
  return chaveDaPlataforma() !== '';
}

let configurado = false;
let casaLogada: string | null = null;

// Sem casa: configura anônimo, só pra mostrar a oferta com o preço da loja.
// Com casa: a compra passa a ser da casa (logIn), antes de pagar.
export async function prepararCompras(householdId?: string): Promise<void> {
  if (!comprasDisponiveis()) throw new Error('A assinatura ainda não abriu neste aparelho.');
  if (!configurado) {
    Purchases.configure({ apiKey: chaveDaPlataforma(), appUserID: householdId ?? null });
    configurado = true;
    casaLogada = householdId ?? null;
    return;
  }
  if (householdId && casaLogada !== householdId) {
    await Purchases.logIn(householdId);
    casaLogada = householdId;
  }
}

// Mensal, anual e vitalício da oferta atual do painel do RevenueCat, nessa
// ordem (anual entrou em 29/11/2026, decisão dela: R$ 129 por ano).
export async function opcoesDoSync(): Promise<OpcaoDeCompra[]> {
  const ofertas = await Purchases.getOfferings();
  const pacotes = ofertas.current?.availablePackages ?? [];
  const opcoes: OpcaoDeCompra[] = [];
  for (const pacote of pacotes) {
    if (pacote.packageType === PACKAGE_TYPE.MONTHLY) opcoes.push({ tipo: 'mensal', preco: pacote.product.priceString, pacote });
    if (pacote.packageType === PACKAGE_TYPE.ANNUAL) opcoes.push({ tipo: 'anual', preco: pacote.product.priceString, pacote });
    if (pacote.packageType === PACKAGE_TYPE.LIFETIME) opcoes.push({ tipo: 'vitalicio', preco: pacote.product.priceString, pacote });
  }
  const ordem: Record<TipoPlano, number> = { mensal: 0, anual: 1, vitalicio: 2 };
  return opcoes.sort((a, b) => ordem[a.tipo] - ordem[b.tipo]);
}

export type ResultadoCompra = 'liberado' | 'desistiu' | 'pendente';

export async function comprar(opcao: OpcaoDeCompra): Promise<ResultadoCompra> {
  try {
    const { customerInfo } = await Purchases.purchasePackage(opcao.pacote);
    // "pendente": pagamento aceito mas ainda não confirmado (ex.: aprovação
    // de compra por responsável). O servidor libera quando confirmar.
    return customerInfo.entitlements.active[ACESSO_SYNC] ? 'liberado' : 'pendente';
  } catch (e) {
    const erro = e as { code?: string; userCancelled?: boolean };
    if (erro.userCancelled || erro.code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) return 'desistiu';
    throw new Error('A compra não foi concluída. Se aparecer alguma cobrança, toque em "Restaurar compras".');
  }
}

// "Restaurar compras" (a Apple exige o botão): pra quem já pagou e trocou de
// celular ou reinstalou o app.
export async function restaurarCompras(): Promise<boolean> {
  const info = await Purchases.restorePurchases();
  return !!info.entitlements.active[ACESSO_SYNC];
}
