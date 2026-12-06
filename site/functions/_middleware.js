// Contagem de visitas por origem (05/12/2026, DECISOES parte 71) e de leituras por robô de IA e de busca (parte 72).
// O que entra e o que nunca entra no banco está em src/lib/contagem.mjs. Passam por aqui as páginas, a versão .md dos
// guias e o llms.txt; imagem, CSS, JS, fonte, JSON, XML, robots.txt e a chave do IndexNow ficam de fora em
// public/_routes.json.
//
// Regra de ouro: a contagem nunca atrapalha a página. A resposta sai do jeito que o Pages serviu; a gravação vai
// depois (waitUntil), e qualquer erro é engolido. Sem o banco ligado (binding VISITAS), a função só repassa.
import { visita, leitura, SQL_CONTAR, SQL_LER } from "../src/lib/contagem.mjs";

export async function onRequest(ctx) {
  const resposta = await ctx.next();
  try {
    const banco = ctx.env.VISITAS;
    const v = banco ? visita(ctx.request, resposta) : null;
    const l = banco && !v ? leitura(ctx.request, resposta) : null;
    if (v) ctx.waitUntil(banco.prepare(SQL_CONTAR).bind(v.dia, v.pagina, v.origem, v.utm).run().catch(() => {}));
    if (l) ctx.waitUntil(banco.prepare(SQL_LER).bind(l.dia, l.pagina, l.robo).run().catch(() => {}));
    // Só na prévia (CONTAGEM_DEPURAR em env.preview do wrangler.toml): diz no cabeçalho se contou, pra testar
    // com curl sem abrir o banco. Em produção a resposta não ganha nada.
    if (ctx.env.CONTAGEM_DEPURAR === "1") {
      const r = new Response(resposta.body, resposta);
      r.headers.set("x-contagem", v ? `${v.origem} ${v.utm || "-"} ${v.pagina}` : l ? `leitura ${l.robo} ${l.pagina}` : "nao");
      return r;
    }
  } catch {
    // a página já está pronta; a contagem perde esta visita e segue
  }
  return resposta;
}
