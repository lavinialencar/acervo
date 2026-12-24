// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Gera as cores e os raios do site e do app a partir de design/tokens.json,
// pra os dois lados nunca mais divergirem (18/12/2026, DECISOES.md parte 89).
// uso, na raiz do repositório:
//   node design/gerar-tokens.mjs             reescreve os dois arquivos
//   node design/gerar-tokens.mjs --conferir  sai com erro se algum estiver diferente
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const ARQUIVOS = {
  json: 'design/tokens.json',
  css: 'site/src/styles/tokens.css',
  ts: 'app/src/theme/tokensGerados.ts',
};

const camelo = (nome) => nome.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());

export function lerTokens() {
  return JSON.parse(fs.readFileSync(path.join(RAIZ, ARQUIVOS.json), 'utf8'));
}

export function gerar(tokens = lerTokens()) {
  const cores = Object.entries(tokens.cor);
  const raios = Object.entries(tokens.raio);
  const temas = Object.entries(tokens.tema);
  const aviso = 'Gerado por design/gerar-tokens.mjs a partir de design/tokens.json. Não edite aqui: mude o JSON e rode o gerador.';

  const css = [
    `/* ${aviso} */`,
    ':root{',
    ...cores.map(([nome, { valor, papel }]) => `  --${nome}:${valor}; /* ${papel} */`),
    ...raios.map(([nome, { valor, papel }]) => `  --raio-${nome}:${valor}px; /* ${papel} */`),
    ...temas.map(([tema, nome]) => `  --tema-${tema}:var(--${nome});`),
    '}',
    '',
  ].join('\n');

  const ts = [
    '// SPDX-License-Identifier: GPL-3.0-only',
    '// Copyright (C) 2026 Lavínia Alencar',
    '',
    `// ${aviso}`,
    'export const corBase = {',
    ...cores.map(([nome, { valor, papel }]) => `  ${camelo(nome)}: '${valor}', // ${papel}`),
    '} as const;',
    '',
    'export const raioBase = {',
    ...raios.map(([nome, { valor, papel }]) => `  ${camelo(nome)}: ${valor}, // ${papel}`),
    '} as const;',
    '',
    '// O nome da cor de cada tema da vida, a mesma no site e no app (logic/cores.ts).',
    'export const corTema = {',
    ...temas.map(([tema, nome]) => `  '${tema}': '${camelo(nome)}',`),
    '} as const;',
    '',
  ].join('\n');

  return { css, ts };
}

// Lista os arquivos gerados que não batem com o JSON (vazio = tudo certo).
export function diferentes() {
  const novo = gerar();
  return ['css', 'ts'].filter((tipo) => {
    const alvo = path.join(RAIZ, ARQUIVOS[tipo]);
    return !fs.existsSync(alvo) || fs.readFileSync(alvo, 'utf8') !== novo[tipo];
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--conferir')) {
    const errados = diferentes();
    if (errados.length) {
      console.error(`tokens: ${errados.map((t) => ARQUIVOS[t]).join(' e ')} diferente(s) de ${ARQUIVOS.json}. Rode node design/gerar-tokens.mjs`);
      process.exit(1);
    }
    console.log('tokens: site e app iguais ao design/tokens.json');
  } else {
    const novo = gerar();
    for (const tipo of ['css', 'ts']) fs.writeFileSync(path.join(RAIZ, ARQUIVOS[tipo]), novo[tipo]);
    console.log(`tokens: gerados ${ARQUIVOS.css} e ${ARQUIVOS.ts}`);
  }
}
