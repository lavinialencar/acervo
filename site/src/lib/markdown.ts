// Um guia inteiro em Markdown: o formato que buscador de IA lê e cita sem precisar
// rodar a página. Usado em /guias/<slug>.md e no /llms-full.txt.
import type { GuiaSite } from "../data/tipos";
import { resolverPasso, rotuloPrazo } from "../data/tipos";
import { categoriaPorSlug } from "../data/categorias";
import { comLinksAbsolutos } from "./links";

export function guiaEmMarkdown(g: GuiaSite, site: URL | undefined): string {
  const u = (p: string) => new URL(p, site).toString();
  const L: string[] = [
    `# ${g.pergunta}`, "",
    `> ${g.resumo}`, "",
    `- Página: ${u(`/guias/${g.slug}`)}`,
    `- Assunto: ${categoriaPorSlug(g.categoria).nome}`,
    `- Conferido na fonte oficial em: ${g.conferidoEm}`,
    `- Publicado por: Acervo (${u("/")}), licença CC BY-SA 4.0`,
    `- Aviso: organiza e aponta a fonte oficial; não é conselho jurídico.`, "",
  ];
  if (g.linha) {
    L.push(`## ${g.linha.titulo}`, "");
    g.linha.marcos.forEach((m) => L.push(`- **${m.quando}**: ${m.titulo} (${rotuloPrazo[m.tipoPrazo]})`));
    L.push("");
  }
  g.secoes.forEach((s) => {
    L.push(`## ${s.titulo}`, "");
    if (s.intro) L.push(s.intro, "");
    s.passos.forEach((p) => {
      const r = resolverPasso(g, p);
      L.push(`### ${r.titulo}`, "", r.texto, "");
      // tabela do passo (21/12/2026) como tabela de Markdown, logo depois do texto, como na página
      if (r.tabela) L.push(`| ${r.tabela.colunas.join(" | ")} |`, "|---|---|", ...r.tabela.linhas.map((l) => `| ${l.join(" | ")} |`), "");
      L.push(`- Tipo de prazo: ${rotuloPrazo[r.tipoPrazo]}${r.prazo ? ` (${r.prazo})` : ""}`);
      if (r.onde) L.push(`- Onde: ${r.onde.nome}${r.onde.url ? ` (${r.onde.url})` : ""}`);
      if (r.documentos?.length) L.push(`- Documentos: ${r.documentos.join("; ")}`);
      L.push(`- Fonte: ${r.fonte.nome}${r.fonte.url ? ` (${r.fonte.url})` : ""}, ${r.fonte.status === "lido" ? "lida na íntegra" : "orientação, sem lei lida"} em ${r.fonte.consultadoEm}`, "");
    });
  });
  L.push(`## ${g.checklist.titulo}`, "", ...g.checklist.itens.map((i) => `- ${i}`), "");
  L.push("## Cuidados", "", ...g.cuidados.map((c) => `- **${c.titulo}.** ${comLinksAbsolutos(c.texto, u("/").replace(/\/$/, ""))}`), "");
  L.push("## Perguntas frequentes", "", ...g.faq.flatMap((f) => [`### ${f.p}`, "", comLinksAbsolutos(f.r, u("/").replace(/\/$/, "")), ""]));
  L.push("## Quando procurar ajuda", "", g.ajuda, "");
  if (g.naoVerificado?.length) L.push("## O que ainda não foi conferido", "", ...g.naoVerificado.map((x) => `- ${x}`), "");
  return L.join("\n");
}
