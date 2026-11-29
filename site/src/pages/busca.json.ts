// Índice da busca do cabeçalho: um item por guia, com o que a pessoa digita (título, assunto,
// resumo e as perguntas frequentes). Gerado no build; o painel de busca só baixa quando abre.
import type { APIRoute } from "astro";
import { guias } from "../guias";
import { categoriaPorSlug } from "../data/categorias";

export const GET: APIRoute = () => {
  const itens = guias.map((g) => ({
    s: g.slug,
    t: g.pergunta,
    c: categoriaPorSlug(g.categoria).nome,
    r: g.resumo.split(/(?<=\.)\s/)[0],
    k: g.faq.map((f) => f.p).join(" "),
  }));
  return new Response(JSON.stringify(itens), { headers: { "Content-Type": "application/json; charset=utf-8" } });
};
