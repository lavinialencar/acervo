// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { bytesParaBase64 } from '../logic/base64';
import { FONTES_DO_APP } from './fontesDoApp.web';

const NA_PAGINA: [string, number, string][] = [
  ['Inter', 400, FONTES_DO_APP.Inter_400Regular],
  ['Inter', 600, FONTES_DO_APP.Inter_600SemiBold],
  ['DM Sans', 700, FONTES_DO_APP.DMSans_700Bold],
];

// As fontes do Acervo dentro do arquivo exportado (uns 90 KB): ele abre sem
// internet, então não tem de onde baixar. Vem do que o app já guardou pra
// funcionar sem internet; se alguma faltar, a página usa a fonte do sistema.
export async function fontesDaPagina(): Promise<string> {
  const regras = await Promise.all(
    NA_PAGINA.map(async ([familia, peso, endereco]) => {
      try {
        const r = await fetch(endereco);
        if (!r.ok) return '';
        const base64 = bytesParaBase64(new Uint8Array(await r.arrayBuffer()));
        return `@font-face{font-family:"${familia}";font-weight:${peso};src:url(data:font/woff2;base64,${base64}) format("woff2")}`;
      } catch {
        return '';
      }
    })
  );
  return regras.join('');
}
