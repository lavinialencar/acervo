// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { ArquivoNaCopia, Copia } from './copia';

// A leitura da cópia que abre sem o Acervo (24/12/2026, DECISOES.md parte 131).
// Quem escreve a página é paginaDaCopia.ts; as marcas que os dois usam ficam aqui.

// Logo no começo da página: um arquivo cortado no meio ainda se diz cópia.
export const CARA = '<meta name="generator" content="acervo-copia">';
export const ABRE_DADOS = '<script type="application/json" id="acervo-copia">';
export const FECHA_DADOS = '</script>';
export const MARCA_DO_ARQUIVO = 'data-arquivo="';

const SEGURO: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const seguro = (texto: string) => texto.replace(/\0/g, '').replace(/[&<>"']/g, (s) => SEGURO[s]);

const FALTA_PARTE = 'Falta uma parte desse arquivo. Faça a cópia de novo e importe a nova.';
const JANELA = 256 * 1024;

// De onde a cópia é lida. `ler` devolve um trecho com uma letra por byte (é só o
// que a página tem por dentro); `texto`, o arquivo inteiro, pra cópia antiga em
// .json. No navegador, um arquivo maior que a memória também entra.
export interface FonteDaCopia {
  tamanho: number;
  ler: (inicio: number, fim: number) => Promise<string>;
  texto: () => Promise<string>;
}

export function fonteDeTexto(texto: string): FonteDaCopia {
  return { tamanho: texto.length, ler: async (inicio, fim) => texto.slice(inicio, fim), texto: async () => texto };
}

export interface CopiaLida {
  // Nulo é "não é uma cópia do Acervo".
  dados: unknown;
  base64De: (a: ArquivoNaCopia) => Promise<string>;
}

// A página traz os dados no fim e os bytes de cada foto e PDF no lugar onde
// aparecem: aqui se acha onde cada um começa, e quem grava lê um por vez. Falta
// de qualquer pedaço aparece aqui, antes de gravar o primeiro.
export async function abrirCopia(fonte: FonteDaCopia): Promise<CopiaLida> {
  if (!(await fonte.ler(0, 500)).includes(CARA)) {
    return { dados: lerJson((await fonte.texto()).replace(/^\uFEFF/, '')), base64De: async (a) => a.base64 };
  }
  const { dados, inicio } = await dadosDaPagina(fonte);
  const arquivos = [
    ...(dados.pessoas ?? []).flatMap((p) => (p.foto ? [p.foto] : [])),
    ...(dados.documentos ?? []).flatMap((d) => d.arquivos ?? []),
  ];
  const tamanhos = new Map(arquivos.map((a) => [seguro(a.id), Math.ceil((a.tamanho ?? 0) / 3) * 4]));
  const comecos = await ondeComecam(fonte, inicio, tamanhos);
  for (const [id, letras] of tamanhos) {
    const comeco = comecos.get(id);
    if (comeco === undefined || (await fonte.ler(comeco + letras, comeco + letras + 1)) !== '"') throw new Error(FALTA_PARTE);
  }
  return {
    dados,
    base64De: (a) => {
      const comeco = comecos.get(seguro(a.id))!;
      return fonte.ler(comeco, comeco + tamanhos.get(seguro(a.id))!);
    },
  };
}

async function dadosDaPagina(fonte: FonteDaCopia): Promise<{ dados: Copia; inicio: number }> {
  for (let quanto = JANELA; ; quanto *= 4) {
    const de = Math.max(0, fonte.tamanho - quanto);
    const fim = await fonte.ler(de, fonte.tamanho);
    const abre = fim.lastIndexOf(ABRE_DADOS);
    if (abre >= 0) {
      const fecha = fim.indexOf(FECHA_DADOS, abre);
      const dados = fecha < 0 ? null : (lerJson(fim.slice(abre + ABRE_DADOS.length, fecha)) as Copia | null);
      if (dados) return { dados, inicio: de + abre };
    }
    if (abre >= 0 || de === 0) throw new Error(FALTA_PARTE);
  }
}

// Anda pela página pulando por cima dos bytes: só o texto dela é lido.
async function ondeComecam(fonte: FonteDaCopia, fim: number, tamanhos: Map<string, number>): Promise<Map<string, number>> {
  const comecos = new Map<string, number>();
  let de = 0;
  while (de < fim) {
    const janela = await fonte.ler(de, Math.min(fim, de + JANELA));
    const marca = janela.indexOf(MARCA_DO_ARQUIVO);
    if (marca < 0) {
      // A marca pode estar cortada na beirada da janela.
      de += Math.max(1, janela.length - MARCA_DO_ARQUIVO.length);
      continue;
    }
    const base = janela.indexOf(';base64,', marca);
    if (base < 0) {
      de += marca === 0 ? MARCA_DO_ARQUIVO.length : marca;
      continue;
    }
    const id = janela.slice(marca + MARCA_DO_ARQUIVO.length, janela.indexOf('"', marca + MARCA_DO_ARQUIVO.length));
    const comeco = de + base + ';base64,'.length;
    comecos.set(id, comeco);
    de = comeco + (tamanhos.get(id) ?? 0);
  }
  return comecos;
}

function lerJson(texto: string): unknown {
  try {
    return JSON.parse(texto);
  } catch {
    return null;
  }
}
