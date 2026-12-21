// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Formulário de uma pergunta por vez (regra 6 da dona, aprovada na revisão de
// design de 21/12/2026, item 1): Novo documento e Ficha de emergência no ritmo
// do Marcar evento. Uma pergunta por tela, "Continuar", "Pergunta 2 de 5" em
// cima e a pergunta anterior a um toque. Nada avança sozinho: responder
// (escolher o tipo, terminar de digitar a data) nunca muda a tela; só o toque
// em Continuar, Pular, Salvar ou Pergunta anterior.
//
// Depois de preenchido, o formulário vira a lista das respostas, e tocar numa
// abre só aquela pergunta, com Salvar. Este módulo só decide qual tela vem e
// quando o aviso do que falta aparece; as respostas ficam na tela que usa.

export type Tela<C extends string> =
  // Primeira vez: as perguntas na ordem.
  | { qual: 'pergunta'; indice: number }
  // Já preenchido: a lista das respostas.
  | { qual: 'respostas' }
  // Mudar uma resposta só, aberta da lista.
  | { qual: 'uma'; chave: C };

export type Estado<C extends string> = {
  tela: Tela<C>;
  // Faltou algo pra seguir: a tela fica e o aviso escrito aparece em cima do
  // botão, nunca em janela do navegador (PR 156 e 157).
  faltou: boolean;
};

export const naPrimeiraPergunta = <C extends string>(): Estado<C> => ({
  tela: { qual: 'pergunta', indice: 0 },
  faltou: false,
});
export const nasRespostas = <C extends string>(): Estado<C> => ({
  tela: { qual: 'respostas' },
  faltou: false,
});

// A chave da pergunta na tela, ou nada na lista das respostas.
export function perguntaNaTela<C extends string>(ordem: readonly C[], tela: Tela<C>): C | null {
  if (tela.qual === 'pergunta') return ordem[tela.indice] ?? null;
  if (tela.qual === 'uma') return tela.chave;
  return null;
}

export function ehUltima<C extends string>(ordem: readonly C[], tela: Tela<C>): boolean {
  return tela.qual === 'pergunta' && tela.indice >= ordem.length - 1;
}

// "Pergunta 2 de 5", só na primeira vez (a pergunta sozinha não tem ordem).
export function emQualPergunta<C extends string>(ordem: readonly C[], tela: Tela<C>): { numero: number; total: number } | null {
  return tela.qual === 'pergunta' ? { numero: tela.indice + 1, total: ordem.length } : null;
}

// A pessoa mexeu na resposta (tocou num tipo, digitou um número da data). A
// tela nunca muda por isso; o aviso do que faltava sai, porque ela está
// resolvendo.
export function respondeu<C extends string>(estado: Estado<C>): Estado<C> {
  return { tela: estado.tela, faltou: false };
}

// Continuar, ou Salvar na última pergunta e na pergunta sozinha. Com a
// resposta incompleta (data pela metade, tipo não escolhido), a tela fica e o
// aviso aparece. `salvar` diz que a tela grava agora.
export function continuar<C extends string>(
  ordem: readonly C[],
  estado: Estado<C>,
  completa: boolean,
): { estado: Estado<C>; salvar: boolean } {
  const { tela } = estado;
  if (tela.qual === 'respostas') return { estado, salvar: false };
  if (!completa) return { estado: { tela, faltou: true }, salvar: false };
  if (tela.qual === 'uma' || ehUltima(ordem, tela)) return { estado: nasRespostas(), salvar: true };
  return {
    estado: {
      tela: { qual: 'pergunta', indice: tela.indice + 1 },
      faltou: false,
    },
    salvar: false,
  };
}

// Pular só existe na pergunta opcional que ainda está em branco, e nunca na
// última, onde o botão já diz Salvar.
export function podePular<C extends string>(ordem: readonly C[], tela: Tela<C>, opcional: boolean, emBranco: boolean): boolean {
  return tela.qual === 'pergunta' && opcional && emBranco && !ehUltima(ordem, tela);
}

export function pular<C extends string>(ordem: readonly C[], estado: Estado<C>): Estado<C> {
  const { tela } = estado;
  if (tela.qual !== 'pergunta' || ehUltima(ordem, tela)) return estado;
  return { tela: { qual: 'pergunta', indice: tela.indice + 1 }, faltou: false };
}

// Pergunta anterior (na primeira vez) e Cancelar (na pergunta sozinha, que
// volta pra lista sem gravar). Na primeira pergunta e na lista, nada: quem sai
// da tela é a seta do alto.
export function podeVoltar<C extends string>(tela: Tela<C>): boolean {
  return (tela.qual === 'pergunta' && tela.indice > 0) || tela.qual === 'uma';
}

export function voltar<C extends string>(estado: Estado<C>): Estado<C> {
  const { tela } = estado;
  if (tela.qual === 'pergunta' && tela.indice > 0)
    return {
      tela: { qual: 'pergunta', indice: tela.indice - 1 },
      faltou: false,
    };
  if (tela.qual === 'uma') return nasRespostas();
  return estado;
}

// Tocar numa resposta da lista abre só aquela pergunta.
export function abrir<C extends string>(chave: C): Estado<C> {
  return { tela: { qual: 'uma', chave }, faltou: false };
}

// Salvar de uma pergunta sozinha: das respostas guardadas, muda só a da
// pergunta aberta. O que mais estiver diferente no rascunho não vai junto.
export function comUmaResposta<R extends object, K extends keyof R>(guardadas: R, rascunho: R, chave: K): R {
  return { ...guardadas, [chave]: rascunho[chave] };
}
