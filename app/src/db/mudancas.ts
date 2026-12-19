// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Aviso de que algo foi gravado no banco (18/12/2026, app no computador). No
// celular cada tela recarrega quando volta pra frente; no computador a lista
// do meio e a barra lateral ficam à vista enquanto o item aberto à direita
// conclui, adia, apaga ou salva, e precisam saber que mudou. Várias gravações
// seguidas viram um aviso só.

type Ouvinte = () => void;

const ouvintes = new Set<Ouvinte>();
let avisoMarcado = false;

export function avisarMudanca(): void {
  if (avisoMarcado || ouvintes.size === 0) return;
  avisoMarcado = true;
  setTimeout(() => {
    avisoMarcado = false;
    for (const ouvinte of [...ouvintes]) ouvinte();
  }, 0);
}

// Devolve a função que para de ouvir (serve direto de limpeza num useEffect).
export function aoMudarDados(ouvinte: Ouvinte): () => void {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}
