// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { ArquivoInfo } from '../db/documentos';

// A carteira de papel na tela (24/12/2026, DECISOES parte 135): frente, verso, as outras fotos e os PDFs.
export type NaCarteira = ArquivoInfo & { documentoId: string };
export const FACES = ['Frente', 'Verso'] as const;
export type Face = (typeof FACES)[number];

// O que tem frente e verso e aparece como caderneta aberta (01/01/2027, parte 168, pedido dela: "onde precisar colocar
// frente e verso, coloca assim"): a carteira de vacinação, estes documentos e a importação.
const DE_DUAS_FACES = new Set(['RG ou CIN', 'CNH', 'Título de eleitor', 'Carteirinha do plano de saúde', 'Cartão do SUS', 'Carteira de trabalho', 'Carteira de vacinação', 'RG Animal']);
export const temDuasFaces = (tipo: string): boolean => DE_DUAS_FACES.has(tipo);
type Papel = { nome: string; mime: string };

const semExtensao = (nome: string) => nome.replace(/\.[^.]+$/, '');
const daFace = (nome: string, face: Face) => semExtensao(nome).toLowerCase() === face.toLowerCase();
// "rg-verso.jpg" já diz qual é. "Anverso" é a frente, e "universo" não é nada.
const DIZ_A_FACE: Record<Face, RegExp> = { Frente: /frente|anverso/i, Verso: /(?<!an|uni|di)verso|costas/i };
// O arquivo de antes da renovação (parte 170) fica guardado com este nome, no fim, e não ocupa frente nem verso.
const ANTIGO = 'Antes da renovação';
export const ehAntigo = (a: { nome: string }) => a.nome.startsWith(ANTIGO);
export const nomeDeAntigo = (nome: string, numero: number): string => `${ANTIGO} ${numero}${/\.[^.]+$/.exec(nome)?.[0] ?? ''}`;
export const ehPdf = (a: { mime: string }) => a.mime === 'application/pdf';

export function arquivosDaCarteira(documentos: { id: string; arquivos: ArquivoInfo[] }[]): NaCarteira[] {
  return documentos.flatMap((d) => d.arquivos.map((a) => ({ ...a, documentoId: d.id })));
}

// A foto que já estava guardada, com outro nome, ocupa a face que o nome diz ou a primeira livre, na ordem em que entrou.
export function facesDaCarteira<T extends Papel>(arquivos: T[]): { frente: T | null; verso: T | null; outras: T[]; pdfs: T[] } {
  const fotos = arquivos.filter((a) => !ehPdf(a) && !ehAntigo(a));
  const da = (face: Face) => fotos.find((f) => daFace(f.nome, face)) ?? fotos.find((f) => DIZ_A_FACE[face].test(f.nome)) ?? null;
  let frente = da('Frente');
  let verso = da('Verso');
  if (verso === frente) verso = null;
  const outras = fotos.filter((f) => f !== frente && f !== verso);
  if (!frente) frente = outras.shift() ?? null;
  if (!verso) verso = outras.shift() ?? null;
  return { frente, verso, outras: [...outras, ...arquivos.filter((a) => !ehPdf(a) && ehAntigo(a))], pdfs: arquivos.filter(ehPdf) };
}

// Com que nome cada arquivo novo entra: a face pedida, a que o nome do arquivo diz, a que estiver livre e, depois, "Foto 3". PDF fica com o dele.
export function nomesNaCarteira(arquivos: Papel[], novos: Papel[], face?: Face): string[] {
  const { frente, verso, outras } = facesDaCarteira(arquivos);
  const livres: Face[] = [...(frente ? [] : (['Frente'] as const)), ...(verso ? [] : (['Verso'] as const))];
  if (face && livres.includes(face)) livres.sort((a, b) => Number(b === face) - Number(a === face));
  // Escolhidos juntos, o verso pode vir antes da frente: quem diz qual é reserva o lugar antes dos outros.
  const reservada = new Map<Papel, Face>();
  for (const a of face ? [] : novos.filter((n) => !ehPdf(n))) {
    const dita = livres.find((f) => DIZ_A_FACE[f].test(a.nome));
    if (dita) reservada.set(a, livres.splice(livres.indexOf(dita), 1)[0]);
  }
  let numero = 2 + outras.length;
  return novos.map((a) => {
    if (ehPdf(a)) return a.nome;
    const ext = a.nome.includes('.') ? a.nome.split('.').pop()!.toLowerCase() : 'jpg';
    const livre = reservada.get(a) ?? livres.shift();
    return `${livre ?? `Foto ${++numero}`}.${ext}`;
  });
}

// As páginas da caderneta: frente e verso, mesmo vazias, e depois as outras fotos.
export function paginasDaCarteira<T extends Papel>(arquivos: T[]): { nome: string; face?: Face; arquivo: T | null }[] {
  const { frente, verso, outras } = facesDaCarteira(arquivos);
  return [
    { nome: 'Frente', face: 'Frente', arquivo: frente },
    { nome: 'Verso', face: 'Verso', arquivo: verso },
    ...outras.map((arquivo, i) => ({ nome: ehAntigo(arquivo) ? 'Antiga' : `Foto ${i + 3}`, arquivo })),
  ];
}
