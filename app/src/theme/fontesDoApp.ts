// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Fontes que o app carrega antes da primeira tela: Inter (texto) e DM Sans 700 (título), DESIGN.md seção 3.
// No iPhone e no Android vão os TTF: a Inter do pacote, a DM Sans de assets/fontes (site/scripts/fonte-titulo.py). No navegador entra o fontesDoApp.web.ts.
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from '@expo-google-fonts/inter';

export const FONTES_DO_APP = {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  DMSans_700Bold: require('../../assets/fontes/DMSans-Bold.ttf') as number,
};
