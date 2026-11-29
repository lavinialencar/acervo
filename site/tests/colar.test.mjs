import { test } from "node:test";
import assert from "node:assert/strict";
import { colar, pedeCola } from "../scripts/colar.mjs";

const N = "\u00a0";

test("cola a última palavra com hífen à anterior", () => {
  const { html, colas } = colar("<p>Sem resposta no prazo, ele é negado por má-fé.</p>");
  assert.equal(colas, 1);
  assert.equal(html, `<p>Sem resposta no prazo, ele é negado por${N}<sem-quebra>má-fé.</sem-quebra></p>`);
});

test("cola mesmo com a última palavra dentro de link", () => {
  const { html } = colar('<li><a href="/x">Diploma digital: consultar o curso no <strong>e-MEC</strong></a></li>');
  assert.equal(html, `<li><a href="/x">Diploma digital: consultar o curso no${N}<strong><sem-quebra>e-MEC</sem-quebra></strong></a></li>`);
});

test("não mexe em palavra sem hífen, endereço, bloco de 2 palavras nem par longo", () => {
  for (const h of ["<p>Pedir a pensão: cônjuge e maiores de 16</p>", "<p>A versão mora em acervo-1ys.pages.dev/guias/pensao-por-morte.</p>", "<li>Saque-aniversário agora</li>", "<td>saque-aniversário</td>", "<li>o e-mail</li>", "<p>Licenças: maternidade, paternidade, salário-família</p>"]) {
    assert.equal(colar(h).colas, 0, h);
  }
});

test("só o bloco folha: li com lista dentro fica, os de dentro colam", () => {
  const { html, colas } = colar("<ul><li>Tema com <ul><li>pedir o seguro-desemprego</li></ul> e o e-mail</li></ul>");
  assert.equal(colas, 1);
  assert.ok(html.includes(`o${N}<sem-quebra>seguro-desemprego</sem-quebra>`));
  assert.ok(html.includes("e o e-mail"));
});

test("título do passo da linha do tempo (.m-t) conta como bloco; script e svg ficam de fora", () => {
  const h = '<li class="marco"><span class="m-t">Último dia pra pedir o seguro-desemprego</span><script>var a = "x é o e-mail";</script><svg><title>abre o e-mail</title></svg></li>';
  const { html, colas } = colar(h);
  assert.equal(colas, 1);
  assert.ok(html.includes(`o${N}<sem-quebra>seguro-desemprego</sem-quebra>`));
  assert.ok(html.includes('var a = "x é o e-mail"'));
});

test("pedeCola", () => {
  assert.equal(pedeCola("e-MEC"), true);
  assert.equal(pedeCola("484-A."), true);
  assert.equal(pedeCola("(e-CAC)."), true);
  assert.equal(pedeCola("16"), false);
  assert.equal(pedeCola("-"), false);
  assert.equal(pedeCola("gov.br/pt-br"), false);
});
