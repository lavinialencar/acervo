# Briefing pro Antigravity: arte final do Acervo

**19/11/2026.** Direção já fechada com ela, nada aqui é pra reabrir discussão de estilo, só pra produzir o arquivo final.

**Atualização de 25/11/2026 (noite):** o app ganhou barra de abas embaixo (Central, Guias, Ficha, Ajustes) e 5 telas novas desde a versão usada nos prints atuais (`print-loja-*.png`, ainda sem a barra). Ponto 4 abaixo já reflete a lista certa pra refazer; os 5 arquivos de produção existentes ficam valendo até serem substituídos.

## Origem (passo zero, já feito)

- `padrao-de-estilo.md` e a página "Direção de Design" (Notion) lidos antes de propor qualquer coisa.
- Três direções com metáfora de papel (carimbo, fichário, régua) foram feitas e recusadas por ela em 19/11/2026: "não parece identidade de aplicativo".
- Direção aprovada: **Direção D, "Nós"**, a partir de duas referências que ela apontou na hora — **Evernote** (ação colorida, cards, botão de ação central em destaque) e **Arc Browser / Linear** (acabamento de produto moderno, tipografia única, zero look de papelada).
- Peça de aprovação: `https://claude.ai/artifact/UEwC3pGJoMMgzU9DTR43eJ` (canvas "Acervo, identidade"), artboards `Marca.dc.html` e `Tela.dc.html`.
- Sistema completo, com cor, tipografia e regra de uso: `DESIGN.md`, na raiz do repositório `~/Developer/acervo`.

## O que pedir pra produzir

1. **Símbolo final em SVG limpo** (vetor de produção, não o rascunho de posicionamento do canvas): grafo de até 5 nós, círculos de tamanho variado ligados por linha fina, cor chapada (nunca gradiente), linhas sempre na cor `tinta` (#15171C). Precisa funcionar sozinho, sem o nome "Acervo" ao lado, legível pequeno (até 24px).
2. **Ícone do app**, todos os tamanhos exigidos por App Store (1024×1024 sem transparência, cantos retos, a loja arredonda sozinha) e Google Play (512×512 PNG com transparência, mais o adaptive icon de camadas, foreground e background separados).
3. **Imagem de capa / feature graphic da Google Play** (1024×500), usando o símbolo e a cor de marca, sem telas do app dentro (regra da própria loja).
4. **Prints de loja**, a partir das telas reais do app (já restilizadas com a Direção D, em `app/src/screens/`), não telas inventadas. Lista atualizada em 25/11/2026, com a barra de abas visível em toda tela que não for onboarding ou empilhada por cima dela: Primeira abertura (onboarding, passo 1, com o símbolo), Central de pendências, Guias por evento, Detalhe de um guia, Ficha de emergência. Texto de apoio em cada print, ver `docs/loja/descricao-lojas.md`, seção "O que aparece nos prints de loja" (conferir se bate com a lista nova antes de produzir).

## O que não fazer

- Nada de gradiente, sombra difusa, glassmorfismo ou ícone de linha dentro de círculo pastel — tudo isso é red flag de IA já catalogado em `padrao-de-estilo.md`.
- Não inventar cor nova fora da tabela do `DESIGN.md`, seção 2. Precisa de uma cor que não existe lá (ex. um quarto acento), parar e perguntar antes.
- Não usar a logo ou a paleta de outra marca dela (Cafuaçu, Tekko, lavs) — o Acervo tem token próprio.
- Não gerar foto de gente (banco de imagem) nos prints de loja — são telas reais do app.

## Onde a peça volta

Arquivo final volta pro repositório `~/Developer/acervo`, pasta `docs/design/producao/` (criar se não existir), com o nome do arquivo descrevendo a peça (`icone-app-1024.png`, `feature-graphic-play.png`, `print-loja-01-central.png` etc.), mais uma linha no `DESIGN.md`, seção 11, marcando a pendência como feita.
