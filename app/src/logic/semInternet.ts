// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Web app (23/12/2026, DECISOES parte 128): liga o sw.js, que guarda os
// arquivos do app no navegador pra ele abrir sem internet. As regras estão em
// scripts/sw-modelo.js. Espera a página terminar de carregar, pra não disputar
// a rede com a primeira abertura. Falhou (navegador antigo, aba anônima do
// Firefox), o app segue igual, só que precisando de internet pra abrir.
import { Platform } from 'react-native';

type Janela = {
  navigator?: { serviceWorker?: { register: (caminho: string) => Promise<unknown> } };
  document?: { readyState: string };
  addEventListener?: (evento: string, ouvinte: () => void, opcoes?: { once: boolean }) => void;
};

export function abrirSemInternet(emDesenvolvimento: boolean = __DEV__): void {
  if (Platform.OS !== 'web' || emDesenvolvimento) return;
  const janela = globalThis as unknown as Janela;
  const sw = janela.navigator?.serviceWorker;
  if (!sw) return;
  const ligar = () => {
    sw.register('/sw.js').catch(() => {});
  };
  if (janela.document?.readyState === 'complete') ligar();
  else janela.addEventListener?.('load', ligar, { once: true });
}
