# Ligar o site ao Google e ao Bing (passo a passo)

29/11/2026. Hoje o Google e o Bing têm **0 páginas** do Acervo no índice (busca `site:acervo-1ys.pages.dev` vazia nos dois). Site novo sem nenhum link de fora só entra quando alguém avisa. Essas duas contas são o aviso, e são também onde a gente lê os números depois, sem pôr rastreador no site.

Analogia: o site é uma loja pronta numa rua que ainda não está no mapa. O Search Console é o cadastro da loja no mapa do Google; o Bing Webmaster é o mesmo no mapa da Microsoft, que também abastece o ChatGPT e o Copilot.

## Antes de começar (passo zero)
1. Estar logada na conta Google que vai ser a dona do site no Search Console (dá pra dar acesso a outra pessoa depois, em Configurações, Usuários e permissões).
2. Ter 10 minutos: a parte dela são uns 6 cliques; no meio tem uma pausa de uns 5 minutos enquanto o arquivo de verificação vai pro ar.
3. Ninguém precisa instalar nada nem colar código no site.

## Estado em 29/11/2026
1. [feito] Parte 1, passos 1 a 6: propriedade `https://acervo-1ys.pages.dev/` verificada pelo arquivo `google2581875ec2b82496.html`, sitemap enviado (o primeiro status foi "Não foi possível buscar", comum em propriedade nova; o arquivo abre certo pro robô do Google).
2. Falta o passo 7 (pedir indexação): a cota diária da conta estourou em 29/11. Tentar de novo no dia seguinte.
3. [feito] Parte 2, 29/11: Bing Webmaster com o site importado do Search Console (só o Acervo; a conta tinha outro site, que ficou de fora), sitemap com status Success e 57 URLs encontradas no mesmo dia.

## Amanhã, 30/11: o que falta (uns 10 minutos)
**Domínio próprio a caminho (acervodocs.com):** se a compra sair antes do pedido de indexação, os pedidos vão direto pra propriedade nova, depois da troca (roteiro em `troca-de-dominio.md`). Pedir indexação no endereço antigo e trocar em seguida gasta a cota à toa.

Em 29/11, às 17h50: Google e Bing ainda com **0** páginas no índice, o que é normal no primeiro dia. No Search Console, o sitemap estava em "Não foi possível buscar" e o relatório de páginas em "processando". O IndexNow foi avisado das **65** páginas (resposta 200).

**Parte dela (2 coisas):**
1. No Helium, entrar de novo no Bing Webmaster (https://www.bing.com/webmasters), com a mesma conta Microsoft da importação. Em 29/11 ele estava deslogado. Só o login: o resto eu faço.
2. Dizer no chat "pede a indexação". O pedido sai pela conta Google dela, que já está logada no Search Console.

**Parte minha, depois do ok dela:**
1. Search Console, "Inspecionar URL" e "Solicitar indexação" pra **10** endereços, nesta ordem: a página inicial; o 13º (a 1ª parcela vence em 30/11 e a 2ª em 20/12, é a busca da época); quando alguém morre; golpe do Pix; seguro-desemprego; rescisão; FGTS; nome sujo; pensão por morte; perdi meus documentos.
2. Sitemap: se ainda estiver em "Não foi possível buscar", remover e enviar de novo com o endereço completo `https://acervo-1ys.pages.dev/sitemap.xml`.
3. Bing: conferir o sitemap (tem que mostrar **65** URLs), a inspeção da página inicial e se o relatório **AI Performance** já tem alguma linha.
4. Anotar os números no plano (`docs/seo/plano.md`, seção 6, marcos).

Se o Search Console continuar com 0 página depois de 2 semanas com o sitemap lido, inspecionar uma URL e ler o motivo que o Google dá.

## Parte 1: Google Search Console
1. Abrir https://search.google.com/search-console/welcome
2. Na caixa da **direita**, "Prefixo do URL", colar `https://acervo-1ys.pages.dev/` e clicar **Continuar**. (A caixa da esquerda, "Domínio", não serve aqui: ela pede mexer no DNS, e o `pages.dev` não é nosso.)
3. Abre a janela "Verificar propriedade". O primeiro método é **Arquivo HTML**, com um nome parecido com `google1a2b3c4d5e6f7g8h.html`. **Não precisa baixar:** é só mandar esse nome no chat (ou deixar a aba aberta que eu leio).
4. Eu ponho o arquivo no site e publico. Aviso quando estiver no ar.
5. Voltar na mesma janela e clicar **Verificar**. Sinal de que deu certo: "Propriedade verificada".
6. No menu da esquerda, **Sitemaps**. Em "Adicionar um novo sitemap", digitar `sitemap.xml` e clicar **Enviar**. Sinal de que deu certo: status "Sucesso" e **49** páginas encontradas (o número cresce a cada leva de guias).
7. No topo, a barra "Inspecionar qualquer URL": colar `https://acervo-1ys.pages.dev/` e, no resultado, clicar **Solicitar indexação**. Repetir com até 9 guias (o Google limita uns 10 pedidos por dia). Ordem sugerida, pelos guias com mais brecha na busca: o que fazer quando alguém morre, golpe do Pix, seguro-desemprego, nome sujo, perdi meus documentos, CNH vencida, direitos do inquilino, FGTS, pensão por morte (guia de quando alguém morre).

**Cuidado:** o arquivo `google....html` precisa ficar no site para sempre. O Google confere de tempos em tempos; se sumir, a conta perde a verificação. Por isso ele fica em `site/public/` e todo deploy leva ele junto.

## Parte 2: Bing Webmaster Tools (depois da Parte 1)
1. Abrir https://www.bing.com/webmasters e entrar (aceita conta Google ou Microsoft).
2. Na tela de boas-vindas, escolher **Importar seus sites do Google Search Console** e clicar **Importar**.
3. Autorizar a leitura (é só leitura do Search Console) e marcar `acervo-1ys.pages.dev`. Clicar **Importar**. O sitemap vem junto; não precisa de arquivo novo.
4. Sinal de que deu certo: o site aparece na lista com "Verificado".

Opcional, mas recomendado: no Bing, em Configurações, ligar o **IndexNow** (o site já avisa o Bing a cada publicação pela chave em `site/public/`).

## O que acontece depois
1. **Primeiros dias:** o Google lê o sitemap e começa a visitar. O próprio Google diz que rastrear pode levar "de alguns dias a algumas semanas" (https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
2. **Onde olhar:** Search Console, relatório **Páginas** (quantas estão no índice) e **Desempenho** (em que buscas o Acervo apareceu e quantas vezes clicaram). No Bing, **Desempenho na pesquisa** e **AI Performance** (quantas vezes o Copilot e os resumos de IA do Bing citaram cada página; relatório lançado em fevereiro de 2026).
3. **Leitura:** quando ela pedir ou no "bom dia". Nada de rotina agendada lendo número.

## Se não der certo
1. "Falha na verificação": conferir se `https://acervo-1ys.pages.dev/<nome-do-arquivo>.html` abre no navegador e mostra uma linha `google-site-verification: ...`. Se abrir com 404, o deploy não levou o arquivo: avisar que eu publico de novo.
2. Sitemap com erro "Não foi possível buscar": esperar algumas horas e reenviar; o Google às vezes demora no primeiro acesso de um site novo.
3. Bing sem a opção de importar: escolher "Adicionar site manualmente", colar a mesma URL e usar o método "Arquivo XML" (`BingSiteAuth.xml`), mesmo caminho da Parte 1.
