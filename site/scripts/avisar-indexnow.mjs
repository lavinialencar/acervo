// Avisa o Bing (IndexNow) das páginas do site depois de publicar, como era feito à mão (README, "Bing").
// Manda todas as URLs do sitemap montado em dist/, igual às publicações anteriores (DECISOES, "IndexNow 200").
// De dentro de site/, depois do build:  node scripts/avisar-indexnow.mjs
import { readFileSync } from "node:fs";

const HOST = "acervodocs.com";
const chave = readFileSync(new URL("../.indexnow-key", import.meta.url), "utf8").trim();
const sitemap = readFileSync(new URL("../dist/sitemap.xml", import.meta.url), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => new URL(u).host === HOST);

if (!urls.length) {
  console.error("Sitemap sem URL do acervodocs.com. Nada avisado.");
  process.exit(1);
}

const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: chave, keyLocation: `https://${HOST}/${chave}.txt`, urlList: urls }),
});
console.log(`IndexNow ${r.status} com ${urls.length} URLs`);
if (r.status !== 200 && r.status !== 202) process.exit(1);
