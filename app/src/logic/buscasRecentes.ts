// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { semAcento } from './buscaGuias';

// "Você procurou", na busca do Acervo (01/01/2027, parte 156). Fica na tabela `config`, só
// neste aparelho: não entra na cópia nem na sincronização, e sai em "Apagar todos os dados".
export const CHAVE_DAS_BUSCAS = 'buscas_recentes';
const QUANTAS = 5;
const MAIOR = 40;

export function lerBuscas(guardado: string | null): string[] {
  try {
    const lista = JSON.parse(guardado ?? '[]');
    return Array.isArray(lista) ? lista.filter((x): x is string => typeof x === 'string').slice(0, QUANTAS) : [];
  } catch {
    return [];
  }
}

// A mais nova na frente, sem repetir ("CNH" e "cnh" são a mesma). Uma letra só não é busca.
export function comBusca(lista: string[], texto: string): string[] {
  const nova = texto.trim().replace(/\s+/g, ' ').slice(0, MAIOR).trim();
  if (nova.length < 2) return lista;
  return [nova, ...lista.filter((x) => semAcento(x) !== semAcento(nova))].slice(0, QUANTAS);
}
