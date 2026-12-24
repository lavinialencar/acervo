// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { corBase as c } from '../theme/tokensGerados';

// Um PDF escrito aqui mesmo (24/12/2026, DECISOES parte 133): folha A4 com título, texto, tabela e foto, que é o que a
// carteira de vacinação e o resumo pra consulta usam. Sem biblioteca nova e sem mandar nada pra fora: dado de saúde
// não passa por servidor nem pra virar arquivo.
//
// A letra é a Helvetica, uma das 14 que todo leitor de PDF já tem (ISO 32000, 9.6.2.2): o arquivo fica com poucos KB e
// abre igual em qualquer aparelho. Ela só conhece as letras do WinAnsi, que cobre o português; o resto vira "?".

const LARGURA = 595.28;
const ALTURA = 841.89;
const MARGEM = 48;
const PE = 56;
const UTIL = LARGURA - 2 * MARGEM;

// Largura de cada letra em milésimos do tamanho, do espaço ao til (Core 14 AFM, da Adobe).
const REGULAR = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584,
  584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667,
  611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500,
  722, 500, 500, 500, 334, 260, 334, 584,
];
const NEGRITO = [
  278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584,
  584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667,
  611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556,
  778, 556, 556, 500, 389, 280, 389, 584,
];
// Fora do ASCII e sem ser letra com acento: código no WinAnsi e as duas larguras.
const OUTRAS: Record<string, [number, number, number]> = {
  '‘': [0x91, 222, 278],
  '’': [0x92, 222, 278],
  '“': [0x93, 333, 500],
  '”': [0x94, 333, 500],
  '•': [0x95, 350, 350],
  '–': [0x96, 556, 556],
  '§': [0xa7, 556, 556],
  ª: [0xaa, 370, 370],
  '°': [0xb0, 400, 400],
  '²': [0xb2, 333, 333],
  '³': [0xb3, 333, 333],
  µ: [0xb5, 556, 611],
  '·': [0xb7, 278, 278],
  º: [0xba, 365, 365],
  '½': [0xbd, 834, 834],
};

function letra(ch: string, negrito: boolean): { codigo: number; largura: number } {
  const larguras = negrito ? NEGRITO : REGULAR;
  const n = ch.codePointAt(0)!;
  if (n >= 32 && n <= 126) return { codigo: n, largura: larguras[n - 32] };
  const outra = OUTRAS[ch];
  if (outra) return { codigo: outra[0], largura: outra[negrito ? 2 : 1] };
  // Letra com acento tem a largura da letra sem ele, menos o "i", que é um pouco mais largo que o ponto.
  const base = ch.normalize('NFD')[0];
  if (n >= 0xc0 && n <= 0xff && /[A-Za-z]/.test(base)) {
    return { codigo: n, largura: base === 'i' ? 278 : larguras[base.charCodeAt(0) - 32] };
  }
  return { codigo: 63, largura: larguras[63 - 32] };
}

const letrasDe = (texto: string) => Array.from(texto.normalize('NFC').replace(/[\u00a0\u202f\t]/g, ' ').replace(/[\u2010\u2011]/g, '-'));

export function larguraDoTexto(texto: string, tamanho: number, negrito = false): number {
  return (letrasDe(texto).reduce((n, ch) => n + letra(ch, negrito).largura, 0) * tamanho) / 1000;
}

// Quebra em linhas que cabem; palavra maior que a linha é partida.
export function quebrarTexto(texto: string, largura: number, tamanho: number, negrito = false): string[] {
  const linhas: string[] = [];
  for (const paragrafo of texto.split(/\r?\n/)) {
    let atual = '';
    for (let palavra of paragrafo.split(/ +/).filter(Boolean)) {
      const junto = atual ? `${atual} ${palavra}` : palavra;
      if (larguraDoTexto(junto, tamanho, negrito) <= largura) {
        atual = junto;
        continue;
      }
      if (atual) linhas.push(atual);
      while (larguraDoTexto(palavra, tamanho, negrito) > largura) {
        const letras = Array.from(palavra);
        let n = letras.length;
        while (n > 1 && larguraDoTexto(letras.slice(0, n).join(''), tamanho, negrito) > largura) n--;
        linhas.push(letras.slice(0, n).join(''));
        palavra = letras.slice(n).join('');
      }
      atual = palavra;
    }
    linhas.push(atual);
  }
  return linhas;
}

const num = (n: number) => String(Math.round(n * 100) / 100);
const hex = (n: number) => n.toString(16).padStart(2, '0');
const corEm = (h: string) => [1, 3, 5].map((i) => num(parseInt(h.slice(i, i + 2), 16) / 255)).join(' ');
const ascii = (t: string) => Uint8Array.from(t, (ch) => ch.charCodeAt(0));

// Texto dos dados do arquivo (título), com qualquer letra: UTF-16 com a marca do começo.
const textoDoArquivo = (t: string) => `<feff${Array.from({ length: t.length }, (_, i) => t.charCodeAt(i).toString(16).padStart(4, '0')).join('')}>`;

export interface FotoJpeg {
  bytes: Uint8Array;
  largura: number;
  altura: number;
}

export interface Coluna {
  titulo: string;
  // Parte da largura da folha.
  parte: number;
  negrito?: boolean;
  direita?: boolean;
}

type Opcoes = { tamanho?: number; negrito?: boolean; cor?: string; x?: number; largura?: number; entrelinha?: number };

export class Pdf {
  private paginas: string[] = [];
  private fotos: FotoJpeg[] = [];
  // Distância do topo da folha até onde o próximo bloco começa.
  y = MARGEM;
  readonly largura = UTIL;
  readonly esquerda = MARGEM;

  constructor(
    private readonly titulo: string,
    // Repetido no pé de toda folha, ao lado do número dela.
    private readonly rodape: string
  ) {
    this.novaFolha();
  }

  novaFolha(): void {
    this.paginas.push('');
    this.y = MARGEM;
  }

  cabe(altura: number): boolean {
    return this.y + altura <= ALTURA - PE;
  }

  reservar(altura: number): void {
    if (!this.cabe(altura)) this.novaFolha();
  }

  private desenhar(comando: string, pagina = this.paginas.length - 1): void {
    this.paginas[pagina] += comando + '\n';
  }

  // Uma linha, com a base em `y` contado do topo.
  escrever(texto: string, x: number, y: number, { tamanho = 10, negrito = false, cor = c.tinta }: Opcoes = {}, pagina?: number): void {
    const codigos = letrasDe(texto).map((ch) => hex(letra(ch, negrito).codigo)).join('');
    this.desenhar(`BT ${corEm(cor)} rg /${negrito ? 'N' : 'R'} ${num(tamanho)} Tf ${num(x)} ${num(ALTURA - y)} Td <${codigos}> Tj ET`, pagina);
  }

  paragrafo(texto: string, { tamanho = 10, negrito = false, cor, x = MARGEM, largura = UTIL, entrelinha = 1.4 }: Opcoes = {}): void {
    for (const linha of quebrarTexto(texto, largura, tamanho, negrito)) {
      this.reservar(tamanho * entrelinha);
      this.escrever(linha, x, this.y + tamanho, { tamanho, negrito, cor });
      this.y += tamanho * entrelinha;
    }
  }

  // O título fica junto do que vem depois dele.
  tituloDeParte(texto: string, junto = 60): void {
    this.y += 20;
    this.reservar(24 + junto);
    this.paragrafo(texto, { tamanho: 13, negrito: true });
    this.y += 4;
  }

  fio(cor: string = c.linha, espessura = 0.75): void {
    this.desenhar(`${corEm(cor)} RG ${num(espessura)} w ${num(MARGEM)} ${num(ALTURA - this.y)} m ${num(LARGURA - MARGEM)} ${num(ALTURA - this.y)} l S`);
  }

  caixa(x: number, y: number, largura: number, altura: number, cor: string): void {
    this.desenhar(`${corEm(cor)} rg ${num(x)} ${num(ALTURA - y - altura)} ${num(largura)} ${num(altura)} re f`);
  }

  // A foto inteira dentro do espaço dado, sem cortar. Devolve a altura que ela ocupou.
  foto(foto: FotoJpeg, x: number, y: number, largura: number, altura: number): number {
    let i = this.fotos.indexOf(foto);
    if (i < 0) i = this.fotos.push(foto) - 1;
    const escala = Math.min(largura / foto.largura, altura / foto.altura);
    const [w, h] = [foto.largura * escala, foto.altura * escala];
    this.desenhar(`q ${num(w)} 0 0 ${num(h)} ${num(x)} ${num(ALTURA - y - h)} cm /F${i} Do Q`);
    return h;
  }

  tabela(colunas: Coluna[], linhas: string[][]): void {
    const TAMANHO = 9;
    const ALTO = TAMANHO * 1.35;
    const VAO = 10;
    const xs: number[] = [];
    colunas.reduce((x, col) => (xs.push(x), x + col.parte * UTIL), MARGEM);
    const larguras = colunas.map((col) => col.parte * UTIL - VAO);
    const celula = (texto: string, i: number, y: number, opcoes: Opcoes) => {
      const x = colunas[i].direita ? xs[i] + colunas[i].parte * UTIL - larguraDoTexto(texto, opcoes.tamanho!, opcoes.negrito) : xs[i];
      this.escrever(texto, x, y, opcoes);
    };
    const cabecalho = () => {
      colunas.forEach((col, i) => celula(col.titulo, i, this.y + 8, { tamanho: 8, negrito: true, cor: c.fraco }));
      this.y += 13;
      this.fio(c.tinta, 1);
    };
    const quebradas = linhas.map((l) => l.map((texto, i) => quebrarTexto(texto, larguras[i], TAMANHO, colunas[i].negrito)));
    const altura = (l: string[][]) => Math.max(...l.map((cel) => cel.length)) * ALTO + 11;
    this.reservar(13 + (quebradas[0] ? altura(quebradas[0]) : 0));
    cabecalho();
    for (const l of quebradas) {
      if (!this.cabe(altura(l))) {
        this.novaFolha();
        cabecalho();
      }
      l.forEach((cel, i) =>
        cel.forEach((texto, n) => celula(texto, i, this.y + 6 + TAMANHO + n * ALTO, { tamanho: TAMANHO, negrito: colunas[i].negrito }))
      );
      this.y += altura(l);
      this.fio();
    }
  }

  bytes(): Uint8Array {
    this.paginas.forEach((_, i) => {
      const numero = `${i + 1} de ${this.paginas.length}`;
      const largura = UTIL - larguraDoTexto(numero, 8) - 20;
      quebrarTexto(this.rodape, largura, 8).forEach((linha, n) => this.escrever(linha, MARGEM, ALTURA - 36 + n * 11, { tamanho: 8, cor: c.fraco }, i));
      this.escrever(numero, LARGURA - MARGEM - larguraDoTexto(numero, 8), ALTURA - 36, { tamanho: 8, cor: c.fraco }, i);
    });
    const objetos: Uint8Array[][] = [];
    const objeto = (...partes: (string | Uint8Array)[]) => objetos.push(partes.map((p) => (typeof p === 'string' ? ascii(p) : p)));
    const primeiraFoto = 6;
    const primeiraFolha = primeiraFoto + this.fotos.length;
    objeto('<< /Type /Catalog /Pages 2 0 R /Lang (pt-BR) /ViewerPreferences << /DisplayDocTitle true >> >>');
    objeto(`<< /Type /Pages /Count ${this.paginas.length} /Kids [${this.paginas.map((_, i) => `${primeiraFolha + i * 2} 0 R`).join(' ')}] >>`);
    objeto('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    objeto('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    objeto(`<< /Title ${textoDoArquivo(this.titulo)} /Producer (Acervo) >>`);
    for (const f of this.fotos) {
      objeto(
        `<< /Type /XObject /Subtype /Image /Width ${f.largura} /Height ${f.altura} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${f.bytes.length} >>\nstream\n`,
        f.bytes,
        '\nendstream'
      );
    }
    const fotos = this.fotos.map((_, i) => `/F${i} ${primeiraFoto + i} 0 R`).join(' ');
    this.paginas.forEach((conteudo, i) => {
      objeto(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${LARGURA} ${ALTURA}] /Resources << /Font << /R 3 0 R /N 4 0 R >> /XObject << ${fotos} >> >> /Contents ${primeiraFolha + i * 2 + 1} 0 R >>`
      );
      objeto(`<< /Length ${conteudo.length} >>\nstream\n${conteudo}\nendstream`);
    });

    const partes: Uint8Array[] = [];
    let onde = 0;
    const juntar = (p: Uint8Array) => {
      partes.push(p);
      onde += p.length;
    };
    // A segunda linha tem bytes altos: diz aos programas de correio que o arquivo não é texto.
    juntar(ascii('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n'));
    const lugares = objetos.map((o, i) => {
      const lugar = onde;
      juntar(ascii(`${i + 1} 0 obj\n`));
      o.forEach(juntar);
      juntar(ascii('\nendobj\n'));
      return lugar;
    });
    const indice = onde;
    juntar(
      ascii(
        `xref\n0 ${objetos.length + 1}\n0000000000 65535 f \n${lugares.map((l) => `${String(l).padStart(10, '0')} 00000 n \n`).join('')}` +
          `trailer\n<< /Size ${objetos.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${indice}\n%%EOF\n`
      )
    );
    const tudo = new Uint8Array(onde);
    let p = 0;
    for (const parte of partes) {
      tudo.set(parte, p);
      p += parte.length;
    }
    return tudo;
  }
}
