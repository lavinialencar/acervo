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
| `/api/espera` | `functions/api/espera.js` (lista de espera, Brevo) |

## Guia novo
1. Um arquivo `src/guias/<slug>.ts` exportando `guia` (modelo em `src/data/tipos.ts`). Entra sozinho no site, no sitemap e no `llms.txt`.
2. Passo que existe no app usa `de: "<título do passo no app>"`: fonte, tipo de prazo e data vêm de `../app/src/data/guias/`. Passo sem `de` precisa de fonte completa.
3. `npm run build` quebra se um `de` não existir.
4. Depois do build roda a trava (`scripts/conferir.mjs`, ou `npm run conferir` sozinha), que lê o Markdown gerado de cada guia e quebra o build com: travessão (traço longo ou meio traço) em qualquer texto, frase de conselho ("você deve", "vale a pena", "recomendamos"...), passo marcado como prazo da lei com fonte só de tribunal (súmula não é lei), desenho que não existe, relacionado ou novidade apontando pra guia que não existe, data de conferência no futuro, filtro de tremida (`#traco`, `#seco`) em estilo de interface (linha do tempo, nó e divisor são retos; o traço à mão é só das ilustrações). Também confere todas as páginas do build: link interno e âncora quebrados, idioma, título, descrição, um `<h1>` só e imagem com `alt`. Avisa (sem quebrar) rótulo longo na linha do tempo, título e descrição compridos, ordem repetida e passo lido sem link.

## Correção ou prazo que mudou
Toda correção de guia ganha uma entrada no topo de `src/data/novidades.ts` (aparece em `/novidades` e no RSS `/novidades.xml`) e a data `conferidoEm` do guia muda.

## Rodar e publicar
- `npm install`, `npm run dev` (porta 4321) ou `npm run build`.
- Publicar: `npx wrangler pages deploy dist --project-name acervo`.
- Lista de espera: ver a seção abaixo.

## Lista de espera (`/api/espera`)
Protegida contra robô e contra inscrever o e-mail de outra pessoa: só aceita envio do próprio site, tem campo-isca, confere a verificação de humano do Turnstile (Cloudflare) no servidor e usa a confirmação por e-mail do Brevo (ninguém entra na lista sem clicar no link). Fecha por padrão: sem as quatro variáveis, responde 503 e o site diz "a lista ainda não abriu". Testes em `tests/espera.test.mjs` (`npm test`, também na checagem do GitHub).

Pra ligar (uma vez, com o login dela):
1. **Cloudflare** > Turnstile > Add widget: nome "Acervo lista de espera", hostnames `acervodocs.com` e `acervo-1ys.pages.dev` (este pras prévias de cada deploy), modo Managed. A tela mostra a chave pública (site key) e a secreta (secret key).
2. **Brevo**: a lista de contatos (anotar o número) e um modelo de e-mail de confirmação com o link `{{ doubleoptin }}` (anotar o número do modelo).
3. No Terminal, dentro de `site/`: `bash scripts/ligar-lista-de-espera.sh`. O script pede os cinco valores, confere cada um no Brevo e no Cloudflare e só grava se tudo passar (segredos no projeto do Pages, chave pública em `src/data/config.ts`).
4. Publicar de novo (os segredos só valem em deploy novo).

Domínio próprio: `acervodocs.com` já está no código da função (`functions/api/espera.js`), junto com o endereço antigo pras prévias. Falta o domínio no widget do Turnstile (Cloudflare > Turnstile > o widget > Hostnames: `acervodocs.com`). Outro domínio, se um dia houver: variável `HOSTS_EXTRA`.
- Bing: depois de publicar, mandar as URLs pro IndexNow com a chave de `public/<chave>.txt`.
