// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import type { NomeDesenho } from '../components/desenhosGerados';
import { ASSUNTO_DO_TEMA } from './ano';

// Os assuntos no alto da aba Guias (31/12/2026, parte 155, escolha dela): os temas do site, com
// o nome curto e o desenho do ano em faixas. Luto fica por último e em cinza.
export type Assunto = 'todos' | (string & {});

const ORDEM = ['familia', 'casa', 'trabalho-e-renda', 'carro-e-transito', 'consumo', 'documentos-e-golpe', 'perda-e-luto'];

export const ASSUNTOS: { id: Assunto; nome: string; desenho: NomeDesenho; luto?: boolean }[] = [
  { id: 'todos', nome: 'Todos', desenho: 'livro' },
  ...ORDEM.map((id) => ({
    id,
    nome: ASSUNTO_DO_TEMA[id].assunto,
    desenho: ASSUNTO_DO_TEMA[id].desenho,
    luto: ASSUNTO_DO_TEMA[id].cor === 'blocoCinza',
  })),
];

// Na ordem de sempre: escolher um assunto só tira os outros da frente.
export function guiasDoAssunto<T extends { id: string }>(guias: T[], assunto: Assunto): T[] {
  return assunto === 'todos' ? guias : guias.filter((g) => CATEGORIA_DO_GUIA[g.id] === assunto);
}
