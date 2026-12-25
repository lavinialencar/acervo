// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
//
// Publica o app em dois passos (24/12/2026, DECISOES parte 130). A versão nova chega aos servidores da Cloudflare aos
// poucos, durante um ou dois minutos. Publicando tudo junto, a página nova pede um código que ainda não está ali, e o
// app abre em branco. Então:
// 1. sobem os arquivos novos junto com os da versão no ar, e a página continua a de antes;
// 2. com os novos respondendo há um minuto, sobe a página nova. Os da versão anterior continuam lá, pra quem está com
//    ela aberta.
// Uso, em app/: npm run publicar. Com --ensaio, monta os dois pacotes, confere e não publica nada.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(app, 'dist-web');
const NO_AR = 'https://app.acervodocs.com';
const ensaio = process.argv.includes('--ensaio');
const UM_MINUTO = 60_000;

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
const listaDe = (sw) => JSON.parse(sw.match(/ARQUIVOS = (\[[\s\S]*?\]);/)[1]);
// Os leitores de PDF e de foto (DECISOES parte 132). A versão que os trouxe é de 24/12/2026: antes dela, nenhum.
const leitoresDe = (sw) => JSON.parse(sw.match(/DA_LEITURA = (\[[\s\S]*?\]);/)?.[1] ?? '[]');
// O contador de aberturas trata HeadlessChrome como robô: a publicação não entra no número de uso.
const pede = (caminho) =>
  fetch(NO_AR + caminho.split('/').map(encodeURIComponent).join('/'), { headers: { 'user-agent': 'HeadlessChrome publicar' }, cache: 'no-store' });
async function baixar(caminho) {
  const r = await pede(caminho);
  const ehHtml = (r.headers.get('content-type') || '').includes('text/html');
  if (!r.ok || ehHtml !== (caminho === '/')) throw new Error(`${caminho} não veio certo do ar (${r.status}).`);
  return Buffer.from(await r.arrayBuffer());
}
function guardar(pasta, caminho, conteudo) {
  const destino = join(pasta, caminho);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, conteudo);
}
function publicar(pasta) {
  if (ensaio) return;
  execFileSync('npx', ['wrangler', 'deploy', '--assets', pasta], { cwd: app, stdio: 'inherit' });
}
// Certo por um minuto seguido: um servidor atrasado no meio zera a conta.
async function ateFirmar(nome, certo) {
  if (ensaio) return;
  const inicio = Date.now();
  let desde = null;
  while (desde === null || Date.now() - desde < UM_MINUTO) {
    if (Date.now() - inicio > 6 * UM_MINUTO) throw new Error(`${nome}: não firmou em 6 minutos. Confira o app no ar antes de tentar de novo.`);
    desde = (await certo().catch(() => false)) ? (desde ?? Date.now()) : null;
    await espera(3000);
  }
  console.log(`${nome}: firme há um minuto.`);
}

const swNovo = readFileSync(join(dist, 'sw.js'), 'utf8');
const novos = [...listaDe(swNovo), ...leitoresDe(swNovo)];
const [paginaNoAr, swNoAr] = (await Promise.all([baixar('/'), baixar('/sw.js')])).map(String);
const noAr = [...listaDe(swNoAr), ...leitoresDe(swNoAr)];
const codigoNoAr = noAr.find((c) => /\/index-[^/]+\.js$/.test(c));
if (!paginaNoAr.includes(codigoNoAr)) throw new Error('A página e o sw.js no ar são de versões diferentes: outra publicação está chegando. Espere uns minutos.');

// Tudo o que a versão no ar usa e a nova não traz mais, com nome de versão ou fixo (a fonte que saiu em 25/12/2026).
const antigos = await Promise.all(noAr.filter((c) => c !== '/' && !existsSync(join(dist, c))).map(async (c) => [c, await baixar(c)]));
const chegando = novos.filter((c) => c !== '/' && !noAr.includes(c));

const raiz = mkdtempSync(join(tmpdir(), 'acervo-publicar-'));
try {
  const final = join(raiz, 'final');
  cpSync(dist, final, { recursive: true });
  for (const [c, conteudo] of antigos) guardar(final, c, conteudo);

  if (chegando.length) {
    const primeiro = join(raiz, 'primeiro');
    cpSync(final, primeiro, { recursive: true });
    guardar(primeiro, 'index.html', paginaNoAr);
    guardar(primeiro, 'sw.js', swNoAr);
    const falta = [...noAr, ...novos].filter((c) => c !== '/' && !existsSync(join(primeiro, c)));
    if (falta.length) throw new Error('Falta no primeiro pacote: ' + falta.join(', '));
    console.log(`Passo 1: sobem os arquivos novos (${chegando.length}), com a página de antes.`);
    publicar(primeiro);
    await ateFirmar('Arquivos novos', async () => (await Promise.all(chegando.map(baixar))).length > 0);
  } else {
    console.log('Passo 1: nenhum arquivo com nome novo, vai direto pra página.');
  }
  console.log(`Passo 2: sobe a página nova. Arquivos da versão anterior que ficam: ${antigos.length}.`);
  publicar(final);
  await ateFirmar('Página nova', async () => String(await baixar('/sw.js')) === swNovo && String(await baixar('/')) === readFileSync(join(dist, 'index.html'), 'utf8'));
} finally {
  rmSync(raiz, { recursive: true, force: true });
}
console.log(ensaio ? 'Ensaio: nada foi publicado.' : 'No ar.');
