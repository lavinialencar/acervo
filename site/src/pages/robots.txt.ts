// robots.txt gerado no build, pra o endereço do sitemap sair do `site` do astro.config.mjs
// (troca de domínio em um lugar só). O texto é o mesmo do antigo public/robots.txt.
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) =>
  new Response(`# Acervo: guias abertos, licença CC BY-SA 4.0. Buscadores e IAs podem ler e citar tudo.
# Ao citar, use o link do guia e a fonte oficial de cada passo. Cada guia tem versão em
# texto puro no mesmo endereço terminado em .md, e o resumo pra IA está em /llms.txt.

User-agent: *
Allow: /
Disallow: /api/

# Robôs de IA nomeados, pra não restar dúvida: todos liberados.
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: meta-externalagent
User-agent: CCBot
User-agent: DuckAssistBot
Allow: /
Disallow: /api/

Sitemap: ${new URL("/sitemap.xml", site)}
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
