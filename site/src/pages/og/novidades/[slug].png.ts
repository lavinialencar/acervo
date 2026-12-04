import type { APIRoute } from "astro";
import { novidades } from "../../../data/novidades";
import { gerarOgNovidade } from "../../../lib/og";

export function getStaticPaths() {
  return novidades.map((n) => ({ params: { slug: n.slug }, props: { n } }));
}
export const GET: APIRoute = async ({ props }) =>
  new Response(await gerarOgNovidade((props as any).n), { headers: { "content-type": "image/png" } });
