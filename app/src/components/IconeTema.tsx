// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { View } from 'react-native';
import { corDoGuia } from '../logic/cores';
import { cor } from '../theme/tokens';
import { Desenho } from './Desenhos';
import { ICONES_TEMA, TEMA_DO_GUIA, TemaIcone } from './iconesTemaGerados';

// Ícone de tema do cartão de guia (DESIGN.md seções 7 e 8): os 18 objetos do
// site, um por tema, no traço de pincel da parte 136, com a parte pintada em
// azul em todos. Desde a parte 139 ele fica num quadrado na cor do assunto, como na
// lista do site; no azul, o traço é branco. É enfeite: o título já diz o assunto.

function temaDoGuia(guiaId: string): TemaIcone | undefined {
  return TEMA_DO_GUIA[guiaId];
}

export function IconeTema({ guiaId, tamanho = 48 }: { guiaId: string; tamanho?: number }) {
  const tema = temaDoGuia(guiaId);
  if (!tema) return null;
  const fundo = corDoGuia(guiaId);
  const noAzul = fundo === 'no';
  return (
    <View
      aria-hidden
      style={{ width: tamanho, height: tamanho, borderRadius: tamanho * 0.28, backgroundColor: cor[fundo], alignItems: 'center', justifyContent: 'center' }}
    >
      <Desenho
        nome={ICONES_TEMA[tema]}
        tamanho={Math.round(tamanho * 0.76)}
        corTraco={noAzul ? cor.papel : undefined}
        corNo={noAzul ? cor.blocoAmarelo : undefined}
      />
    </View>
  );
}
