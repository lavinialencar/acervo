// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { ArquivoInfo } from '../db/documentos';

// A carteira de papel na tela (24/12/2026, DECISOES parte 133): frente, verso, as outras fotos e os PDFs.
export type NaCarteira = ArquivoInfo & { documentoId: string };
export const FACES = ['Frente', 'Verso'] as const;
export type Face = (typeof FACES)[number];

const semExtensao = (nome: string) => nome.replace(/\.[^.]+$/, '');
const daFace = (nome: string, face: Face) => semExtensao(nome).toLowerCase() === face.toLowerCase();
export const ehPdf = (a: { mime: string }) => a.mime === 'application/pdf';

export function arquivosDaCarteira(documentos: { id: string; arquivos: ArquivoInfo[] }[]): NaCarteira[] {
  return documentos.flatMap((d) => d.arquivos.map((a) => ({ ...a, documentoId: d.id })));
}

// A foto que já estava guardada, com outro nome, ocupa a primeira face livre, na ordem em que entrou.
export function facesDaCarteira(arquivos: NaCarteira[]): { frente: NaCarteira | null; verso: NaCarteira | null; outras: NaCarteira[]; pdfs: NaCarteira[] } {
  const fotos = arquivos.filter((a) => !ehPdf(a));
  let frente = fotos.find((f) => daFace(f.nome, 'Frente')) ?? null;
  let verso = fotos.find((f) => daFace(f.nome, 'Verso')) ?? null;
  const outras = fotos.filter((f) => f !== frente && f !== verso);
  if (!frente) frente = outras.shift() ?? null;
  if (!verso) verso = outras.shift() ?? null;
  return { frente, verso, outras, pdfs: arquivos.filter(ehPdf) };
}

// Com que nome cada arquivo novo entra: a face pedida, depois a que estiver livre, depois "Foto 3". PDF fica com o dele.
export function nomesNaCarteira(arquivos: NaCarteira[], novos: { nome: string; mime: string }[], face?: Face): string[] {
  const { frente, verso, outras } = facesDaCarteira(arquivos);
  const livres: Face[] = [...(frente ? [] : (['Frente'] as const)), ...(verso ? [] : (['Verso'] as const))];
  if (face && livres.includes(face)) livres.sort((a, b) => Number(b === face) - Number(a === face));
  let numero = 2 + outras.length;
  return novos.map((a) => {
    if (ehPdf(a)) return a.nome;
    const ext = a.nome.includes('.') ? a.nome.split('.').pop()!.toLowerCase() : 'jpg';
    const livre = livres.shift();
    return `${livre ?? `Foto ${++numero}`}.${ext}`;
  });
}
