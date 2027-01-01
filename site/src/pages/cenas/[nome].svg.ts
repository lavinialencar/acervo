// As cenas com gente em arquivo (01/01/2027, DECISOES.md parte 162): /cenas/bicho.svg. Mesmo desenho do Cena.astro, com a
// parte pintada em amarelo, pra página que troca de cena buscar só a da vez, em vez de levar todas no HTML.
import type { APIRoute } from "astro";
import { CENAS, type NomeCena } from "../../data/cenas";

export const getStaticPaths = () => ["sentada", "bicho", "planta", "leitura", "papelada", "guardar"].map((nome) => ({ params: { nome } }));

export const GET: APIRoute = ({ params }) => {
  const { caixa, papel = [], tinta, cor, folhas = [] } = CENAS[params.nome as NomeCena];
  const cam = (l: string[]) => l.map((d) => `<path d="${d}"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${caixa[0]}" height="${caixa[1]}" viewBox="0 0 ${caixa[0]} ${caixa[1]}" fill-rule="evenodd"><g fill="#fff">${cam(papel)}</g><g fill="#FFC93C">${cam(cor)}</g><g fill="#15171C">${cam(tinta)}${folhas.map(([a, b]) => `<path fill="#fff" d="${a}"/><path d="${b}"/>`).join("")}</g></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
};
