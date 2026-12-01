// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// O que a pessoa lê depois de exportar ou importar a cópia (auditoria de
// 30/11/2026, P30): números de verdade, sem "pendência(s)", e o que ficou de
// fora dito na hora. Na tela, pendência é "prazo", como nas três direções
// visuais ("3 prazos e 3 documentos").

export interface ResumoCopia {
  prazos: number;
  documentos: number;
  arquivos?: number;
}

function contagem(n: number, singular: string, plural: string, nenhum: string): string {
  if (n === 0) return nenhum;
  return n === 1 ? `1 ${singular}` : `${n} ${plural}`;
}

export function resumoCopia({ prazos, documentos }: ResumoCopia): string {
  return `${contagem(prazos, 'prazo', 'prazos', 'nenhum prazo')} e ${contagem(documentos, 'documento', 'documentos', 'nenhum documento')}`;
}

export function textoCopiaPronta(resumo: ResumoCopia): string {
  const arquivos = resumo.arquivos ? `, com ${contagem(resumo.arquivos, 'arquivo', 'arquivos', '')}` : '';
  return (
    `Na cópia: ${resumoCopia(resumo)}${arquivos}. ` +
    'A ficha de emergência fica de fora de propósito: ela nunca sai deste aparelho.'
  );
}

export function textoCopiaImportada(resumo: ResumoCopia): string {
  return `Entraram ${resumoCopia(resumo)}. O que já estava aqui e era mais novo ficou como estava.`;
}
