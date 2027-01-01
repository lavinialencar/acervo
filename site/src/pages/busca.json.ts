// Índice da busca do cabeçalho: um item por guia, com o que a pessoa digita (título, assunto,
// resumo e as perguntas frequentes). Gerado no build; o painel de busca só baixa quando abre.
// Os campos vêm de lib/textoBusca.ts, os mesmos do filtro de Todos os guias (21/12/2026).
import type { APIRoute } from "astro";
import { guias } from "../guias";
import { camposDeBusca } from "../lib/textoBusca";
import { icones } from "../data/icones";

export const GET: APIRoute = () => {
  const itens = guias.map((g) => ({ s: g.slug, d: icones[g.tema].traco, ...camposDeBusca(g) }));
  return new Response(JSON.stringify(itens), { headers: { "Content-Type": "application/json; charset=utf-8" } });
};
