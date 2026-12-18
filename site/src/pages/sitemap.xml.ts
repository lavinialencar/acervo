import type { APIRoute } from "astro";
import { guias } from "../guias";
import { categorias } from "../data/categorias";
import { novidades } from "../data/novidades";

// lastmod sai dos próprios dados, nunca de uma data escrita à mão: o Google só confia no
// lastmod de quem não mente nele. Página de lista muda quando um guia dela muda.
const mudou = (g: { publicadoEm: string; conferidoEm: string }) => (g.conferidoEm > g.publicadoEm ? g.conferidoEm : g.publicadoEm);
const maior = (datas: string[]) => datas.reduce((a, b) => (b > a ? b : a), "");
// Páginas de texto fixo: atualizar a data aqui quando o texto delas mudar.
const FIXAS: Record<string, string> = { "/app": "2026-12-05", "/como-fazemos": "2026-12-04", "/sobre": "2026-12-04", "/privacidade": "2026-12-18", "/tenho-direito": "2026-12-18" };

export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  const todosGuias = maior(guias.map(mudou));
  const ultimaNovidade = maior(novidades.map((n) => n.data));
  const linhas: [string, string][] = [
    ["/", maior([todosGuias, ultimaNovidade])], ["/guias", todosGuias], ["/prazos", todosGuias], ["/novidades", ultimaNovidade],
    ...Object.entries(FIXAS),
    ...categorias
      .filter((c) => guias.some((g) => g.categoria === c.slug))
      .map((c) => [`/categoria/${c.slug}`, maior(guias.filter((g) => g.categoria === c.slug).map(mudou))] as [string, string]),
    ...guias.map((g) => [`/guias/${g.slug}`, mudou(g)] as [string, string]),
    // cada mudança tem página própria desde 04/12/2026; o lastmod é a data dela
    ...novidades.map((n) => [`/novidades/${n.slug}`, n.data] as [string, string]),
  ];
  const img = (p: string) => p.startsWith("/guias/") ? `<image:image><image:loc>${u(`/og/${p.slice(7)}.png`)}</image:loc></image:image>`
    : p.startsWith("/novidades/") ? `<image:image><image:loc>${u(`/og${p}.png`)}</image:loc></image:image>` : "";
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${linhas.map(([p, d]) => `  <url><loc>${u(p)}</loc><lastmod>${d}</lastmod>${img(p)}</url>`).join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
};
