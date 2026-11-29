// Todo o texto dos guias em Markdown, pra IA ler e citar sem precisar renderizar a página.
import type { APIRoute } from "astro";
import { guias } from "../guias";
import { guiaEmMarkdown } from "../lib/markdown";

export const GET: APIRoute = ({ site }) =>
  new Response(guias.map((g) => guiaEmMarkdown(g, site)).join("\n---\n\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
