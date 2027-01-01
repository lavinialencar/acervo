// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Família de cada tipo de documento, pra cor do cartão na carteira
// (DESIGN.md seção 2, regra 6, 01/12/2026). Tipo que não está aqui, inclusive
// "Outro" e documento antigo sem tipo, cai em "outros".

import { semAcento } from './buscaGuias';

export type FamiliaDocumento = 'identidade' | 'transito' | 'viagem' | 'registro' | 'outros';

const FAMILIA_DO_TIPO: Record<string, FamiliaDocumento> = {
  'RG ou CIN': 'identidade',
  CPF: 'identidade',
  'Título de eleitor': 'identidade',
  CNH: 'transito',
  'Documento do carro (CRLV)': 'transito',
  Passaporte: 'viagem',
  'Certidão de nascimento': 'registro',
  'Certidão de casamento': 'registro',
  // Os do bicho (parte 160), e o RG Animal, que a pasta vazia já chamava de identidade.
  'RG Animal': 'identidade',
  'Comprovante do microchip': 'identidade',
  'Atestado de saúde animal': 'viagem',
  'Certificado Veterinário Internacional (CVI)': 'viagem',
  'Passaporte de cão ou gato': 'viagem',
  'Pedigree ou termo de adoção': 'registro',
};

export function familiaDoDocumento(tipo: string | null | undefined): FamiliaDocumento {
  return (tipo && FAMILIA_DO_TIPO[tipo]) || 'outros';
}

// Os tipos que só existem pra bicho (01/01/2027, parte 160). Aparecem só pra quem tem pet
// (tiposDeDocumento.ts), e na leitura de foto o dono deles só pode ser um pet.
export const SO_DE_PET: readonly string[] = [
  'Atestado de saúde animal',
  'Certificado Veterinário Internacional (CVI)',
  'Passaporte de cão ou gato',
  'Comprovante do microchip',
  'Comprovante de castração',
  'Pedigree ou termo de adoção',
  'Receita ou exame do pet',
];

// O RG Animal também é só de bicho, mas já aparecia pra todo mundo antes da lista de cima.
export const ehDocumentoDePet = (tipo: string | null | undefined): boolean => tipo === 'RG Animal' || SO_DE_PET.includes(tipo ?? '');

// Busca no topo da carteira (DESIGN.md seção 7): pelo nome e pelo tipo, sem
// acento e pelo começo de cada palavra ("cert" acha "Certidão de casamento").
// Desde 24/12/2026 também pelo nome do dono: "rg ana".
export function buscarDocumentos<T extends { nome: string; tipoDocumento?: string | null }>(
  docs: T[],
  texto: string,
  nomeDoDono: (doc: T) => string | null | undefined = () => null
): T[] {
  const termos = semAcento(texto).split(/[^a-z0-9]+/).filter(Boolean);
  if (termos.length === 0) return docs;
  return docs.filter((d) => {
    const palavras = semAcento(`${d.nome} ${d.tipoDocumento ?? ''} ${nomeDoDono(d) ?? ''}`).split(/[^a-z0-9]+/).filter(Boolean);
    return termos.every((t) => palavras.some((p) => p.startsWith(t)));
  });
}
