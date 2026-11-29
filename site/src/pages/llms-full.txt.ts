// Todo o texto dos guias em Markdown, pra IA ler e citar sem precisar renderizar a página.
import type { APIRoute } from "astro";
import { guias } from "../guias";
import { resolverPasso, rotuloPrazo } from "../data/tipos";

export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  const partes = guias.map((g) => {
    const linhas = [`# ${g.pergunta}`, "", `Fonte: ${u(`/guias/${g.slug}`)} · conferido em ${g.conferidoEm} · CC BY-SA 4.0 · Acervo`, "", g.resumo, ""];
    if (g.linha) {
      linhas.push(`## ${g.linha.titulo}`, "");
      g.linha.marcos.forEach((m) => linhas.push(`- ${m.quando}: ${m.titulo} (${rotuloPrazo[m.tipoPrazo]})`));
      linhas.push("");
    }
    g.secoes.forEach((s) => {
      linhas.push(`## ${s.titulo}`, "");
      if (s.intro) linhas.push(s.intro, "");
      s.passos.forEach((p) => {
        const r = resolverPasso(g, p);
        linhas.push(`### ${r.titulo}`, "", r.texto, "", `- Tipo de prazo: ${rotuloPrazo[r.tipoPrazo]}${r.prazo ? ` (${r.prazo})` : ""}`);
        if (r.onde) linhas.push(`- Onde: ${r.onde.nome}${r.onde.url ? ` ${r.onde.url}` : ""}`);
        if (r.documentos?.length) linhas.push(`- Documentos: ${r.documentos.join("; ")}`);
        linhas.push(`- Fonte: ${r.fonte.nome}${r.fonte.url ? ` ${r.fonte.url}` : ""} (${r.fonte.status === "lido" ? "lida na íntegra" : "orientação, sem lei lida"}, ${r.fonte.consultadoEm})`, "");
      });
    });
    linhas.push(`## ${g.checklist.titulo}`, "", ...g.checklist.itens.map((i) => `- ${i}`), "");
    linhas.push("## Cuidados", "", ...g.cuidados.map((c) => `- **${c.titulo}.** ${c.texto}`), "");
    linhas.push("## Perguntas frequentes", "", ...g.faq.flatMap((f) => [`**${f.p}**`, f.r, ""]));
    linhas.push("## Quando procurar ajuda", "", g.ajuda, "");
    if (g.naoVerificado?.length) linhas.push("## Ainda não conferido", "", ...g.naoVerificado.map((x) => `- ${x}`), "");
    return linhas.join("\n");
  });
  return new Response(partes.join("\n---\n\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
};
