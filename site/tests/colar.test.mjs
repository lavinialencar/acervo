import { test } from "node:test";
import assert from "node:assert/strict";
import { colar, pedeCola, colaComum } from "../scripts/colar.mjs";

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

test("cola a última palavra sem hífen à anterior, sem <sem-quebra>", () => {
  assert.equal(colar("<p>Pedir a pensão: cônjuge e maiores de 16</p>").html, `<p>Pedir a pensão: cônjuge e maiores de${N}16</p>`);
  assert.equal(colar("<td>Lei 8.213, art. 71 (Lei 15.371/2026)</td>").html, `<td>Lei${N}8.213, art.${N}71 (Lei${N}15.371/2026)</td>`); // a lei e o artigo colam ao número
  assert.equal(colar('<li><a href="/x">Documentos e golpe</a></li>').html, `<li><a href="/x">Documentos e${N}golpe</a></li>`);
  assert.equal(colar('<a class="cartao"><span class="m-fonte">Lei 6.194/1974, art. 5º, § 1º, da lei aceite</span></a>').colas, 1);
  assert.equal(colar("<p>Grátis e sem nenhuma propaganda inconveniente</p>").colas, 1); // fora da tabela o par vai até 28
  const fonte = colar('<p class="fonte lido">Lemos a fonte: <a class="cola" href="/l">CLT, art. 484-A, e Lei 8.036/1990, art. 20, I-A</a><span class="f-data">consultada em 29/11/2026</span></p>');
  assert.equal(fonte.colas, 2);
  assert.ok(fonte.html.includes(`20,${N}<sem-quebra>I-A</sem-quebra></a>`));
});

test("não mexe em endereço, bloco de 2 palavras nem par longo", () => {
  for (const h of ["<p>Veja em acervodocs.com/guias/x agora</p>", "<td>Grátis e sem nenhuma propaganda inconveniente</td>", "<p>Veja a desproporcionalidade evidente</p>", "<p>A versão mora em acervo-1ys.pages.dev/guias/pensao-por-morte.</p>", "<li>Saque-aniversário agora</li>", "<td>saque-aniversário</td>", "<li>o e-mail</li>", "<td>Licenças: maternidade, paternidade, salário-família</td>"]) {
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

test("colaComum", () => {
  assert.equal(colaComum("golpe"), true);
  assert.equal(colaComum("15.371/2026)."), true);
  assert.equal(colaComum("§"), false);
  assert.equal(colaComum("Consumidor.gov.br"), false);
  assert.equal(colaComum("desproporcionalmente"), false);
});

test("título (h1 a h4) cola com teto próprio; palavra longa fora da tabela cola; penúltima com hífen não parte", () => {
  const N2 = N;
  assert.equal(colar("<h1>Como fazer testamento</h1>").html, `<h1>Como fazer${N2}testamento</h1>`);
  assert.equal(colar("<h2>O que é guarda compartilhada</h2>").html, `<h2>O que é guarda${N2}compartilhada</h2>`);
  assert.equal(colar("<h1>Aposentadoria por incapacidade permanente</h1>").colas, 0); // par de 23 passa do teto do h1
  assert.equal(colar("<p>Não muda o dono nem as responsabilidades.</p>").html, `<p>Não muda o dono nem as${N2}responsabilidades.</p>`);
  assert.equal(colar("<td>Não muda o dono nem as responsabilidades.</td>").colas, 0); // na tabela o teto segue 14
  assert.equal(colar("<p>Ela não é mandada por e-mail comum.</p>").html, `<p>Ela não é mandada por <sem-quebra>e-mail</sem-quebra>${N2}comum.</p>`);
  assert.equal(colar("<h3>Reclamar no consumidor.gov.br</h3>").html, `<h3>Reclamar no${N2}consumidor.gov.br</h3>`);
  assert.equal(colar("<td>Reclamar no consumidor.gov.br</td>").colas, 0); // na tabela, endereço fica como está
  assert.equal(colar("<h3>Requerimento do seguro-desemprego</h3>").html, `<h3>Requerimento do${N2}<sem-quebra>seguro-desemprego</sem-quebra></h3>`);
});

test("número cola à unidade e a abreviação cola ao número, em qualquer texto fora do head e do svg", () => {
  const um = (h) => colar(h).html;
  assert.equal(um("<p>Prazo de até 3 meses pra pedir de novo.</p>"), `<p>Prazo de até 3${N}meses pra pedir de${N}novo.</p>`);
  assert.equal(um("<p>Veja o art. 50 da lei.</p>"), `<p>Veja o art.${N}50 da${N}lei.</p>`);
  assert.ok(um("<p>Leva <strong>4</strong> dias depois de tudo.</p>").includes(`4</strong>${N}dias`)); // o número fecha o negrito
  assert.ok(um("<td>R$ 1.518,00 por mês de serviço</td>").startsWith(`<td>R$${N}1.518,00`));
  assert.ok(um("<p>O § 2º e o inciso XVII valem pra todo mundo.</p>").includes(`§${N}2º e o inciso${N}XVII`));
  assert.ok(um("<div><span>30 % e 1º dia</span> de prazo</div>").includes(`30${N}% e 1º${N}dia`)); // fora do bloco também
  const { html, colas, unidades } = colar("<p>Até 90 dias.</p>");
  assert.equal(html, `<p>Até 90${N}dias.</p>`);
  assert.equal(colas + unidades, 1); // a trava conta as duas colas
});

test("número e unidade: não mexe no que não é par de número e unidade", () => {
  for (const h of ["<p>Lei Complementar 123 e o dia 20 de dezembro é a data.</p>", "<head><title>Em 90 dias</title></head>", '<p><a title="90 dias">x</a></p>', "<svg><text>3 meses</text></svg>", "<p>Pede a diária de 2 diaristas em casa.</p>", "<p>São 5 anotações na carteira.</p>"]) {
    assert.equal(colar(h).unidades, 0, h);
  }
});

test("fim do bloco com a quebra normal (05/12/2026): entidade, endereço curto, hífen depois de espaço fixo, sigla", () => {
  // Aspas em entidade contam 1 caractere: o par cabe no teto e cola.
  assert.ok(colar("<p>e o andamento aparece em &quot;Consultar Pedidos&quot;.</p>").html.includes(`&quot;Consultar${N}Pedidos&quot;.`));
  // Endereço curto no fim, com ou sem caminho, cola fora da tabela; na tabela, não.
  assert.ok(colar("<p>O site do operador leva a registrocivil.org.br.</p>").html.includes(`a${N}registrocivil.org.br.`));
  assert.ok(colar('<p class="fonte lido">Lemos a fonte: Receita Federal, gov.br/fazenda</p>').html.includes(`Federal,${N}gov.br/fazenda`));
  assert.equal(colar("<td>O site do operador leva a registrocivil.org.br.</td>").colas, 0);
  assert.equal(colar("<p>Veja em acervodocs.com/guias/pensao-por-morte agora mesmo</p>").html.includes("acervodocs.com/guias/pensao-por-morte agora"), true); // endereço longo segue de fora
  // Hífen depois de espaço fixo que já veio do texto: ganha <sem-quebra> mesmo sem cola nova.
  assert.equal(colar('<p>As regras estão no guia do&nbsp;<a href="/g">seguro-desemprego</a>.</p>').html, `<p>As regras estão no guia${N}do&nbsp;<a href="/g"><sem-quebra>seguro-desemprego</sem-quebra></a>.</p>`); // e o par cola na palavra de antes
  // Sigla com maiúscula antes do ponto não é endereço: a última palavra cola nela.
  assert.equal(colar("<td>Sistema A.dot SNA</td>").html, `<td>Sistema A.dot${N}SNA</td>`);
});

test("na célula de tabela, a abreviação só cola ao número se o pedaço couber na coluna estreita", () => {
  const { html } = colar("<td>CLT (Decreto 12.064/2024), art. 32, § 2º, Lei 8.213/1991</td>");
  assert.ok(html.includes("(Decreto 12.064/2024)")); // 19 letras: fica solto
  assert.ok(colar("<td>art. 5º (Lei 15.371/2026)</td>").html.includes("Lei\u00a015.371/2026")); // 15 letras: cola
  assert.ok(html.includes("art.\u00a032, §\u00a02º"));
  assert.ok(html.includes("Lei\u00a08.213/1991"));
  assert.ok(colar("<p>CLT (Decreto 12.064/2024), art. 32</p>").html.includes("Decreto\u00a012.064/2024")); // fora da tabela cola
});
