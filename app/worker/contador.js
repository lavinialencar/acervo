// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
//
// Contador de aberturas do app no navegador (18/12/2026, DECISOES parte 90). Pedido dela: "Sim, pode criar", pra o
// app ter número de uso no Prêmio Sebrae Startups. Roda na frente dos arquivos do app (wrangler.jsonc,
// run_worker_first) e soma 1 por dia e origem quando uma pessoa abre a página do app. Usa as mesmas regras do contador
// do site (site/src/lib/contagem.mjs): só navegação de verdade, sem robô, sem pré-carregamento, sem erro.
//
// O que nunca entra: IP, user agent, hora, cookie, o endereço dentro do app e qualquer coisa do que a pessoa guarda no
// Acervo. O número é abertura por dia, não pessoa.
//
// Regra de ouro: a contagem nunca atrapalha o app. A resposta sai do jeito que os arquivos serviram (com os cabeçalhos
// COOP e COEP do public/_headers, que o banco do app no navegador precisa); a gravação vai depois (waitUntil), e
// qualquer erro é engolido. Sem o banco ligado (binding VISITAS), só repassa.
import { SQL_ABRIU, abertura } from "./aberturas.mjs";
import { servir } from "./arquivos.mjs";

// O ponto de entrada do Worker só pode exportar o handler; as regras ficam em aberturas.mjs (testadas em
// site/tests/contador-app.test.mjs).
export default {
  async fetch(request, env, ctx) {
    const resposta = await servir(request, env.ASSETS);
    try {
      const a = env.VISITAS ? abertura(request, resposta) : null;
      if (a) ctx.waitUntil(env.VISITAS.prepare(SQL_ABRIU).bind(a.dia, a.origem).run().catch(() => {}));
    } catch {
      // o app já está pronto; a contagem perde esta abertura e segue
    }
    return resposta;
  },
};
