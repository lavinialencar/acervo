// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// O que a leitura de um arquivo devolve (24/12/2026, DECISOES parte 132). As palavras vêm com o lugar delas na folha:
// em documento, o valor fica embaixo do rótulo, e o texto corrido mistura uma coluna com a outra ("EMISSÃO VALIDADE" numa
// linha, as duas datas na linha de baixo). Só vive na memória, enquanto a tela está aberta: o texto lido nunca é
// guardado nem sai do aparelho.
export interface Palavra {
  t: string;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

export interface Leitura {
  linhas: Palavra[][];
  // Um desenho pequeno do arquivo, pra a pessoa reconhecer de olho. Nulo quando o navegador não abre (HEIC, por
  // exemplo).
  miniatura: string | null;
  // Por que não veio texto, quando não veio.
  falta?: 'sem-texto' | 'com-senha' | 'nao-abriu' | 'sem-leitor';
}

// Um arquivo escolhido, sem ler o conteúdo ainda: 20 fotos de celular na memória de uma vez derrubam a página.
export interface ArquivoDoLote {
  nome: string;
  mime: string;
  tamanho: number;
  ler: () => Promise<Uint8Array>;
  // O arquivo do navegador, pra desenhar a foto sem copiar os bytes.
  blob?: unknown;
}

export interface Leitor {
  // Nunca falha por causa de um arquivo: o que deu errado vem em `falta`. Do PDF, só as primeiras páginas: duas, se
  // ninguém disser. `tabela` tira os fios e a sombra da foto antes de ler (semFios.ts).
  ler: (arquivo: ArquivoDoLote, bytes: Uint8Array, opcoes?: { paginas?: number; tabela?: boolean }) => Promise<Leitura>;
  // Para no meio e solta a memória. Quem estava lendo recebe `sem-leitor`.
  fechar: () => void;
}
