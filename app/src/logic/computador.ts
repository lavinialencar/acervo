// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// O app no computador (direção D3, escolhida por ela em 18/12/2026): de 1178 px
// de largura pra cima, as abas viram uma barra à esquerda com o acervo da
// pessoa (blocos e famílias de documentos) e cada aba mostra a lista no meio e
// o item aberto à direita. Desde 21/12/2026 (parte 111) a barra à esquerda
// começa em 800 px: entre 800 e 1177 ela fica com 232 e, ao lado, uma pilha só,
// como a do celular, numa coluna de até 760. Abaixo de 800, o app é o do
// celular, sem mudança. As regras ficam aqui, sem React, pra ter teste.

export const LARGURA_BARRA = 248;
// A lista do meio nunca fica mais estreita que o celular em que as listas foram
// conferidas linha a linha (390): mais estreita, quebrava em linha órfã
// ("Documento guardado no / Acervo").
const LISTA_MINIMA = 390;
const LISTA_MAXIMA = 420;
// O item aberto à direita nunca fica mais estreito que isto: é a largura em que
// as três ações da pendência (Marcar concluída, Adiar 7 dias, Apagar) cabem numa
// linha só (LARGURA_ACOES_EM_LINHA, em screens/PendenciaDetalheScreen.tsx; o
// rótulo maior, "Marcar concluída", mede 127 px). Mais estreito, elas empilhavam
// no pé do painel, o que ela vetou em 18/12/2026. Por isso os dois painéis
// começam em 248 + 390 + 540 = 1178 px; entre 800 e 1177 fica a barra com uma
// pilha só ao lado (LARGURA_BARRA_LATERAL, abaixo).
export const LARGURA_MINIMA_DO_ITEM = 540;
export const LARGURA_COMPUTADOR = LARGURA_BARRA + LISTA_MINIMA + LARGURA_MINIMA_DO_ITEM;
// O conteúdo do item aberto, e das telas que não se dividem (Ficha, Ajustes),
// não passa disto numa tela muito larga.
export const LARGURA_MAXIMA_CONTEUDO = 760;

export function ehComputador(largura: number): boolean {
  return largura >= LARGURA_COMPUTADOR;
}

// A barra lateral no lugar da barra de abas de baixo (21/12/2026, parte 111).
// Entre 800 e 1177 a barra de baixo ficava numa coluna de 760 com cinza dos
// lados; agora a barra à esquerda aparece desde 800, presa na largura mínima
// (BARRA_MINIMA, 232), sem divisória pra arrastar, e o resto é uma pilha só.
// Em 800, 800 - 232 = 568 pra tela, mais que os 390 do celular em que as telas
// foram conferidas.
export const LARGURA_BARRA_LATERAL = 800;

export function temBarraLateral(largura: number): boolean {
  return largura >= LARGURA_BARRA_LATERAL;
}

// Telas que mostram uma lista e ficam no meio; o resto (pendência, documento,
// guia, a grade do +) abre à direita.
const LISTAS: ReadonlySet<string> = new Set([
  'CentralInicio',
  'AcervoInicio',
  'GuiasInicio',
  'AjustesInicio',
  'FichaInicio',
  'Documentos',
  'Prazos',
  'Pessoas',
]);

export function ehLista(nome: string): boolean {
  return LISTAS.has(nome);
}

// As listas em blocos (24/12/2026, parte 139): sem nada aberto ocupam o espaço
// todo ao lado da barra, como na imagem que ela escolheu, e ninguém abre o primeiro
// item sozinho. Tocar num bloco divide a tela; o voltar do item devolve ela inteira.
const LISTAS_INTEIRAS: ReadonlySet<string> = new Set(['CentralInicio', 'AcervoInicio', 'Prazos']);

export function ehListaInteira(nome: string): boolean {
  return LISTAS_INTEIRAS.has(nome);
}

// A lista do meio é a última lista até a tela de cima; o que está acima dela
// abre à direita (só a tela de cima aparece; as do meio ficam pro voltar).
export function paineisDaPilha(nomes: readonly string[], indice: number): { lista: number; detalhe: number | null } {
  const topo = Math.max(0, Math.min(indice, nomes.length - 1));
  let lista = 0;
  for (let i = topo; i >= 0; i--) {
    if (ehLista(nomes[i])) {
      lista = i;
      break;
    }
  }
  return { lista, detalhe: topo > lista ? topo : null };
}

// Quantas telas da pilha ficam antes de abrir `alvo`, pra pilha não crescer a
// cada clique: um item tocado na lista troca o que está aberto à direita; uma
// lista nova troca a do meio. `origem` é a posição de quem pediu (nula quando
// veio da barra lateral ou de um aviso).
export function telasQueFicam(nomes: readonly string[], indice: number, alvo: string, origem: number | null): number {
  if (origem === null) return ehLista(alvo) ? 1 : paineisDaPilha(nomes, indice).lista + 1;
  if (ehLista(alvo)) return ehLista(nomes[origem] ?? '') ? origem + 1 : 1;
  return origem + 1;
}

// O mesmo, pela largura da janela agora: sem a barra lateral (abaixo de 800) a
// pilha é a comum, que não corta nada, e o voltar passa por todas as telas.
export function telasAoAbrir(
  largura: number,
  nomes: readonly string[],
  indice: number,
  alvo: string,
  origem: number | null
): number {
  return temBarraLateral(largura) ? telasQueFicam(nomes, indice, alvo, origem) : nomes.length;
}

// Como a pilha do navegador aparece em cada largura: uma tela ocupando tudo
// (celular), uma tela numa coluna ao lado da barra, ou a lista e o item aberto
// lado a lado. Fora dos dois painéis, a tela de cima é a única que aparece.
export type Arranjo = 'celular' | 'coluna' | 'dois';

export function arranjoDaPilha(
  largura: number,
  nomes: readonly string[],
  indice: number
): { arranjo: Arranjo; lista: number; detalhe: number | null; inteira: boolean } {
  const arranjo: Arranjo = ehComputador(largura) ? 'dois' : temBarraLateral(largura) ? 'coluna' : 'celular';
  const paineis = paineisDaPilha(nomes, indice);
  const inteira = arranjo === 'dois' && paineis.detalhe === null && ehListaInteira(nomes[paineis.lista] ?? '');
  return { arranjo, ...paineis, inteira };
}

// A largura que uma tela tem pra desenhar, já sem a barra lateral e a outra metade.
export function larguraDaTela(
  janela: number,
  larguras: Larguras,
  arranjo: Arranjo,
  papel: 'lista' | 'detalhe',
  inteira: boolean
): number {
  if (arranjo === 'celular') return janela;
  if (arranjo === 'coluna') return Math.min(LARGURA_MAXIMA_CONTEUDO, janela - BARRA_MINIMA);
  if (inteira) return janela - larguras.barra;
  if (papel === 'lista') return larguras.lista;
  return Math.min(LARGURA_MAXIMA_CONTEUDO, janela - larguras.barra - larguras.lista);
}

// Largura da lista do meio, quando a pessoa não escolheu outra: uns 36% do que
// sobra da barra, entre 390 e 420.
export function larguraDaLista(larguraDaJanela: number, barra: number = LARGURA_BARRA): number {
  const sobra = larguraDaJanela - barra;
  return Math.max(LISTA_MINIMA, Math.min(LISTA_MAXIMA, Math.round(sobra * 0.36)));
}

// Larguras que a pessoa escolhe arrastando as divisórias (19/12/2026, pedido
// dela: "coloque a opção do usuário arrastar para definir o tamanho em largura de
// cada barra/coluna"). A barra vai de 232 a 360 (232 é onde "Vence em breve",
// o nome mais comprido da barra, ainda cabe inteiro em negrito com um número
// de dois dígitos ao lado); a lista, de 390 (a mesma conta da linha órfã) a
// 640. O item aberto nunca fica abaixo de 540: quando a janela estreita, quem
// cede é a lista e depois a barra, e cada divisória só vai até onde o item
// ainda cabe. Sem escolha, fica o de antes (barra 248, lista pela conta de
// cima).
export const BARRA_MINIMA = 232;
export const BARRA_MAXIMA = 360;
export const LISTA_MAXIMA_ARRASTADA = 640;

export type Larguras = { barra: number; lista: number };
export type EscolhaDeLarguras = { barra?: number; lista?: number };
type Limite = { minimo: number; maximo: number };

const entre = (valor: number, minimo: number, maximo: number) => Math.min(maximo, Math.max(minimo, Math.round(valor)));

export function limitarLarguras(escolha: EscolhaDeLarguras, janela: number): Larguras {
  const cabe = janela - LARGURA_MINIMA_DO_ITEM;
  let barra = entre(escolha.barra ?? LARGURA_BARRA, BARRA_MINIMA, BARRA_MAXIMA);
  let lista =
    escolha.lista === undefined
      ? larguraDaLista(janela, barra)
      : entre(escolha.lista, LISTA_MINIMA, LISTA_MAXIMA_ARRASTADA);
  if (barra + lista > cabe) lista = Math.max(LISTA_MINIMA, cabe - barra);
  if (barra + lista > cabe) barra = Math.max(BARRA_MINIMA, cabe - lista);
  return { barra, lista };
}

// Até onde cada divisória vai agora, com a janela e a outra coluna como estão:
// arrastar uma nunca empurra a outra, só tira largura do item aberto.
export function limitesDasLarguras(atual: Larguras, janela: number): { barra: Limite; lista: Limite } {
  const cabe = janela - LARGURA_MINIMA_DO_ITEM;
  return {
    barra: { minimo: BARRA_MINIMA, maximo: Math.max(BARRA_MINIMA, Math.min(BARRA_MAXIMA, cabe - atual.lista)) },
    lista: { minimo: LISTA_MINIMA, maximo: Math.max(LISTA_MINIMA, Math.min(LISTA_MAXIMA_ARRASTADA, cabe - atual.barra)) },
  };
}

export type PilhaNaBarra = {
  nomes: readonly string[];
  indice: number;
  params: readonly (Record<string, unknown> | undefined)[];
};

// Qual linha da barra fica marcada: a aba, ou, na aba Acervo, o bloco ou a
// família que está na lista do meio.
export function itemAtivoDaBarra(aba: string, pilha?: PilhaNaBarra): string {
  if (aba !== 'Acervo' || !pilha || pilha.nomes.length === 0) return `aba:${aba}`;
  const { lista } = paineisDaPilha(pilha.nomes, pilha.indice);
  const nome = pilha.nomes[lista];
  const params = pilha.params[lista] ?? {};
  if (nome === 'Pessoas' || typeof params.donoId === 'string') return 'pessoas';
  if (nome === 'Prazos') return 'prazos';
  if (nome === 'Documentos') {
    if (typeof params.familia === 'string') return `familia:${params.familia}`;
    if (params.vencendo === true) return 'vence';
    return 'documentos';
  }
  return 'aba:Acervo';
}
