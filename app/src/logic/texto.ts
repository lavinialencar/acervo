// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Título sem palavra sozinha na última linha (regra dela de conferir quebra
// de linha em toda peça). Os títulos vêm dos dados e têm tamanho variado, e o
// React Native não tem "text-wrap: balance": junta as duas últimas palavras
// com um espaço que não quebra, então a última linha tem pelo menos duas.
export function semViuva(texto: string): string {
  const t = texto.trim();
  const i = t.lastIndexOf(' ');
  if (i <= 0) return t;
  return t.slice(0, i) + ' ' + t.slice(i + 1);
}

// O mesmo, pra coluna estreita dos blocos: a última dupla só fica colada se couber
// ("demais dependentes" não cabe em 148), e a letra diminui até a palavra mais
// comprida entrar inteira. 0,6 é a largura de cada letra nas palavras compridas mais
// largas do app ("Documentos", "acompanhante") em DM Sans 700.
const LARGURA_DA_LETRA = 0.6;
export function tituloQueCabe(texto: string, largura: number, letra: number, minima = 12): { texto: string; letra: number } {
  const palavras = texto.trim().split(/\s+/);
  const maior = Math.max(...palavras.flatMap((p) => p.split(/[-\u2011]/)).map((p) => p.length), 1);
  const tamanho = Math.max(minima, Math.min(letra, Math.floor(largura / (maior * LARGURA_DA_LETRA))));
  // Palavra composta que não cabe numa linha volta a partir no hífen: "salário-" e
  // "maternidade", em vez de "salário-matern" e "idade".
  if (palavras.some((p) => p.includes('\u2011') && p.length * tamanho * 0.57 > largura)) texto = texto.replace(/\u2011/g, '-');
  // O que está entre parênteses fica junto quando cabe: "(DNV e certidão)" desce inteiro.
  const junto = texto.trim().replace(/\([^()]+\)/g, (p) => (p.length * tamanho * 0.57 <= largura ? p.replace(/ /g, '\u00a0') : p));
  if (junto !== texto.trim() && junto.endsWith(')')) return { texto: junto, letra: tamanho };
  texto = junto;
  // Na dupla entra o espaço e a palavra curta, então a média é menor.
  const dupla = palavras.slice(-2).join(' ').length * tamanho * 0.57;
  return { texto: palavras.length > 2 && dupla <= largura ? semViuva(texto) : texto.trim(), letra: tamanho };
}

// Largura média de cada letra da nota, em Inter 14 com número tabular.
const LARGURA_NA_NOTA = 7.9;

// A nota da linha ("Ana Lima, vence em 21/01/2027") parte na vírgula, nunca no meio da
// data nem entre "há" e "3 dias".
export function notaQueCabe(nota: string, largura = Infinity): string {
  const partes = nota.trim().split(', ');
  // Onde "vence em 14/03/2031" inteiro não cabe, só "em 14/03/2031" fica junto: colado, ele
  // partia no meio do ano (320 px).
  const cabe = (p: string) => p.length * LARGURA_NA_NOTA <= largura;
  const juntas = partes.map((p) => (/\d/.test(p) && p.length <= 22 ? p.replace(cabe(p) ? / /g : / (?=\S*$)/, '\u00a0') : p));
  return juntas.some((p, i) => p !== partes[i]) ? juntas.join(', ') : semViuva(nota);
}

// "(DNV e certidão)" desce inteiro, onde a largura da linha sobra.
export function parentesesJuntos(texto: string): string {
  return texto.replace(/\([^()]{1,24}\)/g, (p) => p.replace(/ /g, '\u00a0'));
}

// Hífen entre letras vira o hífen que não quebra (U+2011), na hora de mostrar:
// "salário-maternidade" partia no hífen e deixava "maternidade" sozinha na
// linha (auditoria de 21/12/2026, item 9). É o mesmo hífen da licença GPL 3.0
// na linha "Sobre o Acervo" dos Ajustes.
export function hifenQueNaoQuebra(texto: string): string {
  return texto.replace(/(\p{L})-(?=\p{L})/gu, '$1\u2011');
}
