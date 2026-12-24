// As pessoas dos blocos de cor, cada uma num arquivo próprio (/arte/bicho.svg): a página não carrega o desenho dentro
// dela, o navegador só busca quando o bloco chega perto da tela e guarda pra próxima visita.
import type { APIRoute } from "astro";
import { CENAS } from "../../data/cenas";
import { ARTE_DO_TEMA } from "../../data/arteDosBlocos";
export const getStaticPaths = () =>
  Object.values(ARTE_DO_TEMA).flatMap((a) => ("cena" in a ? [{ params: { nome: a.cena }, props: { cena: a.cena, pintura: a.pintura } }] : []));
export const GET: APIRoute = ({ props }) => {
  const { caixa: [w, h], papel = [], cor, tinta } = CENAS[props.cena as keyof typeof CENAS];
  const g = (fill: string, l: string[]) => `<g fill="${fill}">${l.map((d) => `<path d="${d}"/>`).join("")}</g>`;
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill-rule="evenodd">${g("#fff", papel)}${g(props.pintura as string, cor)}${g("#15171C", tinta)}</svg>`,
    { headers: { "Content-Type": "image/svg+xml" } },
  );
};
