// Fontes oficiais de todos os guias, legível por máquina. Serve a conferência semanal
// (tarefa `conferencia-semanal-fontes-oficiais`, segunda às 8h, só lê e avisa) e quem
// quiser reusar os guias. Gerado dos mesmos dados das páginas: nunca editar à mão.
// O build também copia este arquivo pra site/fontes.json, dentro do repositório.
import type { APIRoute } from "astro";
import { guias } from "../guias";
import { resolverPasso } from "../data/tipos";
import { textoComTabela } from "../../../app/src/logic/tabelaDoPasso";

export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  const porGuia = guias.map((g) => ({
    guia: g.slug,
    titulo: g.pergunta,
    url: u(`/guias/${g.slug}`),
    conferidoEm: g.conferidoEm,
    fontes: g.secoes.flatMap((s) =>
      s.passos.map((p) => {
        const r = resolverPasso(g, p);
        return {
          passo: r.titulo,
          sustenta: textoComTabela(r.texto, r.tabela), // com a tabela do passo, que a mesma fonte sustenta
          prazo: r.prazo ?? null,
          tipoPrazo: r.tipoPrazo,
          fonte: r.fonte.nome,
          link: r.fonte.url ?? null,
          status: r.fonte.status, // "lido" = lei ou página oficial lida; "orientacao" = sem lei lida
          conferidoEm: r.fonte.consultadoEm,
        };
      }),
    ),
    naoVerificado: g.naoVerificado ?? [],
  }));
  // A mesma página oficial costuma sustentar vários passos: a lista única evita abrir o mesmo link duas vezes.
  const mapa = new Map<string, { link: string; fonte: string; conferidoEm: string; usadaEm: { guia: string; passo: string }[] }>();
  porGuia.forEach((g) => g.fontes.forEach((f) => {
    if (!f.link) return;
    const atual = mapa.get(f.link) ?? { link: f.link, fonte: f.fonte, conferidoEm: f.conferidoEm, usadaEm: [] };
    if (f.conferidoEm < atual.conferidoEm) atual.conferidoEm = f.conferidoEm;
    atual.usadaEm.push({ guia: g.guia, passo: f.passo });
    mapa.set(f.link, atual);
  }));
  const corpo = {
    sobre: "Fontes oficiais dos guias do Acervo. conferidoEm = data em que a fonte foi lida. Licença do conteúdo: CC BY-SA 4.0.",
    geradoEm: new Date().toISOString().slice(0, 10),
    linksUnicos: [...mapa.values()].sort((a, b) => a.conferidoEm.localeCompare(b.conferidoEm)),
    guias: porGuia,
  };
  return new Response(JSON.stringify(corpo, null, 2) + "\n", { headers: { "content-type": "application/json; charset=utf-8" } });
};
