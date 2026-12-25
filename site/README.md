# Site de guias do Acervo

Astro estático + GSAP, servido pelo Cloudflare Pages no domínio `acervodocs.com` (projeto `acervo`; o endereço antigo `acervo-1ys.pages.dev` redireciona com 301). Decisões em `../DECISOES.md` (29/11/2026).

| Endereço | Arquivo |
|---|---|
| `/` | `src/pages/index.astro` |
| `/guias`, `/guias/<slug>` | `src/pages/guias/`, modelo em `src/components/GuiaPagina.astro` |
| `/categoria/<slug>` | `src/pages/categoria/[slug].astro`, lista em `src/data/categorias.ts` |
| `/app`, `/como-fazemos`, `/privacidade` | `src/pages/` |
| `/sitemap.xml`, `/llms.txt`, `/llms-full.txt` | gerados de `src/guias/` |
| `/fontes.json` (e `fontes.json` no repo) | `src/pages/fontes.json.ts`, gerado no build; lido pela conferência semanal |
| `/og/<slug>.png` | `src/pages/og/[slug].png.ts` + `src/lib/og.ts`: imagem de compartilhamento de cada guia, texto em vetor com a Inter |
| `/novidades`, `/novidades.xml` | `src/pages/novidades.astro`, dados em `src/data/novidades.ts` |
| `/prazos` | `src/pages/prazos.astro`, gerada dos guias |

## Guia novo
1. Um arquivo `src/guias/<slug>.ts` exportando `guia` (modelo em `src/data/tipos.ts`). Entra sozinho no site, no sitemap e no `llms.txt`.
2. Passo que existe no app usa `de: "<título do passo no app>"`: fonte, tipo de prazo e data vêm de `../app/src/data/guias/`. Passo sem `de` precisa de fonte completa.
3. `npm run build` quebra se um `de` não existir.
4. Depois do build roda a trava (`scripts/conferir.mjs`, ou `npm run conferir` sozinha), que lê o Markdown gerado de cada guia e quebra o build com: travessão (traço longo ou meio traço) em qualquer texto, frase de conselho ("você deve", "vale a pena", "recomendamos"...), passo marcado como prazo da lei com fonte só de tribunal (súmula não é lei), desenho que não existe, relacionado ou novidade apontando pra guia que não existe, data de conferência no futuro, filtro de tremida (`#traco`, `#seco`) em estilo de interface (linha do tempo, nó e divisor são retos; o traço à mão é só das ilustrações). Também confere todas as páginas do build: link interno e âncora quebrados, idioma, título, descrição, um `<h1>` só e imagem com `alt`. Avisa (sem quebrar) rótulo longo na linha do tempo, título e descrição compridos, ordem repetida e passo lido sem link.

## Correção ou prazo que mudou
Toda correção de guia ganha uma entrada no topo de `src/data/novidades.ts` (aparece em `/novidades` e no RSS `/novidades.xml`) e a data `conferidoEm` do guia muda.

## Rodar e publicar
- `npm install`, `npm run dev` (porta 4321) ou `npm run build`.
- Publicar: a Action `.github/workflows/publicar.yml` publica sozinha a cada merge na `main` que mexe no site ou nos guias, e avisa o Bing pelo IndexNow (`scripts/avisar-indexnow.mjs`). Precisa dos segredos `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` no repositório. À mão, de dentro de `site/`: `npx wrangler pages deploy dist --project-name acervo`.
- Números do dia: a Action `.github/workflows/numeros.yml` roda às 9h30 de Belém e guarda visitas (D1) e Search Console (`scripts/ler-search-console.mjs`) no artefato `numeros-AAAA-MM-DD`.
- `wrangler.toml` manda nas configurações do projeto `acervo` no Cloudflare desde 05/12/2026 (o painel só mostra). Hoje só liga o banco da contagem de visitas.

## Contagem de visitas por origem
Desde 05/12/2026 (`../DECISOES.md`, parte 71). A função `functions/_middleware.js` passa cada página servida por `src/lib/contagem.mjs` e soma, no banco D1 `acervo-visitas`, as visitas por dia (horário de Brasília), página, origem (domínio do Referer, "direto" ou "interno") e `utm_source`. Sem cookie, sem script na página, sem IP, user agent ou hora guardados; robô e leitor de IA (GPTBot, ChatGPT-User, ClaudeBot...) não contam. Imagem, CSS, JS, JSON, XML, `robots.txt` e a chave do IndexNow nem passam pela função (`public/_routes.json`).

Desde a parte 72, a leitura de robô de IA ou de busca (ChatGPT-User, Claude-User, Perplexity-User, GPTBot, Googlebot...) vai pra outra tabela, `leituras`, com o dia, a página como foi pedida (inclusive o `.md` dos guias e o `llms.txt`) e o nome fixo do robô, tirado da lista `LEITORES`. O agente do ChatGPT, que navega num Chrome de verdade, é reconhecido pelo cabeçalho `Signature-Agent` e também vai pra lá.

| O quê | Onde |
|---|---|
| Regras do que conta | `src/lib/contagem.mjs`, testes em `tests/contagem.test.mjs` |
| Tabelas do banco (`visitas` e `leituras`) | `scripts/visitas.sql`, rodar em cada banco antes de publicar |
| Ler o número | `node scripts/visitas.mjs` (30 dias), `node scripts/visitas.mjs 7`, `--previa` pro banco de teste |
| Banco da prévia | `acervo-visitas-previa`; na prévia a resposta ganha o cabeçalho `x-contagem` dizendo se contou visita (`google.com - /guias/x`), leitura (`leitura ChatGPT-User /guias/x`) ou nada (`nao`) |

A contagem nunca atrapalha a página: grava depois de responder e engole erro. Os limites são os do plano grátis da Cloudflare, divididos com os outros Workers da conta: 100 mil chamadas de função e 100 mil linhas gravadas por dia.

- Bing: a Action de publicar manda as URLs do sitemap pro IndexNow com a chave de `.indexnow-key` (a mesma de `public/<chave>.txt`).
