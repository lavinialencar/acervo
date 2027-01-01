// Os desenhos de tema que a busca do cabeçalho mostra ao lado de cada guia (proposta 35, parte 168), num arquivo só: entra
// quando o painel abre, e nenhuma página carrega os 18 dentro dela. O corpo vai em branco, pra ficar em cima de cor.
import type { APIRoute } from "astro";
import { corpoBranco, icones, tracoSvg } from "../data/icones";

export const GET: APIRoute = () => {
  const nomes = [...new Set([...Object.values(icones).map((i) => i.traco), "sapatinho", "flor", "carro"] as const)];
  const corpo = nomes.map((n) => `<symbol id="${n}" viewBox="0 0 24 24">${corpoBranco(n)}${tracoSvg(n)}</symbol>`).join("");
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${corpo}</svg>`, { headers: { "Content-Type": "image/svg+xml" } });
};
