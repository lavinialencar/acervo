# Referências de design, captura de 05/10/2026

Capturado a partir de print mandado por ela (Mobbin estava bloqueado pra leitura direta nesta sessão). Pesquisa de inspiração visual, não decisão de identidade ainda.

## ClickUp (iOS)

**Link:** https://mobbin.com/apps/click-up-ios-1483e5b8-4f27-4bc5-b5c6-30382b3fc2dd/70ff6957-a097-4f2e-a52f-bdbc61d888db/screens
**Tipo:** produtividade, gestão de tarefa

**Paleta:** roxo/índigo como cor de ação (botão flutuante, ícone ativo da aba), fundo branco, vermelho só pra urgência (flag "URGENT"), cinza pra prioridade baixa.

**Tipografia observada:** sans-serif limpa, título em negrito, texto de apoio em cinza claro.

**Estrutura:**
- Busca no topo, logo abaixo uma fileira de abas que rola na horizontal (Recents, Favorites, Spaces, Docs, Dashboards).
- Lista de atividade agrupada por data ("10 Nov", "8 Nov"), cada item com um ícone diferente conforme o tipo (bolinha de tarefa, lista, documento).
- Quadro com seções recolhíveis por prioridade (URGENT, LOW), cada seção com bandeira colorida e "Add new Task" já embutido na lista.
- Botão de ação flutuante, roxo, sempre visível no canto inferior direito.
- Barra de baixo com 4 itens: Home, Create (destacado, ícone circular), Inbox, My Work.
- Dashboard com cards de gráfico (barra), "View more" com seta pra abrir mais.

**O gesto:** agrupar por data com ícone de tipo é o que deixa a lista escaneável sem abrir nada, você reconhece o que é só pelo ícone. O botão "Create" ganha tratamento visual diferente dos outros três da barra, pra nunca se perder como ação principal.

**Onde não serve:** ClickUp é ferramenta de trabalho em equipe, com muita ação simultânea (atribuir, comentar, dashboard de time). O Acervo é uso individual, sem colaboração multiusuário na v0.1; não copiar a complexidade, só o princípio de agrupar por data e destacar a ação principal.

## Evernote (iOS)

**Link:** https://mobbin.com/apps/evernote-ios-fac8df3d-50aa-49fe-aafd-46ed38fb30bb/9df01a1b-fa7b-4deb-a74e-0a72d12f5660/screens
**Tipo:** produtividade, notas e tarefas

**Paleta:** verde (ação "New note"), roxo (ação "New task"), amarelo (bloco de anotação rápida tipo post-it), fundo branco, texto preto.

**Tipografia observada:** saudação grande no topo ("My Evernote"), data em cinza claro embaixo, texto normal em preto.

**Estrutura:**
- Saudação + busca no topo ("Find any note, task or document").
- Banner de onboarding ("Complete your setup").
- Dois cards grandes lado a lado, cada um uma ação (New note, New task), com dobra visual no canto.
- Grade de 4 atalhos menores (Event, Notebook, Audio, Camera), ícone em cima, texto embaixo.
- "Scratch Pad": bloco amarelo tipo post-it, editável ali mesmo na tela inicial, sem precisar abrir nada.
- Barra de baixo com 5 itens: Create (destacado, azul, círculo), Notes, Notebooks, Tasks, Calendar.

**O gesto:** a tela inicial é organizada por ação, não por conteúdo. Em vez de abrir mostrando "suas notas", abre perguntando "o que você quer criar". O Scratch Pad reduz a fricção de captura a zero, nem precisa tocar em "nova nota".

**Mais dois prints, mesma referência:**
- **Tarefas agrupadas por horizonte relativo** ("Today", "Tomorrow", "This Week", "Someday"), não por data exata. Bate direto com o que o Acervo precisa pra prazo "sem data fixa ainda" ou prazo tipo prática (sem norma obrigando dia certo).
- **Nota com imagem anotada**: foto de uma página de livro com marcação por cima (círculo, seta, destaque "Important"), check verde de "lido", e o texto da imagem extraído embaixo como lista. É o mesmo princípio que o Acervo precisa pra foto de caderneta de vacinação ou documento: a imagem fica, mas o dado relevante também vira texto buscável ao lado.

**Onde não serve:** o Acervo não é app de criação de conteúdo livre, é prazo e documento com fonte. "O que você quer criar" não encaixa, porque o usuário não está criando do zero, está guardando o que já existe (documento, prazo). O que serve de verdade daqui é o Scratch Pad como conceito, o agrupamento por horizonte relativo, a anotação sobre imagem, e o tratamento visual do botão de ação central na barra.

## Padrão que se repete nos dois

Botão de ação central na barra de baixo ganha destaque visual (cor cheia, formato diferente, às vezes elevado), nunca fica igual aos outros ícones da barra. Isso é direto aplicável ao "Mais" do Acervo, ou a um futuro botão de captura rápida.
