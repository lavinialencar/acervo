// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import pacote from './pacote.json';
import { apagarFios, tirarSombra } from './semFios';
import type { ArquivoDoLote, Leitor, Leitura, Palavra } from './tipos';

// Lê PDF e foto dentro do navegador (24/12/2026, DECISOES parte 132). Os dois leitores ficam fora do código do app, em
// /assets/<pasta>/ (scripts/leitura.mjs), e só são pedidos quando a pessoa importa: o de PDF tem 0,6 MB, e o de foto, 2,9.
// Todos os endereços abaixo são do próprio Acervo. Sem corePath e langPath, o tesseract buscaria fora: nunca tirar.
export const LE_NO_APARELHO: boolean = true;

const PASTA = `/assets/${pacote.pasta}`;
// Lado maior da foto na hora de ler. Medido em 24/12/2026 com 72 fotos de mentira: 1800 lê como 2200 e leva 2,2 s por
// foto num celular lento.
const LADO_DA_LEITURA = 1800;
const LADO_DO_GIRO = 1000;
const LARGURA_DA_MINIATURA = 180;
const PALAVRAS_DE_QUEM_LEU = 6;
const PACIENCIA_COM_O_LEITOR = 90_000;
const PACIENCIA_COM_O_ARQUIVO = 60_000;

const janela = globalThis as any;

function comLimite<T>(promessa: Promise<T>, ms: number): Promise<T> {
  let relogio: ReturnType<typeof setTimeout>;
  return Promise.race([
    promessa,
    new Promise<never>((_, falhar) => {
      relogio = setTimeout(() => falhar(new Error('demorou')), ms);
    }),
  ]).finally(() => clearTimeout(relogio));
}

// Módulo que não carregou fica marcado como falho até a página recarregar: no Chromium 153, "Tentar de novo" nem pedia o
// arquivo outra vez, e PDF não era mais lido. Depois de uma falha, o endereço muda. O sw.js guarda só pelo caminho.
let falhas = 0;

function carregarScript(nome: string, tipo = ''): Promise<void> {
  return new Promise((pronto, falhar) => {
    const s = janela.document.createElement('script');
    if (tipo) s.type = tipo;
    s.src = `${PASTA}/${nome}${falhas ? `?de-novo=${falhas}` : ''}`;
    s.onload = () => pronto();
    s.onerror = () => {
      falhas += 1;
      s.remove();
      falhar(new Error(`${nome} não carregou`));
    };
    janela.document.head.appendChild(s);
  });
}

async function leitorDePdf(): Promise<any> {
  if (!janela.pdfjsLib) await comLimite(carregarScript('pdf.min.js', 'module'), PACIENCIA_COM_O_LEITOR);
  janela.pdfjsLib.GlobalWorkerOptions.workerSrc = `${PASTA}/pdf.worker.min.js`;
  return janela.pdfjsLib;
}

async function leitorDeFoto(): Promise<any> {
  // O português é o maior arquivo e o primeiro a faltar sem internet: pedido antes, o erro aparece na hora.
  const r = await comLimite(fetch(`${PASTA}/por.traineddata.gz`), PACIENCIA_COM_O_LEITOR);
  if (!r.ok) throw new Error('O português não carregou');
  await comLimite(r.arrayBuffer(), PACIENCIA_COM_O_LEITOR);
  if (!janela.Tesseract) await comLimite(carregarScript('tesseract.min.js'), PACIENCIA_COM_O_LEITOR);
  return comLimite(
    janela.Tesseract.createWorker('por', 1, {
      workerPath: `${PASTA}/worker.min.js`,
      corePath: PASTA,
      langPath: PASTA,
      workerBlobURL: false,
      cacheMethod: 'none',
      errorHandler: () => {},
    }),
    PACIENCIA_COM_O_LEITOR
  );
}

// ---- Foto ----

type Desenhavel = { largura: number; altura: number; fonte: any; soltar: () => void };

async function abrirFoto(blob: any): Promise<Desenhavel> {
  try {
    const b = await janela.createImageBitmap(blob);
    return { largura: b.width, altura: b.height, fonte: b, soltar: () => b.close() };
  } catch {
    // O Safari mostra HEIC numa <img>, mas nem sempre abre por createImageBitmap.
    const url = URL.createObjectURL(blob);
    const img = janela.document.createElement('img');
    img.src = url;
    try {
      await img.decode();
    } catch (e) {
      URL.revokeObjectURL(url);
      throw e;
    }
    return { largura: img.naturalWidth, altura: img.naturalHeight, fonte: img, soltar: () => URL.revokeObjectURL(url) };
  }
}

function desenhar(d: Desenhavel, lado: number, giro: 0 | 90 | 180 | 270 = 0): any {
  const escala = Math.min(1, lado / Math.max(d.largura, d.altura));
  const [w, h] = [Math.max(1, Math.round(d.largura * escala)), Math.max(1, Math.round(d.altura * escala))];
  const tela = janela.document.createElement('canvas');
  const deLado = giro === 90 || giro === 270;
  tela.width = deLado ? h : w;
  tela.height = deLado ? w : h;
  const c = tela.getContext('2d');
  // Imagem com fundo transparente fica sobre branco: em preto, o texto some.
  c.fillStyle = '#fff';
  c.fillRect(0, 0, tela.width, tela.height);
  c.translate(tela.width / 2, tela.height / 2);
  c.rotate((giro * Math.PI) / 180);
  c.drawImage(d.fonte, -w / 2, -h / 2, w, h);
  return tela;
}

function limparFolha(tela: any): void {
  const c = tela.getContext('2d');
  const imagem = c.getImageData(0, 0, tela.width, tela.height);
  apagarFios(imagem.data, tela.width, tela.height);
  tirarSombra(imagem.data, tela.width, tela.height);
  c.putImageData(imagem, 0, 0);
}

type Lida = { linhas: Palavra[][]; boas: number; letras: number };

async function lerTela(foto: any, tela: any): Promise<Lida> {
  const { data } = await foto.recognize(tela, {}, { text: false, blocks: true });
  const linhas: Palavra[][] = [];
  let boas = 0;
  let letras = 0;
  for (const bloco of data.blocks ?? []) {
    for (const paragrafo of bloco.paragraphs) {
      for (const linha of paragrafo.lines) {
        const palavras: Palavra[] = [];
        for (const p of linha.words) {
          const limpas = (p.text.match(/[\p{L}\d]/gu) ?? []).length;
          if (!limpas) continue;
          letras += limpas;
          if (p.confidence >= 60 && /\p{L}{4}/u.test(p.text)) boas += 1;
          palavras.push({ t: p.text, x0: p.bbox.x0, y0: p.bbox.y0, x1: p.bbox.x1, y1: p.bbox.y1 });
        }
        if (palavras.length) linhas.push(palavras);
      }
    }
  }
  return { linhas, boas, letras };
}

// Foto tirada com o celular deitado em cima da mesa sai de lado e volta quase sem palavra. Só aí o leitor tenta os
// outros três lados, em tamanho pequeno, e lê direito o melhor. Paisagem e selfie não têm letra nenhuma: nem tenta.
async function lerDesenho(foto: any, d: Desenhavel, tabela: boolean): Promise<Lida> {
  const folha = (giro?: 90 | 180 | 270) => {
    const tela = desenhar(d, LADO_DA_LEITURA, giro);
    if (tabela) limparFolha(tela);
    return tela;
  };
  const dePe = await lerTela(foto, folha());
  if (dePe.boas >= PALAVRAS_DE_QUEM_LEU || dePe.letras < 10) return dePe;
  let melhor: { giro: 90 | 180 | 270; boas: number } | null = null;
  for (const giro of [90, 270, 180] as const) {
    const { boas } = await lerTela(foto, desenhar(d, LADO_DO_GIRO, giro));
    if (boas > Math.max(dePe.boas, melhor?.boas ?? 0)) melhor = { giro, boas };
    if (boas >= PALAVRAS_DE_QUEM_LEU) break;
  }
  return melhor ? lerTela(foto, folha(melhor.giro)) : dePe;
}

const miniaturaDe = (d: Desenhavel): string =>
  desenhar(d, (LARGURA_DA_MINIATURA * Math.max(d.largura, d.altura)) / d.largura).toDataURL('image/jpeg', 0.72);

// ---- PDF ----

// O PDF guarda pedaços de texto soltos na folha, na ordem em que foram escritos. Viram palavras com lugar, e as palavras
// da mesma altura viram linha, da esquerda pra direita.
export function linhasDoPdf(itens: { str: string; transform: number[]; width: number; height: number }[], altura: number): Palavra[][] {
  const palavras: Palavra[] = [];
  for (const i of itens) {
    if (!i.str?.trim()) continue;
    const alto = i.height || Math.abs(i.transform[3]) || 10;
    const base = altura - i.transform[5];
    const porLetra = i.width / i.str.length;
    for (const m of i.str.matchAll(/\S+/g)) {
      const x0 = i.transform[4] + m.index * porLetra;
      palavras.push({ t: m[0], x0, x1: x0 + m[0].length * porLetra, y0: base - alto, y1: base });
    }
  }
  palavras.sort((a, b) => a.y1 - b.y1 || a.x0 - b.x0);
  const linhas: Palavra[][] = [];
  for (const p of palavras) {
    const linha = linhas.at(-1);
    const naMesma = linha && Math.abs(linha[0].y1 - p.y1) < (p.y1 - p.y0) * 0.5;
    if (naMesma) linha.push(p);
    else linhas.push([p]);
  }
  for (const l of linhas) l.sort((a, b) => a.x0 - b.x0);
  return linhas;
}

async function desenharPagina(pagina: any, lado: number): Promise<Desenhavel> {
  const natural = pagina.getViewport({ scale: 1 });
  const viewport = pagina.getViewport({ scale: lado / Math.max(natural.width, natural.height) });
  const tela = janela.document.createElement('canvas');
  tela.width = Math.max(1, Math.round(viewport.width));
  tela.height = Math.max(1, Math.round(viewport.height));
  await pagina.render({ canvas: tela, viewport }).promise;
  return { largura: tela.width, altura: tela.height, fonte: tela, soltar: () => (tela.width = tela.height = 0) };
}

export function abrirLeitor(): Leitor {
  let fechado = false;
  let pdf: Promise<any> | null = null;
  let foto: Promise<any> | null = null;
  let avisarQueFechou = () => {};
  const fechou = new Promise<'fechou'>((r) => (avisarQueFechou = () => r('fechou')));

  // Se o leitor não carregou (sem internet na primeira vez), os outros arquivos do mesmo tipo não esperam de novo.
  const pegarFoto = () => (foto ??= leitorDeFoto());
  const pegarPdf = () => (pdf ??= leitorDePdf());

  async function lerFoto(arquivo: ArquivoDoLote, bytes: Uint8Array, tabela: boolean): Promise<Leitura> {
    let d: Desenhavel;
    try {
      d = await abrirFoto(arquivo.blob ?? new Blob([bytes as BlobPart], { type: arquivo.mime }));
    } catch {
      return { linhas: [], miniatura: null, falta: 'nao-abriu' };
    }
    try {
      const miniatura = miniaturaDe(d);
      let leitor: any;
      try {
        leitor = await pegarFoto();
      } catch {
        return { linhas: [], miniatura, falta: 'sem-leitor' };
      }
      const { linhas } = await lerDesenho(leitor, d, tabela).catch(() => ({ linhas: [] }));
      return linhas.length ? { linhas, miniatura } : { linhas, miniatura, falta: 'sem-texto' };
    } finally {
      d.soltar();
    }
  }

  async function lerPdf(bytes: Uint8Array, paginas: number, tabela: boolean): Promise<Leitura> {
    let lib: any;
    try {
      lib = await pegarPdf();
    } catch {
      return { linhas: [], miniatura: null, falta: 'sem-leitor' };
    }
    const tarefa = lib.getDocument({ data: bytes, wasmUrl: `${PASTA}/`, useSystemFonts: true, verbosity: 0 });
    try {
      const doc = await tarefa.promise;
      const linhas: Palavra[][] = [];
      let miniatura: string | null = null;
      let falta: Leitura['falta'];
      // Pra saber o que é, as duas primeiras bastam: título, nome e datas vêm no começo. A carteira de vacinação pede mais.
      for (let n = 1; n <= Math.min(paginas, doc.numPages); n++) {
        const pagina = await doc.getPage(n);
        const [, y0, , y1] = pagina.view;
        const texto = await pagina.getTextContent();
        let daPagina = linhasDoPdf(texto.items, y1 - y0);
        const semTexto = daPagina.flat().length < 4;
        if (n === 1 || semTexto) {
          const d = await desenharPagina(pagina, semTexto ? LADO_DA_LEITURA : LARGURA_DA_MINIATURA * 1.6).catch(() => null);
          if (d && n === 1) miniatura = miniaturaDe(d);
          // Papel escaneado: a página é uma foto, e quem lê é o leitor de foto.
          if (d && semTexto) {
            try {
              daPagina = (await lerDesenho(await pegarFoto(), d, tabela)).linhas;
            } catch {
              falta = 'sem-leitor';
            }
          }
          d?.soltar();
        }
        // Cada página continua embaixo da anterior, longe o bastante pra um rótulo não puxar valor da outra.
        const abaixo = n === 1 ? 0 : Math.max(0, ...linhas.flat().map((p) => p.y1)) + 1000;
        linhas.push(...daPagina.map((l) => l.map((p) => ({ ...p, y0: p.y0 + abaixo, y1: p.y1 + abaixo }))));
      }
      if (linhas.length) return { linhas, miniatura };
      return { linhas, miniatura, falta: falta ?? 'sem-texto' };
    } catch (e) {
      return { linhas: [], miniatura: null, falta: (e as Error)?.name === 'PasswordException' ? 'com-senha' : 'nao-abriu' };
    } finally {
      tarefa.destroy().catch(() => {});
    }
  }

  return {
    ler: async (arquivo, bytes, { paginas = 2, tabela = false } = {}) => {
      const nada: Leitura = { linhas: [], miniatura: null, falta: 'sem-leitor' };
      if (fechado) return nada;
      const lendo = arquivo.mime === 'application/pdf' ? lerPdf(bytes, paginas, tabela) : lerFoto(arquivo, bytes, tabela);
      const limite = PACIENCIA_COM_O_ARQUIVO + (foto && pdf ? 0 : PACIENCIA_COM_O_LEITOR);
      const r = await Promise.race([comLimite(lendo, limite).catch(() => nada), fechou]);
      return r === 'fechou' ? nada : r;
    },
    fechar: () => {
      if (fechado) return;
      fechado = true;
      avisarQueFechou();
      foto?.then((f) => f.terminate()).catch(() => {});
    },
  };
}
