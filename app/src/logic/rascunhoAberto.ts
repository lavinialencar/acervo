// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { useSyncExternalStore } from 'react';

// O rascunho de um formulário mora fora da tela (24/12/2026, DECISOES parte 133), como o lote de logic/loteAberto.ts.
// Deitar o celular passa de 800 px, a pilha de telas troca e a tela é montada de novo: guardado nela, o que a pessoa já
// tinha respondido sumia. Só na memória: guardar, sair da tela ou fechar a página apaga.
export class RascunhoAberto<E extends object> {
  private readonly ouvintes = new Set<() => void>();
  constructor(public estado: E) {}

  mudar(muda: Partial<E> | ((e: E) => Partial<E>)): void {
    this.estado = { ...this.estado, ...(typeof muda === 'function' ? muda(this.estado) : muda) };
    this.ouvintes.forEach((avisar) => avisar());
  }

  readonly ouvir = (avisar: () => void) => {
    this.ouvintes.add(avisar);
    return () => void this.ouvintes.delete(avisar);
  };
}

const rascunhos = new Map<string, RascunhoAberto<any>>();

export function pegarRascunho<E extends object>(chave: string, inicial: () => E): RascunhoAberto<E> {
  let r = rascunhos.get(chave);
  if (!r) rascunhos.set(chave, (r = new RascunhoAberto(inicial())));
  return r;
}

// `chave` começa pela chave da tela na pilha, que continua a mesma quando a pilha troca de desenho.
export function useRascunho<E extends object>(chave: string, inicial: () => E): RascunhoAberto<E> {
  const este = pegarRascunho(chave, inicial);
  useSyncExternalStore(este.ouvir, () => este.estado);
  return este;
}

export function esquecerRascunho(chave: string): void {
  rascunhos.delete(chave);
}
