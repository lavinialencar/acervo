// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { useSyncExternalStore } from 'react';
import type { PessoaGuardada } from '../db/pessoas';
import type { ArquivoDoLote, Leitor } from './leitura/tipos';
import type { ItemDoLote } from './lote';

// O lote aberto mora fora da tela (24/12/2026, DECISOES parte 132). Até a parte 134, deitar o celular montava a
// tela de novo, e o trabalho de conferir 20 arquivos sumia. Isso não acontece mais, mas a leitura continua aqui fora: ela
// segue enquanto a tela se redesenha. Só na memória: fechar a página ou sair da tela apaga.
export interface EstadoDoLote {
  fase: 'escolher' | 'lendo' | 'conferir' | 'guardando' | 'guardado';
  itens: ItemDoLote[];
  pessoas: PessoaGuardada[];
  andamento: { feitos: number; total: number };
  recusados: { titulo: string; frase: string } | null;
  sobra: ArquivoDoLote[];
  // O arquivo aberto pra responder.
  aberto: string | null;
  guardados: { ids: string[]; frase: string };
}

export class LoteAberto {
  estado: EstadoDoLote = {
    fase: 'escolher',
    itens: [],
    pessoas: [],
    andamento: { feitos: 0, total: 0 },
    recusados: null,
    sobra: [],
    aberto: null,
    guardados: { ids: [], frase: '' },
  };
  leitor: Leitor | null = null;
  parou = false;
  // A soma do conteúdo de cada arquivo já lido, pra achar repetido.
  readonly somas = new Map<string, string>();
  private readonly ouvintes = new Set<() => void>();

  mudar(muda: Partial<EstadoDoLote>): void {
    this.estado = { ...this.estado, ...muda };
    this.ouvintes.forEach((avisar) => avisar());
  }

  mudarItens(muda: (itens: ItemDoLote[]) => ItemDoLote[]): void {
    this.mudar({ itens: muda(this.estado.itens) });
  }

  parar(): void {
    this.parou = true;
    this.leitor?.fechar();
  }

  readonly ouvir = (avisar: () => void) => {
    this.ouvintes.add(avisar);
    return () => void this.ouvintes.delete(avisar);
  };
}

const lotes = new Map<string, LoteAberto>();

// `tela` é a chave da tela na pilha: continua a mesma quando a pilha troca de desenho.
export function useLoteAberto(tela: string): LoteAberto {
  let lote = lotes.get(tela);
  if (!lote) lotes.set(tela, (lote = new LoteAberto()));
  const este = lote;
  useSyncExternalStore(este.ouvir, () => este.estado);
  return este;
}

export function esquecerLote(tela: string): void {
  lotes.get(tela)?.parar();
  lotes.delete(tela);
}
