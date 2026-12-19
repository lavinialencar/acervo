// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { useSyncExternalStore } from 'react';
import { Platform, useWindowDimensions } from 'react-native';
import { limitarLarguras, type EscolhaDeLarguras, type Larguras } from '../logic/computador';

// As larguras da barra e da lista que a pessoa arrastou no computador
// (19/12/2026). Ficam só neste navegador (localStorage), porque dependem da
// tela: não entram no banco do Acervo, na cópia nem na sincronização.
const CHAVE = 'acervo:larguras';
const ouvintes = new Set<() => void>();

function guarda(): Storage | null {
  if (Platform.OS !== 'web') return null;
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

const numero = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);

function ler(): EscolhaDeLarguras {
  try {
    const o = JSON.parse(guarda()?.getItem(CHAVE) ?? '{}');
    return { barra: numero(o?.barra), lista: numero(o?.lista) };
  } catch {
    return {};
  }
}

let escolha: EscolhaDeLarguras = ler();

// `gravar` falso durante o arrasto (só redesenha); verdadeiro ao soltar, no
// teclado e no clique duplo. `valor` indefinido volta ao padrão.
export function escolherLargura(qual: keyof EscolhaDeLarguras, valor: number | undefined, gravar: boolean): void {
  escolha = { ...escolha, [qual]: valor === undefined ? undefined : Math.round(valor) };
  if (gravar) {
    try {
      guarda()?.setItem(CHAVE, JSON.stringify(escolha));
    } catch {
      // Sem guarda (aba anônima cheia, por exemplo): vale até fechar a aba.
    }
  }
  ouvintes.forEach((f) => f());
}

function assinar(f: () => void) {
  ouvintes.add(f);
  return () => {
    ouvintes.delete(f);
  };
}

export function useLarguras(): Larguras {
  const atual = useSyncExternalStore(assinar, () => escolha, () => escolha);
  const { width } = useWindowDimensions();
  return limitarLarguras(atual, width);
}
