// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import type { NomeDesenho } from '../components/desenhosGerados';
import type { PassoFeitoRow, PendenciaRow } from '../db';
import { ehValidadeDeDocumento } from './acervo';
import type { CorDeBloco } from './cores';
import { ehDeSaude } from './saude';

// O que já foi feito no ano, por assunto, no fim da Central (31/12/2026, parte 154): "9
// feitos em 2026", Família 4, Casa 3, Trabalho 2. Só conta: o nome de um remédio, de uma
// dose ou de um documento nunca aparece aqui.

export interface FaixaDoAno {
  assunto: string;
  desenho: NomeDesenho;
  cor: CorDeBloco;
  feitos: number;
}
export interface AnoFeito {
  ano: number;
  total: number;
  faixas: FaixaDoAno[];
}

type Assunto = Omit<FaixaDoAno, 'feitos'>;
const assunto = (nome: string, desenho: NomeDesenho, cor: CorDeBloco = 'blocoLilasClaro'): Assunto => ({ assunto: nome, desenho, cor });

// Os temas do site, em nome curto. Luto fica em cinza, como no resto do app.
export const ASSUNTO_DO_TEMA: Record<string, Assunto> = {
  familia: assunto('Família', 'urso'),
  casa: assunto('Casa', 'casa'),
  'trabalho-e-renda': assunto('Trabalho', 'maleta'),
  consumo: assunto('Consumo', 'sacola'),
  'documentos-e-golpe': assunto('Documentos', 'identidade'),
  'carro-e-transito': assunto('Trânsito', 'carro'),
  'perda-e-luto': assunto('Luto', 'flor', 'blocoCinza'),
};
const SAUDE = assunto('Saúde', 'estetoscopio');
const OUTROS = assunto('Outros', 'calendario');

const doGuia = (guiaId: string | null | undefined): Assunto => (guiaId && ASSUNTO_DO_TEMA[CATEGORIA_DO_GUIA[guiaId]]) || OUTROS;

type Prazo = Pick<PendenciaRow, 'id' | 'origem_guia_id' | 'concluida_em'>;
type Passo = Pick<PassoFeitoRow, 'guia_id' | 'feito_em'>;

// O ano é o do relógio da pessoa: o banco guarda a hora de Londres, e a noite de 31/12 em
// Belém já é 1º de janeiro lá.
function contar(prazos: Prazo[], passos: Passo[], ano: number): AnoFeito {
  const noAno = (quando: string | null) => quando !== null && new Date(quando).getFullYear() === ano;
  const feitos = [
    ...prazos
      .filter((p) => noAno(p.concluida_em))
      .map((p) => (ehValidadeDeDocumento(p) ? ASSUNTO_DO_TEMA['documentos-e-golpe'] : ehDeSaude(p) ? SAUDE : doGuia(p.origem_guia_id))),
    ...passos.filter((p) => noAno(p.feito_em)).map((p) => doGuia(p.guia_id)),
  ];
  const conta = new Map<Assunto, number>();
  for (const a of feitos) conta.set(a, (conta.get(a) ?? 0) + 1);
  const faixas = [...conta]
    .map(([a, n]) => ({ ...a, feitos: n }))
    .sort((a, b) => b.feitos - a.feitos || a.assunto.localeCompare(b.assunto, 'pt-BR'));
  return { ano, total: feitos.length, faixas };
}

// Nulo quando não há nada feito. Em janeiro, enquanto o ano novo está vazio, fica o ano que
// acabou: sem isso, a conta inteira sumia na virada, no dia em que mais se quer ver.
export function feitosDoAno(prazos: Prazo[], passos: Passo[], hoje: Date = new Date()): AnoFeito | null {
  const deste = contar(prazos, passos, hoje.getFullYear());
  if (deste.total > 0) return deste;
  const passado = hoje.getMonth() === 0 ? contar(prazos, passos, hoje.getFullYear() - 1) : deste;
  return passado.total > 0 ? passado : null;
}

export const tituloDoAno = ({ total, ano }: Pick<AnoFeito, 'total' | 'ano'>): string => `${total} ${total === 1 ? 'feito' : 'feitos'} em ${ano}`;

// A faixa mais cheia ocupa a largura toda e as outras são proporcionais a ela, sem ficar
// menores que o desenho, o nome e o número que levam dentro.
export function larguraDaFaixa(faixa: Pick<FaixaDoAno, 'assunto' | 'feitos'>, maior: number, largura: number): number {
  const minima = 86 + faixa.assunto.length * 9 + String(faixa.feitos).length * 13;
  return Math.round(Math.min(largura, Math.max(minima, (faixa.feitos / maior) * largura)));
}
