// O que a busca procura em cada guia: o título, o assunto, o resumo inteiro e as perguntas frequentes (21/12/2026,
// item 16 da revisão de design). É a mesma coisa no painel do cabeçalho (/busca.json) e no filtro de Todos os guias
// (o data-busca da ListaGuias), pra o "Ver os N guias com ..." do painel abrir uma lista com os mesmos N guias.
// Até essa data o painel lia só a primeira frase do resumo e o filtro lia o resumo inteiro: "multa" dava 10 num e 13 no outro.
import type { GuiaSite } from "../data/tipos";
import { categoriaPorSlug } from "../data/categorias";

export function camposDeBusca(g: GuiaSite) {
  return { t: g.pergunta, c: categoriaPorSlug(g.categoria).nome, r: g.resumo, k: g.faq.map((f) => f.p).join(" ") };
}
