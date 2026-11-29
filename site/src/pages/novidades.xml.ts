import type { APIRoute } from "astro";
import { novidades } from "../data/novidades";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  const itens = novidades.map((n, i) => `  <item><title>${esc(n.titulo)}</title><link>${u(n.guias?.[0] ? `/guias/${n.guias[0]}` : "/novidades")}</link><guid isPermaLink="false">acervo-${n.data}-${i}</guid><pubDate>${new Date(n.data + "T12:00:00-03:00").toUTCString()}</pubDate><description>${esc(n.texto)}</description></item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Acervo: o que mudou nos guias</title><link>${u("/novidades")}</link><description>Correções e guias novos do Acervo</description><language>pt-BR</language>\n${itens}\n</channel></rss>\n`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
};
