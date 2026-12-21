# DESIGN.md, Acervo

## 0. Governança

**V2, 29/11/2026.** Fechada com a autora numa sessão longa de identidade, parte por parte. Fonte da verdade: este arquivo. Peças aprovadas: o mídia kit final (https://claude.ai/artifact/PgFnRasvxXu5iL1miBSQXo) e o canvas de trabalho com todas as pranchas e o caminho até aqui (https://claude.ai/artifact/EQ5PWjAxqXQQyg1CFj8akF). Produto e público em `PRODUCT.md`. A V1 (19/11/2026) foi aprovada em https://claude.ai/artifact/UEwC3pGJoMMgzU9DTR43eJ e fica como histórico.

**O que a V2 substitui (valor antigo por extenso, pra achar peça velha com ctrl+F):**

| V1 (19/11/2026) | V2 (29/11/2026) |
|---|---|
| Símbolo: grafo de 5 nós em 4 cores (azul `#3A4DE8`, verde `#1F9D6C`, âmbar `#E2A33B`, tinta) ligados por linhas | Símbolo: "a." minúsculo dentro de um bloco de cantos redondos, ponto azul |
| Nome "Acervo" com inicial maiúscula ao lado do grafo | Nome "acervo" em minúscula, Rubik 600 |
| Inter em tudo, título em Inter 800 | Título em Rubik 600; Inter no corpo, número e rótulo |
| Botão flutuante (+) em tinta `#15171C` com sombra dura | + em azul `#3A4DE8` cheio, sem sombra, único botão cheio da tela |
| Card de atalho "Guias por evento" em azul cheio com texto branco | Papel branco com contorno azul de 1,5 px |
| Selo "prazo legal" em vermelho `#B3261E` | Selo "prazo da lei" em tinta com contorno |
| Ilustração à mão só no site (exceção da seção 8) | Traço à mão em todo o produto: ícones, desenho de guia, telas sem conteúdo |
| Borda `linha` `#ECECEF` / `#EDEDEF` | `linha` `#E4E4E8` |

**Camada de telas, 30/11/2026: "Cartões com Traço".** As telas do app e as páginas do site, uma identidade só. Saiu de um painel de 69 telas reais de apps que ela respondeu com números (https://claude.ai/artifact/8xUicPkJAip3q8fycvxtLs), de três direções desenhadas a partir deles (https://claude.ai/artifact/XcrhmtgMzmaskedoBiayGL) e da escolha dela: "curti o B demais e misturaria com o A". Prancha da mistura: https://claude.ai/artifact/8Wa8QPo6HYmLHJ4265AsMf. Pesquisa, boas práticas com fonte e a conferência do app de 29/11: `docs/pesquisa/ux-app-e-site.md`.

**O que a camada de telas substitui:**

| Antes (29/11/2026) | Depois (30/11/2026) |
|---|---|
| Card de prazo da Central: nó de 10 px, passo e "vence em 24/11/2026", mesmo quando a data já passou | Dia na Central: o número do dia grande, o passo e o selo; o que passou diz "Passou há 6 dias, em 24/11/2026" |
| Central em lista única por data | Central em grupos: passou do prazo, esta semana, mais pra frente, com o resumo do próximo prazo no topo |
| Guia no app: todos os passos abertos, sem número, sem progresso | Guia em cartões, um por passo, com o prazo em número grande, "1 de 8 feitos" e o passo de agora em contorno azul |
| Documentos em lista de cards cinza, em ordem de nome | Documentos como carteira: cartão de cor sólida clara por família, em ordem do que vence |
| Linha do tempo horizontal com nós no guia do site | Cada prazo num cartão com o tempo em número grande, na ordem do tempo |
| Aba ativa só muda de cor; aba Ficha com um + num círculo | Aba ativa com fundo `no-claro`; aba Ficha com um coração com linha de batimento |
| Azul da marca `no` `#3A4DE8`, `no-escuro` `#2433B8`, `no-claro` `#E9ECFD` | `no` `#4051B5`, `no-escuro` `#2D3980`, `no-claro` `#ECEEF8`: o mesmo matiz (231 graus), menos saturado (01/12/2026) |
| Data num campo só (o do navegador) | Data em três campos (dia, mês, ano) com atalhos Hoje e Ontem |

**Botões e "Por que confiar", 04/12/2026.** Saíram de dois painéis de páginas reais que ela respondeu com números: o painel C (https://claude.ai/artifact/6kf9dpwcEUNSYSdfkabqdz, escolhas C09, C33, C24, C35, C28 e C30, e o exemplo anotado de então chamado de "TERRIVEL") e a rodada 2, o painel E (https://claude.ai/artifact/QwmjtsXBwy5uLVyW3BbMsg, escolhas E01, E02 e E16). O que veio dos números dela e o que é proposta está separado em `DECISOES.md`, parte 46.

| Antes | Depois (04/12/2026) |
|---|---|
| Botão padrão com contorno 1,5 px `no` e fundo `papel` | Sem contorno: secundário em `no-claro` com texto `no-escuro`; no site, no máximo um principal `no` cheio à vista; no app, só o + é cheio |
| Exemplo anotado do "Por que confiar": o cartão do passo com 4 notas ao lado | Um passo de um guia de verdade, como ele está na página dele, com 4 marcadores numerados nas partes que provam a confiança e as notas embaixo no celular e no tablet; no computador, numa coluna ao lado, cada nota ligada à parte por um fio reto, sem número na parte (`DECISOES.md` partes 50, 54, 56 e 58). O documento fictício das escolhas E01 e E02 (a certidão) saiu do início no mesmo dia, porque ela leu como tela do app; fica como ideia dela pra página do app |
| Números do "Por que confiar" numa fila com divisória | Cada número num cartão, com ícone à mão em cima |
| GSAP só no topo (`DECISOES.md` parte 47, item 6) | O topo e um bloco-chave por página animam, com a assinatura da marca: a linha reta se desenha e o ponto azul pousa (seção 9, parte 59) |
| Cartões de prazo do guia que sobem 18 px e saem de um desfoque de 3 px | Cartões e texto parados; de 641 px pra cima, um traço reto de 1 px `no` por fileira se desenha e um ponto azul de 12 px pousa em cima de cada cartão (seção 9, parte 62) |
| Data do "O que mudou" numa caixa de 14,5 px com contorno `linha` | Dia e mês em Rubik 600 30 px com o ponto azul fechando a data e o ano embaixo (`DataDia`, parte 61) |
| Números do topo do guia em Rubik 400 até 88 px | Rubik 400 de 28 a 34 px, tamanho de dado (parte 61) |
| Passo do guia no computador em 2 colunas, "Onde fazer" e a fonte à direita (parte 52) | Coluna única em toda largura, com a linha complementar embaixo de um fio reto (parte 61) |
| Cartão de Todos os guias só com texto; desenho do cabeçalho do grupo com o traço do desenho grande, encolhido pra 1 px com grão | Ícone de tema de 44 px à esquerda do título, com a tremida e o grão do marcador numerado, 18 temas para os 62 guias, e o desenho do cabeçalho na versão pequena, traço grosso sem grão (seções 7 e 8, partes 69 e 70) |
| Botão do WhatsApp verde no topo do guia; "Cuidado com isso" cheio de âmbar e "Quando procurar ajuda" com contorno `tinta`; o fim do guia com uma tela de celular desenhada | O WhatsApp no desenho do botão secundário; os dois cartões no desenho dos outros (contorno `linha`, `papel`, raio 20); o fim do guia é o bloco do app da home (05/12/2026, `DECISOES.md` parte 66) |
| Título de topo de 52 a 68 px conforme a página; `text-wrap: pretty` no texto | 60 px em toda página menos o início, a /app e o /tenho-direito, que segue o topo da /app (parte 91); quebra normal, texto até a borda (parte 66) |

**Central e aba Acervo, 17/12/2026.** Saiu do painel "Acervo, direções da Central" (https://claude.ai/artifact/SQqsH55U4KXktdbyivwhQ8), em que ela escolheu a direção 2 (`DECISOES.md` parte 85). A Central fica só com o dia; o que está guardado ganha aba própria.

| Antes (30/11/2026) | Depois (17/12/2026) |
|---|---|
| Central com o cartão azul "Próximo prazo da lei" e os 2 atalhos (Guias por evento, Documentos) no topo | Central só com a linha do tempo do dia; o cartão e os atalhos saem |
| Dia na Central: número do dia em 30 px, rótulo do grupo em caixa alta | Número em 24 px com o dia da semana e o mês embaixo; título do grupo em Rubik 600 18 px, caixa normal; nó redondo de 38 px com o desenho do assunto e fio reto de 1 px `no` entre os nós do mesmo grupo |
| Barra com 4 abas: Central, Guias, Ficha, Ajustes | 5 abas: Central, Acervo, Guias, Ficha, Ajustes |
| Documentos só pela Central | Aba Acervo: busca em tudo, 4 blocos de contagem, Seus guias e Documentos por família |
| Desenho pequeno com o nó no tamanho do desenho grande, quase invisível abaixo de 36 px | Até 36 px o nó cresce 2,2 vezes, como no mock da direção 2 |
| Ajustes em linhas soltas sobre o `papel`, cartão do topo `fosco` com botão de contorno | Ajustes em grupos na lista da aba Acervo (R54 e R56, `DECISOES.md` partes 86 e 87): Avisos e Seus dados, cada um com uma frase do que faz; o valor de agora à direita; Sobre e Apagar sozinhos no fim, sem título; seta só na linha que abre outra tela; cartão do topo `card` com o botão secundário sem contorno |

## 1. Direção

**O traço é a vida, o nó é o Acervo.** O desenho à mão mostra a vida do jeito que ela chega (o vaso de flor, o sapatinho, o calendário). A linha reta e o ponto azul mostram o Acervo pondo cada coisa no lugar. É a frase que resolve qualquer dúvida de peça nova.

**Pra quem.** A pessoa chega **no susto**, pela busca, no dia em que alguém morreu, o bebê nasceu ou ela caiu num golpe (site de guias). Fica **na rotina**, com os prazos guardados no celular por meses (app). A marca acalma primeiro e organiza depois.

**Personalidade: calmo e preciso.** O cuidado aparece na ordem e na fonte, nunca em emoção declarada. No luto a marca fica mais contida; no bebê pode ter um pouco mais de cor (seção 2, "dose por momento"). Base da pesquisa (`docs/pesquisa/identidade-v2.md`): o GOV.UK escreve no guia de marca que assunto sensível pede estilo mais contido e assunto bom pode ser mais claro e mais ousado, com a mesma fonte e o mesmo ponto.

**Duas camadas, uma ponte.** Interface, texto, número, data e toda linha são limpos e retos. O traço à mão mora no desenho e nos ícones. A ponte é o nó: o ponto do símbolo, o ponto do card, o ponto da linha do tempo e o nó colorido de cada desenho são a mesma peça.

**De onde veio.** Referências escolhidas pela autora em 29/11/2026, num painel de marcas reais: símbolos do Arc, Airbnb, Notion, Medium, Cora e Internet Archive (letra de um traço, letra no bloco, nome em minúscula, o acervo como lugar); títulos em Inter leve, Rubik e Work Sans (sem serifa simples, peso médio). Antes delas: Evernote, Arc Browser e Linear (19/11).

## 2. Cor

**De onde vêm os valores** (18/12/2026, `DECISOES.md` parte 89): as cores desta tabela e os raios da seção 6 moram em `design/tokens.json`, que gera os do site (`site/src/styles/tokens.css`) e os do app (`app/src/theme/tokensGerados.ts`) com `node design/gerar-tokens.mjs`. Mudou uma cor? Muda aqui e no JSON, roda o gerador; o teste dos dois lados reprova se ficar diferente. Os nomes são os desta tabela nos dois lados (no site, `--no-claro-2`; no app, `noClaro2`).

| Token | Hex | Papel |
|---|---|---|
| **`tinta`** | `#15171C` | texto, linha, contorno do símbolo, prazo da lei |
| **`papel`** | `#FFFFFF` | fundo, sempre |
| **`no`** (marca) | `#4051B5` | ponto do símbolo, botão principal do site, contorno de destaque (card "Guias por evento", passo de agora), ícone ativo, o botão +, o marcador numerado |
| `no-escuro` | `#2D3980` | texto do botão secundário, hover do principal, texto sobre `no-claro` |
| `no-claro` | `#ECEEF8` | fundo do botão secundário, fundo do desenho em guia de coisa boa |
| `no-claro-2` | `#DFE2F4` | hover do botão secundário; fundo dele em bloco `fosco` (04/12/2026) |
| `fosco` | `#F4F4F6` | fundo padrão do desenho, chamada pro app |
| `card` | `#FAFAFB` | fundo de card |
| `linha` | `#E4E4E8` | borda de card, divisor |
| `tinta-2` | `#33363D` | texto de apoio em parágrafo |
| `fraco` | `#5B5F68` | legenda, fonte do prazo, aba inativa |
| `fraco-mais` | `#7A7D85` | **só forma** (ícone); reprova como texto |
| `verde` | `#1F9D6C` | nó de recomendação, documento conferido |
| `verde-claro` / `verde-texto` | `#E4F5EE` / `#13714D` | selo de recomendação |
| `ambar` | `#E2A33B` | nó de evento, regulamento |
| `ambar-claro` / `ambar-texto` | `#FBF1DE` / `#8A5A0B` | selo de regulamento |

**Regras de cor.**
1. **Uma cor de assinatura, em pouca dose.** O azul aparece no ponto do símbolo, no +, no marcador numerado, no fio de 1 px que liga e no eixo com ponto da linha do tempo (seção 9), no contorno de destaque (card "Guias por evento", passo de agora) e nas ações: o botão principal do site cheio, o secundário em `no-claro`. Nunca pinta card ou fundo inteiro. Desde 01/12/2026 o cartão de documento tem cor sólida clara pela família (regra 6), e o resumo do próximo prazo na Central usa a cor da identidade, `#C8D2EA`, com texto em `tinta`. Nenhum dos dois é azul cheio; texto azul sobre eles só em `no-escuro` (6,9:1).
2. **Verde e âmbar dizem o tipo do passo** e nunca viram botão.
3. **Dose por momento.** A única variável é o fundo do desenho: `fosco` por padrão, `no-claro` nos guias de coisa boa (bebê, casamento, união estável, gestante, diploma, marca registrada). Fonte, nó e traço nunca mudam.
4. **Selo de prazo:** lei em `tinta` sobre `fosco` com contorno `tinta`; regulamento em `ambar-texto` sobre `ambar-claro`; recomendação em `verde-texto` sobre `verde-claro`; sem prazo em `fraco` sobre `fosco`. Sem vermelho: prazo não é alarme.
5. **Nada preto em botão ou pílula** (regra dela de 24/11/2026). Preto só em texto, linha e contorno. Nenhum cartão de documento em tinta cheia: vira bloco preto.
6. **A cor do cartão de documento diz a família do documento** (01/12/2026, "cartão 1" com "um pouco mais de cor sólida"). Tons claros e sólidos (saturação 45, luminosidade 85, o matiz de cada família), texto em `tinta`, texto de apoio em `tinta-2` (nunca `fraco`, que cai pra 4,2 a 4,9:1 nesses fundos) e o nó na cor forte da família. Não se mistura com a cor do tipo de prazo, que continua só no selo e no nó.

| Família | Fundo | Nó | `tinta` | `tinta-2` |
|---|---|---|---|---|
| Identidade (RG, CIN, CPF, título de eleitor) | `#C8D2EA` | `#5B6478` | 11,8:1 | 8,0:1 |
| Trânsito (CNH, documento do carro) | `#EADEC8` | `#8A5A0B` (`ambar-texto`; a areia some, 1,4:1) | 13,5:1 | 9,1:1 |
| Viagem (passaporte) | `#EAD1C8` | `#9A5B44` | 12,3:1 | 8,3:1 |
| Registro civil (certidões) | `#C8EAD2` | `#5A7562` | 13,8:1 | 9,3:1 |
| Os outros (carteira de trabalho, comprovante, apólice, contrato, outro) | `papel` com contorno `linha` | `fraco-mais` | 17,9:1 | 12,1:1 |

**Contraste (WCAG 2.1, conferido em 29/11/2026).**

| Combinação | Razão | Uso |
|---|---|---|
| `tinta` sobre `papel` | 17,9:1 | texto |
| `no` sobre `papel` | 6,9:1 | texto e contorno; branco sobre `no` também 6,9:1; sobre `fosco`, 6,2:1 |
| `no-escuro` sobre `papel` | 10,5:1 | texto |
| `no-escuro` sobre `no-claro` | 9,0:1 | texto |
| `no-escuro` sobre `no-claro-2` | 8,1:1 | texto do secundário no hover e em bloco `fosco` (04/12/2026) |
| `no-escuro` sobre branco a 72% nos cartões de cor | 9,3 a 9,7:1 | texto do secundário sobre cartão (04/12/2026) |
| branco sobre `no-escuro` | 10,5:1 | hover do botão principal (04/12/2026) e Começar apertado na capa do app (19/12/2026) |
| `fraco` sobre `papel` | 6,4:1 | texto |
| `tinta` sobre `fosco` | 16,3:1 | texto |
| `ambar-texto` sobre `ambar-claro` | 5,3:1 | selo |
| `verde-texto` sobre `verde-claro` | 5,3:1 | selo |
| `fraco-mais` sobre `papel` | 4,1:1 | **reprova**, só ícone |
| `verde` sobre `papel` | 3,4:1 | só forma (nó) |
| `ambar` sobre `papel` | 2,2:1 | só forma (nó) |

A V1 dizia 18,1 / 5,4 / 7,1 pra tinta, azul e fraco; os números acima são o cálculo refeito.

## 3. Tipografia

Duas famílias sem serifa de peso médio, as duas no Google Fonts com `latin-ext` (acento do português conferido: "Ação, órfã, não, é, ç, õ").

| Papel | Família e peso | Tamanho | Detalhe |
|---|---|---|---|
| Título de topo (site, kit) | Rubik 600 | 40 a 76 px; no site, 60 px no computador em toda página menos o início (até 72) e a /app, com o piso de antes no celular (05/12/2026, `DECISOES.md` parte 66) | `letter-spacing` -0,015 a -0,025em, `line-height` 1,02 a 1,08, `text-wrap: balance` |
| Título de guia no site | Rubik 600 | 34 a 60 px (60 no computador, como o título de topo das outras páginas, parte 66) | mesmo |
| Abertura (o parágrafo embaixo do título de topo) | Inter 400 | 18 a 20 px (`clamp(18px, 1.6vw, 20px)`, o do início) | `tinta-2`, em toda página (parte 66) |
| Título de tela no app | Rubik 600 | 26 a 28 px | mesmo |
| Nome "acervo" | Rubik 600 | conforme o símbolo | minúscula, `tinta` |
| Corpo | Inter 400 | 15 a 18 px | `line-height` 1,5 a 1,55; o texto corrido vai até a borda do conteúdo, sem teto de caracteres por linha (decisão dela de 04/12/2026, DECISOES.md parte 52); a única exceção são as promessas do "Por que confiar", uma frase por linha (parte 56). Quebra normal (`text-wrap: wrap`) em parágrafo, lista, pergunta, rótulo e tabela, nunca `pretty`, que parava a linha antes da borda; a última palavra não fica sozinha porque o `scripts/colar.mjs` cola as duas últimas no build (05/12/2026, parte 66). Título em `balance` |
| Número e data | Inter 600 | varia | `font-variant-numeric: tabular-nums`; data de texto ("consultada em", "Conferido em", "Última atualização") em `fraco`, nunca `fraco-mais`, que reprova como texto (parte 66) |
| Número em cartão do "Por que confiar" | Rubik 400 | 34 a 64 px | `tabular-nums`, `letter-spacing` -0,04em, `line-height` 0,9; sem negrito (04/12/2026, `DECISOES.md` parte 58); só a Rubik 400 latina, carregada só no início, porque só os algarismos usam |
| Número do topo do guia (os 4 do `.fila-n`) | Rubik 400 | 28 a 34 px (30 no celular) | `tabular-nums`, `letter-spacing` -0,02em, `line-height` 1; tamanho de dado, não de cartaz: até 88 px ela achou "estrondoso demais" em todo guia (04/12/2026, `DECISOES.md` parte 61). O do "Por que confiar" fica como está |
| Data do "O que mudou" | Rubik 600 e Inter 600 | 30 px (28 no celular) e 15 px | dia e mês em Rubik 600 com o ponto azul de 8 px fechando a data; o ano embaixo em Inter 600 `tinta-2` (`DataDia`, seção 7, parte 61) |
| Rótulo | Inter 700 | 11 px | caixa alta, `letter-spacing` 0,12em; saiu do app em 18/12/2026 (parte 93): ela vetou o rótulo miúdo em caixa alta como cara de IA em 05/12, e no app ele virou Inter 600 13 px em caixa normal, com o mesmo texto |

**Por que Rubik.** Os cantos levemente arredondados trazem o toque humano que a autora pediu sem virar letra desenhada, e ecoam os cantos do bloco do símbolo. **Fallback:** `'Inter', system-ui, sans-serif` no título; `system-ui, -apple-system, sans-serif` no corpo.

**Regras.** Texto, número e data nunca tremem. Nada de ponto médio (·) como separador: use espaço ou quebra de linha. Nada de travessão. Aspas retas. Título em frase normal (só a primeira palavra e nome próprio com maiúscula). O rótulo de categoria e data acima do título do guia ("Morte e luto", "Conferido em 29/11/2026") é dado, separado por espaço, e fica acima do título por decisão dela ao revisar as pranchas em 29/11/2026: "O rótulo tá aprovado, sim. Só cuidado com esse pontinho". É exceção consciente à regra geral de não pôr rótulo acima de título (o revisor da `impeccable` apontou; a decisão dela vale).

## 4. Marca

**O símbolo: "a." no bloco.** Um a minúsculo dentro de um bloco de cantos redondos; o ponto azul fecha a letra como um ponto final (o assunto foi posto em ordem). É o mesmo nó que marca cada passo no app e no site.

**Construção (grade de 400):**
- **Bloco:** retângulo de 320 em (40, 40), raio 80, contorno `tinta`. Espessura pelo tamanho de uso: 20 de 100 px pra cima, 26 de 40 a 99, 34 de 28 a 39, 42 abaixo de 28.
- **Letra:** "a" em Rubik 600, corpo 250, centro em x 186, linha de base em y 276, `tinta`.
- **Ponto:** círculo de raio 26 em (284, 250), `no` (`#4051B5` desde 01/12/2026; era `#3A4DE8`). Sempre o único azul do símbolo.
- **Ícone do app:** a máscara do ícone já é o bloco, então o ícone leva só a letra (corpo 300, centro x 180, base y 292) e o ponto (raio 31 em 296, 261), sobre `papel`.

**Nome e assinatura.** "acervo" em minúscula, Rubik 600, `tinta`. O símbolo vai à esquerda, com altura de cerca de 1,15 vez o corpo do nome. Área livre em volta: o raio do canto (um quinto do lado do bloco). Tamanho mínimo: 16 px.

**Pode:** sozinho como ícone e favicon; ao lado do nome, nessa ordem; sobre `papel` ou `fosco`; contorno mais grosso em tamanho pequeno.

**Não pode:** gradiente, sombra ou brilho; girar ou esticar; ponto em outra cor; outra letra dentro do bloco; preencher o bloco de preto; redigitar o nome em outra fonte.

**Uma nota sobre "letra escondida".** A autora recusou letra escondida dentro de um bicho no favicon pessoal (12/11/2026). Aqui é outra coisa: a letra é o símbolo, à vista, e foi ela que escolheu esse caminho pelas referências.

## 5. Espaçamento e grade

Escala de 4 px. Lateral de tela 24 px no app; no site, gutter de 16 px no mínimo (`max(16px, env(safe-area-inset-*))`) e conteúdo até 1.120 px. Mais espaço acima de um título do que abaixo. Seções do site e do kit com 72 a 96 px entre si; nas páginas internas do site (guia, prazos, todos os guias, Sobre, Como conferimos, a página de cada mudança), 80 px no computador (05/12/2026, `DECISOES.md` parte 66). O início tem o ritmo dele, aprovado (parte 61).

## 6. Forma e profundidade

**Linha sempre reta e limpa** (regra fixa da autora, 29/11/2026: "todas as linhas têm que ser reta normal"). Vale pra linha do tempo, divisor, contorno e ligação. Nenhum filtro de tremida em interface; a trava do build do site já quebra se isso voltar. Exceção (01/12/2026, `DECISOES.md` parte 40): o círculo do marcador numerado é desenho e leva a tremida `seco-fino`; mora só em `.marcador::after`, a única linha de interface que a trava (`site/scripts/conferir.mjs`) aceita. A linha que liga um passo ao outro e a que liga o marcador à nota continuam retas.

**Sem gradiente, sem sombra.** Nem no +. Profundidade vem de contorno de 1 px `linha` e de fundo `card` ou `fosco`.

**Raios:** botão 12 px; selo 6 px; card 14 a 16 px; bloco grande (desenho, chamada pro app) 18 a 24 px; moldura de celular em apresentação 44 px.

## 7. Componentes

- **Botões, sem contorno** (04/12/2026, C28 e C30): altura 48, raio 12, Inter 600 15 px, só o rótulo: nenhum botão leva a seta → (21/12/2026, pedido dela, `DECISOES.md` parte 102: "pode tirar de TODOS"); o pequeno, dentro de cartão, tem a pílula de 30 a 36 dentro de um toque de 44 (`components/BotaoPequeno.tsx`, 21/12/2026). Foco em botão, link, aba, campo, opção e interruptor: anel `no-escuro` (#2D3980) de 2 px a 2 px de distância; no botão pequeno o anel fica a 2 px da pílula.
  - **Secundário, o de quase tudo:** fundo `no-claro`, texto `no-escuro` (9,0:1); hover `no-claro-2`. Em bloco `fosco` o `no-claro` quase some (diferença de cor 4,6, contra 7,8 sobre `papel`), então ali o fundo é `no-claro-2` e o hover `#D5DAF1`. Sobre cartão de cor (família do documento, resumo da Central), branco a 72% com texto `no-escuro` (9,3 a 9,7:1); hover branco cheio.
  - **Principal, só no site:** `no` cheio, texto branco (6,9:1), hover `no-escuro` (10,5:1). No máximo um à vista, na ação que a página existe pra levar: baixar na página do app. Nunca dois lado a lado. O início ficou sem principal em 18/12/2026: o "Ver os guias" de "Escolha o momento" virou secundário, no canto do título (parte 88).
  - **Ver todos de uma seção** (18/12/2026, pedido dela, `DECISOES.md` parte 88: "no lado direito superior e com uma cor mais discreta"): o botão que leva à lista inteira do que a seção mostra em parte fica na linha do título, no canto direito, alinhado à borda direita da grade, em botão secundário. Onde não cabe na linha do título (na home, abaixo de uns 560 px), desce pra logo abaixo dele, no tamanho do texto, antes da grade. Nunca cheio, nunca embaixo da grade.
  - **Grande, o par de ação do topo e do fecho de página** (06/12/2026, `.botao.grande`, `DECISOES.md` parte 79): altura 56, raio 14, Inter 600 17 px. O secundário vai com rótulo mais curto, nunca mais largo que o principal. No celular os dois ocupam a largura toda.
  - **Em breve** (06/12/2026, `.botao.em-breve`, `DECISOES.md` parte 80): enquanto o app não é liberado, o botão do app diz "Em breve" no mesmo desenho, sem link e sem hover.
  - **No app** nenhum botão é cheio além do + e do Começar da capa de abertura e do último passo de "Como funciona" (19/12/2026, partes 94 e 97: `no` cheio com texto branco, 6,9:1, apertado `no-escuro`, 10,5:1; a capa não tem +, então segue um cheio por tela; até essa data ele era `tinta`, contra a regra de nunca botão preto). Desde 18/12/2026 (parte 89) o padrão do app é o secundário do site (`botaoPadrao` em `app/src/theme/tokens.ts`, apertado `no-claro-2`), e o pequeno dentro de cartão é o mesmo desenho com altura 30 a 36 e raio 10 (`botaoPequeno`). Até essa data o app ainda tinha o contorno azul que o site largou em 04/12.
  - **Neutro, só no app** (18/12/2026, parte 89): a segunda ação logo embaixo do padrão ("Adiar 7 dias", "Anexar foto ou PDF", "Já tenho um código") vai em `fosco` com texto `tinta` (16,3:1), apertado `linha`, sem contorno (`botaoNeutro`). Fica um degrau abaixo do azul claro sem virar link. Era `papel` com contorno `linha`.
- **Botão +:** círculo de 56 a 58, `no` cheio, ícone + branco desenhado à mão, sem sombra. **Um por tela, e é o único botão cheio do app fora da primeira entrada** (lá o cheio é o Começar, da capa e do último passo, partes 94 e 97). Abre a folha "O que aconteceu?" (Grade do +). A lista embaixo dele tem respiro de pelo menos 96 px no fim, pra ele nunca cobrir o último cartão. No computador (parte 93) ele vai pro título da lista, em secundário, e deixa de ser cheio.
- **Cards de atalho (Central)** (saíram em 17/12/2026, direção 2; Documentos e os guias abertos agora estão na aba Acervo): "Guias por evento" com fundo `papel` e contorno `no` de 1,5; "Documentos" com fundo `card` e contorno `linha`. Até 29/11/2026 o segundo era "Ficha de emergência", que tem aba própria logo abaixo; Documentos não tinha outra entrada. Na Central nova o lugar deles ainda está aberto (seção 11).
- **Resumo da Central** (30/11/2026; saiu em 17/12/2026, direção 2: o próximo prazo da lei já é a primeira linha do grupo dele, e a contagem fica no bloco "Prazos da lei" da aba Acervo): cartão raio 20 com o rótulo "Próximo prazo da lei", o passo em Inter 700 17 px, os dias que faltam em Rubik 600 48 px tabular e a fonte embaixo. Um por tela, só na Central. Fundo `#C8D2EA` (a cor da identidade nos cartões), texto `tinta`; texto azul ali só em `no-escuro`.
- **Dia na Central** (30/11/2026, substitui o card de prazo; linha do tempo desde 17/12/2026, direção 2, como o R08): coluna da data de 44 px alinhada à direita, com o número do dia em Rubik 600 24 px tabular `tinta` (também no que passou: data que abre a linha não se apaga) e embaixo o dia da semana e, fora desta semana, o mês, em Inter 600 12 px `fraco`; em outro ano o ano vem numa linha própria. Ao lado, um nó redondo de 38 px, contorno `linha` e fundo `papel`, com o desenho do assunto em 28 px: o do guia, o carro pra documento de trânsito, o documento pras outras validades e o calendário no resto. Um fio reto de 1 px `no` liga os nós do mesmo grupo e some no último. À direita, o passo em Inter 600 15 px, o selo e a fonte; a validade de documento diz "CNH da Ana vence" e "Documento guardado no Acervo", sem selo. Grupos "Passou do prazo", "Esta semana" e "Mais pra frente", com título em Rubik 600 18 px e caixa normal (nunca o rótulo miúdo em caixa alta). Embaixo do título da tela, "4 coisas pra resolver, 1 prazo já passou". O que passou diz "Passou há 6 dias, em 24/11/2026" em `tinta` 600, o mesmo texto do app desde o PR lavinialencar/acervo#27. Nunca "vence em" com data passada, nunca "atrasado" nem "venceu" em prazo, e sem vermelho. "Venceu" fica só na validade de documento.
- **Aba Acervo** (17/12/2026, direção 2; blocos do R39 e do R40, famílias do R05 e do R06): título "Acervo" e "Tudo o que você guardou, num lugar só." Busca em todo o Acervo (documentos, prazos e guias, cada um no seu grupo; sem nada, "Nada no Acervo com essas palavras."). Quatro blocos 2x2 (fundo `card`, contorno `linha`, raio 14) com o desenho de 30 px à esquerda da contagem (Rubik 600 24 px tabular), na mesma linha, e o nome embaixo na largura toda do bloco (21/12/2026, como os números em cartões do site, parte 100): Documentos, Prazos da lei, Guias abertos e Vence em breve (validade nos próximos 30 dias, quando o Acervo avisa); cada um abre a lista dele. "Seus guias": os guias com prazo marcado ou passo feito e algo por fazer, com "1 de 6 feitos". "Documentos por família": amostra de 30 px com a cor da família e o nó, os nomes ("CPF da Ana e RG da Ana", "A, B e mais 2") e a contagem. Listas num grupo `card` raio 14, fio de 1 px `linha` entre as linhas e a seta à direita (a seta "›" só quando o toque abre outra tela; desde a parte 87, a linha que faz a ação ali mesmo vai sem seta e a que sai do app leva a seta pra fora, `IconeFora`). Só o azul do Acervo. Documentos abre inteira, por família ou só com o que vence; "Prazos da lei" abre a linha do tempo só com prazo da lei.
- **Selo de prazo:** os 4 tipos da seção 2, raio 6, Inter 700 11 a 12 px.
- **Marcador numerado** (01/12/2026, `DECISOES.md` parte 40; escrito aqui em 04/12/2026): o número em Rubik 600 `no`, nítido, sem tremida, dentro de um círculo de 42 px desenhado à mão com a tremida `seco-fino` em `no` (`#4051B5`, nunca o `#3446B4` de lavinialencar.com.br), papel por dentro. Um componente só, `.marcador` em `site/src/styles/global.css`. Quatro tamanhos, o mesmo desenho: 42 px no passo e 34 no passo no celular (21/12/2026); no "Por que confiar", 26 px ao lado da parte marcada (só abaixo de 1000 px; acima, o fio faz a ligação) e 30 px na nota. Entre um passo e outro, linha reta. Nunca bolinha cheia. Vale nos passos dos guias, no "Como funciona" da página do app, nas regras de Como conferimos e nos marcadores do "Por que confiar". O app não tem passo numerado hoje; se ganhar um, usa o mesmo círculo.
- **Passo do guia no app** (30/11/2026): um cartão por passo, fundo `card`, contorno `linha`, raio 16. À esquerda o prazo em Rubik 600 26 px num bloco `fosco` ("15 dias", "5º dia"); à direita o passo, a data e os dias que faltam, o selo e a fonte. O bloco diz "sem prazo" só no passo sem prazo; o de prazo que não conta em dias do evento diz "sem data" (21/12/2026). Fonte da lei em 12,5 px, entrelinha 17, como na Central. Abaixo de 380 px o bloco tem 54 px e o vão 10. O passo de agora tem contorno `no` de 1,5 e bloco `no-claro`; o feito fica a 60%. No topo, "1 de 8 feitos", o dia do evento ("Dia 11 do bebê") e uma barra de 6 px (`no` sobre `fosco`).
- **Passo do guia no site** (`site/src/components/Passo.astro` e `site/src/styles/passo.css`; coluna única desde 04/12/2026, `DECISOES.md` parte 61, que troca as 2 colunas da parte 52): cartão `papel`, contorno `linha`, raio 20, com o marcador numerado à esquerda. Em cima, o título do passo e, no canto direito, o prazo com o selo; no celular, o marcador fica à esquerda do título, no meio da altura dele, e o prazo e o selo descem pra baixo do título, na borda esquerda do cartão (21/12/2026; antes o marcador ficava numa linha só dele, em cima do título). O texto vai até a borda do cartão. Embaixo, depois de um fio reto de 1 px `linha`, a linha complementar: "Onde fazer" (com link, na caixa `no-claro` com a seta; sem link, texto simples, sem caixa e sem fundo, parte 66), a fonte lida e, depois de uma divisória de 1 px, "consultada em" com a data. O que não couber desce um nível; quando a data desce, a divisória some com ela e não abre a linha de baixo (lavinialencar/acervo#76: a divisória mora no vão, a 11 px da data, e a linha da fonte recorta só na horizontal). No celular a data desce pra linha dela, sem divisória. Até 04/12/2026 o computador tinha 2 colunas, com "Onde fazer" e a fonte numa coluna de até 300 px à direita. O trecho do "Por que confiar" usa o mesmo componente, sem o fio e sem a divisória.
- **Cartão de guia na lista** (Todos os guias e as 7 páginas de `/categoria`, `site/src/components/ListaGuias.astro`; ícone desde 05/12/2026, prancha https://claude.ai/artifact/6gH9p17nCui83pzqBNvmoQ, `DECISOES.md` partes 69 e 70): cartão `papel`, contorno `linha`, raio 20, em 2 colunas, e numa só abaixo de 760 px. **O ícone do tema em 44 px fica à esquerda do título** (seção 8), a 14 px, alinhado pelo topo; o título em Rubik 600 21 px divide a linha só com o ícone, e a primeira frase do resumo em `fraco` e "Conferido em" em 13 px `fraco` voltam pra largura toda do cartão. Até 400 px o cartão tem 20 px de respiro lateral (26 no resto) e o ícone fica a 12 px do título, pra "licença-maternidade" caber a 360 px. Ao lado, o título quebra mais que com o ícone em cima: nos 124 cartões das 8 páginas de lista, os de 4 linhas ou mais são 42 a 360 px, 18 a 390 e 34 a 768 (eram 4, 2 e 2); a 600 e de 1000 pra cima, nenhum. É decorativo (`aria-hidden`), porque o título já diz o assunto. **Cabeçalho do grupo em Todos os guias:** o desenho da categoria num quadro `fosco` de 56 px, a 48 px, na versão pequena (seção 8).
- **Prazo no guia do site** (30/11/2026, substitui a linha do tempo horizontal): cada prazo num cartão `card` raio 20, lado a lado na ordem do tempo, com o tempo em Rubik 400 56 px ("24 horas", "2 meses", "90 dias"; sem negrito desde 05/12/2026, como a fila de números do topo, parte 66), o passo em Inter 700 18 px, o selo e a fonte. Tempo em palavra ("data da NA") fica no topo do bloco do tempo, no lugar do número. Embaixo, as notas (a da calculadora e a legenda dos selos) em Inter 14 px `fraco`, cada uma com a bolinha azul das listas do pé do guia. Desde 04/12/2026 (seção 9, `DECISOES.md` parte 62), de 641 px pra cima, um traço reto de 1 px `no` em cima de cada fileira e um ponto azul de 12 px em cima do tempo de cada cartão, que se desenham uma vez quando o trilho aparece; o cartão não muda e o celular fica sem eixo.
- **Linha do tempo** (até 29/11/2026, fica pro que não virou cartão): o tempo numa linha própria acima da linha, em Inter 700; linha reta de 2 px `tinta`; nós de 18 px (lei em `tinta`, recomendação em `verde`); o passo e a fonte embaixo.
- **Cartão de documento** (30/11/2026): cor sólida clara pela família (seção 2, regra 6), texto `tinta`, texto de apoio em `tinta-2` e nunca em `fraco`, nó na cor forte da família, raio 20, altura 196, empilhado como carteira com 92 px entre um e outro. Na faixa de cima, que fica à vista na pilha: o tipo (rótulo Inter 700 10,5 px), o nome em Inter 700 17 px e a validade em palavra à direita ("Venceu em 20/11", "Vence em 15 dias", "Até 02/03/2031", "Sem validade"). O desenho do documento em traço da cor do texto, no canto de baixo. Ordem: o que vence primeiro em cima. Busca no topo da tela.
- **Grade do +** (30/11/2026): folha "O que aconteceu?" com duas colunas de cartões (contorno `linha`, raio 16). Dois por fileira em qualquer largura; o que sobra fica do tamanho dos outros. Cada um tem o desenho de 32 px à esquerda do nome e da frase, alinhado pelo topo, o nome ("Bebê nasceu"), a frase ("Registro e licença") e embaixo, à esquerda, o botão "Marcar" secundário pequeno, altura 30 (21/12/2026). Abaixo de 400 px o desenho vai a 28, o vão a 6 e o nome a 13 px; abaixo de 375 o cartão também tem 6 px de respiro dos lados, pra todo nome de duas palavras caber numa linha com folga. Embaixo, uma linha "Guardar um documento".
- **Data em três campos** (30/11/2026): dia, mês e ano (64, 64 e 96 px), contorno `tinta` 1,5, teclado numérico, exemplo embaixo ("19 11 2026"). Campos com 44 de altura. O campo que o erro aponta ganha contorno 2,5 `tinta` e `aria-invalid` ligado à frase do erro. É o mesmo componente (`components/DataEmTresCampos.tsx`) na validade do documento no navegador, sem os atalhos e com "Tirar a data"; ali, Salvar com a data pela metade marca o campo que falta e escreve o aviso em cima do botão, nunca em janela do navegador (21/12/2026). Atalhos em cima: Hoje, Ontem, Outro dia. Antes de confirmar, a prévia dos prazos que vão entrar; o botão diz o resultado ("Criar os 3 prazos"), nunca "Confirmar".
- **Ajustes em grupos** (17/12/2026, R54 Fantastical e R56 Craft, `DECISOES.md` partes 86 e 87; até aqui, linhas soltas de 30/11/2026): a mesma lista da aba Acervo (`app/src/components/Lista.tsx`), em grupos com título em Rubik 600 18 px, caixa normal, e embaixo uma frase em `fraco` do que o grupo faz. **Avisos:** no navegador, "No navegador, o Acervo avisa pelo seu calendário."; no app de loja, o horário fixo dos avisos ("Às 9h, 7 dias antes, na véspera e no dia…"), que não tem interruptor e por isso fica na frase, não numa linha que não faz nada. A linha "Pôr no calendário" leva à direita quantos prazos o arquivo leva hoje ("5 por vir", "Nenhum"), contados pela mesma regra do arquivo; "por vir" porque o Apagar conta também os concluídos e os que passaram. **Seus dados:** "Importar uma cópia" (e "Sincronizar entre aparelhos" quando o sync estiver no ar). **"Como funciona" e Sobre o Acervo**, sem título de grupo (o "Sobre" em cima repetia a palavra). "Como funciona" (19/12/2026, parte 99) vem primeiro: o desenho do documento em 30 px, "O que o Acervo faz, em 3 telas" e o "›", porque abre os 3 passos da primeira entrada por cima do app, na tela inteira; a seta do primeiro passo, o "Fechar" (no lugar do Pular) e o Esc voltam pros Ajustes, e o último botão diz "Entendi". Sobre o Acervo: o símbolo de 30 px, "Código aberto, licença GPL‑3.0" (hífen que não quebra), "Versão 0.1" à direita e a seta pra fora, porque abre o GitHub. Calendário, Importar e Apagar fazem a ação ali mesmo e vão sem seta; Sincronizar e Como funciona, que abrem outra tela, levam o "›" (partes 87 e 99). **"Apagar todos os dados"** fica sozinho num grupo no fim, longe de Importar, sem desenho (a lixeira ainda não existe no traço à mão), título em `ambar-texto`; diz quantos itens saem e pede a cópia antes. No topo, o cartão `card` com contorno `linha`, raio 14, o desenho do celular em 44 px, "Seu Acervo mora neste aparelho", quando foi a última cópia ("A última foi há 12 dias") e o botão secundário pequeno sem contorno (`no-claro`, texto `no-escuro`, apertado `no-claro-2`).
- **Busca** (30/11/2026): acha palavra solta, sem acento e pelo jeito de falar ("casei", "bebê", "nasceu", "separação"). Sem resultado: o desenho da lupa, "Nenhum guia com essas palavras.", o guia mais perto em contorno `no` e o botão "Pedir esse guia"; tudo alinhado à esquerda, o desenho com o -10 da primeira entrada (21/12/2026).
- **Tela vazia** (30/11/2026): desenho grande (cerca de 190 px), título em Rubik 600 20 px, uma frase do que vai aparecer ali e um botão secundário com a ação ("Guardar o primeiro"). Tudo num eixo só, à esquerda; o desenho com o -10 da primeira entrada (21/12/2026).
- **Primeira entrada** (30/11/2026): desenho grande em cima, título em Rubik 600 30 px alinhado à esquerda, uma frase, os pontos de progresso com "1 de 3" ao lado, o botão "Continuar" secundário, "Pular" e a seta de voltar desenhada à mão no alto (desde 21/12/2026 a mesma em todas as telas de dentro do app e no topo dos painéis do computador: `components/BotaoVoltar.tsx`, 26 px num toque de 44, nome falado "Voltar"; o último passo termina no "Começar" cheio, igual ao da capa, parte 97). Até 3 telas. Desde 15/12/2026 elas ficam em "Como funciona", atrás da capa de abertura (imagem de ponta a ponta, símbolo, nome e o Começar cheio em `no`, parte 94). No navegador, de 1178 px pra cima, a capa vira duas colunas (parte 94): à esquerda a marca, a frase como título em Rubik 600 30 e os botões com 400 px, alinhados à esquerda e no meio da altura; à direita a imagem num painel `#EBEDFA` de cantos 28 com 24 px de margem. "Como funciona" usa as mesmas duas colunas, com o desenho do passo no painel.
- **Fonte oficial:** ícone de visto em `verde` à mão e a frase "Quem dita o prazo é a lei ou o órgão. O Acervo só reúne, com o link de cada um."
- **Ir direto aos prazos:** botão secundário, só o rótulo (sem seta desde 21/12/2026, parte 102), no topo do guia.
- **O que mudou** (`/novidades`, 04/12/2026, N04 do painel de 11 páginas reais, referência Plain, `DECISOES.md` parte 57): lista de coluna única, por dia, que nunca mostra a mudança inteira. A data aparece uma vez por dia, na coluna da esquerda, no componente `DataDia` (`site/src/components/DataDia.astro`, 04/12/2026, `DECISOES.md` parte 61): dia e mês em Rubik 600 30 px (28 no celular), com um ponto azul de 8 px que fecha a data como fecha o "a." do símbolo, e o ano embaixo em Inter 600 15 px `tinta-2`. Embaixo dela, quantas mudanças tem o dia, em Inter 600 14,5 px `tinta-2`. Até 04/12/2026 era uma caixa de 14,5 px com contorno `linha`, que ela achou apagada ("melhorar o design data, tá bem apagado"); a caixa de 1,5 px `tinta` também saiu, porque parecia botão. No computador a data acompanha a rolagem enquanto o grupo dela está na tela, e no celular vai pra cima do grupo. Os itens do dia ficam empilhados ao lado, cada um com o tipo num selo (raio 6, Inter 700 12 px: Novo em `no-escuro` sobre `no-claro`, Correção em `tinta` sobre `fosco`, Prazo que mudou em `ambar-texto` sobre `ambar-claro`), o título e uma frase em `fraco` até a borda, sem reticências; a linha inteira abre a página da mudança, com a seta à mão no fim. Linha reta de 1 px entre um item e outro só na coluna do item, e entre um dia e outro de ponta a ponta. A página de cada mudança (`/novidades/<slug>`) tem uma coluna só (05/12/2026, `DECISOES.md` parte 66, que desfaz a grade da parte 57): a data em cima, no mesmo `DataDia`; embaixo o tipo, o título, o texto inteiro até a borda do conteúdo, os guias que ela mudou com a data da conferência, a mudança mais antiga e a mais nova e o botão "Ver tudo o que mudou".
- **Busca e atalhos no topo dos Prazos e de Todos os guias** (`site/src/components/FaixaFiltro.astro`, 21/12/2026, `DECISOES.md` parte 104): faixa `fosco` raio 20 com o campo na largura toda (lupa à mão, 56 px) e os atalhos embaixo, em grade de colunas iguais com as linhas da mesma altura: uma linha só a partir de 1120 px, colunas de 208 px ou mais até 1119, 2 colunas até 640. O último atalho nunca estica sozinho; nome que não cabe quebra dentro do botão, com "e" e "de" presos à palavra seguinte. Nos Prazos, o aviso fica numa linha com o ícone, sem caixa, logo acima da faixa.
- **Prazos** (`/prazos`): uma tabela por assunto. No celular (até 760 px), cada assunto fica fechado, só o título, menos o primeiro, e abre pelo atalho do topo, pelo link direto ou tocando no título; filtrando, todo assunto com resultado abre. Quem fecha é o script: sem ele, tudo aberto. Depois de um assunto fechado, 56 px até o título seguinte, pra lista de títulos não ficar solta; nos outros casos, os 80 px da seção 5 (05/12/2026, parte 66).
- **Chamada pro app** (`site/src/components/BlocoApp.astro`, desde 05/12/2026 no início e no fim de cada guia, `DECISOES.md` parte 66): bloco `fosco` raio 22. Em cima, o desenho do celular direto no `fosco` (76 px; 64 no celular) à esquerda do título em Rubik 600, que fica numa linha a partir de 900 px. Embaixo, a frase na largura toda com o botão secundário logo abaixo (no `fosco`, em `no-claro-2`) e, num cartão `papel` com contorno `linha`, as 3 coisas que o app faz em 3 colunas com divisória, cada uma com a bolinha azul (8 px) e os títulos numa linha de grade só, pra os textos começarem na mesma altura. Abaixo de 900 px: celular ao lado do título, frase, botão e a lista empilhada. Até 19/12/2026 (parte 100) o celular ficava num quadro `papel` de 88 px em cima da frase, só pra coluna da esquerda chegar na altura da lista ("estou achando este icone largasao"). Nunca link solto de texto; oferece o app sem pressionar. No guia não imprime.
- **Chamada pro "Tenho direito?"** (`site/src/components/ChamadaDireito.astro`, na home entre "Escolha o momento" e "Por que confiar", desde 18/12/2026, `DECISOES.md` partes 91, 95 e 100): faixa `fosco` raio 22, o desenho das moedas direto no `fosco` (168 px no computador; no celular, 64 px à esquerda do título, no meio da altura dele, desde 21/12/2026), o título, uma frase e o botão secundário. **Regra das faixas `fosco`** (19/12/2026, "esse fundo branco so no icone ta terrivel"): dentro de faixa `fosco`, `papel` só em conteúdo (a lista do app, um cartão), nunca num quadrado só de ícone, que fica parecendo um buraco (vale também nos cartões `fosco` das regras do /tenho-direito, com o desenho de 32 px à esquerda do nome, 21/12/2026). O contrário vale nos cartões `papel` de "Escolha o momento": lá o ícone fica num quadro `fosco`.
- **Topo do guia** (05/12/2026, parte 66): "Ir direto aos prazos" e "Mandar pra alguém no WhatsApp" lado a lado, os dois no botão secundário (o do WhatsApp com o ícone antes do texto, nunca verde, que no site diz o tipo do passo); no celular, os dois na largura toda. A fila de números embaixo mostra só as colunas que não são zero ("0 prazos escritos em lei" some, número e legenda), em colunas iguais.
- **Fim do guia** (05/12/2026, parte 66): "O que vão te pedir" com o título, a frase e o botão "Imprimir a lista" logo depois, alinhado à esquerda, e a lista embaixo em 2 colunas; "Cuidado com isso" e "Quando procurar ajuda" no desenho dos outros cartões (contorno `linha`, `papel`, raio 20), o âmbar só no marcador redondo dos cuidados e o texto em `tinta-2`; o bloco do app; no pé, "Veja também" em 2 colunas iguais (uma no celular). A licença do guia sai só na impressão: na tela, o rodapé do site já mostra.
- **Barra de abas do app:** Central, Acervo, Guias, Ficha, Ajustes (5 abas desde 17/12/2026; a aba Acervo usa a pasta dos desenhos, com traço e nó na cor da aba); ícones à mão de 22 a 26 px. Ativa com o ícone sobre uma pílula `no-claro` de 52 por 30 e rótulo `no-escuro` (forma, não só cor); inativa com ícone e rótulo em `fraco`. A aba Ficha usa um coração com linha de batimento, desenhado à mão em 26 px como os outros, com o rótulo "Ficha" sempre visível: nunca um +, que se confunde com o botão de criar, e nunca o coração sozinho, que se lê como "favoritos" (30/11/2026). A barra fica visível nas telas de dentro (guia, pendência, Documentos).
- **App no computador** (18/12/2026, direção D3, escolhida por ela; `DECISOES.md` parte 93): de 1178 px pra cima o app usa a tela toda. A barra de abas vira uma barra à esquerda de 248 px, fundo `card` com fio `linha` à direita: o símbolo e "Acervo" em Rubik 600 19, as 5 abas com ícone de 22 e nome em Inter 500 15 (a Central com o número de pendências abertas) e, embaixo, o acervo da pessoa em duas seções, "Seu acervo" (os quatro blocos da aba Acervo, com o desenho em 22 e a contagem) e "Documentos por família" (a cor da família num quadrado de 20, raio 6), com o título da seção em Inter 600 13 `fraco`, caixa normal. A linha marcada fica em `no-claro` com o texto em `no-escuro`, como a pílula da aba no celular. Central, Acervo e Guias mostram a lista no meio (390 a 420 px: nunca mais estreita que o celular em que as listas foram conferidas, pra quebrar as linhas igual) e o item aberto à direita, no meio do painel e com até 760 px; sem nada aberto, abre o primeiro da lista. A linha aberta fica em `no-claro` (no Dia na Central, um fundo de raio 12 que não corta o fio); o cartão de documento aberto ganha contorno de 2 px `no`, e o cartão de guia aberto, `no-claro` com contorno `no`. Ficha e Ajustes ficam numa coluna de 760 no meio. No item aberto e na Ficha, campo até 480 px e botão do tamanho do rótulo, com pelo menos 280, à esquerda; listas na largura toda (21/12/2026). O + sai do canto e vai pro lado do título da lista, num círculo de 36 px em secundário (`no-claro`, + em `no-escuro`, apertado `no-claro-2`): botão no canto de cima do título é discreto (parte 88). O item aberto nunca fica com menos de 540 px, a largura em que as três ações da pendência cabem numa linha; por isso o computador começa em 1178 (248 + 390 + 540). Entre 800 e 1177 px continua a coluna de 760 no meio da tela, com a barra de abas embaixo. A pessoa muda a largura da barra (232 a 360) e da lista (390 a 640) arrastando a linha da direita de cada uma (19/12/2026, parte 96): a linha continua sendo a borda, 1 px `linha`; a área de pegar tem 10 px, da borda pra fora (24 px centrados na borda quando o dedo é o ponteiro principal, como no iPad, parte 98), com cursor de redimensionar, que nos limites vira a seta de um lado só (`e-resize` e `w-resize`; no Windows continua a seta dupla); no arrasto, no foco do teclado e com o mouse parado em cima por 300 ms a linha vira `no` com 2 px. Clique duplo e Enter voltam ao padrão; setas andam 16 px. O item aberto continua com no mínimo 540. A escolha fica no navegador, não no banco. A aba do navegador diz "Central · Acervo" (a parte do app e o nome), e só "Acervo" na aba Acervo.
- **Por que confiar** (início do site, 04/12/2026): quatro partes, nesta ordem.
- **Por que confiar** (início do site, 04/12/2026): três partes, nesta ordem. A quarta, o botão secundário solto "Como a gente confere cada guia" embaixo do cartão, saiu em 19/12/2026 ("tira esse", `DECISOES.md` parte 95): a página continua ligada pelo "Como conferimos" do topo, pelo pé, pelo "O que o Acervo não faz" e pelo /sobre.
  1. **Números em cartões** (C09, C33): cada número num cartão `card`, contorno `linha`, raio 16, com um ícone à mão de 30 px (24 no celular) à esquerda do número e a legenda embaixo do número (até 19/12/2026 o ícone ficava sozinho em cima; `DECISOES.md` parte 100); cartão com menos de 200 px por dentro põe a legenda na largura toda, o número em Rubik 400 tabular, sem negrito, e o rótulo embaixo, em Inter (04/12/2026, parte 58: "Tira o negrito deles, vamos dar uma testada"; entrou como teste e ela juntou e publicou, no mesmo tamanho de antes). Só número que o próprio site conta (guias, passos, passos com a fonte lida, passos com prazo escrito em lei). Nada de "0 anúncios": a promessa é parceria sempre escrita (`DECISOES.md` parte 51).
  2. **Trecho de um guia com marcadores** (04/12/2026, `DECISOES.md` partes 50, 54, 56 e 58): um passo de um guia de verdade, como ele está na página dele, nunca uma tela que pareça do app. Título do guia com link, a linha "Fonte oficial em cada passo" com a data da conferência, o título da primeira seção e o primeiro passo, com o selo, o texto e a fonte lida com a data. Mesmo componente do passo do guia (`Passo.astro`), com os dados do guia lidos no build, então o trecho nunca fica diferente da página; os marcadores só aparecem quando o início pede, e as páginas de guia não mudam. As 4 partes que provam a confiança ganham contorno 1,5 px `no` (afastado 3 px, raio 6) e o marcador numerado de 26 px logo ao lado, no fluxo do texto, sem cobrir nada: 1, "Fonte oficial em cada passo" com a data; 2, o selo do prazo; 3, a norma lida com o link; 4, "consultada em". Abaixo de 1000 px, sem fio, o alvo mantém o marcador de 26 px, que é o que liga à nota, e as 4 notas ficam numa fileira embaixo do passo (2 colunas no tablet, 1 no celular). A partir de 1000 px (parte 56), as notas vão pra uma coluna à direita do passo, cada uma na altura exata do seu alvo, e um fio reto de 1 px em `no` sai da borda direita do contorno do alvo (do meio do traço, sem fresta) até o marcador da nota: no computador ela não via que o 2 de cima era o 2 de baixo, e ligação por linha agrupa mais forte que número igual. Com o fio, o alvo fica só com o contorno, sem o marcador de 26 px ao lado, e o número fica só na nota ("A linha já ficou bem didático", parte 58). Nota que não cabe na altura do alvo desce e o fio faz cotovelo em ângulo reto; o cotovelo do alvo mais baixo fica mais à esquerda, então nenhum fio cruza outro. O passo do trecho fica numa coluna só e a data ganha linha própria, pra cada alvo terminar a sua linha e o fio sair pela direita sem passar por cima de texto. Passar o mouse numa nota ou num alvo acende o fio dos dois; sem script, as notas ficam empilhadas na coluna. Cada nota tem o marcador de 30 px e uma frase que descreve o campo, nunca a data ou a norma de hoje, pra seguir certa depois da conferência da semana. Guia escolhido: o mais aberto no Search Console (o do cartão do SUS, de 29/11 a 02/12/2026); se ele não tiver passo com prazo, o trecho prova a fonte e a data, não o prazo. O que saiu daqui foi o documento fictício (E01, E02, a certidão do guia do bebê), não as notas: ele fica como ideia dela pro /app (`DECISOES.md`, decisões abertas); no /app, nada muda por ora. A animação do trecho (o fio se desenha e o marcador pousa) está na seção 9. **Respiro em volta do exemplo** (04/12/2026, parte 61, "mais respiro"): 80 px da nota dos números até a abertura do exemplo e 96 px do fim do exemplo até "A lei, não o achismo" (56 e 64 px no celular). Antes eram 40 e 48 px (28 e 40 no celular).
  3. **Compromissos** (C24, C35, E16): um cartão com 2 ou 3 promessas, cada uma com um desenho pequeno à mão ao lado (seção 8), o título no jeito "X, não Y" ("A lei, não o achismo") e uma frase. Número de verdade numa promessa fica no tamanho do texto, em `no`, como parte da frase ("297 páginas oficiais abertas toda semana.", sem dia da semana, parte 56), nunca em destaque grande: ela achou o 297 grande demais (04/12/2026, `DECISOES.md` parte 55). As promessas numa grade só: desenho, texto e link nas mesmas colunas, a do link na largura do maior link, os botões um embaixo do outro e o texto de todas quebrando no mesmo ponto. A partir de 900 px, uma frase por linha, a coluna do texto na largura da frase mais longa e um vão maior antes dos botões, igual nas 3: é a exceção dela à regra do texto até a borda, só aqui (parte 56). A frase longa da parceria quebra depois de "no fim," ("Se um guia indicar um serviço, ele aparece no fim," e na linha de baixo "marcado como parceria."), pra dar respiro antes do botão: a coluna do texto fica na largura da frase mais longa que sobra ("Se alguma mudou, o guia é revisto e ganha data nova.") e o vão até os botões cresce igual nas 3 (parte 58). No celular a quebra cai onde couber, e até 1119 px o botão desce pra baixo do texto, igual nas 3. O link pra prova (a norma, Como conferimos) é o botão secundário pequeno: `no-claro`, texto `no-escuro`, 36 px, com a seta à mão no lugar do visto ("um botãozinho mais agradável"); nenhum vira principal.

## 8. Ilustração e imagem

**Traço seco à mão em todo o produto** (site e app): desenho de cada guia, ícones, telas sem conteúdo, primeira abertura e erro. Técnica dos guias da Cafuaçu, em `site/src/components/Filtros.astro`: `seco` (traço 8,5, deslocamento 4,5, grão 0,55) e `seco-fino` (traço 5, deslocamento 3, grão 0,48) numa grade de 400; ícones com o filtro `ico` (deslocamento 1,3 numa grade de 24). Desde 05/12/2026 (parte 69), mais um, sem grão: `seco-pequeno` (deslocamento 3,5), do desenho de 400 encolhido. O ícone de tema dos cartões de guia usa o `seco-fino`, o mesmo do marcador numerado (parte 70).

**Regra (correção dela de 05/12/2026, parte 70): ícone que acompanha um título fica à esquerda dele, alinhado pelo topo, nunca em cima; e todo ícone, de qualquer tamanho, leva o traço à mão do site, com tremida e grão, nunca linha limpa.** Se o título passar da coluna no celular, sai respiro do cartão antes de encolher o ícone ou partir a palavra.

**Um nó por desenho, sempre:** azul na maioria; verde quando o desenho é de documento conferido; âmbar em evento. Objeto do dia a dia (flor, sapatinho, casa, calendário, documento, celular, alianças), **nunca gente, nunca mascote, nunca foto de banco.** Fundo do desenho conforme a dose por momento (seção 2).

**Onde o traço entra nas telas (30/11/2026, regra da mistura "Cartões com Traço"): cartão onde tem dado, traço à mão onde a tela está vazia ou onde a pessoa chega.** Entra desenho grande na primeira entrada, nas telas vazias, na busca sem resultado e no início do site. Entra desenho pequeno na grade do +, no cartão do topo de Ajustes, no cartão de documento e nos momentos do site. Central, guia e Documentos com dado mostram cartão, sem desenho grande.

**Desenho de 400 encolhido (até 96 px):** o traço fica mais grosso (cerca de 1,7 px na tela) e sai o grão; fica só a tremida (deslocamento 3,5, sem `feComposite` de grão). Com o grão, o traço fino do desenho grande some nesse tamanho. **Ícone desenhado pra tamanho pequeno é outra coisa e leva o grão** (parte 70): traço de cerca de 2,5 px na tela e o `seco-fino`. Só com a tremida leve, sem grão, ele lia como linha limpa.

**Nó do desenho em tamanho de ícone (até 36 px, app, 17/12/2026):** o nó cresce 2,2 vezes, como no mock da direção 2 da Central (`DECISOES.md` parte 85). No raio original ele fica com cerca de 1 px na tela e o ponto azul some. Vale pros nós da linha do tempo da Central, os desenhos da aba Acervo e o ícone da aba.

**Ícone de tema dos cartões de guia** (05/12/2026, `site/src/data/icones.ts`, `DECISOES.md` parte 69): 18 objetos, um por tema, para os 62 guias. Cada guia tem o campo `tema`, e guia sem tema quebra o build. Grade de 48, traço 2,7 e 1,9 em `tinta` (2,1 e 1,45 até a parte 70), filtro `seco-fino`, com a tremida e o grão do marcador numerado, e um nó de raio 2 a 2,7: azul na maioria, verde em Documentos (documento conferido) e âmbar em Golpe e em Acidente (evento). Nenhum repete um dos 7 desenhos de categoria: mamadeira, ursinho, alianças, moedas, martelo de juiz, vela, chave, boleto, carteira de trabalho, cofrinho, cadeira de balanço, calculadora, identidade com digital, celular com alerta, estetoscópio, volante, triângulo de sinalização e sacola.

**Cadeado da página do app** (06/12/2026, `DECISOES.md` parte 75): `cadeadoSvg` em `site/src/data/icones.ts`, na grade de 48 dos ícones de tema, traço 2,7 e 1,9 em `tinta`, filtro `seco-fino` e o nó azul no buraco da chave. Fica fora de `icones` pra não virar tema de guia, à esquerda do título "Tudo fica no seu celular.".
**Desenho de 400 encolhido** (cabeçalho do grupo em Todos os guias, 48 px; no celular também o topo da categoria e as promessas do início, desde 21/12/2026): `Desenho` com `pequeno` leva o traço de 8,5 a 15 e os outros a 1,8 vez (o fino de 5 vai a 9), uns 1,8 px e 1,1 px na tela, e troca `seco` e `seco-fino` pelo `seco-pequeno`.

## 9. Movimento

**Vale pro site** (04/12/2026, `DECISOES.md` parte 59). O app ainda não tem regra de movimento.

**A assinatura: a linha reta se desenha e o ponto azul pousa.** É o gesto do mídia kit (o ponto azul cai no lugar e a espinha se desenha com a rolagem, `DECISOES.md` parte 16) e o único gesto de entrada da marca: um traço que se desenha e um nó ou marcador que pousa no fim.

**Regras:**
1. **Por página, só o topo e um bloco-chave animam.** Troca a regra antiga "GSAP só no topo" (`DECISOES.md` parte 47, item 6; a flor como única animação do topo vem da parte 32) pelo pedido dela na parte 59.
2. **O texto nasce no lugar.** Não some, não sobe e não sai de desfoque: está sempre na página, pra quem não rola, pra robô e pra leitor de tela. Só o enfeite espera a vez (fio, eixo, ponto e marcador, que são `aria-hidden`).
3. **Toca uma vez** e não repete quando a rolagem volta. Se a tela muda no meio (fonte que chegou, janela que mudou de tamanho), a animação termina na hora, sem fio pela metade.
4. **Menos movimento:** com `prefers-reduced-motion: reduce`, o GSAP nem começa. A flor, os fios, os marcadores, o eixo e os pontos já aparecem prontos.
5. **Animação com GSAP, nunca CSS puro:** entrada, desenho e rolagem. O CSS fica só na transição curta de passar o mouse e de abrir e fechar (cor, seta que anda, seta que gira), de 0,15 a 0,2 s.

**Onde anima hoje** (main `cb39f91`, `site/src/pages/index.astro` e `site/src/scripts/guia.ts`; o /app desde a main `053a937`, `site/src/pages/app.astro`, `DECISOES.md` parte 64, item 7):

| Onde | O que se mexe | Duração | Intervalo | Curva | Quando |
|---|---|---|---|---|---|
| Início, topo | a flor se desenha traço por traço (`strokeDashoffset`) | 1,1 s por traço | 0,18 s | `power2.inOut` | ao abrir a página |
| Início, topo | os nós da flor pousam (`scale` de 0 pra 1) | 0,6 s | todos juntos, 0,35 s antes do último traço acabar | `back.out(2.6)` | depois dos traços |
| Início, "Por que confiar", a partir de 1000 px | cada fio se desenha do alvo até a nota | 0,8 s | 0,24 s | `power2.inOut` | uma vez, quando o bloco chega a 60% da altura da tela |
| Início, "Por que confiar", a partir de 1000 px | o marcador da nota pousa (`y` de -10 pra 0, `scale` de 0,6 pra 1, opacidade de 0 pra 1) | 0,5 s | 0,62 s depois que o fio dele começa | `back.out(2.6)` | junto com o fio |
| Início, "Por que confiar", abaixo de 1000 px | sem fio: os números pousam no passo e depois nas notas, com o mesmo pouso | 0,5 s | 0,12 s; as notas começam 0,25 s antes do último do passo acabar | `back.out(2.6)` | uma vez, quando o bloco chega a 60% da altura da tela |
| Guia, linha do tempo, de 641 px pra cima | o traço de cada fileira se desenha num traço só | 0,8 s | a fileira de baixo começa quando a de cima acaba | `power2.inOut` | uma vez, quando o trilho chega a 60% da altura da tela |
| Guia, linha do tempo, de 641 px pra cima | cada ponto pousa (`y` de -10 pra 0, `scale` de 0,6 pra 1, opacidade de 0 pra 1), o mesmo pouso do início | 0,5 s | quando o traço chega nele, pela conta inversa da curva; o primeiro, junto com o começo do traço | `back.out(2.6)` | junto com o traço |
| /app, topo, Central do celular | as 2 linhas entre os dias se desenham da esquerda pra direita | 0,8 s | 0,18 s | `power2.inOut` | ao abrir a página, depois de 0,2 s |
| /app, topo, Central do celular | o + azul pousa (`y` de -10 pra 0, `scale` de 0,6 pra 1, opacidade de 0 pra 1) | 0,5 s | 0,35 s antes da última linha acabar | `back.out(2.6)` | depois das linhas |
| /app, topo, de 1000 px pra cima | um fio reto de 1 px `no` sai do celular até cada um dos 3 avisos (`--g` de 0 pra 1) | 0,6 s | 0,24 s | `power2.inOut` | 0,2 s antes de o + acabar de pousar (parte 75) |
| /app, topo, de 1000 px pra cima | o nó no fim de cada fio pousa (`y` de -10 pra 0, `scale` de 0,6 pra 1, opacidade de 0 pra 1) | 0,5 s | 0,45 s depois que o fio dele começa | `back.out(2.6)` | junto com o fio; abaixo de 1000 px não há fio nem nó |
| /app, "Como funciona", de 900 px pra cima | a linha reta do centro do 1 ao centro do 3 se desenha | 1,2 s | | `power2.inOut` | uma vez, quando a lista chega a 60% da altura da tela |
| /app, "Como funciona", de 900 px pra cima | cada marcador pousa quando a linha chega nele (pela conta inversa da curva: 0, 0,6 e 1,2 s) | 0,5 s | | `back.out(2.6)` | junto com a linha |
| /app, "Como funciona", abaixo de 900 px | o 1 pousa; cada trecho vertical se desenha de cima pra baixo e o marcador de baixo pousa quando o trecho chega nele | 0,8 s por trecho | um trecho depois do outro | `power2.inOut` e `back.out(2.6)` | uma vez, quando a lista chega a 60% da altura da tela |
| Tenho direito?, as 6 perguntas | a linha reta anda até a pergunta da vez (`scaleX` de n/6) e o ponto azul vai junto, pousando no fim (`scale` de 0,6 pra 1) | 0,5 s a linha; 0,45 s o pouso | o pouso começa 0,4 s depois | `power2.inOut` e `back.out(2.6)` | a cada pergunta; com menos movimento, já no lugar (`DECISOES.md` parte 103) |

**Gatilho:** `IntersectionObserver` (margem de baixo de -40%), um só por bloco (o "Por que confiar" no início, o trilho no guia, a lista do "Como funciona" no /app), sem ScrollTrigger. No guia ele saiu em 04/12/2026 e o script caiu de 47,5 KB pra 6,1 KB, sem gzip (partes 59 e 62).

**Guia: a assinatura na linha do tempo** (no ar desde 04/12/2026, lavinialencar/acervo#74, `DECISOES.md` parte 62; escolha dela, "Troca pela assinatura"). Troca os cartões que subiam 18 px com o texto saindo de um desfoque de 3 px (Descartado).

1. **Cartões e texto nascem no lugar.** O desenho do cartão não muda.
2. **De 641 px pra cima:** um traço de 1 px `no`, nítido, em cima de cada fileira de cartões, do primeiro ponto até o centro do último ponto da fileira (até 04/12/2026 ia até a borda direita do último cartão e passava do ponto; `DECISOES.md` parte 66), e um ponto de 12 px `no` cheio em cima do tempo de cada cartão (no começo do número no computador, no centro do bloco do tempo em 2 colunas). Todos azuis: o selo já diz o tipo do prazo. Fileira de um cartão só (o que sobra sozinho em 2 colunas) fica só com o ponto, que pousa quando a fileira de cima acaba. Do ponto ao cartão são 14 px, e o vão entre fileiras cresce 26 px pra caber o eixo. O eixo é `aria-hidden` e não vira item da lista.
3. **No celular, sem eixo.** Com os cartões 24 px mais estreitos, 158 textos de cartão ganhavam uma linha a 360 e 390 px nos 46 guias com linha do tempo (teste de 04/12/2026). Nenhuma palavra ficou sozinha e nada estourou, mas a quebra piorou, então o celular fica sem eixo e com os cartões parados.
4. **O eixo mora no CSS, o JS só esconde.** A posição sai do CSS (`top` e `left`, nunca `transform`, que é do GSAP), então acompanha a calculadora de data, a fonte e a largura sem medir nada. Aparece pronto sem JS, na impressão (mesmo antes de rolar até os prazos), com menos movimento, com o guia aberto já abaixo do trilho e quando o trilho entra pela parte de cima da tela. Se a altura ou a largura muda no meio (data digitada, tela girada), a animação termina na hora.
5. **Volta uma linha com pontos em cima dos cartões**, parecida com a linha do tempo horizontal com nós que ela trocou pelos cartões em 30/11/2026 (seções 0 e 7, "Prazo no guia do site"). A diferença: os cartões continuam sendo o conteúdo e o eixo não leva texto.

**Curvas da casa:** `power2.inOut` pro traço que se desenha e `back.out(2.6)` pro ponto que pousa. A home é a referência das outras páginas (parte 59): animação nova parte destas duas.

## 10. Aplicações

| Peça | Assinatura | Fundo |
|---|---|---|
| Ícone do app (lojas) | "a." sem o bloco desenhado (a máscara é o bloco) | `papel` |
| Favicon e tamanhos até 32 px | "a." no bloco, contorno grosso; no tema escuro do navegador (19/12/2026, parte 95) contorno e letra em `fosco` e o ponto em `#8C9AEC`. Como imagem numa página, `simbolo.svg`, que não muda com o tema. Site e app servem os mesmos arquivos, travados por teste (parte 101) | `papel` (no escuro, a aba do navegador) |
| Cabeçalho do site | símbolo de 30 px e "acervo" | `papel` |
| Tela do app | sem símbolo solto; o + é a marca em ação | `papel` |
| Central do app (30/11/2026) | resumo do próximo prazo na cor da identidade (`#C8D2EA`); dias com o número grande, em grupos | `papel` |
| Guia no app (30/11/2026) | um cartão por passo, prazo em número grande, progresso no topo | `papel` |
| Documentos (30/11/2026) | cartões de cor cheia pela família, empilhados como carteira | `papel` |
| Telas vazias, busca sem resultado e primeira entrada do app (30/11/2026) | desenho grande, título em Rubik, uma frase e um botão secundário | `papel` |
| Guia do site (30/11/2026) | cada prazo num cartão com o tempo em número grande, na ordem do tempo | `papel`; cartões em `card` |
| Início do site (30/11/2026) | título à esquerda, desenho grande à direita, busca e momentos com desenho pequeno; sem as 3 guias em abas do topo antigo, que não estão na tela aprovada (M6) | `papel`; quadro do desenho em `fosco` |
| Imagem de compartilhar (1200 por 630) | símbolo e nome no topo, título em Rubik, linha do tempo reta, desenho; sem faixa azul (o azul fica no nó) | `papel` |
| Mídia kit | página de marca com a linha do tempo como espinha (estrutura escolhida por ela entre três, travada; um tema só, claro, de propósito) | `papel` |

**Mídia kit final:** https://claude.ai/artifact/PgFnRasvxXu5iL1miBSQXo (registrado também em `DECISOES.md`, 29/11/2026, parte 16).

## 11. Voz

**Calmo e preciso.** O cuidado aparece na ordem e na fonte. **A fonte manda:** quem dita o prazo é a lei; o Acervo só reúne, com o link de cada uma.

| Regra | Assim | Assim não |
|---|---|---|
| A fonte manda | Pedir a pensão: até 90 dias depois da morte (Lei 8.213, art. 74). | Você tem 90 dias pra pedir a pensão. |
| Palavra direta | O que fazer quando alguém da família morre | Orientações em caso de falecimento |
| Sem pêsames | Os primeiros meses depois de uma morte têm poucos prazos que importam. | Sentimos muito pela sua perda. |
| Sem parabéns | Nas primeiras semanas do bebê, só dois prazos têm data na lei. | Parabéns pelo bebê! Que alegria! |
| Prazo sem alarme | Abrir o inventário: até 2 meses depois da morte (CPC, art. 611). | URGENTE: não perca o prazo do inventário! |
| Jargão explicado | Inventário, o processo que lista e divide os bens de quem morreu. | Proceda à abertura do inventário. |

Mais: frase curta; nunca "você deveria"; caixa alta só em rótulo; sem travessão, sem ponto médio, aspas retas; todo texto público passa pelo `humanizer-pt-br`.

**O Acervo nunca usa:** botão ou pílula preta; gradiente, brilho ou vidro; personagem ou mascote; foto de banco; cara de governo (brasão, verde e amarelo, azul do gov.br: golpe imita o gov.br, e a confiança vem da fonte citada); papel, carimbo ou pasta como tema; pressão pra baixar o app; humor.


**Palavra pro conjunto de dados e aparelhos da pessoa: "seu Acervo"** (29/11/2026). Nunca "casa" em texto que o usuário lê: ela leu "casa" como endereço ("e se a pessoa usar em outro endereço?"). Ex.: "todos os aparelhos do seu Acervo", "abrir o seu Acervo neste aparelho". No código e na documentação interna, "casa" (household) continua como nome técnico.
## 12. Pendências e descartado

**Pendências (aplicar a V2 no código):**
- [x] Símbolo de produção com o "a" em curva tirado da Rubik 600 (`site/src/lib/marca.ts`, gerado por `site/scripts/gerar-marca.mjs`): símbolo, versão pequena, assinatura, ícone do app e da Play, adaptativo do Android, favicon, `apple-touch-icon`, `icone-512` e a peça da loja (também a imagem padrão de compartilhar).
- [ ] Os 5 prints de loja: precisam das telas novas rodando no aparelho.
- [x] Site: Rubik 600 nos títulos (`@fontsource/rubik`); nome "acervo" em minúscula no cabeçalho.
- [x] Site: botões com contorno azul; os blocos azuis cheios (chamada do app no guia, na inicial e na página do app) viraram `fosco` com texto em tinta.
- [x] Site: selo e nó de "prazo da lei" em tinta com contorno, sem o vermelho `#B3261E`.
- [x] Site: linha do tempo com o tempo numa linha própria acima, linha reta de 2 px pelo centro dos nós; botão "Ir direto aos prazos"; frase da fonte oficial; fundo do desenho `no-claro` nos guias de coisa boa (`site/src/data/momento.ts`).
- [x] Imagem de compartilhar (`site/src/lib/og.ts`): título em Rubik, símbolo novo, nó da lei em tinta, sem faixa azul; o marco "logo" do guia de morte virou "Primeiros dias".
- [x] Site: sem ponto médio no texto (fonte do passo, tabela de prazos, versão em Markdown) nem no título da aba. O título é "Assunto | Acervo" quando cabe em 60 caracteres; se passar, fica só o assunto, e a marca segue no `og:site_name` e no `WebSite` do dado estruturado. Hífen com espaços também não entra. A trava `site/scripts/conferir.mjs` quebra o build se aparecer ponto médio ou título acima de 60.
- [x] Categoria "Perda e luto" virou "Morte e luto" só no nome; o endereço `/categoria/perda-e-luto` ficou igual.
- [x] Linha reta e sem tremida na interface do site (feito na leva 6, `DECISOES.md` parte 13).
- [x] App: código da V2 no PR lavinialencar/acervo#2 (`DECISOES.md` parte 20): Rubik 600 nos títulos, + em `no` sem sombra, card "Guias por evento" e botões com contorno, selo e ponto da lei em tinta, cards da Central só com a fonte, legenda "Prazo da lei" e "Recomendação" acima da linha do tempo, ponto médio fora; ícones à mão na barra de abas e no +.
- [x] App: desenhos à mão no guia e nas telas vazias (01/12/2026: telas vazias, primeira entrada, busca sem resultado, grade do + e Ajustes com os desenhos do site; o guia com dado mostra cartão, sem desenho grande, pela regra da seção 8).
- [ ] App: o título do guia "Faleceu um familiar" ainda usa "faleceu" (texto de guia, decisão dela).
- [ ] App: a 4ª aba segue "Ajustes" (decisão de 24/11/2026).

**Pendências (aplicar a camada de telas de 30/11/2026, prancha https://claude.ai/artifact/8Wa8QPo6HYmLHJ4265AsMf):**
- [x] App, Central (M1): resumo do próximo prazo, dias com número grande, grupos e o subtítulo "N coisas pra resolver, N prazos já passaram" (01/12/2026: `app/src/screens/CentralScreen.tsx`, conta em `app/src/logic/central.ts`; data por extenso acima do título "Central", como na tela final; ano junto do mês quando o dia é de outro ano).
- [x] App, guia (M2): um cartão por passo, prazo em número grande, progresso e dia do evento no topo (01/12/2026: `GuiaDetalheScreen.tsx`, conta em `app/src/logic/guiaCartoes.ts`; "feito" pela decisão B do coordenador, em `app/src/logic/passoFeito.ts`; cada cartão abre e fecha o texto da lei; passo sem prazo mostra "sem prazo" no bloco; o de prazo da lei sem data, "sem data").
- [x] App, Documentos (M3): cartões por família em cor sólida clara, empilhados, em ordem do que vence, com busca (01/12/2026: `app/src/screens/DocumentosScreen.tsx`, família em `app/src/logic/familiaDocumento.ts`, cores em `corFamiliaDocumento`).
- [x] App, telas vazias e primeira entrada (M4, M5): desenho grande, frase e botão de contorno (01/12/2026: `app/src/components/TelaVazia.tsx` na Central e em Documentos, `OnboardingScreen.tsx`; busca sem resultado com a lupa e o guia mais perto em `GuiasScreen.tsx`; desenhos do site com a tremida dentro do traço, gerados por `app/scripts/gerar-desenhos.mjs`).
- [x] App e site: trocar o azul pelos tokens novos (`#4051B5`, `#2D3980`, `#ECEEF8`); o site gera de novo símbolo, ícones e imagem de compartilhar pelo `site/src/lib/marca.ts`. Site e ícone do app no PR do site de 01/12/2026; tokens do app em `app/src/theme/tokens.ts`, no mesmo dia.
- [x] App, base (X1 a X4): folha do + com a grade, data em três campos com atalhos, Ajustes que explicam, busca que acha palavra solta e sem acento (01/12/2026: `OQueAconteceuScreen.tsx`, `MarcarEventoScreen.tsx` com a prévia dos prazos, `AjustesScreen.tsx` com a data da última cópia; a busca desde o PR #27, com a tela sem resultado no PR das telas vazias). Na grade, multa e golpe, que não têm prazo com data, abrem o guia ("Ver o guia") em vez de "Marcar".
- [x] App: aba ativa com pílula `no-claro`, coração com linha de batimento na aba Ficha, barra visível nas telas de dentro (cada aba com a própria pilha, `app/src/navigation/index.tsx`), respiro de 96 px embaixo da lista (já eram 104).
- [ ] Site, início (M6): título, desenho grande, busca e momentos com desenho pequeno.
- [ ] Site, guia (M7): prazos em cartões com o tempo em número grande no lugar da linha do tempo horizontal.
- [ ] Site: a mesma busca da base (X4) no painel de busca.
- [x] Onde entram os atalhos "Guias por evento" e "Documentos" na Central nova: logo abaixo do título, como na V2 (tela final aprovada em 01/12/2026, escolha padrão confirmada pela sessão de identidade).

**Pendências (aplicar os botões e o "Por que confiar" de 04/12/2026):**
- [ ] Site: botões sem contorno (`.botao` em `site/src/styles/global.css`): secundário em quase tudo; principal cheio só em "Ver os guias" no início e no baixar da página do app.
- [x] Site, início: o "Por que confiar" nas quatro partes da seção 7 (lavinialencar/acervo#59, #61 e #63, no ar em 04/12/2026).
- [ ] App: os botões de contorno viram secundário (`app/src/theme/tokens.ts`; telas vazias, primeira entrada, grade do +, busca sem resultado); o + segue o único cheio. O de Ajustes já virou em 17/12/2026 (parte 86).

**Pendências (movimento, seção 9):**
- [x] Site: as setas que giram ao abrir (menu do topo, `site/src/components/Topo.astro`; sumário do guia, `.sum-guias` e `.sum-bt` em `site/src/styles/guia.css`) param com menos movimento: a trava `prefers-reduced-motion` entrou no lavinialencar/acervo#72 (04/12/2026).
- [x] Site, guia: a assinatura no lugar dos cartões que sobem (seção 9, lavinialencar/acervo#74, no ar em 04/12/2026, `DECISOES.md` parte 62).

**Descartado:**
- **Carimbo e protocolo, fichário e aba, régua e linha do tempo** (19/11/2026): metáfora de papel físico dominando a peça; "não parece identidade de aplicativo".
- **Grafo de 5 nós como símbolo** (Direção D, 19/11/2026), em três versões testadas em 29/11: geométrico; linhas à mão com 4 cores; linhas à mão com um nó azul só. Motivo: a autora quis algo mais humano, e a pesquisa mostrou que grafo de nós é o desenho padrão de "rede" (Neo4j, Cardano, marcas de IA e blockchain).
- **Archivo Expanded 800 no título** (29/11): "cara de IA".
- **Inter Display, Fraunces, Newsreader, Young Serif e Bricolage Grotesque** no título (29/11): nenhuma pegou.
- **Sete símbolos desenhados com tremida** (29/11): laço, ponto sublinhado, data circulada, fio do tempo, grafo leve, visto, caixa aberta.
- **Terceira rodada não escolhida** (29/11): A de um traço, A com o nó no lugar da barra, "acerv" com o o virando o nó, estante, A de um traço no bloco azul.
- **Linha do tempo e conectores tremidos à mão** (29/11): "corta isso, todas as linhas têm que ser reta normal".
- **Botão azul cheio dentro do app** (29/11): pesado demais; virou contorno, só o + segue cheio. Em 04/12/2026 o contorno virou o secundário sem contorno; no app, o + segue o único cheio.
- **Botão de contorno** (29/11 a 04/12/2026): virou o secundário sem contorno, pelas escolhas C28 e C30.
- **Exemplo anotado no cartão do passo, com 4 notas ao lado** (03/12/2026): "TERRIVEL". O que voltou em 04/12/2026 é outro desenho: marcador preso na parte e as notas numa fileira embaixo do passo; no computador as notas ficam ao lado, mas cada uma ligada ao seu alvo por um fio reto, a "linha reta até a nota" das escolhas E01 e E02 (seção 7, "Por que confiar"). Os diagramas de componente de site (anatomia) também ficaram de fora.
- **GSAP só no topo** (01/12 a 04/12/2026, partes 32 e 47): a home só se movia na flor. Em 04/12/2026 ela pediu "todas as animações que era pra estar", e o "Por que confiar" virou o bloco-chave animado da home (parte 59, seção 9).
- **Cartões do guia que sobem e saem do desfoque ao aparecer** (01/12 a 04/12/2026): batiam com a regra dela de 30/11/2026, "nada de bloco que encaixa ao aparecer". Em 04/12/2026 ela escolheu "Troca pela assinatura" (seção 9, no ar desde lavinialencar/acervo#74).
- **Ícone em cima do título no cartão de guia** (05/12/2026, jeito 20, parte 69): escolha do coordenador pela medida, porque a prancha não marcava recomendado. Ela corrigiu no mesmo dia: "esse icons e pra ficar ao lado esquerdo do titulo" (parte 70).
- **Ícone de tema só com tremida leve, sem grão** (`seco-icone`, 05/12/2026, parte 69): lia como linha limpa. Ela pediu "no estilo de desenhado a mao igual todo o site" (parte 70).
- **Vermelho no prazo da lei** (29/11): é cor de alarme.
- **Ponto médio como separador** (29/11): lido como cara de IA.
- **Botão flutuante preto** (V1): vetado pela regra de botão sem preto (24/11).
- **Direção C, Tinta** (30/11/2026): fundo escuro na entrada, na câmera do documento e na linha do tempo, desenho branco, azul claro novo `#8B96FF` e botão de contorno branco. Não escolhida.
- **Cartões de cor cheia na home do site** (B6, 30/11/2026): a home ficou com o traço, porque é onde a pessoa chega.
- **Central com a semana numa faixa e guia com desenho em cada passo** (A1 e A2, 30/11/2026): no lugar entraram os cartões do B.
- **Gente no desenho e serifa no título** (30/11/2026): dois destaques dela (48 e 58) desenham gente e cinco (01, 33, 58, 59, 61) usam serifa; ela não abriu as regras, então seguem "nunca gente" e Rubik.
