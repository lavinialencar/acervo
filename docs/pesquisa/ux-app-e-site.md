# Pesquisa de UI, UX e usabilidade do app e do site (29 e 30/11/2026)

Pedido da autora: "um puta levantamento sobre o visual do app em si", com UI, UX e usabilidade, olhando os buscadores de design dela e as boas práticas. Este arquivo guarda a pesquisa inteira, pra não depender dos links dos painéis. Decisão que saiu dela: `DECISOES.md`, parte 31, e `DESIGN.md`, camada de telas.

## Como foi feito

1. **Telas de app reais:** páginas abertas do Mobbin (sem login) e capturas da App Store, num navegador sem janela, com rastreadores de terceiros bloqueados. Refero e 60fps.design pediam login ou mostravam pop-up.
2. **Páginas de site reais:** cada uma aberta sem janela, com cookies recusados ou escondidos, mostrando o pedaço que importa pro tipo de página. Caíram por bloqueio de robô ou 404: Mayo Clinic, Wirecutter, Which?, MoneyHelper, Nolo, timeanddate, Day One e Services Australia.
3. **App rodando de verdade:** o web app do `main` de 29/11/2026 (`npx expo export --platform web`), servido pela interceptação do Playwright em `localhost` com os cabeçalhos COOP e COEP, no tamanho de um iPhone 13. Percurso: as 3 telas de entrada, o guia do bebê com a data marcada, 3 prazos criados, 3 documentos guardados, Ficha, Ajustes e Sincronização. Medidas: alvo de toque, fonte, nome acessível, largura de 320 px e busca com 17 palavras.

Painéis: app https://claude.ai/artifact/8xUicPkJAip3q8fycvxtLs, site https://claude.ai/artifact/E6UHiKAxsGUjM7SYYaWU1k, direções https://claude.ai/artifact/XcrhmtgMzmaskedoBiayGL, mistura https://claude.ai/artifact/8Wa8QPo6HYmLHJ4265AsMf.

## Painel do app: 69 telas, e os números dela

Escolhidos por ela marcados com **sim**; destaques com **destaque**.

### Início, a Central

| Nº | App | O que tem de bom | Ela | Fonte |
|---|---|---|---|---|
| 01 | Tiimo | Dia da semana grande no topo, a semana numa fileira de bolinhas e cartões de começo com desenho em traço. | destaque | Mobbin: https://mobbin.com/explore/screens/0b24fb9a-3423-4b17-8d29-84c2260959c0 |
| 02 | Plum | O valor num bloco de cor e, logo embaixo, "2 de 5 feitos" com um anel de progresso. |  | Mobbin: https://mobbin.com/explore/screens/8abf0a47-b548-4a64-98bb-4540adf5f7d7 |
| 03 | Monzo | Aviso do que mudou no topo, a conta num cartão coral e a atividade recente em lista com valor à direita. | sim | Mobbin: https://mobbin.com/explore/screens/c7ffb02f-0a2a-4aa5-9872-398a1293817e |
| 04 | MyFitnessPal | Um número só no centro do anel (806 restantes) e os detalhes em cartões pequenos embaixo. |  | Mobbin: https://mobbin.com/explore/screens/d5384da7-036e-4ed6-94d6-36e5a35a2f8a |
| 05 | N26 | Ações em círculos com rótulo embaixo e um cartão de alerta com desenho e duas saídas (dispensar e agir). | sim | Mobbin: https://mobbin.com/explore/screens/3e730b86-bbd9-4d74-a35b-40a07c3a4163 |
| 06 | Saturn | Fundo azul escuro e três blocos fixos: Hoje, Em breve e Qualquer hora. |  | Mobbin: https://mobbin.com/explore/screens/97615a26-cd4a-40db-b409-cecca12bc3e8 |
| 07 | Meu INSS | Serviço público brasileiro: o benefício da pessoa num cartão no topo e os serviços numa grade de atalhos. |  | App Store: https://apps.apple.com/br/app/meu-inss-central-de-servi%C3%A7os/id1243048358 |

### Lista de documentos

| Nº | App | O que tem de bom | Ela | Fonte |
|---|---|---|---|---|
| 08 | Apple Wallet | Documentos como cartões empilhados, cada um com a cor e o dado principal visível de longe. | destaque | App Store: https://apps.apple.com/br/app/apple-wallet/id1160481993 |
| 09 | CNH do Brasil | O documento oficial aberto inteiro na tela, com foto e QR, pronto pra mostrar. |  | App Store: https://apps.apple.com/br/app/cnh-do-brasil/id1275057217 |
| 10 | Documents | Pastas com ícone e contagem de itens numa grade limpa. |  | App Store: https://apps.apple.com/br/app/documents-meus-arquivos-pdf/id364901807 |
| 11 | State Farm | Documentos agrupados por tipo, com a data em cima de cada um e "nenhum documento" quando o grupo está vazio. | sim | Mobbin: https://mobbin.com/explore/screens/6b2d109b-8a6c-47df-9321-c76706880b75 |
| 12 | Walmart | Anexar a foto e, logo abaixo, a lista do que tem de aparecer na foto pra ela valer. |  | Mobbin: https://mobbin.com/explore/screens/2b4cd8f2-0119-4aed-bc22-a184b1d97dd9 |
| 13 | Wealthsimple | Primeiro escolher o tipo de documento numa lista, depois o campo de enviar o arquivo. |  | Mobbin: https://mobbin.com/explore/screens/8ffb4d22-b94b-43cb-bf29-1f10131fc963 |
| 14 | Saturn | O papel fotografado em destaque, um botão de enviar a imagem e a saída "não tenho a imagem". | destaque | Mobbin: https://mobbin.com/explore/screens/de03b8d5-e36d-46db-87e9-e2a963e1a711 |

### Prazos e linha do tempo

| Nº | App | O que tem de bom | Ela | Fonte |
|---|---|---|---|---|
| 15 | Structured | Linha do tempo vertical com nós coloridos e um ícone por etapa, com a data ao lado. |  | App Store: https://apps.apple.com/br/app/structured-agenda-di%C3%A1rio/id1499198946 |
| 16 | Parcel | Eventos do pacote dos Correios um embaixo do outro, com data e hora em cinza acima de cada um. | sim | App Store: https://apps.apple.com/br/app/parcel/id375589283 |
| 17 | Things 3 | Cada dia com o número grande (17, 18) e o que tem naquele dia embaixo, com quantos dias faltam à direita. | sim | Mobbin: https://mobbin.com/explore/screens/590f4dd6-1a6d-45a3-91c3-3508a762b041 |
| 18 | Shipt | Rastreio vertical: o nó vermelho marca onde o pedido está e as etapas seguintes ficam em cinza. |  | Mobbin: https://mobbin.com/explore/screens/041124a0-dff4-479a-89c1-7b9ddd19e524 |
| 19 | Amazon | Etapas na horizontal (pedido, enviado, a caminho, entregue) com o ponto azul na etapa de agora. |  | Mobbin: https://mobbin.com/explore/screens/6080910d-e873-41da-89f7-10502a194ab0 |
| 20 | Monzo | Calendário do mês com o ícone de cada pagamento no dia em que cai e a lista do dia embaixo. | sim | Mobbin: https://mobbin.com/explore/screens/fc38868c-15e2-4acd-9a7f-df9a83ecbf9b |
| 21 | Tide Guide | Lista escura de horários com bolinha de cor por tipo e a hora alinhada à direita. | sim | Mobbin: https://mobbin.com/explore/screens/5950a321-647c-41fc-8bb1-03045830f549 |
| 22 | CNH do Brasil | Infrações de trânsito do governo em lista, cada uma com data, valor e prazo. |  | App Store: https://apps.apple.com/br/app/cnh-do-brasil/id1275057217 |

### Guia passo a passo

| Nº | App | O que tem de bom | Ela | Fonte |
|---|---|---|---|---|
| 23 | Origin | Passos numerados ligados por uma linha vertical, cada um com título, uma frase e um desenho à direita. | sim | Mobbin: https://mobbin.com/explore/screens/de1720fa-c0d5-4071-a764-7e0beb79a78b |
| 24 | Origin | Guia com "1/4" no anel, título em serifa e cada passo abrindo e fechando, com o botão dentro. |  | Mobbin: https://mobbin.com/explore/screens/55f10a1f-d440-466c-ab93-be3cfc084e00 |
| 25 | Headspace | Plano dividido em Parte 1 e Parte 2, cada parte com título e uma frase, e o botão de começar embaixo. | sim | Mobbin: https://mobbin.com/explore/screens/8cfcd6a8-0568-4c2a-af41-cb6812989027 |
| 26 | Khan Academy | Progresso da unidade no topo e cada lição numa linha com ícone, com o próximo passo destacado. | sim | Mobbin: https://mobbin.com/explore/screens/1121c763-f18e-4455-af01-7e3f225cd0ab |
| 27 | Blue Apron | Passo numerado em bolinha, com foto e o texto curto do que fazer, um embaixo do outro. |  | Mobbin: https://mobbin.com/explore/screens/a3488ab8-2733-4723-a3a7-7ee173f22150 |
| 28 | Kitchen Stories | Um passo por tela ("passo 3 de 4") com foto grande e o texto do passo embaixo. |  | Mobbin: https://mobbin.com/explore/screens/011b7432-fbac-44df-92cc-ca2e1b4b3811 |
| 29 | Imprint | Frase curta em serifa e um desenho que explica a ideia, uma ideia por tela. |  | Mobbin: https://mobbin.com/explore/screens/bec0b61b-5a38-4ee5-b01c-cc5b4aacf829 |
| 30 | GOV.UK One Login | Serviço de governo: o título é a tarefa ("como tirar a foto do documento"), uma instrução e um botão. |  | App Store: https://apps.apple.com/br/app/gov-uk-one-login/id6737119425 |

### Busca

| Nº | App | O que tem de bom | Ela | Fonte |
|---|---|---|---|---|
| 31 | iFood | Abas por tipo (lojas, restaurantes, mercados) e a sugestão aparece enquanto digita, com o logo de cada uma. |  | Mobbin: https://mobbin.com/explore/screens/0a5905fc-3930-45ee-8502-0e16d457663c |
| 32 | Nextdoor | Resultado separado em grupos com título (vizinhos, eventos), cada linha com ícone e uma frase. |  | Mobbin: https://mobbin.com/explore/screens/db95e37d-f921-4133-a0eb-5abf3ed1823f |
| 33 | The Atlantic | Busca editorial: título em serifa, contagem de resultados e cada resultado com imagem. | sim | Mobbin: https://mobbin.com/explore/screens/8692f438-1271-4370-a584-ca188f017489 |
| 34 | stoic. | Nenhum resultado dito numa frase e um botão "tente outra busca" logo embaixo. | sim | Mobbin: https://mobbin.com/explore/screens/9bc61201-33de-48c2-b8cd-a3c94612b499 |
| 35 | Vipps | Nenhum resultado com desenho de caixa vazia em traço tracejado. | sim | Mobbin: https://mobbin.com/explore/screens/b01e9685-6bc9-4892-873c-582adf94ab1d |
| 36 | Monarch | Acha com só 4 letras ("appl") e mostra logo e endereço de cada resultado. |  | Mobbin: https://mobbin.com/explore/screens/a211fb2e-7a45-4a1e-b9f3-5a07d97c241e |
| 37 | On | Sugestões que completam a palavra enquanto digita, com a seta pra jogar no campo. |  | Mobbin: https://mobbin.com/explore/screens/ad1cffce-3bd4-4a74-b4cb-5312e247bd4c |
| 38 | Meu INSS | A busca no topo e os serviços públicos agrupados em destaques e benefícios logo embaixo. |  | App Store: https://apps.apple.com/br/app/meu-inss-central-de-servi%C3%A7os/id1243048358 |

### Botão + e cadastro

| Nº | App | O que tem de bom | Ela | Fonte |
|---|---|---|---|---|
| 39 | Up | Pergunta grande ("tem uma data pra chegar lá?"), a data em destaque e atalhos de 1 mês, 6 meses, 1 ano e 2 anos. |  | Mobbin: https://mobbin.com/explore/screens/dc05d676-37f3-4761-abd6-3f5069d9e905 |
| 40 | ubank | A data em três campos (dia, mês, ano) com o calendário ao lado, uma pergunta por bloco. | sim | Mobbin: https://mobbin.com/explore/screens/11a77e43-8b32-4fd2-b128-52683e1398f7 |
| 41 | ubank | Conferência final escrita como frase, com cada parte editável em cor e pílulas de detalhe embaixo. |  | Mobbin: https://mobbin.com/explore/screens/d3b43667-83a6-468b-afae-2c632ce655fd |
| 42 | Abode | O + abre uma grade de tipos, cada um com ícone, nome, uma frase e o botão de adicionar. | destaque | Mobbin: https://mobbin.com/explore/screens/c11138c5-05ad-400c-ac00-2fa96ff8a91e |
| 43 | Monarch | Valor grande no topo e o resto em linhas de rótulo e valor (data, conta, categoria). |  | Mobbin: https://mobbin.com/explore/screens/1735a783-96f4-4438-80b8-c47666f6a36d |
| 44 | Rocket Money | Cadastrar um teste grátis: nome, data da cobrança, repetição e valor, tudo numa tela curta. |  | Mobbin: https://mobbin.com/explore/screens/d84d8f69-931b-4b65-8a6e-82052bf8b385 |
| 45 | Walmart | Escolher o tipo tocando em círculos com desenho antes de preencher o resto. |  | Mobbin: https://mobbin.com/explore/screens/3c4cc35f-0bf3-4b81-81df-20eda48e4999 |
| 46 | Postmates | Uma pergunta por tela, título grande, dois campos e a seta de avançar no canto. |  | Mobbin: https://mobbin.com/explore/screens/12c9ced2-6349-427c-9007-440c7f54cdbb |
| 47 | Due | Digitar a frase e o app entende a data ("dentista quinta às 15h"), com a data marcada em cor. |  | App Store: https://apps.apple.com/br/app/due-lembretes-timer/id390017969 |

### Tela vazia

| Nº | App | O que tem de bom | Ela | Fonte |
|---|---|---|---|---|
| 48 | Notion | Desenho em traço preto à mão e o título grande em preto ao lado. | destaque | App Store: https://apps.apple.com/br/app/notion-notas-tarefas-e-ia/id1232780281 |
| 49 | Dropbox | Traço de caneta à mão e uma cor só (o celular azul) no desenho inteiro. |  | App Store: https://apps.apple.com/br/app/dropbox-armazenamento-drive/id327630330 |
| 50 | Pinterest | Desenho colorido, uma frase do que vai aparecer ali e um botão pra criar o primeiro. | sim | Mobbin: https://mobbin.com/explore/screens/2bf4e272-e7fc-430a-80a4-118af15d8af1 |
| 51 | ANZ Plus | Prazos ainda vazios: "com algumas transações, vamos prever os próximos", com desenho no centro. |  | Mobbin: https://mobbin.com/explore/screens/82076818-4cd1-4985-862f-7f45c6ee1285 |
| 52 | Chime | Xícara desenhada, "nada aqui ainda", o que pode entrar ali e o botão de adicionar embaixo. | sim | Mobbin: https://mobbin.com/explore/screens/47370a64-3df2-4a44-bd11-91e59e309455 |
| 53 | Lembretes | Desenho pequeno em traço, título e uma frase, quase nada em volta. |  | Mobbin: https://mobbin.com/explore/screens/052fe281-a17e-421e-92b7-7dc5222aed38 |
| 54 | Taco Bell | Desenho em linha fina de uma cor só no rodapé e duas saídas em cartão no topo. |  | Mobbin: https://mobbin.com/explore/screens/34f362b8-d8f7-4a50-96f7-2e09f1c529ef |

### Primeira entrada

| Nº | App | O que tem de bom | Ela | Fonte |
|---|---|---|---|---|
| 55 | Turo | Antes do pedido de aviso, um sino desenhado e a lista do que a pessoa recebe se aceitar. |  | Mobbin: https://mobbin.com/explore/screens/4a6cdec9-ba44-4eb1-8ac9-b57d607b3eaf |
| 56 | ubank | O pedido de aviso vem na hora certa, dizendo pra que serve (lembrete de conta), com Ativar e Voltar. |  | Mobbin: https://mobbin.com/explore/screens/2924c25c-151e-4003-bc2b-fc949a6d2326 |
| 57 | Etsy | Sino desenhado à mão, título em serifa e a frase do que o aviso traz, com "não, obrigado" logo abaixo. |  | Mobbin: https://mobbin.com/explore/screens/040d0c9c-1049-4fe9-8a82-8a694ce12ad1 |
| 58 | Nextdoor | Desenho em traço, título em itálico e a lista do que vai ser usado. | destaque | Mobbin: https://mobbin.com/explore/screens/787c4580-9b28-4b5e-ab47-de0ba20ab8c1 |
| 59 | Origin | Abertura com título em serifa grande, uma frase e um objeto de verdade ocupando o meio. | sim | Mobbin: https://mobbin.com/explore/screens/cc8342c4-3cbf-40e2-b0ce-c2628a2636bc |
| 60 | ubank | "O que tem pra você" em lista, com ícone de traço e uma frase por linha. |  | Mobbin: https://mobbin.com/explore/screens/086202c9-edde-4c13-9db4-dbfb9cccc465 |
| 61 | Placify | Fundo preto, um ícone em traço branco, o nome e uma frase, mais nada. | destaque | Mobbin: https://mobbin.com/explore/screens/83470d84-8128-4e5f-b88a-48bd57f0ee8e |

### Ajustes

| Nº | App | O que tem de bom | Ela | Fonte |
|---|---|---|---|---|
| 62 | Origin | Cada linha de ajuste com ícone, título e uma frase do que tem dentro. |  | Mobbin: https://mobbin.com/explore/screens/445b50d5-d662-419b-b6bd-e3a3292743b2 |
| 63 | ubank | Avisos um por um com interruptor e a explicação embaixo; o de contas diz quantos estão ligados. | sim | Mobbin: https://mobbin.com/explore/screens/1bcdbd89-2301-4839-90e5-8450748721ac |
| 64 | Saturn | Avisos agrupados por tipo (aulas, eventos, tarefas), cada um com ícone, frase e interruptor. |  | Mobbin: https://mobbin.com/explore/screens/4a8df1a3-c105-4e7a-917b-826f7ac8a297 |
| 65 | ubank | Ajustes em lista com ícone e um cartão de convite desenhado à mão no topo. | sim | Mobbin: https://mobbin.com/explore/screens/13a28d2e-910e-4954-9cf2-1c5657376f88 |
| 66 | Plata | Aparência escolhida por miniatura do celular (claro, escuro, sistema), não por texto. | sim | Mobbin: https://mobbin.com/explore/screens/575f4802-e5eb-46a0-86b0-275ee09473f2 |
| 67 | Slack | Horário padrão do lembrete (09:00) e a frequência à vista, na própria linha. |  | Mobbin: https://mobbin.com/explore/screens/183a0a28-d837-40f9-bc80-9fe57ab05c1a |
| 68 | On | Antes de apagar, a lista do que vai sumir e uma caixa de "sim, apagar" pra marcar. |  | Mobbin: https://mobbin.com/explore/screens/3af00b24-20eb-4f9d-b328-d0164f4bcfcd |
| 69 | WhatsApp | Antes de apagar, o que acontece em destaque e uma saída mais leve ("trocar de número?"). |  | Mobbin: https://mobbin.com/explore/screens/967fd19b-d223-4fff-af4a-3b31f316cec1 |

**O que se repete nos números dela:** traço preto à mão no vazio, na entrada e nos ajustes (48, 52, 58, 65, 35, 01); cartão-objeto (08, 03, 05, 11, 20); fundo escuro com traço branco (61, 14, 17, 21); a data como manchete (01, 17, 20, 40); grade de tipos com desenho e frase (42, 01, 66); passos numerados com progresso (23, 25, 26). Ela tirou o 29 (serifa editorial com ilustração) e chamou a linha do tempo do app de "tenebrosa". Cinco destaques usam serifa no título (01, 33, 58, 59, 61) e dois desenham gente (48, 58); as duas regras da V2 ficaram como estavam.

## Painel do site: 61 páginas (S01 a S61)

Ela não marcou números aqui; disse que os do app valem pros dois.

### Início do site

| Nº | Página | O que tem de bom | Endereço |
|---|---|---|---|
| S01 | GOV.UK | Uma frase do que o site é, a busca grande logo embaixo e os mais procurados em lista de links. | https://www.gov.uk/ |
| S02 | Citizens Advice | Faixa de destaque com a missão em uma frase e a busca dentro dela; os conselhos em colunas embaixo. | https://www.citizensadvice.org.uk/ |
| S03 | USA.gov | "Como faço pra..." com as quatro tarefas mais comuns em botões, logo abaixo do título. | https://www.usa.gov/ |
| S04 | NHS | Dois cartões grandes com o que mais se procura (doenças de A a Z e serviços), cada um com seta. | https://www.nhs.uk/ |
| S05 | LifeSG | Título no centro, atalhos em pílulas logo abaixo e uma ilustração da cidade em volta. | https://www.life.gov.sg/ |
| S06 | Our World in Data | Faixa escura com título em serifa, busca no meio e a contagem do acervo (gráficos, artigos) embaixo. | https://ourworldindata.org/ |
| S07 | Stripe Docs | Documentação: título, dois botões e os assuntos em três colunas de links logo abaixo. | https://docs.stripe.com/ |
| S08 | Nexo Jornal | Editorial brasileiro: grade de manchetes com foto e um chapéu por editoria acima de cada título. | https://www.nexojornal.com.br/ |

### Guia com linha do tempo

| Nº | Página | O que tem de bom | Endereço |
|---|---|---|---|
| S09 | GOV.UK, quando alguém morre | Passo a passo numerado com linha vertical à esquerda; cada passo tem "Mostrar" pra abrir só o que importa. | https://www.gov.uk/when-someone-dies |
| S10 | GOV.UK, tirar carteira | A mesma navegação de passos, com "e" entre passos que andam juntos e todos fechados no começo. | https://www.gov.uk/learn-to-drive-a-car |
| S11 | Citizens Advice | Texto do guia com o prazo dito direto ("registre em até 5 dias") e os assuntos relacionados numa coluna à direita. | https://www.citizensadvice.org.uk/family/death-and-wills/what-to-do-after-a-death/ |
| S12 | USA.gov | Título em serifa grande, menu do assunto à esquerda e os órgãos pra avisar em sanfona que abre e fecha. | https://www.usa.gov/report-a-death |
| S13 | NHS, gravidez | Linha do tempo em blocos de semanas (4 a 12, 13 a 27, 28 a 41), cada bloco com foto e uma frase. | https://www.nhs.uk/pregnancy/week-by-week/ |
| S14 | gov.br, pensão por morte | Serviço oficial brasileiro: botão Iniciar no topo e "O que é", "Quem pode" e "Etapas" em seções que abrem e fecham. | https://www.gov.br/pt-br/servicos/solicitar-pensao-por-morte-urbana |
| S15 | Stripe Docs | Guia de começo em blocos (criar conta, começar a construir), com o menu do assunto à esquerda. | https://docs.stripe.com/get-started |

### Lista de guias por assunto

| Nº | Página | O que tem de bom | Endereço |
|---|---|---|---|
| S16 | GOV.UK | Faixa com o nome do assunto, os mais vistos em lista com seta e os tópicos embaixo, cada um com uma frase. | https://www.gov.uk/browse/births-deaths-marriages |
| S17 | Citizens Advice | O assunto dividido em subtítulos (morar junto, separar), cada um com sua lista curta de guias. | https://www.citizensadvice.org.uk/family/ |
| S18 | USA.gov, momentos da vida | Guia por momento da vida: título em serifa, frase de abertura e perguntas como subtítulos. | https://www.usa.gov/features/government-benefits-during-any-life-event |
| S19 | NHS | Índice de A a Z em letras clicáveis no topo e a lista da letra escolhida embaixo. | https://www.nhs.uk/conditions/ |
| S20 | MDN | Referência com o menu à esquerda, o índice da página à direita e tabelas de nome e descrição no meio. | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements |
| S21 | gov.br | Central de serviços em lista de categorias, cada uma com ícone de traço e o nome em caixa alta. | https://www.gov.br/pt-br/categorias |
| S22 | USA.gov, benefícios | Foto grande com a caixa dos mais procurados por cima e a explicação logo abaixo. | https://www.usa.gov/benefits |

### Prazos em tabela

| Nº | Página | O que tem de bom | Endereço |
|---|---|---|---|
| S23 | GOV.UK, feriados | A próxima data em destaque num bloco de cor e a tabela de datas embaixo, com abas por região. | https://www.gov.uk/bank-holidays |
| S24 | GOV.UK, imposto de renda | Índice do guia à esquerda e a seção "Prazos" com a data de cada coisa dita em texto direto. | https://www.gov.uk/self-assessment-tax-returns/deadlines |
| S25 | endoflife.date | Gráfico com o período de cada versão e uma tabela com datas e selos coloridos de situação. | https://endoflife.date/nodejs |
| S26 | Node.js | Calendário em barras horizontais, uma por versão, com a explicação de cada fase logo acima. | https://nodejs.org/en/about/previous-releases |
| S27 | Python | Barras de vida de cada versão com cor por fase e a tabela de datas de início e fim embaixo. | https://devguide.python.org/versions/ |
| S28 | Ubuntu | Título grande ("Know what's supported"), filtros numa linha (produto, versão) e a tabela de cobertura. | https://ubuntu.com/about/release-cycle |
| S29 | Can I use | Tabela em grade, uma coluna por navegador, com cor por situação (sim, parcial, não). | https://caniuse.com/flexbox |
| S30 | Receita Federal | Agenda de prazos com o calendário do mês à esquerda e a agenda completa em links à direita. | https://www.gov.br/receitafederal/pt-br/assuntos/agenda-tributaria |

### Busca

| Nº | Página | O que tem de bom | Endereço |
|---|---|---|---|
| S31 | GOV.UK | Palavra no campo, filtro que abre e fecha e cada resultado com título, uma frase e a data. | https://www.gov.uk/search/all?keywords=bereavement&order=relevance |
| S32 | NHS | Título com a palavra buscada, contagem de resultados e cada resultado com título e uma frase. | https://www.nhs.uk/search/results?q=pregnancy |
| S33 | Citizens Advice | Resultado com título e descrição curta, e um filtro de tipo logo abaixo do campo. | https://www.citizensadvice.org.uk/search/?q=redundancy |
| S34 | MDN | Contagem do que foi achado e a palavra buscada marcada dentro de cada resultado. | https://developer.mozilla.org/en-US/search?q=date |
| S35 | Wikipedia | Resultado com miniatura e data, e uma coluna à direita com o mesmo termo em outros projetos. | https://en.wikipedia.org/w/index.php?search=inheritance&fulltext=1&ns0=1 |
| S36 | gov.br | Busca brasileira com abas (serviços, estaduais, notícias) e um botão Iniciar em cada serviço achado. | https://www.gov.br/pt-br/search?SearchableText=pens%C3%A3o |
| S37 | Dicio | Dicionário: a palavra em destaque, a classe gramatical e cada sentido numerado em linha própria. | https://www.dicio.com.br/pensao/ |
| S38 | Docusaurus | Busca que abre por cima da página, com resultados agrupados por seção e o atalho de teclado no rodapé. | https://docusaurus.io/docs |

### Página do app

| Nº | Página | O que tem de bom | Endereço |
|---|---|---|---|
| S39 | NHS App | Página do app de um serviço público: uma frase do que ele faz e três cartões (configurar, ajuda, sobre). | https://www.nhs.uk/nhs-app/ |
| S40 | Things | O ícone do app grande no centro, o nome, uma frase e o vídeo de apresentação. | https://culturedcode.com/things/ |
| S41 | Flighty | Título curto e afirmativo, o celular no centro e avisos reais do app flutuando em volta. | https://flighty.com/ |
| S42 | Structured | Foto de verdade, de alguém trabalhando num lugar de luz quente, ocupando a tela inteira. | https://structured.app/ |
| S43 | Copilot Money | Título centralizado, um botão e o celular saindo de baixo da página. | https://www.copilot.money/ |
| S44 | Crouton | Título à esquerda, botão da loja e dois celulares sobrepostos à direita. | https://crouton.app/ |
| S45 | Mela | Amarelo cheio no topo com o nome, faixa preta com o selo de prêmio e a foto do app em uso. | https://mela.recipes/ |
| S46 | Bear | Título com uma palavra sublinhada, as plataformas numa linha e a tela do app embaixo. | https://bear.app/ |

### Novidades

| Nº | Página | O que tem de bom | Endereço |
|---|---|---|---|
| S47 | Linear | Fundo escuro, cada novidade com a data à esquerda e uma imagem grande do que mudou. | https://linear.app/changelog |
| S48 | Raycast | Número da versão numa pílula, a data e o título da novidade em destaque sobre a imagem. | https://www.raycast.com/changelog |
| S49 | Vercel | Data numa coluna à esquerda e as novidades em lista, com título, uma frase e quem fez. | https://vercel.com/changelog |
| S50 | Stripe Docs | Registro de mudanças com filtro por produto e por data, e cada mudança numa tabela. | https://docs.stripe.com/changelog |
| S51 | Notion | Título com um desenho em traço ao lado e cada novidade com a data e a lista do que mudou. | https://www.notion.com/releases |
| S52 | Our World in Data | Últimas publicações com filtro por assunto em abas e a principal em destaque com gráfico. | https://ourworldindata.org/latest |
| S53 | GOV.UK | Lista de notícias com a contagem, ordenada por data, e filtros que abrem e fecham. | https://www.gov.uk/search/news-and-communications |

### Como fazemos

| Nº | Página | O que tem de bom | Endereço |
|---|---|---|---|
| S54 | GOV.UK, padrão de escrita | Guia do próprio padrão de escrita, com o índice à esquerda e a lista do que ele cobre. | https://www.gov.uk/guidance/content-design |
| S55 | Wikipedia, verificabilidade | A regra num quadro de destaque com ícone de visto e o resumo dela em uma frase. | https://en.wikipedia.org/wiki/Wikipedia:Verifiability |
| S56 | Full Fact | Checagem de fatos: uma cor forte de assinatura em forma geométrica e a missão em texto grande. | https://fullfact.org/about/ |
| S57 | Our World in Data | "Quem somos" em serifa, com abas (sobre, organizações, financiamento, equipe). | https://ourworldindata.org/about |
| S58 | NHS | Política de conteúdo em texto corrido: quem financia, como revisa e o que promete. | https://www.nhs.uk/our-policies/content-policy/ |
| S59 | Citizens Advice | "Sobre nós" curto, a promessa em duas frases e os links de quem somos e do impacto. | https://www.citizensadvice.org.uk/about-us/ |
| S60 | BBC | Diretrizes editoriais numeradas por seção, com o número grande no topo de cada uma. | https://www.bbc.co.uk/editorialguidelines/guidelines/accuracy |
| S61 | Linear Method | Fundo preto, título grande em serifa e uma frase do método, sem nada em volta. | https://linear.app/method |

## 40 boas práticas, com fonte e a conferência do app de 29/11/2026

Resultado: **11 falham, 22 atendem em parte, 7 atendem.**

| Nº | Tela | Prática | Como conferir | Fonte | No app em 29/11 | O que se viu |
|---|---|---|---|---|---|---|
| P01 | Geral | Usar as palavras de quem está no susto (rescisão, multa, golpe do Pix), sem jargão jurídico solto; quando o termo legal for inevitável, explicar em uma frase. | Ler todas as telas em voz alta: nenhum termo técnico sem explicação ao lado. Nenhum código de erro visível para a pessoa. | [NN/g, 10 heurísticas (correspondência com o mundo real); gov.br DS, Princípios de UX Writing](https://www.nngroup.com/articles/ten-usability-heuristics/) | em parte | Os guias explicam o jargão no corpo, mas sobram termos soltos: "Opt-in" em inglês na Ficha, "DNV" no título do passo, "Sou o primeiro aparelho" e "ver a ficha de loja" na Sincronização. |
| P02 | Geral | Dar resposta visível a todo toque, em até 400 ms, e mostrar progresso quando a espera for maior (abrir foto, exportar cópia). | Medir do toque à mudança visível (botão pressionado, tela nova ou indicador): até 400 ms. Operação acima disso mostra indicador de progresso. | [Laws of UX, Doherty Threshold](https://lawsofux.com/doherty-threshold/) | atende | No percurso inteiro nenhuma troca de tela teve espera visível. Exportar e importar a cópia não foram cronometrados. |
| P03 | Geral | Todo controle tocável tem pelo menos 44 por 44 pt, com respiro de cerca de 12 pt entre controles com borda. | Medir cada botão, aba, ícone e linha de lista no celular real: mínimo 44 x 44 pt (NN/g pede ao menos 1 cm por 1 cm). Piso legal de acessibilidade: 24 x 24 px (WCAG 2.5.8). Idoso e uso com pressa pedem o tamanho maior. | [Apple HIG, Accessibility; NN/g, Touch Target Size; WCAG 2.5.8](https://developer.apple.com/design/human-interface-guidelines/accessibility) | em parte | Botões principais com 48 px, o + com 58 e as abas passam. Ficam abaixo de 44: a seta de voltar (30 por 30), os chips do tipo de documento (37 de altura), o link "Abrir a fonte oficial" (22 de altura) e a chave da Ficha (40 por 20). |
| P04 | Geral | Permitir desfazer logo após apagar documento ou evento, em vez de depender só de pergunta de confirmação. | Apagar um documento mostra aviso com Desfazer por alguns segundos e o item volta intacto, com foto e validade. | [NN/g, Confirmation Dialogs](https://www.nngroup.com/articles/confirmation-dialog/) | falha | Apagar documento ou pendência só pergunta antes e avisa "Não dá pra desfazer". Não existe desfazer depois. |
| P05 | Início | Abrir a Central com o próximo prazo no topo, com data e número de dias que faltam (ex.: faltam 12 dias), antes de qualquer menu. | Sem rolar, o primeiro cartão mostra o prazo mais próximo com data completa e dias restantes em algarismos. Ordem sempre do mais próximo para o mais distante. | [NN/g, Mobile UX; gov.br DS, Princípios de UX Writing (use números)](https://www.nngroup.com/articles/mobile-ux/) | falha | A Central abre com dois blocos de atalho no topo. O cartão diz "vence em 24/11/2026", sem quantos dias faltam, e um prazo que já passou aparece com o mesmo "vence em". |
| P06 | Início | Agrupar os próximos prazos em blocos curtos (Vencidos, Esta semana, Este mês, Depois) em vez de uma lista única comprida. | Cada bloco tem título e poucos itens visíveis por vez (referência de 5 a 7). Nenhuma tela inicial com mais de 9 itens sem agrupamento. | [Laws of UX, Miller's Law; Cognitive Load](https://lawsofux.com/millers-law/) | falha | Lista única por data. Nada separa o que venceu, o desta semana e o de daqui a meses. |
| P07 | Documentos | Mostrar a validade de cada documento com a data e o tempo restante, e ordenar pelo que vence primeiro. | Cada linha tem nome, data de validade e dias restantes. Documento vencido ou a vencer em 30 dias tem marcação com texto, não só cor. | [NN/g, 10 heurísticas (reconhecimento em vez de memória)](https://www.nngroup.com/articles/ten-usability-heuristics/) | em parte | Documentos acertam a palavra: "venceu em 20/11/2026", "vence em 16 dias", "válido até 02/03/2031", com selo âmbar. Mas a lista sai em ordem de nome, não do que vence primeiro. |
| P08 | Documentos | Capturar o documento pela câmera em vez de pedir digitação, e deixar o resto dos campos opcional. | Cadastrar um documento exige só a foto e um nome. Nenhum campo de número obrigatório que a foto já mostra. | [NN/g, Mobile UX (usar câmera, minimizar digitação)](https://www.nngroup.com/articles/mobile-ux/) | em parte | A foto é opcional e o número do documento não é pedido. Tipo e nome são obrigatórios. |
| P09 | Documentos | Na Ficha de emergência, usar texto grande e contraste alto, com os itens vitais (nome, tipo sanguíneo, alergias, contato) na primeira tela, sem rolar. | Os 4 itens vitais aparecem sem rolagem. Texto de corpo com pelo menos 17 pt (tamanho padrão do corpo no iOS) e contraste mínimo de 4,5:1. | [NN/g, Usability for Senior Citizens; WCAG 1.4.3](https://www.nngroup.com/articles/usability-for-senior-citizens/) | em parte | Nome, tipo sanguíneo e alergias aparecem na primeira tela; o contato de emergência fica abaixo da dobra. Texto dos campos em 15 px, menor que os 17 do corpo do iPhone. |
| P10 | Prazos e linha do tempo | Em cada prazo, mostrar nesta ordem: o que fazer, até quando, a lei e o link. Começar a frase pelo objetivo da ação. | Cada prazo abre com verbo (Pedir, Registrar, Pagar), seguido de data, nome da lei e link. Nenhum prazo sem data ou sem fonte. | [gov.br DS, Princípios de UX Writing (comece com o objetivo)](https://www.gov.br/ds/padroes/writing/principios-writing) | em parte | "Incluir no plano de saúde" começa com verbo. "Registro de nascimento (DNV e certidão)", "Teste do pezinho" e "Licença-paternidade" são nome de coisa, não ação. |
| P11 | Prazos e linha do tempo | Nunca indicar urgência só por cor: usar também ícone e palavra (Vence hoje, Atrasado). | Tirar a cor da tela (modo escala de cinza): ainda dá para saber o que está atrasado. Contraste do ícone e da borda de 3:1 ou mais. | [Apple HIG, Accessibility (não depender só de cor); WCAG 1.4.11](https://developer.apple.com/design/human-interface-guidelines/accessibility) | falha | Não existe marca de atrasado. O ponto colorido do cartão diz o tipo do prazo (lei, recomendação), não a urgência. Medido: a CNH vencida em 20/11 aparece na Central como "vence em 20/11/2026". |
| P12 | Prazos e linha do tempo | Na linha do tempo vertical, listar os prazos na ordem em que acontecem, com a data de cada um visível sem abrir o item. | Linha reta e contínua, itens em ordem cronológica, data visível em cada ponto, marcador de onde a pessoa está hoje. | [GOV.UK, Step by step navigation](https://design-system.service.gov.uk/patterns/step-by-step-navigation/) | em parte | Linha reta, tempo acima de cada passo ("Até 15 dias", "Até 30 dias"). O primeiro passo não tem tempo e, depois de marcar a data, o guia não mostra onde a pessoa está hoje. |
| P13 | Prazos e linha do tempo | Links de lei com texto que diz o destino (Ler o art. 129 da CLT), nunca Clique aqui ou Saiba mais, e com área de toque de 44 pt. | Cada link tem texto próprio que faz sentido fora do contexto. Link isolado tem área tocável de 44 x 44 pt. | [gov.br DS, Princípios de UX Writing (hiperlinks descritivos)](https://www.gov.br/ds/padroes/writing/principios-writing) | em parte | Todo passo repete o mesmo "Abrir a fonte oficial", com 22 px de altura de toque. |
| P14 | Guia passo a passo | Mostrar o progresso no guia (ex.: 3 de 8 passos feitos) para motivar a pessoa a terminar. | Indicador de progresso visível no topo do guia e atualizado ao marcar um passo. | [Laws of UX, Goal-Gradient Effect](https://lawsofux.com/goal-gradient-effect/) | falha | O guia não mostra quantos passos foram feitos. |
| P15 | Guia passo a passo | Organizar o guia em passos numerados e expansíveis, com só o texto essencial dentro de cada passo e a opção de abrir um por vez. | Passos numerados na ordem de execução. Cada passo expandido cabe em até 2 telas de celular. Passos alternativos marcados com ou, simultâneos com e. | [GOV.UK, Step by step navigation](https://design-system.service.gov.uk/patterns/step-by-step-navigation/) | falha | Os 8 passos do guia do bebê vêm todos abertos, sem número. O passo da licença-paternidade tem 9 linhas de texto de lei. |
| P16 | Guia passo a passo | Mostrar o estado de cada passo com palavra (A fazer, Feito) e deixar a pessoa marcar na ordem que quiser quando a lei não obrigar uma ordem. | Cada passo tem status em texto. Marcar e desmarcar funciona com um toque e persiste ao fechar o app. | [GOV.UK, Task list](https://design-system.service.gov.uk/components/task-list/) | em parte | Na pendência existe "Marcar concluída". No guia nenhum passo tem estado. |
| P17 | Busca | Deixar a busca como campo de texto visível no topo, não escondida atrás de um ícone. | A busca aparece como campo digitável nas telas principais, sem toque extra para abrir. | [NN/g, Search: Visible and Simple](https://www.nngroup.com/articles/search-visible-and-simple/) | em parte | Campo de busca visível no topo de Guias. Central e Documentos não têm busca. |
| P18 | Busca | Perdoar erro de digitação, acento e jeito de falar (rescisao acha rescisão; golpe pix acha golpe do Pix). | Testar 5 buscas sem acento, com erro de uma letra e com sinônimo popular: todas devolvem o resultado certo. | [NN/g, Mobile Input Checklist (forgiveness); NN/g, Usability for Senior Citizens](https://www.nngroup.com/articles/mobile-input-checklist/) | falha | Testadas 17 palavras. "casei" (o exemplo do próprio campo), "bebê", "bebe", "nasceu" e "separação" não acham nada; "morreu" não acha "Faleceu um familiar". A busca só procura a frase inteira. |
| P19 | Botão + e cadastro | Tratar o + como ação de criar, flutuante sobre o conteúdo, e não como uma das abas de navegação. | O + não ocupa lugar na barra de abas. Fica visível nas telas em que cria algo e tem nome acessível lido pelo leitor de tela (Marcar evento). | [Apple HIG, Tab bars; Material Design 3, FAB](https://developer.apple.com/design/human-interface-guidelines/tab-bars) | em parte | O + flutua, tem 58 px e nome falado ("Marcar algo que aconteceu"), mas só leva pra aba Guias. O ícone da aba Ficha é um + num círculo e se confunde com ele. |
| P20 | Botão + e cadastro | Pedir uma coisa por tela: primeiro o tipo de evento, depois a data, e um botão Continuar com a ação clara, com Voltar sempre disponível. | Cada tela do cadastro tem uma decisão só. Botão com verbo (Continuar, Salvar evento), não Ok. Voltar mantém o que foi digitado. | [GOV.UK, Question pages](https://design-system.service.gov.uk/patterns/question-pages/) | em parte | Marcar o evento pede só a data, dentro do guia. O botão diz "Confirmar", não o que acontece ("Criar 3 prazos"). |
| P21 | Botão + e cadastro | Pedir a data em três campos numéricos (dia, mês, ano) com teclado numérico, e oferecer também atalhos Hoje e Ontem, sem depender só de calendário. | Campos dia e mês de 2 dígitos, ano de 4. Abre teclado numérico. Exemplo no formato (ex.: 27 03 2026). Não pula o foco sozinho. | [GOV.UK, Date input; Apple HIG, Pickers](https://design-system.service.gov.uk/components/date-input/) | falha | Campo de data do navegador, sem atalho de Hoje ou Ontem. O formato depende do aparelho (no teste saiu mm/dd/aaaa). |
| P22 | Botão + e cadastro | Rótulo sempre visível acima do campo, nunca só dentro dele como placeholder. | Digitar no campo: o rótulo continua visível. Campo ocupa a largura da tela. | [Baymard, Never Use Inline Labels; NN/g, Mobile Input Checklist](https://baymard.com/blog/mobile-forms-avoid-inline-labels) | atende | Ficha, novo documento e marcar data têm rótulo acima do campo. |
| P23 | Botão + e cadastro | Escrever erro dizendo o que houve e como arrumar, sem culpar e sem apagar o que a pessoa digitou. | Digitar 31/02/2026: mensagem do tipo A data precisa existir. Confira o dia e o mês. Valores digitados ficam. Mensagem igual junto ao campo e no resumo do topo. | [GOV.UK, Error message; gov.br DS, Microcopy](https://design-system.service.gov.uk/components/error-message/) | em parte | As mensagens explicam ("Escolha um tipo na lista. Se não estiver lá, use Outro"), mas saem numa janela do navegador e não junto do campo. |
| P24 | Botão + e cadastro | Pedir acesso à câmera só quando a pessoa tocar em fotografar, dizendo para que serve, e ter caminho se negar. | Nenhuma permissão aparece na abertura do app. Ao negar a câmera, a tela oferece escolher foto da galeria. | [Apple HIG, Privacy (pedir permissão no momento de uso)](https://developer.apple.com/design/human-interface-guidelines/privacy) | atende | Nada é pedido na abertura. No web app o arquivo entra pelo campo do navegador. |
| P25 | Tela vazia | Toda tela vazia explica o que vai aparecer ali e traz um botão direto para o primeiro passo. | Documentos e Central sem dados: 1 frase de explicação e 1 botão principal (Cadastrar documento, Marcar evento). | [NN/g, Designing Empty States](https://www.nngroup.com/articles/empty-state-interface-design/) | em parte | Central e Documentos vazios têm uma frase, sem desenho e sem botão no próprio vazio. A ação fica só no + do canto. |
| P26 | Tela vazia | Manter a aba visível e abrindo mesmo sem conteúdo, explicando por que está vazia, em vez de esconder ou desativar. | Com o app recém-instalado as 4 abas funcionam e cada uma abre uma tela vazia explicativa. | [Apple HIG, Tab bars (não desativar abas)](https://developer.apple.com/design/human-interface-guidelines/tab-bars) | atende | As 4 abas abrem com o app recém-instalado. |
| P27 | Primeira entrada | Entrar direto no que importa, sem conta e sem cadastro, com no máximo 3 telas de apresentação e botão Pular bem visível. | Do ícone ao primeiro uso útil: no máximo 3 telas, Pular visível em todas, nenhuma exigência de login. | [NN/g, Mobile App Onboarding; Apple HIG, Onboarding](https://www.nngroup.com/articles/mobile-app-onboarding/) | atende | 3 telas, sem conta, com Pular nas duas primeiras. |
| P28 | Primeira entrada | Dizer em uma frase simples que os dados ficam só no aparelho e que a cópia de segurança é responsabilidade da pessoa. | A primeira entrada tem essa frase, em linguagem simples e sem termo técnico, e leva ao backup quando a pessoa quiser. | [Apple HIG, Privacy (transparência); NN/g, 10 heurísticas (status do sistema)](https://developer.apple.com/design/human-interface-guidelines/privacy) | em parte | A terceira tela diz "Tudo fica neste aparelho", mas não fala da cópia de segurança. |
| P29 | Ajustes | Pedir confirmação específica antes de apagar tudo: dizer o que será apagado, oferecer exportar antes e rotular os botões com o resultado. | Mensagem cita itens (ex.: 14 documentos e 3 eventos). Botões Apagar tudo e Manter dados, com a opção segura como padrão. | [NN/g, Confirmation Dialogs; Apple HIG, Alerts](https://www.nngroup.com/articles/confirmation-dialog/) | em parte | Diz o que some e oferece Cancelar e Apagar tudo. Não conta quantos itens nem oferece exportar antes. |
| P30 | Ajustes | Mostrar o resultado de exportar e importar a cópia com números e data (Cópia salva: 14 documentos, 3 eventos) e avisar quando algo ficar de fora. | Depois de exportar ou importar aparece resumo com contagem e hora. Importar pergunta antes de substituir dados existentes. | [NN/g, 10 heurísticas (visibilidade do status)](https://www.nngroup.com/articles/ten-usability-heuristics/) | em parte | Importar mostra quantas pendências e documentos entraram. Exportar não mostra resumo. |
| P31 | Ajustes | Pedir permissão de aviso só quando a pessoa ligar Avisos e deixar o app funcionando se ela negar. | Notificação não é pedida na abertura. Ligar Avisos abre explicação de 1 frase antes do pedido do sistema. Se negado, mostra como ativar depois. | [Apple HIG, Privacy; Settings](https://developer.apple.com/design/human-interface-guidelines/privacy) | em parte | O pedido de aviso vem logo depois de marcar o evento, o momento certo, mas sem uma frase antes do pedido do sistema. No web app não há aviso; vira arquivo de calendário em Ajustes. |
| P32 | Ajustes | No sync pago, não exigir teste de memória no login: aceitar colar senha e gerenciador de senhas, e explicar preço e o que muda em linguagem direta. | Campos de senha aceitam colar e preenchimento automático. Nenhum captcha de memória. Preço, renovação e o que sincroniza em até 4 linhas. | [WCAG 3.3.8, Accessible Authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) | em parte | Usa código em vez de senha. O texto manda "ver a ficha de loja" em vez de dizer o preço. |
| P33 | Barra de abas | Usar 4 abas com ícone e rótulo de uma palavra sempre visíveis, sem menu escondido. | 4 abas, cada uma com ícone e texto. Nenhum rótulo cortado com texto ampliado a 200%. Nenhuma aba Mais. | [NN/g, Mobile Navigation Patterns; Apple HIG, Tab bars; Material Design 3, Navigation bar](https://www.nngroup.com/articles/mobile-navigation-patterns/) | atende | 4 abas com ícone e rótulo de uma palavra. |
| P34 | Barra de abas | Manter a barra visível ao entrar em guias e detalhes, para a pessoa saber onde está. | Abrir um guia, um documento e o cadastro: a barra continua. Só some em tela modal temporária. | [Apple HIG, Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) | falha | Guia, pendência, Documentos e novo documento escondem a barra de abas. |
| P35 | Barra de abas | Mostrar a aba ativa com mais que cor (ícone cheio e rótulo em destaque) e preservar a posição de cada aba ao trocar. | Ícone ativo difere em forma ou peso. Contraste de 3:1 contra o fundo. Voltar a uma aba mostra o ponto onde parou. | [Apple HIG, Tab bars; WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | falha | A aba ativa muda só a cor; o desenho é o mesmo nos dois estados. |
| P36 | Texto e acessibilidade | Texto com contraste de pelo menos 4,5:1 (3:1 para texto grande) e controles de pelo menos 3:1. | Medir com ferramenta de contraste: corpo e rótulos 4,5:1, texto grande (24 px ou 18,5 px em negrito) 3:1, bordas de campo e ícones 3:1. | [WCAG 1.4.3 e 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | em parte | As cores da V2 passam AA. O texto de exemplo da busca usa o cinza que o DESIGN.md declara só pra ícone (4,1:1). |
| P37 | Texto e acessibilidade | Aceitar texto ampliado até 200% e tela de 320 px de largura sem corte e sem rolagem horizontal. | Com fonte do sistema a 200% nada é cortado nem sobreposto. Com 320 px de largura não há rolagem lateral. | [Apple HIG, Accessibility; WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | em parte | Com 320 px nenhuma das 4 abas rola de lado. O título da Central quebra e deixa "dia." sozinho na linha. Texto a 200% não foi testado. |
| P38 | Texto e acessibilidade | Respeitar a opção Reduzir movimento e evitar animação que não ajude a entender. | Ligar Reduzir movimento no aparelho: transições viram troca simples ou fade, sem parallax nem deslizes longos. | [WCAG 2.3.3, Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) | atende | O app quase não anima hoje. Não existe checagem de movimento reduzido no código pra quando animar. |
| P39 | Texto e acessibilidade | Não deixar a barra de abas, o botão + ou o teclado cobrirem o campo ou item em foco. | Ao abrir o teclado em qualquer campo, o campo e seu rótulo ficam visíveis. O último item de lista aparece inteiro acima da barra. | [WCAG 2.4.11, Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) | falha | Medido: o + cobre o fim do último cartão da Central ("Incluir no plano de saúde"). |
| P40 | Texto e acessibilidade | Dar nome falado a todo ícone sem texto e testar com leitor de tela. | Com VoiceOver ou TalkBack, cada ícone é lido com função clara (Marcar evento). Ordem de leitura segue a ordem visual. | [Material Design 3, FAB (nome acessível); gov.br DS, Microcopy](https://github.com/material-components/material-components-android/blob/master/docs/components/FloatingActionButton.md) | em parte | O + tem nome falado. Os 8 campos da Ficha e a chave da tela de bloqueio não têm, porque o rótulo não está ligado ao campo. |

Limites da leitura das fontes: as páginas do Apple HIG, do Material 3 e do gov.br/ds carregam por JavaScript. O texto foi lido pelo JSON público da Apple, pelos documentos do Material no GitHub e pelo repositório do Padrão Digital de Governo no GitLab. Os limites "5 a 7 itens por bloco", "até 3 telas de apresentação" e "até 3 campos obrigatórios" são régua do Acervo, não da fonte.

## Achados fora da lista

1. A Central se chama "Sua papelada, em dia." mesmo com prazo e documento vencidos na lista.
1. O + da Central, o atalho "Guias por evento" e a aba Guias levam pro mesmo lugar, e nenhum cadastra documento direto da Central.
1. A aba Guias mostra 49 guias numa lista só, sem categoria, com títulos em dois jeitos ("Faleceu um familiar" e "Aluguel: quais são os direitos do inquilino").
1. Avisos de sucesso saem em janela do navegador ("3 pendência(s) adicionada(s)... Ver central?").
1. Ajustes tem a linha "Tema, Automático, em breve", que não faz nada ainda.
1. Nenhum desenho à mão nas telas do app ainda.
1. Busca testada com 17 palavras: "casei", "bebê", "bebe", "nasceu" e "separação" voltam vazias; "morreu" não acha "Faleceu um familiar". A busca de `app/src/screens/GuiasScreen.tsx` procura a frase inteira dentro do título, do resumo e do evento.
1. Prazo vencido aparece como "vence em" na Central (`CentralScreen.tsx`) e na pendência (`PendenciaDetalheScreen.tsx`); os documentos já fazem certo (`logic/validadeDocumento.ts`).

