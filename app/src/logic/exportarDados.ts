// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { montarCopia } from './copia';
import { salvarArquivo } from './salvarArquivo';
import { paraDataIso } from './validadeDocumento';
import { ResumoCopia } from './resumoCopia';

// Ajustes > Exportar meus dados (25/11/2026). Desde 29/11/2026 sai a cópia
// completa (pendências e documentos com a foto ou o PDF, ver copia.ts), que
// volta pelo "Importar uma cópia". A ficha de emergência continua de fora de
// propósito, pra manter a promessa "nunca sai deste aparelho" (DECISOES.md
// 05/10, README princípio 2) mesmo quando é a própria pessoa exportando.
//
// Devolve o que entrou na cópia, pra tela dizer em números (30/11/2026). O
// dia do nome do arquivo é o dia local: em UTC, uma cópia feita às 22h no
// Brasil sairia com a data de amanhã.
export async function exportarDados(agora: Date = new Date()): Promise<ResumoCopia> {
  const copia = await montarCopia(agora);
  const dia = paraDataIso(agora);
  await salvarArquivo(`acervo-copia-${dia}.json`, JSON.stringify(copia), 'application/json', 'Exportar dados do Acervo');
  return {
    pessoas: copia.pessoas.length,
    prazos: copia.pendencias.length,
    documentos: copia.documentos.length,
    arquivos: copia.documentos.reduce((n, d) => n + d.arquivos.length, 0),
  };
}
