// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { Guia } from '../types/modelo';
import type { NomeDesenho } from '../components/desenhosGerados';
import { contarPrazos } from './marcarEvento';

// A grade do + (DESIGN.md seção 7, X1, tela final aprovada em 01/12/2026):
// "O que aconteceu?", com os seis momentos mais comuns, cada um com o desenho
// pequeno, o nome e uma frase. A pergunta da data fica aqui quando o guia não
// traz a dele (perguntaData).
export interface EventoDaGrade {
  guiaId: string;
  nome: string;
  // O nome no quadro de três por fileira, quando o inteiro não cabe.
  curto?: string;
  frase: string;
  desenho: NomeDesenho;
  pergunta?: string;
  // "Dia 11 do bebê" no topo do guia (DESIGN.md seção 7, M2).
  rotuloDoDia?: string;
  // "5 dias desde a mudança"; sem isto, "desde o evento".
  desde?: string;
}

export const EVENTOS_DA_GRADE: EventoDaGrade[] = [
  { guiaId: 'filho', nome: 'Bebê nasceu', frase: 'Registro e licença', desenho: 'sapatinho', pergunta: 'Quando o bebê nasceu?', rotuloDoDia: 'do bebê' },
  { guiaId: 'pensao-morte-inventario', nome: 'Alguém morreu', frase: 'Óbito e pensão', desenho: 'flor', pergunta: 'Em que dia foi a morte?' },
  { guiaId: 'multa', nome: 'Recebi uma multa', curto: 'Recebi multa', frase: 'Defesa e recurso', desenho: 'carro' },
  { guiaId: 'perda-documentos-golpe', nome: 'Caí num golpe', frase: 'Banco e Pix', desenho: 'alerta' },
  { guiaId: 'mudanca-endereco', nome: 'Mudei de casa', frase: 'Endereço nos órgãos', desenho: 'casa', pergunta: 'Quando foi a mudança?', desde: 'a mudança' },
  { guiaId: 'rescisao', nome: 'Saí do emprego', frase: 'Rescisão e FGTS', desenho: 'maleta', desde: 'a saída' },
];

// Os cinco que a Central sem prazo mostra (01/01/2027, parte 156). Morte fica fora: quem
// abre o app pela primeira vez não dá de cara com ela, e "Ver todos" leva até lá.
export const EVENTOS_DO_COMECO: EventoDaGrade[] = ['mudanca-endereco', 'filho', 'multa', 'rescisao', 'perda-documentos-golpe'].map(
  (id) => EVENTOS_DA_GRADE.find((e) => e.guiaId === id)!
);

const DA_GRADE = new Map(EVENTOS_DA_GRADE.map((e) => [e.guiaId, e]));

export function perguntaDaData(guia: Guia): string {
  return guia.perguntaData ?? DA_GRADE.get(guia.id)?.pergunta ?? 'Quando aconteceu?';
}

// A fila dos últimos sete dias só ajuda quando o evento acabou de acontecer. Validade, calendário que fechou e período
// aquisitivo são datas de meses atrás ou do futuro: ali a tela já abre nos três campos.
export function aconteceHaPouco(guia: Guia): boolean {
  return !/validade|última atualização|calendário|período aquisitivo/.test(perguntaDaData(guia));
}

// "Dia 11 do bebê"; nos outros guias, "11 dias desde o evento".
export function textoDoDia(guia: Guia, dias: number): string {
  const { rotuloDoDia, desde = 'o evento' } = DA_GRADE.get(guia.id) ?? {};
  if (rotuloDoDia) return `Dia ${dias} ${rotuloDoDia}`;
  return dias === 1 ? `1 dia desde ${desde}` : `${dias} dias desde ${desde}`;
}

export function nomeDoEvento(guia: Guia): string {
  return DA_GRADE.get(guia.id)?.nome ?? guia.titulo;
}

// Guia sem prazo com data (multa, golpe) não tem data pra marcar: o botão
// do cartão abre o guia em vez de prometer prazo que não existe.
export function acaoDoEvento(guia: Guia): 'Marcar' | 'Ver o guia' {
  return contarPrazos(guia) > 0 ? 'Marcar' : 'Ver o guia';
}
