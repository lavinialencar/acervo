// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { nomeDoDocumento } from './formularios';

// O documento aberto mostra primeiro o que falta guardar (proposta 49, 01/01/2027, parte 170). Só entra o que o tipo costuma
// trazer: certidão não vence, e número de CPF o Acervo não pede. O resto continua na lista, pra quem quiser anotar.
export type Falta = 'arquivo' | 'numero' | 'validade';

const COM_VALIDADE = new Set(['RG ou CIN', 'CNH', 'Passaporte', 'Apólice de seguro', 'Contrato', 'Carteirinha do plano de saúde', 'Atestado de saúde animal', 'Certificado Veterinário Internacional (CVI)', 'Passaporte de cão ou gato']);
const COM_NUMERO = new Set(['RG ou CIN', 'CNH', 'Passaporte', 'Título de eleitor', 'Certidão de nascimento', 'Certidão de casamento', 'Documento do carro (CRLV)', 'Apólice de seguro', 'Carteirinha do plano de saúde', 'Cartão do SUS', 'RG Animal', 'Certificado Veterinário Internacional (CVI)', 'Passaporte de cão ou gato', 'Comprovante do microchip']);

export function oQueFaltaNoDocumento(d: { tipo: string; numero: string; validade: string | null }, arquivos: number): Falta[] {
  const falta: Falta[] = [];
  if (arquivos === 0) falta.push('arquivo');
  if (!d.numero.trim() && COM_NUMERO.has(d.tipo)) falta.push('numero');
  if (!d.validade && COM_VALIDADE.has(d.tipo)) falta.push('validade');
  return falta;
}

// "CNH renovada", "Passaporte renovado".
export function tituloDaRenovacao(tipo: string): string {
  const nome = nomeDoDocumento('', tipo).replace(/\s*\(.*\)$/, '');
  return `${nome} ${/^(CNH|Carteir|Certid|Apólice|Receita)/.test(nome) ? 'renovada' : 'renovado'}`;
}

// Por que a data nova não serve, ou nulo. As duas em AAAA-MM-DD.
export function erroNaValidadeNova(nova: string | null, antiga: string | null | undefined, hoje: string): string | null {
  if (!nova) return 'Ponha a validade nova, ou toque em Pular.';
  if (nova === antiga) return 'Essa é a validade de antes. Ponha a que está no documento novo.';
  if (nova <= hoje) return 'Essa data já passou. Confira o ano.';
  return null;
}
