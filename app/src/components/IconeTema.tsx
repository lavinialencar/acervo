// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Desenho } from './Desenhos';
import { ICONES_TEMA, TEMA_DO_GUIA, TemaIcone } from './iconesTemaGerados';

// Ícone de tema do cartão de guia (DESIGN.md seções 7 e 8): os 18 objetos do
// site, um por tema, no traço de pincel da parte 136, com a parte pintada em
// azul em todos. É enfeite: o título do cartão já diz o assunto.

export function temaDoGuia(guiaId: string): TemaIcone | undefined {
  return TEMA_DO_GUIA[guiaId];
}

export function IconeTema({ tema, tamanho = 44 }: { tema: TemaIcone; tamanho?: number }) {
  return <Desenho nome={ICONES_TEMA[tema]} tamanho={tamanho} />;
}
