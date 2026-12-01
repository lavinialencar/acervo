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

## 1. Direção

**O traço é a vida, o nó é o Acervo.** O desenho à mão mostra a vida do jeito que ela chega (o vaso de flor, o sapatinho, o calendário). A linha reta e o ponto azul mostram o Acervo pondo cada coisa no lugar. É a frase que resolve qualquer dúvida de peça nova.

**Pra quem.** A pessoa chega **no susto**, pela busca, no dia em que alguém morreu, o bebê nasceu ou ela caiu num golpe (site de guias). Fica **na rotina**, com os prazos guardados no celular por meses (app). A marca acalma primeiro e organiza depois.

**Personalidade: calmo e preciso.** O cuidado aparece na ordem e na fonte, nunca em emoção declarada. No luto a marca fica mais contida; no bebê pode ter um pouco mais de cor (seção 2, "dose por momento"). Base da pesquisa (`docs/pesquisa/identidade-v2.md`): o GOV.UK escreve no guia de marca que assunto sensível pede estilo mais contido e assunto bom pode ser mais claro e mais ousado, com a mesma fonte e o mesmo ponto.

**Duas camadas, uma ponte.** Interface, texto, número, data e toda linha são limpos e retos. O traço à mão mora no desenho e nos ícones. A ponte é o nó: o ponto do símbolo, o ponto do card, o ponto da linha do tempo e o nó colorido de cada desenho são a mesma peça.

**De onde veio.** Referências escolhidas pela autora em 29/11/2026, num painel de marcas reais: símbolos do Arc, Airbnb, Notion, Medium, Cora e Internet Archive (letra de um traço, letra no bloco, nome em minúscula, o acervo como lugar); títulos em Inter leve, Rubik e Work Sans (sem serifa simples, peso médio). Antes delas: Evernote, Arc Browser e Linear (19/11).

## 2. Cor

| Token | Hex | Papel |
|---|---|---|
| **`tinta`** | `#15171C` | texto, linha, contorno do símbolo, prazo da lei |
| **`papel`** | `#FFFFFF` | fundo, sempre |
| **`no`** (marca) | `#3A4DE8` | ponto do símbolo, contorno de botão, ícone ativo, o botão + |
| `no-escuro` | `#2433B8` | hover, texto sobre `no-claro` |
| `no-claro` | `#E9ECFD` | fundo do desenho em guia de coisa boa, hover de botão |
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
1. **Uma cor de assinatura, em pouca dose.** O azul aparece no ponto do símbolo, no + e no contorno das ações. Nunca pinta card ou fundo inteiro.
2. **Verde e âmbar dizem o tipo do passo** e nunca viram botão.
3. **Dose por momento.** A única variável é o fundo do desenho: `fosco` por padrão, `no-claro` nos guias de coisa boa (bebê, casamento, união estável, gestante, diploma, marca registrada). Fonte, nó e traço nunca mudam.
4. **Selo de prazo:** lei em `tinta` sobre `fosco` com contorno `tinta`; regulamento em `ambar-texto` sobre `ambar-claro`; recomendação em `verde-texto` sobre `verde-claro`; sem prazo em `fraco` sobre `fosco`. Sem vermelho: prazo não é alarme.
5. **Nada preto em botão ou pílula** (regra dela de 24/11/2026). Preto só em texto, linha e contorno.

**Contraste (WCAG 2.1, conferido em 29/11/2026).**

| Combinação | Razão | Uso |
|---|---|---|
| `tinta` sobre `papel` | 17,9:1 | texto |
| `no` sobre `papel` | 6,2:1 | texto e contorno; branco sobre `no` também 6,2:1 |
| `no-escuro` sobre `papel` | 9,4:1 | texto |
| `no-escuro` sobre `no-claro` | 8,0:1 | texto |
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
| Título de topo (site, kit) | Rubik 600 | 40 a 76 px | `letter-spacing` -0,015 a -0,025em, `line-height` 1,02 a 1,08, `text-wrap: balance` |
| Título de guia no site | Rubik 600 | 34 a 56 px | mesmo |
| Título de tela no app | Rubik 600 | 26 a 28 px | mesmo |
| Nome "acervo" | Rubik 600 | conforme o símbolo | minúscula, `tinta` |
| Corpo | Inter 400 | 15 a 18 px | `line-height` 1,5 a 1,55, até 65 caracteres por linha |
| Número e data | Inter 600 | varia | `font-variant-numeric: tabular-nums` |
| Rótulo | Inter 700 | 11 px | caixa alta, `letter-spacing` 0,12em |

**Por que Rubik.** Os cantos levemente arredondados trazem o toque humano que a autora pediu sem virar letra desenhada, e ecoam os cantos do bloco do símbolo. **Fallback:** `'Inter', system-ui, sans-serif` no título; `system-ui, -apple-system, sans-serif` no corpo.

**Regras.** Texto, número e data nunca tremem. Nada de ponto médio (·) como separador: use espaço ou quebra de linha. Nada de travessão. Aspas retas. Título em frase normal (só a primeira palavra e nome próprio com maiúscula). O rótulo de categoria e data acima do título do guia ("Morte e luto", "Conferido em 29/11/2026") é dado, separado por espaço, e fica acima do título por decisão dela ao revisar as pranchas em 29/11/2026: "O rótulo tá aprovado, sim. Só cuidado com esse pontinho". É exceção consciente à regra geral de não pôr rótulo acima de título (o revisor da `impeccable` apontou; a decisão dela vale).

## 4. Marca

**O símbolo: "a." no bloco.** Um a minúsculo dentro de um bloco de cantos redondos; o ponto azul fecha a letra como um ponto final (o assunto foi posto em ordem). É o mesmo nó que marca cada passo no app e no site.

**Construção (grade de 400):**
- **Bloco:** retângulo de 320 em (40, 40), raio 80, contorno `tinta`. Espessura pelo tamanho de uso: 20 de 100 px pra cima, 26 de 40 a 99, 34 de 28 a 39, 42 abaixo de 28.
- **Letra:** "a" em Rubik 600, corpo 250, centro em x 186, linha de base em y 276, `tinta`.
- **Ponto:** círculo de raio 26 em (284, 250), `no`. Sempre o único azul do símbolo.
- **Ícone do app:** a máscara do ícone já é o bloco, então o ícone leva só a letra (corpo 300, centro x 180, base y 292) e o ponto (raio 31 em 296, 261), sobre `papel`.

**Nome e assinatura.** "acervo" em minúscula, Rubik 600, `tinta`. O símbolo vai à esquerda, com altura de cerca de 1,15 vez o corpo do nome. Área livre em volta: o raio do canto (um quinto do lado do bloco). Tamanho mínimo: 16 px.

**Pode:** sozinho como ícone e favicon; ao lado do nome, nessa ordem; sobre `papel` ou `fosco`; contorno mais grosso em tamanho pequeno.

**Não pode:** gradiente, sombra ou brilho; girar ou esticar; ponto em outra cor; outra letra dentro do bloco; preencher o bloco de preto; redigitar o nome em outra fonte.

**Uma nota sobre "letra escondida".** A autora recusou letra escondida dentro de um bicho no favicon pessoal (12/11/2026). Aqui é outra coisa: a letra é o símbolo, à vista, e foi ela que escolheu esse caminho pelas referências.

## 5. Espaçamento e grade

Escala de 4 px. Lateral de tela 24 px no app; no site, gutter de 16 px no mínimo (`max(16px, env(safe-area-inset-*))`) e conteúdo até 1.120 px. Mais espaço acima de um título do que abaixo. Seções do site e do kit com 72 a 96 px entre si.

## 6. Forma e profundidade

**Linha sempre reta e limpa** (regra fixa da autora, 29/11/2026: "todas as linhas têm que ser reta normal"). Vale pra linha do tempo, divisor, contorno e ligação. Nenhum filtro de tremida em interface; a trava do build do site já quebra se isso voltar.

**Sem gradiente, sem sombra.** Nem no +. Profundidade vem de contorno de 1 px `linha` e de fundo `card` ou `fosco`.

**Raios:** botão 12 px; selo 6 px; card 14 a 16 px; bloco grande (desenho, chamada pro app) 18 a 24 px; moldura de celular em apresentação 44 px.

## 7. Componentes

- **Botão padrão:** altura 48, raio 12, contorno 1,5 px `no`, fundo `papel`, texto `no` Inter 600 15 px. Hover: fundo `no-claro`, texto `no-escuro`. Foco: anel `no` de 2 px a 3 px de distância. Ícone opcional à direita (seta), desenhado à mão.
- **Botão +:** círculo de 58, `no` cheio, ícone + branco desenhado à mão, sem sombra. **Um por tela, e é o único botão cheio.**
- **Cards de atalho (Central):** "Guias por evento" com fundo `papel` e contorno `no` de 1,5; "Documentos" com fundo `card` e contorno `linha`. Até 29/11/2026 o segundo era "Ficha de emergência", que tem aba própria logo abaixo; Documentos não tinha outra entrada.
- **Card de prazo:** nó de 10 px à esquerda (cor do tipo), passo em Inter 600 15 px, **só a fonte** embaixo (ex.: "Lei 6.015, art. 50"), data em Inter 600 12 px tabular com o selo ao lado da data.
- **Selo de prazo:** os 4 tipos da seção 2, raio 6, Inter 700 11 a 12 px.
- **Linha do tempo:** o tempo ("24 horas", "Primeiros dias", "2 meses") numa linha própria **acima** da linha, em Inter 700 (20 px no site, 12 px no app); linha reta de 2 px `tinta`; nós de 18 px (lei em `tinta`, recomendação em `verde`); o passo e a fonte **embaixo**, com respiro. Legenda "Prazo da lei" e "Recomendação" no topo. No app a linha é vertical.
- **Fonte oficial:** ícone de visto em `verde` à mão e a frase "Quem dita o prazo é a lei ou o órgão. O Acervo só reúne, com o link de cada um."
- **Ir direto aos prazos:** botão padrão com seta pra baixo, no topo do guia.
- **Chamada pro app:** bloco `fosco` raio 20, desenho num quadro `papel`, título Inter 700 20 px, uma frase e um botão padrão. Nunca link solto de texto; oferece o app sem pressionar.
- **Barra de abas do app:** Central, Guias, Ficha, Sync; ícones à mão de 26 px; ativa em `no`, inativa com ícone e rótulo em `fraco`.

## 8. Ilustração e imagem

**Traço seco à mão em todo o produto** (site e app): desenho de cada guia, ícones, telas sem conteúdo, primeira abertura e erro. Técnica dos guias da Cafuaçu, em `site/src/components/Filtros.astro`: `seco` (traço 8,5, deslocamento 4,5, grão 0,55) e `seco-fino` (traço 5, deslocamento 3, grão 0,48) numa grade de 400; ícones com o filtro `ico` (deslocamento 1,3 numa grade de 24).

**Um nó por desenho, sempre:** azul na maioria; verde quando o desenho é de documento conferido; âmbar em evento. Objeto do dia a dia (flor, sapatinho, casa, calendário, documento, celular, alianças), **nunca gente, nunca mascote, nunca foto de banco.** Fundo do desenho conforme a dose por momento (seção 2).

## 9. Aplicações

| Peça | Assinatura | Fundo |
|---|---|---|
| Ícone do app (lojas) | "a." sem o bloco desenhado (a máscara é o bloco) | `papel` |
| Favicon e tamanhos até 32 px | "a." no bloco, contorno grosso | `papel` |
| Cabeçalho do site | símbolo de 30 px e "acervo" | `papel` |
| Tela do app | sem símbolo solto; o + é a marca em ação | `papel` |
| Imagem de compartilhar (1200 por 630) | símbolo e nome no topo, título em Rubik, linha do tempo reta, desenho; sem faixa azul (o azul fica no nó) | `papel` |
| Início do site | símbolo no cabeçalho; topo com 3 guias reais em abas, cada um com a linha do tempo reta (horizontal a partir de 1.100 px, vertical abaixo), a fonte lida e um botão; momentos por categoria com até 4 guias no computador e abre e fecha no celular (contorno, sem círculo cheio); um passo de verdade anotado com linha reta e nó azul | `papel`; cartões em `fosco` |
| Mídia kit | página de marca com a linha do tempo como espinha (estrutura escolhida por ela entre três, travada; um tema só, claro, de propósito) | `papel` |

**Mídia kit final:** https://claude.ai/artifact/PgFnRasvxXu5iL1miBSQXo (registrado também em `DECISOES.md`, 29/11/2026, parte 16).

## 10. Voz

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
## 11. Pendências e descartado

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
- [ ] App: desenhos à mão no guia e nas telas vazias.
- [ ] App: o título do guia "Faleceu um familiar" ainda usa "faleceu" (texto de guia, decisão dela).
- [ ] App: a 4ª aba segue "Ajustes" (decisão de 24/11/2026).

**Descartado:**
- **Carimbo e protocolo, fichário e aba, régua e linha do tempo** (19/11/2026): metáfora de papel físico dominando a peça; "não parece identidade de aplicativo".
- **Grafo de 5 nós como símbolo** (Direção D, 19/11/2026), em três versões testadas em 29/11: geométrico; linhas à mão com 4 cores; linhas à mão com um nó azul só. Motivo: a autora quis algo mais humano, e a pesquisa mostrou que grafo de nós é o desenho padrão de "rede" (Neo4j, Cardano, marcas de IA e blockchain).
- **Archivo Expanded 800 no título** (29/11): "cara de IA".
- **Inter Display, Fraunces, Newsreader, Young Serif e Bricolage Grotesque** no título (29/11): nenhuma pegou.
- **Sete símbolos desenhados com tremida** (29/11): laço, ponto sublinhado, data circulada, fio do tempo, grafo leve, visto, caixa aberta.
- **Terceira rodada não escolhida** (29/11): A de um traço, A com o nó no lugar da barra, "acerv" com o o virando o nó, estante, A de um traço no bloco azul.
- **Linha do tempo e conectores tremidos à mão** (29/11): "corta isso, todas as linhas têm que ser reta normal".
- **Botão azul cheio dentro do app** (29/11): pesado demais; virou contorno, só o + segue cheio.
- **Vermelho no prazo da lei** (29/11): é cor de alarme.
- **Ponto médio como separador** (29/11): lido como cara de IA.
- **Botão flutuante preto** (V1): vetado pela regra de botão sem preto (24/11).
