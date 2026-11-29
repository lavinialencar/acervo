import type { APIRoute } from "astro";
import { guias } from "../../guias";
import { guiaEmMarkdown } from "../../lib/markdown";
export function getStaticPaths() {
  return guias.map((g) => ({ params: { slug: g.slug }, props: { g } }));
}
export const GET: APIRoute = ({ props, site }) =>
  new Response(guiaEmMarkdown((props as any).g, site), { headers: { "content-type": "text/markdown; charset=utf-8" } });
