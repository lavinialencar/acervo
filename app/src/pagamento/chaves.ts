// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Chaves públicas do RevenueCat, uma por plataforma (29/11/2026). Pública de
// verdade: foi feita pra ir dentro do app, só identifica o projeto; a chave
// secreta fica só no servidor de sync. Vazias até ela criar o projeto no
// RevenueCat: enquanto vazias, o app mostra a assinatura como "em breve".
// Pra testar sem loja, o RevenueCat dá uma chave de "Test Store" (começa com
// test_), que funciona no web app e no Expo Go.
export const CHAVES_REVENUECAT = {
  ios: '', // appl_...
  android: '', // goog_...
  web: '', // rcb_... (ou test_... pra testar)
};

// Nome (lookup key) do acesso que libera o sync, igual ao do painel do RevenueCat.
export const ACESSO_SYNC = 'sync';
