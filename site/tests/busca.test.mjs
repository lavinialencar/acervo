import { test } from "node:test";
import assert from "node:assert/strict";
import { tira, preparar, buscar } from "../src/lib/busca.js";

const itens = preparar([
  { s: "pensao-por-morte-quem-tem-direito", t: "Pensão por morte: quem tem direito e por quanto tempo", c: "Morte e luto", r: "A pensão é paga aos dependentes.", k: "Pensão por morte: quem tem direito?" },
  { s: "o-que-fazer-quando-alguem-morre", t: "O que fazer quando alguém da família morre", c: "Morte e luto", r: "Registro do óbito e pensão por morte.", k: "" },
  { s: "como-recorrer-de-multa", t: "Como recorrer de multa de trânsito", c: "Carro e trânsito", r: "Defesa prévia e JARI.", k: "Multa: qual o prazo?" },
]);

test("tira acento e maiúscula", () => {
  assert.equal(tira("Pensão Á ÇÃO"), "pensao a cao");
});

test("acha sem acento e com o título pesando mais", () => {
  const r = buscar(itens, "pensao morte");
  assert.equal(r[0].s, "pensao-por-morte-quem-tem-direito");
  assert.equal(r.length, 2);
});

test("todas as palavras precisam aparecer", () => {
  assert.deepEqual(buscar(itens, "multa morte"), []);
});

test("acha pela categoria e pelas perguntas", () => {
  assert.equal(buscar(itens, "transito")[0].s, "como-recorrer-de-multa");
  assert.equal(buscar(itens, "qual o prazo")[0].s, "como-recorrer-de-multa");
});

test("busca vazia não devolve nada e o limite vale", () => {
  assert.deepEqual(buscar(itens, "   "), []);
  assert.equal(buscar(itens, "e", 1).length, 1);
});
