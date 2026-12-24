// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
//
// Escreve dist-web/sw.js depois do "expo export" (23/12/2026, DECISOES parte 128): lista tudo que o app precisa pra
// abrir sem internet e dá uma versão ao pacote, que muda quando qualquer arquivo muda. Regras em sw-modelo.js.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { copiarLeitura, listaDaLeitura } from './leitura.mjs';

const app = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(app, 'dist-web');
// Não são do app aberto: configuração do servidor, licença das fontes, robôs e o próprio sw.js.
const FORA = /^(_headers|metadata\.json|robots\.txt|sw\.js|.*\.txt|.*\.map)$/;

// Os leitores de PDF e de foto ficam fora da cópia de saída: pesam mais que o app. O sw.js guarda cada um quando ele
// é usado pela primeira vez (DECISOES parte 132).
const { pasta: pastaDaLeitura } = copiarLeitura(dist);
const daLeitura = listaDaLeitura();

const arquivos = readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((d) => d.isFile() && !FORA.test(d.name))
  .map((d) => relative(dist, join(d.parentPath, d.name)).split(sep).join('/'))
  .filter((a) => !a.startsWith(`assets/${pastaDaLeitura}/`))
  .sort();
const caminhos = arquivos.map((a) => (a === 'index.html' ? '/' : '/' + a.split('/').map(encodeURIComponent).join('/').replaceAll('%40', '@')));

const obrigatorios = { página: /^\/$/, código: /\/index-[^/]+\.js$/, banco: /\.wasm$/, 'trabalhador do banco': /\/worker-[^/]+\.js$/, fontes: /\.woff2$/ };
for (const [nome, regra] of Object.entries(obrigatorios)) {
  if (!caminhos.some((c) => regra.test(c))) throw new Error(`Sem internet: não achei ${nome} em dist-web. O app não abriria.`);
}

const modelo = readFileSync(join(app, 'scripts/sw-modelo.js'), 'utf8');
const soma = createHash('sha256').update(modelo);
for (const a of arquivos) soma.update(a).update(readFileSync(join(dist, a)));
soma.update(daLeitura.join());
const versao = soma.digest('hex').slice(0, 12);

const pronto = modelo
  .replace("'__VERSAO__'", () => JSON.stringify(versao))
  .replace("['__ARQUIVOS__']", () => JSON.stringify(caminhos, null, 2))
  .replace("['__LEITURA__']", () => JSON.stringify(daLeitura, null, 2))
  .replace("'__PASTA_DA_LEITURA__'", () => JSON.stringify(pastaDaLeitura));
if (/'__(VERSAO|ARQUIVOS|LEITURA|PASTA_DA_LEITURA)__'/.test(pronto) || pronto === modelo) throw new Error('sw-modelo.js mudou: não achei onde pôr a versão e a lista.');
writeFileSync(join(dist, 'sw.js'), pronto);
const kb = Math.round(arquivos.reduce((n, a) => n + readFileSync(join(dist, a)).length, 0) / 1024);
console.log(`Sem internet: sw.js versão ${versao}, ${caminhos.length} arquivos, ${kb} KB, mais ${daLeitura.length} dos leitores, só no primeiro uso.`);
