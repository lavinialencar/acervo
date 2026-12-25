import { test } from "node:test";
import assert from "node:assert/strict";
import { diferentes, gerar, lerTokens, ARQUIVOS } from "../../design/gerar-tokens.mjs";

// Trava da sincronia entre site e app (18/12/2026, DECISOES.md parte 89): as cores e os
// raios dos dois saem de design/tokens.json. Quem mudar o tokens.css ou o tokensGerados.ts
// à mão, ou o JSON sem rodar o gerador, reprova aqui.
test("site e app iguais ao design/tokens.json", () => {
  assert.deepEqual(diferentes(), [], `rode node design/gerar-tokens.mjs (${ARQUIVOS.css}, ${ARQUIVOS.ts})`);
});

test("toda cor é hex de 6 dígitos e todo raio é número", () => {
  const t = lerTokens();
  for (const [nome, { valor }] of Object.entries(t.cor)) assert.match(valor, /^#[0-9A-F]{6}$/, nome);
  for (const [nome, { valor }] of Object.entries(t.raio)) assert.equal(typeof valor, "number", nome);
});

test("o css gerado traz cada cor como variável", () => {
  const { css } = gerar();
  assert.match(css, /--fosco:#F4F4F6;/);
  assert.match(css, /--card:#FAFAFB;/);
  assert.match(css, /--raio-botao:999px;/);
});
