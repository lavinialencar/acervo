// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
//
// Os leitores de PDF e de foto do "Importar vários de uma vez" (24/12/2026, DECISOES parte 132). Eles não entram no
// código do app: pesam mais que ele inteiro, e só quem importa precisa. Este passo do "npm run build:web" copia cada um
// de node_modules pra dist-web/assets/<pasta>/, e o app pede de lá na hora de ler. Nada vem de fora do Acervo.
//
// O navegador guarda tudo de /assets por um ano, então o conteúdo de uma pasta nunca muda: trocou de versão, muda o
// nome em src/logic/leitura/pacote.json. O script confere a soma e reclama se alguém esquecer.
// Uso: node scripts/leitura.mjs (depois do expo export). Com --soma, escreve a soma nova no pacote.json.
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = join(dirname(fileURLToPath(import.meta.url)), '..');
const ONDE = join(app, 'src/logic/leitura/pacote.json');
const modulos = join(app, 'node_modules');

// O pdf.js "legacy" abre em navegador mais antigo. Os .mjs viram .js: nem todo servidor manda o tipo certo pro .mjs, e
// o navegador recusa. O tesseract tem três motores; ele escolhe um pelo aparelho e só esse é baixado.
const ARQUIVOS = {
  'pdf.min.js': 'pdfjs-dist/legacy/build/pdf.min.mjs',
  'pdf.worker.min.js': 'pdfjs-dist/legacy/build/pdf.worker.min.mjs',
  'jbig2.wasm': 'pdfjs-dist/wasm/jbig2.wasm',
  'openjpeg.wasm': 'pdfjs-dist/wasm/openjpeg.wasm',
  'qcms_bg.wasm': 'pdfjs-dist/wasm/qcms_bg.wasm',
  'tesseract.min.js': 'tesseract.js/dist/tesseract.min.js',
  'worker.min.js': 'tesseract.js/dist/worker.min.js',
  'tesseract-core-lstm.wasm.js': 'tesseract.js-core/tesseract-core-lstm.wasm.js',
  'tesseract-core-simd-lstm.wasm.js': 'tesseract.js-core/tesseract-core-simd-lstm.wasm.js',
  'tesseract-core-relaxedsimd-lstm.wasm.js': 'tesseract.js-core/tesseract-core-relaxedsimd-lstm.wasm.js',
  'por.traineddata.gz': '@tesseract.js-data/por/4.0.0_best_int/por.traineddata.gz',
};
const LICENCAS = {
  'pdf.js': ['pdfjs-dist', 'pdfjs-dist/LICENSE'],
  'JBIG2, usado pelo pdf.js': ['pdfjs-dist', 'pdfjs-dist/wasm/LICENSE_JBIG2'],
  'OpenJPEG, usado pelo pdf.js': ['pdfjs-dist', 'pdfjs-dist/wasm/LICENSE_OPENJPEG'],
  'qcms, usado pelo pdf.js': ['pdfjs-dist', 'pdfjs-dist/wasm/LICENSE_QCMS'],
  'tesseract.js': ['tesseract.js', 'tesseract.js/LICENSE.md'],
  'tesseract.js-core': ['tesseract.js-core', 'tesseract.js-core/LICENSE'],
};

export function lerPacote() {
  return JSON.parse(readFileSync(ONDE, 'utf8'));
}
export const listaDaLeitura = () => Object.keys(ARQUIVOS).map((nome) => `/assets/${lerPacote().pasta}/${nome}`);

function versao(pacote) {
  return JSON.parse(readFileSync(join(modulos, pacote, 'package.json'), 'utf8')).version;
}

export function copiarLeitura(dist, gravarSoma = false) {
  const pacote = lerPacote();
  const soma = createHash('sha256');
  for (const [nome, de] of Object.entries(ARQUIVOS)) soma.update(nome).update(readFileSync(join(modulos, de)));
  const nova = soma.digest('hex').slice(0, 16);
  if (gravarSoma) writeFileSync(ONDE, JSON.stringify({ ...pacote, soma: nova }, null, 2) + '\n');
  else if (nova !== pacote.soma) {
    throw new Error(`Os leitores mudaram (soma ${nova}). Troque "pasta" em src/logic/leitura/pacote.json e rode node scripts/leitura.mjs --soma.`);
  }
  const destino = join(dist, 'assets', pacote.pasta);
  mkdirSync(destino, { recursive: true });
  for (const [nome, de] of Object.entries(ARQUIVOS)) copyFileSync(join(modulos, de), join(destino, nome));
  const textos = Object.entries(LICENCAS).map(([nome, [p, de]]) => `${nome} (${p} ${versao(p)})\n\n${readFileSync(join(modulos, de), 'utf8').trim()}`);
  textos.push(`Português do Tesseract (@tesseract.js-data/por ${versao('@tesseract.js-data/por')}): pacote MIT, com os dados do projeto Tesseract (tessdata), Apache License 2.0, a mesma licença reproduzida acima.`);
  writeFileSync(join(destino, 'LICENCAS.txt'), textos.join('\n\n' + '='.repeat(80) + '\n\n') + '\n');
  return { pasta: pacote.pasta, quantos: Object.keys(ARQUIVOS).length };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = copiarLeitura(join(app, 'dist-web'), process.argv.includes('--soma'));
  console.log(`Leitores: ${r.quantos} arquivos em assets/${r.pasta}.`);
}
