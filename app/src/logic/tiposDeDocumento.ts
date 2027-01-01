// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Quais tipos aparecem em "Qual documento é?" (01/01/2027, parte 160). Os do bicho
// só entram quando há um pet no Acervo: quem não tem continua vendo os de antes.
//
// Atestado, CVI, passaporte e microchip são os que o Ministério da Agricultura pede
// pra viajar com cão ou gato (perguntas frequentes sobre viagens, lido em 01/01/2027):
// gov.br/agricultura, Vigilância Agropecuária, Animais de estimação.
import { TIPOS_DOCUMENTO } from '../db/documentos';
import { semAcento } from './buscaGuias';
import { ehDocumentoDePet, SO_DE_PET } from './familiaDocumento';
import type { PessoaNaTela } from './pessoas';

// Regra do Ministério só pra cão e gato, como o RG Animal do SinPatinhas.
const SO_CAO_E_GATO = ['RG Animal', 'Certificado Veterinário Internacional (CVI)', 'Passaporte de cão ou gato'];

export const ehCaoOuGato = (p: Pick<PessoaNaTela, 'especie'>): boolean => ['cachorro', 'gato'].includes(semAcento(p.especie ?? '').trim());

// Na ordem de quem procura: identidade, saúde, viagem, o resto.
export function tiposDoPet(p: Pick<PessoaNaTela, 'especie'>): string[] {
  const todos = ['RG Animal', 'Carteira de vacinação', 'Receita ou exame do pet', 'Comprovante do microchip', 'Comprovante de castração', 'Atestado de saúde animal', 'Certificado Veterinário Internacional (CVI)', 'Passaporte de cão ou gato', 'Pedigree ou termo de adoção', 'Outro'];
  // Sem a espécie anotada, mostra tudo.
  return !p.especie?.trim() || ehCaoOuGato(p) ? todos : todos.filter((t) => !SO_CAO_E_GATO.includes(t));
}

// `todos` é o "Ver todos os tipos". O tipo já escolhido nunca some da lista.
export function tiposPraEscolher(pessoas: PessoaNaTela[], donoId: string | null | undefined, atual: string, todos = false): { tipos: string[]; temMais: boolean } {
  const vivos = pessoas.filter((p) => p.perfil === 'pet' && !p.falecimento);
  const dono = pessoas.find((p) => p.id === donoId);
  const com = (tipos: string[]) => (atual && !tipos.includes(atual) ? [atual, ...tipos] : tipos);
  if (dono?.perfil === 'pet' && !todos) return { tipos: com(tiposDoPet(dono)), temMais: true };
  const semOsDoPet = dono ? dono.perfil !== 'pet' : vivos.length === 0;
  return { tipos: com(TIPOS_DOCUMENTO.filter((t) => !semOsDoPet || !SO_DE_PET.includes(t))), temMais: false };
}

// Documento de bicho com um bicho só: o dono já vai respondido.
export function donoDoTipo(pessoas: PessoaNaTela[], tipo: string, dono: string | null): string | null {
  const pets = pessoas.filter((p) => p.perfil === 'pet' && !p.falecimento);
  return !dono && ehDocumentoDePet(tipo) && pets.length === 1 ? pets[0].id : dono;
}
