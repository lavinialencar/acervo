// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { fontesDaPagina } from '../theme/fontesDaPagina';
import { semAcento } from './buscaGuias';
import { contarSaude } from '../db/saude';
import { lerBase64, montarCopia, montarCopiaDaSaude } from './copia';
import { escreverPagina } from './paginaDaCopia';
import { salvarArquivo } from './salvarArquivo';
import { paraDataIso } from './validadeDocumento';
import { ResumoCopia } from './resumoCopia';

// Ajustes > Fazer cópia agora (25/11/2026) e Perfil > Exportar perfil
// (24/12/2026, DECISOES.md parte 131). Sai um arquivo só, com os documentos, as
// fotos e os PDFs, que abre em qualquer navegador sem o Acervo e volta pelo
// "Importar uma cópia" (paginaDaCopia.ts). A ficha de emergência continua de fora
// de propósito, pra manter a promessa "nunca sai deste aparelho" (DECISOES.md
// 05/10, README princípio 2) mesmo quando é a própria pessoa exportando.
//
// Devolve o que entrou na cópia, pra tela dizer em números (30/11/2026). O
// dia do nome do arquivo é o dia local: em UTC, uma cópia feita às 22h no
// Brasil sairia com a data de amanhã.
export async function exportarDados(
  agora: Date = new Date(),
  soDe?: { id: string; nome: string }
): Promise<ResumoCopia> {
  const [copia, fontes] = await Promise.all([montarCopia(agora, soDe?.id, { semBytes: true }), fontesDaPagina()]);
  const nome = `acervo-${soDe ? nomeNoArquivo(soDe.nome) : 'copia'}-${paraDataIso(agora)}.html`;
  await salvarArquivo(
    nome,
    (escrever) => escreverPagina(copia, { soDe: soDe?.id, fontes }, lerBase64, escrever),
    'text/html',
    soDe ? `Exportar o perfil de ${soDe.nome}` : 'Cópia do Acervo'
  );
  return {
    pessoas: copia.pessoas.length,
    prazos: copia.pendencias.length,
    documentos: copia.documentos.length,
    arquivos: copia.documentos.reduce((n, d) => n + d.arquivos.length, 0),
    saudeDeFora: await contarSaude(soDe?.id),
  };
}

// Ajustes > Cópia da saúde (24/12/2026, parte 133): o arquivo que a cópia comum deixa de fora.
export async function exportarSaude(agora: Date = new Date()): Promise<{ registros: number; pessoas: number }> {
  const [copia, fontes] = await Promise.all([montarCopiaDaSaude(agora, { semBytes: true }), fontesDaPagina()]);
  await salvarArquivo(
    `acervo-saude-${paraDataIso(agora)}.html`,
    (escrever) => escreverPagina(copia, { fontes }, lerBase64, escrever),
    'text/html',
    'Cópia da saúde'
  );
  return { registros: copia.saude!.length, pessoas: copia.pessoas.length };
}

// "Vó Ângela" vira "vo-angela": nome de arquivo que todo aparelho aceita.
export function nomeNoArquivo(nome: string): string {
  return semAcento(nome).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'perfil';
}
