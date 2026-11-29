# Troca de endereço: acervo-1ys.pages.dev para acervodocs.com

Preparado em 29/11/2026. Domínio escolhido por ela: `acervodocs.com`. A compra e o pagamento são dela, pelo Cloudflare. Ligar o domínio, criar o redirecionamento e mexer no Search Console e no Bing só com o ok dela no chat, depois da compra.

`app.acervodocs.com` fica livre pro web app. Nada deste roteiro usa esse subdomínio.

## O que o código já faz (PR "Site: domínio acervodocs.com")

1. `site/astro.config.mjs`: `site: "https://acervodocs.com"`. Daí saem canonical, hreflang (`pt-BR` e `x-default`), sitemap, `llms.txt`, `llms-full.txt`, `fontes.json`, dado estruturado (Article, HowTo, FAQPage, Dataset, Organization) e as imagens de compartilhamento.
2. `robots.txt` virou `site/src/pages/robots.txt.ts`, com a linha do sitemap saindo do mesmo `site`.
3. A Organization ganhou `sameAs` com o repositório no GitHub, pra ligar o site ao código aberto.
4. Lista de espera (`site/functions/api/espera.js`): aceita `acervodocs.com`, os subdomínios dele e o endereço antigo, porque as prévias de cada deploy continuam em `<hash>.acervo-1ys.pages.dev`. O link de confirmação do e-mail aponta pro domínio novo. Testes: 15 de 15.
5. A trava do build (`site/scripts/conferir.mjs`) quebra se qualquer página, sitemap, `llms` ou JSON do build citar `acervo-1ys.pages.dev`.
6. README, PRODUCT, modelos de issue e `site/README.md` com o endereço novo.

**Não juntar este PR antes do domínio responder.** Com ele no `main`, qualquer deploy passa o canonical pro domínio novo. Se o domínio ainda não estiver ligado, o Google recebe um canonical que não abre.

## Fase 0, dela

1. Concluir a compra de `acervodocs.com` no Cloudflare (já está no carrinho). Comprado pelo Cloudflare, o domínio já nasce como zona na mesma conta do projeto Pages, que é a condição da Cloudflare pra ligar domínio de raiz.
2. Dizer no chat que pagou e dar o ok pra Fase 1.

## Fase 1, Cloudflare (eu, com o ok dela)

Fonte: [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) e [Redirecting *.pages.dev to a custom domain](https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/), lidas em 29/11/2026.

1. **Ligar o domínio:** Workers & Pages, projeto `acervo`, Custom domains, Set up a domain: `acervodocs.com`. A Cloudflare cria o registro sozinha. Esperar o status ficar ativo, com certificado.
2. **www:** no DNS da zona, registro `www` do tipo AAAA `100::`, com proxy ligado. Ele só existe pra receber o redirecionamento do passo 5.
3. **Publicar o site com o domínio novo:** juntar este PR no `main`, fazer o build e publicar. Conferir em `https://acervodocs.com`:
   - página inicial, um guia, `/robots.txt`, `/sitemap.xml` e `/llms.txt` respondem 200, com `acervodocs.com` dentro;
   - `/google2581875ec2b82496.html` e `/58d12871a753d83ebd83162c00150abe.txt` (chave do IndexNow) abrem.
4. **Turnstile:** Cloudflare, Turnstile, widget "Acervo lista de espera", Hostnames: adicionar `acervodocs.com`. Testar a lista de espera no domínio novo.
5. **Redirecionamento 301 (Bulk Redirects):**
   - Lista `acervo-endereco-antigo`, com duas entradas:
     - origem `acervo-1ys.pages.dev`, destino `https://acervodocs.com`;
     - origem `www.acervodocs.com`, destino `https://acervodocs.com`.
   - Nas duas, status 301, com "Preserve query string", "Subpath matching" e "Preserve path suffix" ligados.
   - **"Include subdomains" desligado.** O exemplo da Cloudflare liga os quatro, mas ligado ele mandaria pro domínio novo também as prévias `<hash>.acervo-1ys.pages.dev`, que as sessões usam pra revisar antes de publicar.
   - Regra de Bulk Redirect usando a lista, com uma exceção na expressão: não redirecionar `/google2581875ec2b82496.html` nem `/google2581875ec2b82496` no endereço antigo. É o arquivo que mantém a propriedade antiga verificada no Search Console, e a mudança de endereço do Google exige as duas propriedades verificadas. [não verifiquei se o Google aceita a verificação depois de um 301 pra outro domínio; a exceção evita o risco]
6. **Testar:**
   - `curl -I https://acervo-1ys.pages.dev/guias/fgts-quando-posso-sacar` responde 301 pra `https://acervodocs.com/guias/fgts-quando-posso-sacar`;
   - `www.acervodocs.com/prazos` responde 301 pra `https://acervodocs.com/prazos`;
   - uma prévia `<hash>.acervo-1ys.pages.dev` continua abrindo;
   - o arquivo do Google no endereço antigo continua 200.

## Fase 2, Google Search Console (eu, pelo Helium dela, com o ok)

Fontes: [ferramenta Mudança de endereço](https://support.google.com/webmasters/answer/9370220) e [mudança de site com troca de URL](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), lidas em 29/11/2026.

1. **Propriedade nova, do tipo Domínio:** `acervodocs.com`, verificada pelo DNS. O Search Console oferece o registro TXT, que entra na zona da Cloudflare. A propriedade de Domínio cobre `www`, `app` e http e https de uma vez.
   - Se a mudança de endereço não aceitar a propriedade de Domínio como destino, criar também a de prefixo `https://acervodocs.com/`, verificada pelo mesmo arquivo HTML, que já está no site. [não verifiquei se o destino pode ser de Domínio]
2. **Sitemap:** enviar `https://acervodocs.com/sitemap.xml` na propriedade nova.
3. **Mudança de endereço:** na propriedade antiga (`https://acervo-1ys.pages.dev/`), Configurações, Mudança de endereço, destino `acervodocs.com`.
   - O Google confere antes se a página inicial antiga redireciona com 301.
   - A mesma conta Google precisa ser dona das duas propriedades, e é: a conta dela.
4. **Pedir indexação** na propriedade nova: página inicial e 10 guias, dentro da cota diária, na ordem do `ligar-contas.md`.
5. **Manter o 301 por pelo menos 1 ano.** O Google pede no mínimo 180 dias pra mudança de endereço, e "geralmente pelo menos 1 ano" pra mudança de site.

## Fase 3, Bing e IndexNow (eu, com o ok)

1. **Bing Webmaster:** adicionar `acervodocs.com`, importando de novo do Search Console depois da Fase 2, ou adicionando à mão com verificação pelo DNS. Enviar o sitemap novo.
2. **Mudança de site no Bing:** usar a ferramenta de mudança de site do Bing Webmaster (old para new), se ela aparecer no painel. [não li a ajuda oficial: o link de ajuda que achei deu 404 em 29/11/2026]
3. **IndexNow:** enviar as URLs do sitemap novo com `host: acervodocs.com` e a chave de sempre. O arquivo da chave já sai no domínio novo.

## Fase 4, depois da troca

1. GitHub: campo "site" do repositório pra `https://acervodocs.com` (com o ok dela).
2. Entrada em `/novidades` sobre o endereço novo (sessão do site).
3. Divulgação que esperava o domínio: post do TabNews (texto aprovado em `01 Projetos/Lab/acervo/divulgacao/tabnews-post.md`, no Br[AI]n) e Reddit.
4. Plano (`docs/seo/plano.md`): D1 feito, e os marcos passam a ser lidos na propriedade nova.
5. Acompanhar no Search Console, nas semanas seguintes, as páginas do domínio novo entrando no índice e as do endereço antigo saindo.
