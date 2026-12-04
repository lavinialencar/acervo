import type { APIRoute } from "astro";
import { novidades } from "../data/novidades";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  // Cada item leva pra página da própria mudança (04/12/2026). O guid é o endereço dela: antes era data e posição
  // na lista, que mudava toda vez que entrava uma novidade no topo.
  const itens = novidades.map((n) => `  <item><title>${esc(n.titulo)}</title><link>${u(`/novidades/${n.slug}`)}</link><guid isPermaLink="true">${u(`/novidades/${n.slug}`)}</guid><pubDate>${new Date(n.data + "T12:00:00-03:00").toUTCString()}</pubDate><description>${esc(n.texto)}</description></item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Acervo: o que mudou nos guias</title><link>${u("/novidades")}</link><description>Correções e guias novos do Acervo</description><language>pt-BR</language>\n${itens}\n</channel></rss>\n`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
};
