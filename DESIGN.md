# DESIGN.md — Acervo

## 0. Governança

**V1, 19/11/2026.** Primeira versão. Fonte da verdade: este arquivo, no repositório `~/Developer/acervo`. Peça visual aprovada em `https://claude.ai/artifact/UEwC3pGJoMMgzU9DTR43eJ` (canvas "Acervo, identidade"), artboards `Marca.dc.html` e `Tela.dc.html`.

**O que foi testado e descartado antes desta versão:** três direções com metáfora de papel (carimbo de cartório, aba de fichário, régua de linha do tempo) foram feitas e recusadas em 19/11/2026 ("odiei tudo, não parece identidade de aplicativo"). O motivo apontado por ela: pareciam peça impressa, não identidade de app de verdade (ícone, cor de UI, chrome de interface). Guardado aqui pra não repetir.

## 1. Direção

**O Acervo é um grafo: pessoa, documento, evento e regra são nós que se ligam.** A identidade não inventa símbolo de fora, ela mostra o que o app já é por dentro. É essa a frase que resolve qualquer dúvida de aplicação nova.

Referências que a autora escolheu pra chegar aqui: **Evernote** (ação colorida, cards, botão de ação central sempre destacado — já capturado em `docs/pesquisa/referencias-design.md`) e **Arc Browser / Linear** (acabamento de produto moderno, tipografia única e disciplinada, zero look de papelada). A combinação: a energia de ação do Evernote, com a contenção e a qualidade de execução do Arc/Linear. Fundo claro, não escuro — exceção ao hábito geral dela de preferir fundo escuro em card (`padrao-de-estilo.md`), porque aqui a referência explícita (Evernote) manda.

## 2. Cor

| Token | Hex | Papel |
|---|---|---|
| `tinta` | `#15171C` | texto principal, ícone de ação primário, fundo do botão flutuante |
| `papel` | `#FFFFFF` | fundo principal |
| `papel-fosco` | `#FAFAFB` / `#F4F4F6` | fundo de card, fundo de tela ao redor do app (fora do cartão) |
| `linha` | `#ECECEF` / `#EDEDEF` | borda de card, divisor |
| `texto-fraco` | `#5B5F68` / `#8A8D94` | subtítulo, legenda, rótulo auxiliar |
| `no` (marca) | `#3A4DE8` | cor de marca e de ação primária. Nunca usar o indigo padrão do Tailwind (`#6366f1`) |
| `no-confirmado` | `#1F9D6C` | nó do tipo "confirmado" / documento ok |
| `no-atencao` | `#E2A33B` | nó do tipo "evento" / atenção |

**Regras de cor.** `papel` é fundo sempre. `tinta` é texto e o botão de ação central (nunca os três acentos coloridos — eles marcam tipo de nó, não ação). Cada acento colorido (`no`, `no-confirmado`, `no-atencao`) aparece como o pontinho do nó e, no máximo, em um selo de etiqueta pequeno — nunca pintando um card inteiro. Essa é a aplicação do princípio dela "cor concentrada, nunca espalhada igual": um nó, uma cor, nunca a tela inteira.

**Isto não substitui o selo de tipo de prazo.** O selo "prazo legal / regulamento / recomendação / sem prazo" (`BadgeTipoPrazo`, já no código) é semântica de conteúdo, não cor de marca — mantém a paleta própria dele (vermelho para legal, âmbar para regulamento, verde para recomendação, cinza para sem prazo), coexistindo com a cor de marca sem se misturar.

**Contraste.** `tinta` (#15171C) sobre `papel` (#FFFFFF): 18.1:1, passa AAA. `no` (#3A4DE8) sobre `papel`: 5.4:1, passa AA pra texto normal. `texto-fraco` (#5B5F68) sobre `papel`: 7.1:1, passa AAA.

**Por que mudou.** Substitui as cores usadas no primeiro esqueleto do app (18/11/2026, antes da identidade existir): fundo `#FFFFFF` continua, mas o verde `#1B5E20` de ação e o vermelho `#B3261E` de ênfase do protótipo inicial saem; o verde e o âmbar continuam existindo, só que como cor de nó, não como cor de botão.

## 3. Tipografia

Uma família só: **Inter** (Google Fonts), do título ao número. É a mesma disciplina do Arc/Linear: hierarquia por peso e tamanho, nunca por trocar de fonte.

| Papel | Peso | Tamanho | Observação |
|---|---|---|---|
| Título de tela (hero) | 800 | 28–34px | `letter-spacing: -0.02em` |
| Subtítulo | 500 | 14px | `texto-fraco` |
| Corpo | 400–600 | 13–15px | |
| Número / data | 600–700 | varia | números tabulares quando houver lista de datas |
| Rótulo pequeno (eyebrow, selo) | 600–700 | 10–11px | caixa alta, `letter-spacing: 0.08–0.12em` |

**Fallback:** `system-ui, sans-serif`. **Cobertura de acento:** Inter cobre `ç`, `ã`, `õ` sem problema (Google Fonts, charset latin + latin-ext).

## 4. Marca

**O símbolo:** um pequeno grafo de 5 nós (círculos de tamanho e cor variados) ligados por linhas finas — nunca mais que 5 nós no símbolo reduzido, pra não virar mancha. Cores do símbolo: pelo menos um nó em `no` (#3A4DE8), o resto pode variar entre `no-confirmado`, `no-atencao` e `tinta`. Linhas sempre em `tinta`, nunca coloridas.

**Pode:** usar o símbolo sozinho (ícone de app, favicon) ou com o nome "Acervo" ao lado, nesta ordem (símbolo à esquerda). Fundo branco ou `papel-fosco` atrás do símbolo.

**Não pode:** gradiente em nenhum nó ou linha (símbolo é sempre chapado — ver "Forma e profundidade"); mais de 5 nós no símbolo reduzido; girar o símbolo; esconder uma letra dentro dele (ela já recusou essa ideia pro favicon pessoal — vale aqui também); usar como padrão de fundo repetido (isso é ideia de outra direção já descartada, não desta).

## 5. Espaçamento e grade

Escala de 4px. Raio de borda: 10px em botão pequeno e selo, 14–16px em card, 36px no "device frame" de mockup (não existe na UI real, só no comp de apresentação). Padding padrão de tela: 24px nas laterais.

## 6. Forma e profundidade

**Sem gradiente em nenhuma peça de marca ou símbolo** — é a regra mais importante desta identidade, porque foi o motivo de recusa anterior ter saído de uma direção com textura de carimbo/papel; a nova direção evita qualquer tentação de "modernizar" com gradiente também. Sombra existe só no botão de ação flutuante (FAB) e no device frame de apresentação: sombra dura, nunca blur difuso genérico de card plano.

## 7. Componentes

- **Card de pendência:** fundo `papel-fosco`, borda `linha`, raio 14px, pontinho do nó à esquerda (10px, cor do tipo), título em `tinta` 600, legenda em `texto-fraco`, selo de tipo de prazo à direita (paleta própria do selo, não a de marca).
- **Botão de ação flutuante (FAB):** círculo 60px, fundo `tinta`, ícone branco, sombra dura. É o botão de "marcar evento" — mantém o padrão já visto em ClickUp e Evernote (botão central sempre com tratamento diferente dos outros).
- **Card de atalho (duplo, topo da Central):** dois cards lado a lado, um em `no` com texto branco (ação de destaque, ex. "Guias por evento"), outro em `papel-fosco` com texto `tinta` (ação secundária, ex. "Ficha de emergência").
- **Barra de abas (24/11/2026, ela apontou a falta: "não tem barra de menu no app?").** 4 abas fixas, sem rótulo de marca pintada: Central, Guias, Ficha, Sync. Ícone e rótulo em `texto-fraco-mais` quando inativo, `no` quando ativo; fundo `papel`, fio `linha` no topo da barra, sem destaque de ação central (o Acervo não tem uma ação de captura rápida tipo "novo" ainda). GuiaDetalhe continua empilhado por cima das abas (a barra some nessa tela, volta ao fechar).

## 8. Ilustração e imagem

Nenhuma ilustração figurativa por enquanto. O único elemento gráfico de marca é o grafo de nós (símbolo, seção 4). Quando o app precisar de ilustração (tela vazia, onboarding), ela nasce do mesmo vocabulário: nós e linhas, nunca personagem ou cena.

**Exceção do site de guias (29/11/2026, escolha dela):** as ilustrações do site são de **traço seco à mão, a mesma técnica dos guias da Cafuaçu** (filtros `seco` e `seco-fino` em `site/src/components/Filtros.astro`), em `tinta` sobre `papel-fosco-forte`, com **um nó colorido da marca** em cada desenho (`site/src/components/Desenho.astro`). Objeto do dia a dia (flor, sapatinho, casa, pasta, documento, carro, tesoura, celular, calendário, ampulheta), nunca personagem. Linha de interface (linha do tempo, nós, divisores, conectores) é **reta**, sem filtro (regra dela, 29/11/2026: "todas as linhas têm que ser reta normal"); o traço à mão fica só nas ilustrações. O app continua sem ilustração figurativa.

## 9. Aplicações

| Peça | Assinatura | Fundo |
|---|---|---|
| Ícone do app (App Store / Play) | símbolo sozinho | `papel` |
| Tela do app | símbolo não aparece solto, só na splash/loading | `papel` |
| Landing page | símbolo + nome no topo | `papel` |
| Selo "confirmado na fonte" dentro de um guia | pontinho `no-confirmado` ao lado do texto, não um carimbo | `papel-fosco` |

## 10. Voz

Direta, sem gíria forçada, frases curtas. Nunca travessão (regra de toda peça dela). Nunca tom de conselho ("você deveria") — o Acervo informa, mostra fonte e prazo, não recomenda. Caixa alta só em rótulo pequeno (eyebrow, selo), nunca em frase inteira.

## 11. Pendências e descartado

**Pendências:**
- [x] Aplicar a paleta nos componentes já existentes do app (`BadgeTipoPrazo`, `CentralScreen`, `GuiasScreen`, `GuiaDetalheScreen`, `FichaEmergenciaScreen`).
- [x] Carregar a tipografia Inter de verdade no app (24/11/2026). Até aqui o código usava a cor certa mas a fonte do sistema, nunca Inter — provável motivo de "não to curtindo" na primeira olhada no app rodando.
- [x] Construir a barra de abas de baixo (24/11/2026), pendência nova desta sessão (ver seção 7).
- [x] Desenhar o símbolo final em SVG limpo (o da peça de aprovação é rascunho de posicionamento, não arquivo de produção) — concluído em `docs/design/producao/simbolo-acervo.svg` e `marca-acervo.svg`.
- [x] Ícone do app em todos os tamanhos exigidos por App Store e Google Play — concluído em `docs/design/producao/` (`icone-app-1024.png`, `icone-play-512.png`, adaptive foreground/background em PNG e SVG).
- [x] Screenshots de loja e feature graphic — concluído em `docs/design/producao/` (5 prints de loja em 1284×2778 e `feature-graphic-play.png` em 1024×500).

**Descartado:**
- **Carimbo e protocolo** (fundo grafite, selo vermelho tipo carimbo de cartório). Recusado 19/11/2026: "não parece identidade de aplicativo".
- **Fichário e aba** (fundo creme, aba de pasta verde). Mesma recusa, mesma data.
- **Régua e linha do tempo** (fundo escuro, acento âmbar, numerais grandes tipo marcador). Mesma recusa, mesma data. Note que o motivo da recusa não foi a cor nem a tipografia dessas três, foi a metáfora de peça impressa/física dominando a composição inteira — por isso esta direção nova evita qualquer elemento que pareça objeto físico (carimbo, pasta, régua) e fica só no vocabulário de interface (nó, card, botão).
