# Boas práticas de desenvolvimento, pesquisa de 05/10/2026

Pesquisa pedida por ela: "boas práticas, workflow, vamos fazer tudo bonitinho". Cobre estrutura de repositório, arquitetura Android, fluxo de git e CI/CD. Guia de referência pra quando o código começar, não é decisão fechada ainda.

## Estrutura de repositório open source

Documentação recomendada além do código: `README.md` como porta de entrada (o que é, pra quem, qual problema resolve, com badge de licença e status), `CONTRIBUTING.md` com o processo de contribuição e tempo de resposta esperado, `CODE_OF_CONDUCT.md` com a expectativa de conduta. [li na fonte, dev.to/erikaheidi e dev.to/github, 05/10/2026]

Este repositório já tem `README.md`, `AGENTS.md` e `DECISOES.md`. Faltam, pra quando o projeto abrir pra contribuição externa: `CONTRIBUTING.md` e `CODE_OF_CONDUCT.md`.

## Arquitetura Android, local-first

Bate com o que já foi decidido (dados só no celular, sem servidor): o padrão de 2026 pra app offline-first é o banco local (Room) como **fonte única da verdade**, a UI observa o banco de forma reativa via Kotlin Flow, toda ação do usuário muda o banco local na hora (feedback instantâneo), e trabalho de fundo (WorkManager) sincroniza com o que vier de fora quando houver rede. [li na fonte, dev.to/devanshu_patil e medium.com/@ahmed.ally2, 05/10/2026]

No caso do Acervo, o "de fora" é só o feed público de regras (GitHub Actions + GitHub Pages, já desenhado em `hub-vida-adulta-v1.md`), nunca dado da pessoa. Pilha sugerida pela pesquisa: Room (Flow), WorkManager, Jetpack Compose. [li na fonte, mesmas fontes acima]

## Fluxo de git

Pra projeto solo ou time pequeno, a pesquisa descarta Git Flow ("não use Git Flow se você é desenvolvedor solo") e recomenda GitHub Flow simplificado: um branch principal protegido, branches de funcionalidade curtos, tag pra cada versão lançada. Git Flow só compensa quando o projeto sustenta várias versões ao mesmo tempo em produção, o que não é o caso de um app só começando. [li na fonte, dasroot.net e gitkraken.com/blog, 05/10/2026]

## CI/CD, GitHub Actions

Pipeline básico: `actions/setup-java`, `./gradlew test` pros testes, `./gradlew assembleRelease` pro build. Boas práticas: separar o workflow de teste do de release, nunca commitar certificado de assinatura ou credencial, testar o build de release e não só o de debug, usar cache de build. [li na fonte, oneuptime.com e adiandrea.medium.com, 05/10/2026]

O Acervo já vai ter um workflow de Actions rodando (o coletor do feed público de regras); o de build/teste do app é um segundo workflow, separado.

## Do MVP ao lançamento

A pesquisa reforça o que já é decisão de vocês: validar antes de construir, e a primeira entrega faz **uma coisa bem feita**, não dez coisas pela metade. Isso já é o recorte da v0.1 aprovado (família como herói, três guias). [li na fonte, dev.to/teamcamp e dev.to/pipipi-dev, 05/10/2026]

## Não verificado

- Convenção de commit (Conventional Commits) e versionamento semântico: a busca não trouxe fonte específica pra Android/GitHub Actions, só prática geral. Não entra aqui sem conferir contra um guia dedicado.
- Nenhum vídeo específico do YouTube foi conferido ainda; a busca trouxe só texto. Se ela quiser um vídeo específico, pede o nome do canal ou título.
