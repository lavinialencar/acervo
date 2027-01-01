// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { DESENHOS } from '../components/desenhosGerados';
import { cor, fonte } from '../theme/tokens';
import type { CartaoDoPrazo } from './cartaoDoPrazo';
import type { ImagemPronta } from './imagemDoPrazo';

export const FAZ_IMAGEM: boolean = true;

const NOME = 'prazo-acervo.png';
const LARGURA = 350;
const ALTURA_MINIMA = 300;
const MARGEM = 22;
const DESENHO = 120;
// 1050 px de largura: nítida no celular de quem recebe e ainda leve.
const ESCALA = 3;

const TITULO = (px: number) => `${px}px ${fonte.titulo}`;
const TEXTO = (px: number) => `${px}px ${fonte.regular}`;
const FORTE = (px: number) => `${px}px ${fonte.semiNegrito}`;

// A imagem do prazo, feita no próprio aparelho. Fica pronta antes do toque em "Mandar": o
// navegador só deixa compartilhar logo depois do toque, e desenhar no meio gastaria esse tempo.
export async function imagemDoPrazo(cartao: CartaoDoPrazo): Promise<ImagemPronta> {
  const g = globalThis as any;
  await Promise.all([TITULO(23), TEXTO(14), FORTE(14)].map((f) => g.document.fonts.load(f)));
  const tela = g.document.createElement('canvas');
  const c = tela.getContext('2d');
  // Uma vez pra medir, outra pra pintar: a altura cresce com a lei comprida.
  const altura = desenhar(c, cartao, null);
  tela.width = LARGURA * ESCALA;
  tela.height = altura * ESCALA;
  c.scale(ESCALA, ESCALA);
  desenhar(c, cartao, altura);
  const blob: Blob = await new Promise((ok, falha) => tela.toBlob((b: Blob | null) => (b ? ok(b) : falha(new Error('A imagem não saiu.'))), 'image/png'));
  const arquivo = new g.File([blob], NOME, { type: 'image/png' });
  const uri = URL.createObjectURL(blob);
  const manda = Boolean(g.navigator.canShare?.({ files: [arquivo] }));
  return {
    uri,
    proporcao: LARGURA / altura,
    manda,
    soltar: () => URL.revokeObjectURL(uri),
    entregar: async () => {
      if (!manda) {
        const link = g.document.createElement('a');
        link.href = uri;
        link.download = NOME;
        g.document.body.appendChild(link);
        link.click();
        link.remove();
        return 'foi';
      }
      try {
        await g.navigator.share({ files: [arquivo] });
        return 'foi';
      } catch (e) {
        if ((e as { name?: string }).name === 'AbortError') return 'desistiu';
        throw e;
      }
    },
  };
}

function desenhar(c: any, cartao: CartaoDoPrazo, altura: number | null): number {
  const pinta = altura !== null;
  const dentro = LARGURA - 2 * MARGEM;
  let y = MARGEM;
  c.textBaseline = 'alphabetic';
  // Uma linha de texto dentro da altura dela, com a letra no meio.
  const linha = (texto: string, x: number, letra: number, alturaDaLinha: number, tinta: string) => {
    if (pinta) {
      c.fillStyle = tinta;
      c.fillText(texto, x, y + alturaDaLinha / 2 + letra * 0.36);
    }
    y += alturaDaLinha;
  };
  if (pinta) {
    c.fillStyle = cartao.deLuto ? cor.blocoCinza : cor.blocoClaro;
    c.fillRect(0, 0, LARGURA, altura);
  }

  if (cartao.dono) {
    c.font = FORTE(15);
    linha(emLinhas(c, cartao.dono, dentro, 1)[0], MARGEM, 15, 20, cor.tinta);
    y += 5;
  }
  c.font = TITULO(23);
  for (const l of emLinhas(c, cartao.titulo, dentro)) linha(l, MARGEM, 23, 28, cor.tinta);

  y += 12;
  c.font = TITULO(100);
  const letra = Math.min(46, Math.floor((dentro / c.measureText(cartao.data).width) * 100));
  c.font = TITULO(letra);
  linha(cartao.data, MARGEM - letra * 0.04, letra, Math.round(letra * 1.08), cor.tinta);

  if (cartao.etiqueta) {
    y += 14;
    c.font = FORTE(14);
    if (pinta) {
      c.fillStyle = cor.papel;
      c.beginPath();
      c.roundRect(MARGEM, y, c.measureText(cartao.etiqueta).width + 26, 29, 14.5);
      c.fill();
    }
    linha(cartao.etiqueta, MARGEM + 13, 14, 29, cor.tinta);
  }
  if (cartao.lei) {
    y += 10;
    c.font = TEXTO(13.5);
    for (const l of emLinhas(c, cartao.lei, cartao.desenho ? dentro - DESENHO + 6 : dentro)) linha(l, MARGEM, 13.5, 19, cor.tinta2);
  }

  const total = altura ?? Math.max(ALTURA_MINIMA, Math.ceil(y + 20 + 24 + 18));
  if (pinta) {
    y = total - 18 - 24;
    c.font = TITULO(17);
    linha('acervo', MARGEM, 17, 24, cor.noEscuro);
    if (cartao.desenho) objeto(c, cartao.desenho, LARGURA - 16 - DESENHO, total - 12 - DESENHO);
  }
  return total;
}

// O desenho da coleção, o mesmo da tela, com o corpo branco.
function objeto(c: any, nome: NonNullable<CartaoDoPrazo['desenho']>, x: number, y: number): void {
  const { Path2D } = globalThis as any;
  const { tinta, cor: pintado, regra, papel } = DESENHOS[nome];
  c.save();
  c.translate(x, y);
  c.scale(DESENHO / 24, DESENHO / 24);
  const camada = (caminhos: string[], tintaDaCamada: string, como?: string) => {
    c.fillStyle = tintaDaCamada;
    for (const d of caminhos) c.fill(new Path2D(d), como ?? 'nonzero');
  };
  if (papel) camada([papel], cor.papel, 'evenodd');
  camada(tinta, cor.tinta, regra);
  camada(pintado, cor.no, regra);
  c.restore();
}

// Quebra pela largura medida. Com `maximo`, a última linha termina em reticências.
function emLinhas(c: any, texto: string, largura: number, maximo = Infinity): string[] {
  const linhas: string[] = [];
  let atual = '';
  // "art. 123", "§ 2º" e "Lei 9.503" descem inteiros.
  for (const palavra of texto.replace(/(arts?\.|§+|Lei|Decreto) (?=\d)/g, '$1\u00a0').split(' ')) {
    const tentativa = atual ? `${atual} ${palavra}` : palavra;
    if (atual && c.measureText(tentativa).width > largura) {
      linhas.push(atual);
      atual = palavra;
    } else atual = tentativa;
  }
  linhas.push(atual);
  // Nenhuma palavra sozinha na última linha: a de cima empresta uma.
  const n = linhas.length;
  if (n > 1 && !linhas[n - 1].includes(' ')) {
    const acima = linhas[n - 2].split(' ');
    const junta = `${acima[acima.length - 1]} ${linhas[n - 1]}`;
    if (acima.length > 2 && c.measureText(junta).width <= largura) {
      linhas[n - 2] = acima.slice(0, -1).join(' ');
      linhas[n - 1] = junta;
    }
  }
  if (linhas.length <= maximo) return linhas;
  let fim = linhas.slice(0, maximo).join(' ');
  while (fim && c.measureText(`${fim}…`).width > largura) fim = fim.slice(0, -1);
  return [`${fim.trim()}…`];
}
