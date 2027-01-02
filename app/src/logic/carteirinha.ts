// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { CAMPOS_FICHA } from './formularios';

// A ficha de emergência em carteirinha (31/12/2026, parte 155, escolha dela). Aqui só o que
// vai em cada lugar; quem desenha é components/Carteirinha.tsx. Tudo na ficha é opcional e de
// texto livre, então cada pedaço sabe viver sem os outros.
export interface DadosDaCarteirinha {
  nome: string;
  tipo: string;
  alergias: string;
  contato: { nome: string; telefone: string; discar: string | null } | null;
  anotados: { chave: string; rotulo: string; texto: string }[];
  faltam: { chave: string; rotulo: string }[];
}

export function dadosDaCarteirinha(dados: Record<string, string | undefined>): DadosDaCarteirinha {
  const ler = (chave: string) => (dados[chave] ?? '').trim();
  const [nomeDele, telefone] = [ler('contatoNome'), ler('contatoTelefone')];
  const semContato = !nomeDele && !telefone;
  return {
    nome: ler('nome'),
    tipo: tipoSanguineoNaTela(ler('tipoSanguineo')),
    alergias: ler('alergias'),
    contato: semContato ? null : { nome: nomeDele, telefone, discar: numeroPraDiscar(telefone) },
    anotados: CAMPOS_FICHA.filter((c) => ['condicoes', 'medicamentos'].includes(c.chave) && ler(c.chave)).map((c) => ({
      chave: c.chave,
      rotulo: c.rotulo,
      texto: ler(c.chave),
    })),
    // Sem contato nenhum, uma linha só: o telefone vem depois do nome.
    faltam: CAMPOS_FICHA.filter((c) => !ler(c.chave) && !(semContato && c.chave === 'contatoTelefone')).map((c) => ({
      chave: c.chave,
      rotulo: semContato && c.chave === 'contatoNome' ? 'Contato de emergência' : c.rotulo,
    })),
  };
}

// "o +" vira "O+", com o sinal de menos do tamanho do de mais. O que não é um tipo escrito
// assim ("O positivo", "não sei") fica como a pessoa escreveu.
export function tipoSanguineoNaTela(texto: string): string {
  const m = /^(AB|A|B|O)\s*([+-])$/i.exec(texto);
  return m ? m[1].toUpperCase() + (m[2] === '-' ? '\u2212' : '+') : texto;
}

// O número do "Ligar". Curto demais, ou com dois telefones no mesmo campo, não dá pra discar.
export function numeroPraDiscar(telefone: string): string | null {
  const numeros = telefone.replace(/\D/g, '');
  if (numeros.length < 8 || numeros.length > 14) return null;
  return telefone.trim().startsWith('+') ? `+${numeros}` : numeros;
}

// O tipo num toque (proposta 46, 01/01/2027, parte 170): de cima pra baixo, o mesmo grupo com o + e o -.
export const TIPOS_SANGUINEOS = ['A+', 'B+', 'AB+', 'O+', 'A-', 'B-', 'AB-', 'O-'] as const;
export const NAO_SEI_O_TIPO = 'Não sei';

// Como foi escrito antes ("o +", "O positivo") também acende o quadro certo.
export function tipoNoQuadro(texto: string): string | null {
  const t = texto.trim();
  if (/^n[ãa]o sei$/i.test(t)) return NAO_SEI_O_TIPO;
  const m = /^(AB|A|B|O)\s*(\+|-|\u2212|positivo|negativo)$/i.exec(t);
  return m ? m[1].toUpperCase() + (/^(\+|positivo)$/i.test(m[2]) ? '+' : '-') : null;
}

// Fora do app (tela de bloqueio) só vai o que ajuda quem socorre: "Não sei" fica de fora.
export const tipoPraSocorro = (texto: string | undefined): string | undefined => (texto && tipoNoQuadro(texto) !== NAO_SEI_O_TIPO ? texto : undefined);
