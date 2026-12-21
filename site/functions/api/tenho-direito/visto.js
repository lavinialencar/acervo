// Soma 1 no "resultado visto" do Tenho direito? (21/12/2026, DECISOES parte 105). A página chama uma vez por abertura,
// quando o resultado aparece. O corpo do pedido nunca é lido; quem decide se conta é resultadoVisto(), em
// src/lib/contagem.mjs, e o banco guarda só o dia e o nome fixo do evento. Responde 204 sempre, contando ou não, e
// qualquer erro do banco é engolido: a contagem nunca atrapalha a pessoa.
import { resultadoVisto, SQL_EVENTO } from "../../../src/lib/contagem.mjs";

export async function onRequestPost(ctx) {
  const resposta = new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
  try {
    const banco = ctx.env.VISITAS;
    const e = banco ? resultadoVisto(ctx.request) : null;
    if (e) ctx.waitUntil(banco.prepare(SQL_EVENTO).bind(e.dia, e.evento).run().catch(() => {}));
    // Só na prévia (CONTAGEM_DEPURAR em env.preview do wrangler.toml), igual ao _middleware.js
    if (ctx.env.CONTAGEM_DEPURAR === "1") resposta.headers.set("x-contagem", e ? `${e.evento} ${e.dia}` : "nao");
  } catch {
    // a pessoa já viu o resultado; a contagem perde este e segue
  }
  return resposta;
}
