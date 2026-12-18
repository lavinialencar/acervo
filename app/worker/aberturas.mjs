// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
//
// Regras do contador de aberturas do app no navegador (o Worker é contador.js) (18/12/2026, DECISOES parte 90). Pedido dela: "Sim, pode criar", pra o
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
import { visita, origemDe, diaDeBrasilia } from "../../site/src/lib/contagem.mjs";

export const SQL_ABRIU =
  "INSERT INTO aberturas_app (dia, origem, n) VALUES (?1, ?2, 1) " +
  "ON CONFLICT (dia, origem) DO UPDATE SET n = n + 1";

// Veio do botão do site: "site". Recarregou dentro do app: "interno". O resto segue a regra do site.
export function origemDoApp(referer, hostDoApp) {
  const o = origemDe(referer, hostDoApp);
  if (o !== "interno") return o;
  try {
    const host = new URL(referer).hostname.toLowerCase().replace(/^www\./, "");
    if (host === "acervodocs.com") return "site";
  } catch {}
  return "interno";
}

// Devolve { dia, origem } quando uma pessoa abriu o app; null em todo o resto.
export function abertura(request, resposta, agora = Date.now()) {
  if (!visita(request, resposta, agora)) return null;
  return { dia: diaDeBrasilia(agora), origem: origemDoApp(request.headers.get("referer"), new URL(request.url).hostname) };
}

