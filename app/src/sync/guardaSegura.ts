// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Onde o pareamento do sync fica guardado (chave de cifra e token do
// aparelho). No app de loja: o cofre do sistema (Keychain no iPhone,
// Keystore no Android), pelo expo-secure-store. No web app (29/11/2026): o
// expo-secure-store não existe no navegador (o módulo web dele é vazio), e
// sem isto o pareamento, e portanto o sync pago, quebrava. Lá vai pro
// armazenamento do próprio site: só o código do Acervo, no mesmo endereço,
// lê; é menos protegido que o cofre do celular, e por isso a política de
// privacidade diz que no navegador quem protege é o bloqueio do aparelho.
//
// Detecta o navegador por `document`, sem importar react-native: assim os
// testes (Node, sem document) seguem pelo caminho do app de loja.
import * as SecureStore from 'expo-secure-store';

function armazenamentoDoNavegador(): Storage | null {
  const g = globalThis as unknown as { document?: unknown; localStorage?: Storage };
  return g.document && g.localStorage ? g.localStorage : null;
}

export async function lerGuardado(chave: string): Promise<string | null> {
  const web = armazenamentoDoNavegador();
  return web ? web.getItem(chave) : SecureStore.getItemAsync(chave);
}

export async function guardar(chave: string, valor: string): Promise<void> {
  const web = armazenamentoDoNavegador();
  if (web) web.setItem(chave, valor);
  else await SecureStore.setItemAsync(chave, valor);
}

export async function apagarGuardado(chave: string): Promise<void> {
  const web = armazenamentoDoNavegador();
  if (web) web.removeItem(chave);
  else await SecureStore.deleteItemAsync(chave);
}
