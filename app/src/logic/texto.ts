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

// Hífen entre letras vira o hífen que não quebra (U+2011), na hora de mostrar:
// "salário-maternidade" partia no hífen e deixava "maternidade" sozinha na
// linha (auditoria de 21/12/2026, item 9). É o mesmo hífen da licença GPL 3.0
// na linha "Sobre o Acervo" dos Ajustes.
export function hifenQueNaoQuebra(texto: string): string {
  return texto.replace(/(\p{L})-(?=\p{L})/gu, '$1\u2011');
}
