# Plano de crescimento orgânico do site de guias (Google, Bing e IAs)

29/11/2026. Pedido dela: "isso será de EXTREMA importância, o orgânico aqui precisa liderar". Regras que valem pra tudo aqui: 100% orgânico (DECISOES 22/11), nada de pagar plataforma antes de dar resultado, nunca link pra concorrente, guia informa e nunca aconselha, nada de rotina agendada lendo número.

**Status: proposta, esperando o ok dela.** O que já foi feito está marcado [feito]. Decisões dela na seção 7.

**29/11, 13h:** Search Console ligado e verificado no `pages.dev` (decisão dela: "Liga no pages.dev já", domínio próprio depois). Sitemap enviado. Pedido de indexação barrado pela cota diária da conta Google, volta amanhã. Bing ligado no mesmo dia (importado do Search Console, sitemap lido com 57 URLs).

Dados brutos desta pesquisa em `docs/seo/dados/` (autocompletar, perguntas do Google, intenções).

## 0. O retrato de hoje

| O quê | Número | Como medi |
|---|---|---|
| Páginas do Acervo no índice do Google | **0** | busca `site:acervo-1ys.pages.dev`, 29/11 |
| Páginas no índice do Bing | **0** | mesma busca no Bing |
| Nota técnica no celular (Lighthouse) | **100** desempenho, **100** SEO, **100** boas práticas, acessibilidade **96 → 100** | Lighthouse 12.6 em 4 páginas no ar e no build novo |
| Título ou descrição duplicada, página órfã, JSON-LD inválido, imagem sem alt | **0** | varredura das 50 páginas do build (35 guias, com a leva 4) |
| Links de outros sites apontando pro Acervo | **0** conhecidos | não há menção na busca |

**Leitura:** o site está pronto por dentro e invisível por fora. O que trava não é conteúdo nem código: é o Google e o Bing ainda não saberem que ele existe, e ninguém ter falado dele.

### Quem ganha hoje as perguntas dos nossos guias
25 perguntas, uma por guia, 125 vagas de top 5 (pesquisa por agente, busca própria; o Google do Brasil pode ordenar diferente):

```
serasa.com.br       █████████████  13
jus.com.br          ███████████    11
migalhas.com.br     ████████        8
caixa.gov.br        ██████          6
meutudo.com.br      █████           5
jornalcontabil      ████            4
gov.br              ███             3
```

1. **Cerca de um terço das vagas** é de empresa com produto por trás (Serasa, Meutudo, Creditas, bancos, contabilidade online). É a brecha que a proposta do site já previa: guia neutro contra guia que é isca de venda.
2. **Das 12 páginas que ganham, analisadas uma a uma:** só **2** respondem a pergunta nas duas primeiras frases, **0** linkam a lei, **6** vendem alguma coisa, **5** estão desatualizadas (uma de 2008). O guia do Acervo já ganha em todos esses pontos.
3. **Maior brecha** (página fraca, velha ou vendendo no topo): quando alguém morre, as 4 perguntas de INSS (o INSS não aparece em nenhuma), golpe do Pix, documentos perdidos (Serasa ocupa o top 5 inteiro), CNH vencida, nome sujo, inquilino, cancelar internet, mudança de endereço.
4. **Onde o governo domina** e a chance é menor: registro de nascimento, pensão alimentícia (TJSP e Senado), seguro-desemprego (Caixa), segunda via de certidão.

### O que as Visões gerais de IA do Google citam hoje (teste no Google do Brasil, 29/11)
1. "seguro desemprego quem tem direito": blog de um escritório de advocacia.
2. "o que fazer quando alguém da família morre": um post de Facebook, um site de pais em luto e um escritório de advocacia.
3. "nome sujo quanto tempo dura": Jusbrasil, Blog Nubank, Serasa e uma consultoria financeira.

### O que o ChatGPT (sem login, com busca) cita hoje
1. "o que fazer quando alguém da família morre no Brasil": meu.inss.gov.br e gov.br.
2. "caí no golpe do pix, o que fazer" e "nome sujo quanto tempo dura": respondeu de memória, **sem buscar e sem citar ninguém**.

**Leitura:** a IA do Google cita site pequeno quando ele está no índice e responde direto: a vaga existe, falta estar lá. O ChatGPT só busca (e só cita) quando a pergunta pede detalhe; nas curtas ele responde do que já aprendeu, e aí pesa a marca ser conhecida (menção de fora, seção 5). Perplexity barrou o teste automático (verificação de robô, não contornei); Gemini, Copilot e Claude ficam pro teste manual da seção 6.

## 1. Ligar as contas (o passo que destrava todo o resto)
Passo a passo mastigado em `docs/seo/ligar-contas.md`. Resumo:
1. **Google Search Console:** cadastrar o site, verificar, mandar o sitemap, pedir indexação dos 10 guias com mais brecha.
2. **Bing Webmaster Tools:** importar do Search Console. O Bing abastece o ChatGPT e o Copilot, e desde fevereiro de 2026 tem o relatório **AI Performance**, que mostra quantas vezes cada página foi citada pelas IAs da Microsoft.

[feito] Search Console verificado em 29/11 pelo arquivo `site/public/google2581875ec2b82496.html` (fica no site pra sempre; o Cloudflare responde o `.html` com redirecionamento 308 pro endereço sem extensão, e o Google aceitou assim). Quando migrar pro domínio próprio, a propriedade nova é verificada pelo DNS e o Search Console tem a ferramenta "Mudança de endereço".

## 2. Auditoria técnica

| Item | Estado | O que foi feito |
|---|---|---|
| Velocidade (LCP, CLS, TBT no celular) | LCP 0,8 a 1,5 s, CLS 0 a 0,04, TBT 0 ms | nada a fazer |
| Indexabilidade (robots, noindex, canonical) | certo em todas as 50 páginas; `.md` dos guias com `noindex` de propósito | nada a fazer |
| Robôs de IA | liberados e conferidos no ar | nada a fazer |
| Contraste do cinza claro (`--fraco-mais`) | 4,1:1, abaixo do mínimo 4,5:1 | [feito] `#7A7D85` → `#6B6E76` (5,1:1) |
| Mensagem da lista de espera | 4,49:1 | [feito] `#D5DAFF` → `#E0E4FF` (4,9:1) |
| `lastmod` do sitemap | data escrita à mão, ia mentir na próxima leva | [feito] sai dos guias e das novidades |
| `/prazos` | tabela feita de `div` | [feito] `<table>` de verdade (IA e Google leem tabela como tabela), mesmo visual |
| Dataset do `/prazos` | sem autor, data nem download | [feito] criador, data, cobertura e o `fontes.json` como download (Google Dataset Search) |
| Títulos com mais de 60 caracteres | **5** guias (aluguel, registro de nascimento, multa, golpe do Pix, título de eleitor); 1 descrição com 163 | junto da leva de perguntas (D4), que mexe nos mesmos arquivos |
| Links internos | todo guia recebe de **7** a mais de 20 links; 0 órfã | nada a fazer |

## 3. Palavra-chave: o que a pessoa digita

Método, sem ferramenta paga: autocompletar do Google Brasil (semente, semente + letra, prefixo de pergunta: como, quando, quanto, qual, quem, pode, precisa, prazo), **7,7 mil** buscas únicas pros 28 guias; "as pessoas também perguntam" do Google Brasil, **96** perguntas; cruzamento com o texto de cada guia publicado. Mostra que a procura existe e a cauda longa, **não mede volume** (isso só o Search Console vai dar, com os nossos números de verdade).

### 3.1 Mapa por guia
"Falta" = intenção que aparece muito no autocompletar e o guia ainda não responde. "Google pergunta" = do bloco "as pessoas também perguntam". Tudo isso vira pergunta frequente ou trecho novo, **sempre lido na fonte**, nunca conselho nem cálculo.

| Guia | Falta (o que mais se busca) | Google pergunta |
|---|---|---|
| Quando alguém morre | **pensão por morte** (13º, duração, quem tem direito: **30** buscas, maior grupo de todos); pra quem ligar quando morre em casa; dívidas e cartão do falecido; dias de folga no trabalho; CPF depois do óbito | Quem avisa o banco? Quanto tempo guardar os documentos? |
| Inventário extrajudicial | quanto custa (emolumentos, tabela da OAB); quando paga o ITCMD; aberto depois dos 2 meses da lei | O que é inventário negativo? Pode fazer sem advogado? O que não entra no inventário? |
| Registro de nascimento | registro vence ou tem validade; segunda via; qualquer cartório serve; pode plastificar e viajar com a certidão | Pai pode registrar sozinho? |
| Direitos da gestante | gestante desempregada, autônoma ou MEI; servidora; licença-maternidade de MEI e quem paga | Estou de 7 meses, posso pedir a licença? Quantos meses depois da licença posso ser demitida? |
| Recorrer de multa | multa da PRF, do DER e da prefeitura; recorrer online; bafômetro e toxicológico | Perdi o prazo de recorrer, e agora? |
| Golpe do Pix | estorno e chance de reaver; Pix por engano e golpe do 1 centavo; ação na Justiça | Como saber se a contestação foi aprovada? |
| Perdi meus documentos | votar sem documento; viajar de ônibus ou avião sem RG; B.O. online; achar o número do RG; perder no exterior | 2ª via do RG de graça, quem tem direito? O que alguém pode fazer com meus documentos? |
| Seguro-desemprego | que dia e hora cai, cai no sábado?; bloqueado ou suspenso; somar empregos; jovem aprendiz | Quem tem MEI pode pedir? Como recorrer? |
| CNH vencida | vale como documento de identidade?; tolerância; reciclagem; renovar online | O que acontece com 2 anos vencida? |
| União estável | muda o estado civil?; separação total de bens; folga no trabalho; homoafetiva; data retroativa | Quanto custa a declaração? Como comprovar pra pensão por morte? Precisa de testemunha? |
| Divórcio extrajudicial | **quanto custa** (**24** buscas); pode ser em qualquer cartório?; com filho menor; sai na hora? | O que acontece se não averbar? Dá pra dar entrada sozinho? |
| Segunda via de certidão | sai na hora?; isenção; certidão averbada; quem pode pedir | Tem como tirar de graça? |
| Rescisão | contrato de experiência; estagiário e aprendiz; acordo; rescisão indireta; pode pagar no sábado? | O que são os 40%? Como funciona a demissão por acordo? |
| FGTS | sacar pelo app; FGTS de quem morreu; calamidade e enchente; saque sem cartão | Por que tenho saldo e não consigo sacar? Fibromialgia libera? |
| Nome sujo | impede emprego, CNH, passaporte, MEI, empréstimo?; "caduca" em 5 anos | Sou obrigado a pagar dívida de mais de 10 anos? Qual a lei nova das dívidas? |
| Direitos do inquilino | inquilino pode pedir usucapião?; inquilino que abandona o imóvel; pintura e benfeitoria; voto em condomínio | Sem contrato, quais são meus direitos? |
| Auxílio-doença e perícia | tem 13º?; pode trabalhar recebendo?; B31 e B91; MEI; resultado da perícia | Dá pra pedir sem perícia? Conta como tempo de contribuição? |
| BPC/LOAS | tem 13º?; empréstimo consignado; acumula com Bolsa Família?; acompanhar o pedido | Pode ter dinheiro na conta? Aposentadoria conta na renda? |
| Testamento | quanto custa; dá pra deixar tudo pra um filho?; testamento ou doação em vida; testamento evita inventário? | Particular sem testemunha vale? |
| Pensão alimentícia | desconta no 13º e nas férias?; conta como renda no BPC e no Bolsa Família; dedução no imposto; até que idade | Dá pra pedir sem advogado? Quanto tempo demora? |
| Cancelar plano ou assinatura | operadora (Claro, Vivo, TIM), academia, streaming, plano de saúde: a regra é a mesma pra todas? | Qual a lei do consumidor sobre cancelamento? |
| Mudei de endereço | mudar endereço da internet e multa de fidelidade; título de eleitor; Bolsa Família | Como atualizo o endereço no gov.br? |
| Virei autônomo | carnê-leão de aluguel; motorista de aplicativo; código da guia do INSS; pagar atrasado | 11% ou 20%, qual a diferença? |
| Aposentadoria | continuar trabalhando; quanto tempo demora a análise; rural, professor, PcD | Dá pra pedir antes da idade? |
| Casamento civil | dias de folga (licença gala); agendar online; gratuito pra baixa renda; testemunhas | Quanto custa e o que precisa? |
| Marca no INPI | quanto custa; pessoa física pode? | CPF ou CNPJ? |
| Diploma digital | precisa imprimir ou autenticar?; vale igual ao físico em concurso? | Quanto tempo demora pra emitir? |
| Acidente de carro | pra quem ligar; acidente dentro de condomínio | O que o seguro paga? Acidente gera multa? |

Fica de fora de propósito: notícia do dia ("acidente hoje"), página por loja ou faculdade, outro país, e todo pedido de cálculo ("quanto é 40% de rescisão", "quem ganha 3 mil paga quanto de pensão").

### 3.2 O que falta cobrir: guias novos pela procura
Mesma régua da proposta do site (sugestões únicas do autocompletar; teto perto de 250 por semente). A leva 4 (já no ar) cobre imposto de renda, financiamento, carteira de trabalho, licença-paternidade, passaporte, título de eleitor e plano de saúde.

40 assuntos testados; a contagem é de sugestões únicas pra uma semente (semente curta tende a contar mais que semente longa, então "celular roubado o que fazer", com 84, está subestimado). Dados em `dados/autocompletar-lacunas.json`.

```
salário-maternidade        ██████████████  288
décimo terceiro            ██████████████  278
usucapião                  ██████████████  278
curatela                   ██████████████  273
aposentadoria por idade    ██████████████  271
transferência de veículo   █████████████   268
aviso prévio               █████████████   262
cadastro único             █████████████   256
pedido de demissão         █████████████   254
nova identidade (CIN)      █████████████   251
guarda compartilhada       █████████████   251
corte de energia           ████████████    245
alistamento militar        ████████████    242
ação de despejo            ████████████    240
juizado de pequenas causas ███████████     229
produto com defeito        ███████████     221
direito de arrependimento  ███████████     221
declaração anual do MEI    ███████████     212
```

**Proposta de leva 5 (7 guias, mesmo formato da leva 4)**, escolhidos por procura, prazo nacional escrito em lei e ligação com os guias que já existem:
1. **Pensão por morte** (guia próprio): maior grupo de busca sem resposta do site (30 buscas só dentro do guia de quando alguém morre) e 210 sugestões na pesquisa da proposta do site.
2. **Comprei e me arrependi ou veio com defeito:** 7 dias de arrependimento e 30 ou 90 dias pra reclamar do defeito (Código de Defesa do Consumidor). Junta duas sementes de 221.
3. **Transferência de veículo:** 30 dias pra quem comprou transferir e, passado esse prazo, 60 dias pra quem vendeu comunicar a venda (Código de Trânsito, arts. 123 e 134, lidos na cópia local da lei).
4. **Décimo terceiro:** as duas parcelas têm data na lei (30 de novembro e 20 de dezembro).
5. **Salário-maternidade:** maior procura da lista e liga no guia da gestante.
6. **Nova carteira de identidade (CIN):** até quando o RG antigo vale.
7. **Aviso prévio e pedido de demissão:** duas sementes fortes (262 e 254) que o guia de rescisão só toca de leve.

Na fila depois: corte de energia por falta de pagamento, alistamento militar, declaração anual do MEI, curatela, guarda compartilhada, usucapião, ação de despejo, Cadastro Único. Fora por ser regra de cada estado ou município: IPVA atrasado e auxílio-funeral.

## 4. Busca por IA (GEO): o que tem prova e o que é mito

| Fator | Prova | O Acervo hoje | Ação |
|---|---|---|---|
| Estar no índice | Google: otimizar pra IA "ainda é SEO", precisa estar indexado [li na fonte](https://developers.google.com/search/docs/appearance/ai-features) | **0** páginas | contas, seção 1 |
| Estar no índice do Bing | ChatGPT e Copilot usam o índice do Bing [terceiro](https://www.seroundtable.com/bing-powers-chatgpt-search-38345.html) | **0** | Bing Webmaster + IndexNow (já avisa a cada deploy) |
| Fonte, número e citação no texto | estudo de Princeton (KDD 2024): a nota de visibilidade foi de 19,3 (texto comum) pra 24,6 citando fontes, 25,2 com estatística e 27,2 com citação literal, **até +41%**; pra página que estava em 5º, citar fontes subiu **115%** [li na fonte](https://arxiv.org/pdf/2311.09735) | todo passo tem a lei lida e o prazo em número | manter; é o ponto mais forte do Acervo |
| Resposta direta no começo | **44,2%** das citações do ChatGPT saem do primeiro terço do texto [terceiro](https://searchengineland.com/chatgpt-citations-content-study-469483) | título é a pergunta, o resumo vem logo abaixo | [feito] 29/11: 48 de 51 já respondiam nas 2 primeiras frases; os 3 que não respondiam (nome sujo, quando alguém morre, pensão por morte) foram reescritos |
| Data visível e conteúdo novo | citações de IA são **25,7%** mais novas que o resultado comum [terceiro](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/) | "Conferido na fonte em" no topo, `/novidades` | quando a conferência semanal das fontes (tarefa que já existe, segunda 8h, só lê e avisa) confirmar que nada mudou, subir a data "conferido em" do guia |
| Menção da marca na web | correlação **0,664** com aparecer nas Visões gerais de IA, mais que link (**0,326**); correlação, não causa [terceiro](https://ahrefs.com/blog/ai-overview-brand-correlation/) | **0** | seção 5 |
| Quem é responsável (tema de dinheiro e direito) | diretriz dos avaliadores do Google: confiança é o fator central e o avaliador procura quem responde pelo site [li na fonte](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | só "Acervo", sem página de quem faz | D3 |
| Domínio próprio | John Mueller (Google, jan/2026): subdomínio grátis de hospedagem atrai spam e deixa o SEO mais difícil [terceiro](https://www.searchenginejournal.com/googles-mueller-free-subdomain-hosting-makes-seo-harder/565249/) | `acervo-1ys.pages.dev` | D1 |

**Mito ou sem prova (manter o que já existe, custo zero, sem investir mais):**
1. **`llms.txt` e versão `.md`:** o Google diz que a busca dele não usa [li na fonte](https://developers.google.com/search/docs/appearance/ai-features); num estudo com 137 mil domínios, **97%** dos `llms.txt` nunca foram pedidos por robô nenhum [terceiro](https://ahrefs.com/blog/llmstxt-study/).
2. **Dado estruturado (JSON-LD) fazer a IA citar:** sem ganho medido [terceiro](https://ahrefs.com/blog/schema-ai-citations/). FAQ só aparece como resultado rico pra site de governo e saúde desde 2023, e HowTo saiu [li na fonte](https://developers.google.com/search/blog/2023/08/howto-faq-changes).
3. **Encher de palavra-chave:** piorou a visibilidade no estudo de Princeton.

## 5. Autoridade sem pagar: onde ganhar link e menção
Em ordem de impacto por esforço. Nada de troca nem compra de link, nada de pedir voto.

1. **Repositório público no GitHub** com o link do site no README. Primeiro link de fora, e destrava o TabNews e as listas abaixo. (D2)
2. **TabNews:** projeto próprio é permitido se tiver valor técnico; proibido foco só comercial e repostar [li na fonte](https://tabnews.com.br/faq). Postar o método (fonte única app e site, prazo com a lei lida, site estático aberto), não propaganda. Rascunho já existe em `docs/loja/posts-comunidade.md`.
3. **Zenodo (DOI do `/prazos` e do `fontes.json`):** qualquer pessoa deposita o que tem direito de publicar, com licença [li na fonte](https://about.zenodo.org/policies/). Vira dado citável por jornalista e pesquisador. Conta é dela (D6).
4. **Google Dataset Search:** lê o Dataset do `/prazos` sozinho, sem cadastro [li na fonte](https://developers.google.com/search/docs/appearance/structured-data/dataset). [feito]
5. **Defensorias, núcleos de prática jurídica de faculdade e bibliotecas:** pedir que avaliem um guia, não "pedir link". Não achei página pública de "links úteis" com regra de inclusão. E-mail só sai com o ok dela no texto.
6. **Imprensa de serviço** (editorias de dinheiro e direitos): pauta com o `/prazos` como dado ("118 prazos da vida adulta, com a lei de cada um"). Não existe serviço gratuito brasileiro tipo HARO.
7. **Listas "awesome" do GitHub** de projeto brasileiro, depois do repositório aberto.
8. **Reddit, só participando:** é a fonte nº 1 do Perplexity (**46,7%** das citações) [terceiro](https://www.seroundtable.com/chatgpt-google-aio-sources-39578.html), mas o peso oscila muito. Responder com o fato e a lei, link só quando ajuda; ler a regra de cada comunidade antes.
9. **Product Hunt e Show HN:** só pro app, quando estiver na loja. O site de guias não se qualifica no Show HN [li na fonte](https://news.ycombinator.com/showhn.html).

**Não fazer:** Wikipédia (quem mantém o site não pode linkar o próprio site, e o link é nofollow [li na fonte](https://pt.wikipedia.org/wiki/Wikipédia:Ligações_externas)); Wikidata agora (pede fonte independente que ainda não existe); AlternativeTo (obriga citar concorrente); responder "o que eu faço?" como conselho jurídico em fórum.

## 6. Medir sem rastrear a pessoa
O site continua sem cookie e sem script de terceiro. Desde 05/12/2026 o próprio servidor conta as visitas por dia, página e site de origem (DECISOES parte 71) e, separado, quantas vezes cada robô de IA ou de busca leu cada página (parte 72). O resto vem de quem já vê o tráfego por fora:

1. **Search Console:** páginas no índice, buscas em que o Acervo apareceu, impressões, cliques, posição. É a base.
2. **Bing Webmaster:** o mesmo, mais o **AI Performance** (citações em Copilot e resumos de IA do Bing, por página e por pergunta).
3. **Contagem por origem no servidor:** chegadas do Google, Bing, ChatGPT, Perplexity, Gemini, Claude, Copilot e outros, por página e por dia (`site/scripts/visitas.mjs`, o Claude roda e traz a tabela). É o único número de quem chega pelas IAs, que não têm painel. Na mesma saída, as leituras: quantas vezes o ChatGPT, o Claude, a Perplexity e outros leram cada guia pra responder alguém, ao lado de quantas pessoas clicaram de volta. Gemini e Copilot não têm robô próprio e não dá pra separar.
4. **Teste manual nas IAs**, quando ela pedir: as mesmas 10 perguntas (quando alguém morre, inventário, pensão por morte, golpe do Pix, documentos perdidos, seguro-desemprego, CNH vencida, nome sujo, inquilino, FGTS) no ChatGPT, Perplexity, Gemini, Copilot, Claude e Google; anotar quem foi citado. A linha de base do Google está na seção 0.

**Marcos, em ordem (sem data inventada):**
1. Primeira página no índice. Se o Search Console mostrar 0 depois de duas semanas com o sitemap enviado, inspecionar a URL e ver o motivo que o Google dá.
2. As **49** páginas do sitemap no índice.
3. Primeiras impressões: guia com impressão e quase nenhum clique pede título novo.
4. Primeira leitura pra responder alguém (ChatGPT-User, Claude-User, Perplexity-User) num guia, na contagem do servidor.
5. Primeira citação no AI Performance do Bing.

**Leitura:** quando ela pedir ou no "bom dia". Nada de rotina agendada lendo número.

## 7. Decisões dela

| | Decisão | Recomendação | Por quê |
|---|---|---|---|
| D1 | **Domínio próprio** | decidido por ela em 29/11: depois; as contas foram ligadas no `pages.dev` | **R$ 40 por ano** no registro.br [li na fonte](https://registro.br/dominio/valores/); com o domínio no Cloudflare (grátis), a verificação do Google é pelo DNS, vale pra sempre e nenhum deploy apaga; todo link e menção que vier já aponta pro endereço final; o `pages.dev` redireciona. Livres hoje: `acervodavida.com.br`, `acervoguias.com.br`, `appacervo.com.br`, `guiasacervo.com.br`, `usaacervo.com.br`. Já têm dono: `acervo.com.br`, `acervo.app.br`, `meuacervo.com.br`, `acervoapp.com.br`. O registro pede o CNPJ (Lavs) ou o CPF dela. |
| D2 | **Abrir o repositório no GitHub** | [feito] em 29/11, https://github.com/lavinialencar/acervo, com histórico limpo | é o primeiro link de fora e destrava TabNews e listas; o código já é GPL. Antes de abrir: varredura do histórico atrás de chave ou segredo. |
| D3 | **Quem aparece como responsável?** | página "Quem faz o Acervo" com a empresa (Lavs Criação e Tecnologia) e um e-mail de contato; o nome dela, só se ela quiser | tema de direito e dinheiro: o Google e as IAs pesam quem responde pelo conteúdo |
| D4 | **Leva de perguntas nos 28 guias** (mapa 3.1) | [feito] 29/11: 117 perguntas em 28 guias | é onde a cauda longa está; cada resposta lida na fonte, mesmo rigor dos guias |
| D5 | **Próximos guias pela procura** (3.2) | [feito] os 7 da lista 3.2 estão no ar (51 guias em 29/11) | |
| D6 | **Zenodo (DOI do `/prazos`)** | sim, depois de D1 | grátis, dado citável; a conta é dela |
| D7 | **Contagem agregada no servidor** (visitas vindas de IA, sem cookie nem IP) | [feito] 05/12/2026, decisão dela: "Sim, mede" | faltava número: o Search Console só mostra o Google e o ChatGPT, a Perplexity e as outras IAs não têm painel. Detalhe em DECISOES parte 71 |
| D8 | **Contagem das leituras dos robôs de IA** (quantas vezes cada IA leu cada guia pra responder alguém) | [feito] 05/12/2026, decisão dela: "Sim, conta" | a parte 71 só via quem clica; quem lê a resposta e não clica sumia. Detalhe em DECISOES parte 72 |

## 8. Ordem de execução
1. [feito] Search Console no `pages.dev` e sitemap enviado. Bing ligado. Falta: pedir indexação dos 10 guias com mais brecha (a cota do dia estourou em 29/11) e ver o sitemap do Google sair de "Não foi possível buscar".
2. Migrar pro domínio próprio quando ela decidir: comprar, ligar no Cloudflare, redirecionar o `pages.dev` com 301, nova propriedade no Search Console pelo DNS e "Mudança de endereço".
3. D2 e D3 → post no TabNews.
4. [feito] Leva de perguntas (D4) e os 5 títulos longos.
5. [feito] Guias novos pela procura (D5).
5.1. [feito] 29/11: links entre guias dentro do texto (52) e "Veja também" com link de volta; nenhum guia fica sem link de chegada. Detalhe no DECISOES, parte 23.
6. Autoridade: Zenodo, Defensorias e faculdades, imprensa com o `/prazos`.
7. Medir quando ela pedir; o que o Search Console mostrar decide a ordem seguinte.
