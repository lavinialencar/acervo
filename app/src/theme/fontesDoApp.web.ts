// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// No navegador (06/12/2026): as mesmas fontes em WOFF2, só com o alfabeto latino (app/public/fonts, do
// @fontsource, licença OFL). Os TTF do pacote somavam uns 920 KB e seguravam a primeira tela por 8,5 s no
// celular (Lighthouse); estes somam uns 140 KB e já descem junto com o JS (preload no public/index.html).
// Todo caractere do código do app cabe no recorte latino (conferido em 06/12/2026).
export const FONTES_DO_APP = {
  Inter_400Regular: '/fonts/inter-latin-400-normal.woff2',
  Inter_500Medium: '/fonts/inter-latin-500-normal.woff2',
  Inter_600SemiBold: '/fonts/inter-latin-600-normal.woff2',
  Inter_700Bold: '/fonts/inter-latin-700-normal.woff2',
  Inter_800ExtraBold: '/fonts/inter-latin-800-normal.woff2',
  Rubik_600SemiBold: '/fonts/rubik-latin-600-normal.woff2',
};
