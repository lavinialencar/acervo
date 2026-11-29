import type { APIRoute } from "astro";
import { guias } from "../guias";
import { categorias } from "../data/categorias";

export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  const hoje = "2026-11-29";
  const linhas: [string, string][] = [
    ["/", hoje], ["/guias", hoje], ["/prazos", hoje], ["/novidades", hoje], ["/app", hoje], ["/como-fazemos", hoje], ["/privacidade", hoje],
    ...categorias.filter((c) => guias.some((g) => g.categoria === c.slug)).map((c) => [`/categoria/${c.slug}`, hoje] as [string, string]),
    ...guias.map((g) => [`/guias/${g.slug}`, g.conferidoEm > g.publicadoEm ? g.conferidoEm : g.publicadoEm] as [string, string]),
  ];
  const img = (p: string) => p.startsWith("/guias/") ? `<image:image><image:loc>${u(`/og/${p.slice(7)}.png`)}</image:loc></image:image>` : "";
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${linhas.map(([p, d]) => `  <url><loc>${u(p)}</loc><lastmod>${d}</lastmod>${img(p)}</url>`).join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
};
