// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { Guia } from '../../types/modelo';
import { guiaFilho } from './filho';
import { guiaSinistro } from './sinistro';
import { guiaMulta } from './multa';
import { guiaMudancaEndereco } from './mudancaEndereco';
import { guiaPensaoMorteInventario } from './pensaoMorteInventario';
import { guiaPreNatal } from './preNatal';
import { guiaDiplomaDigitalEmec } from './diplomaDigitalEmec';
import { guiaMarcaSociedade } from './marcaSociedade';
import { guiaRendaAutonomo } from './rendaAutonomo';
import { guiaCancelamentoServicos } from './cancelamentoServicos';
import { guiaAposentadoria } from './aposentadoria';
import { guiaPerdaDocumentosGolpe } from './perdaDocumentosGolpe';

// Ordem: os 3 da v0.1 primeiro (filho, sinistro, multa), depois os 9
// aprovados em 18/11/2026 (DECISOES.md), na mesma ordem em que foram
// reconferidos em fonte oficial.
export const guias: Guia[] = [
  guiaFilho,
  guiaSinistro,
  guiaMulta,
  guiaMudancaEndereco,
  guiaPensaoMorteInventario,
  guiaPreNatal,
  guiaDiplomaDigitalEmec,
  guiaMarcaSociedade,
  guiaRendaAutonomo,
  guiaCancelamentoServicos,
  guiaAposentadoria,
  guiaPerdaDocumentosGolpe,
];

export function getGuia(id: string): Guia | undefined {
  return guias.find((g) => g.id === id);
}
