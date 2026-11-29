import type { APIRoute } from "astro";
import { guias } from "../../guias";
import { gerarOg } from "../../lib/og";

export function getStaticPaths() {
  return guias.map((g) => ({ params: { slug: g.slug }, props: { g } }));
}
export const GET: APIRoute = async ({ props }) =>
  new Response(await gerarOg((props as any).g), { headers: { "content-type": "image/png" } });
