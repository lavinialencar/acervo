# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

## Users

Adulto no Brasil no meio de um momento da vida adulta (morte na família, bebê nasceu, golpe do Pix, multa, mudança, rescisão, separação) que precisa saber o que fazer, até quando e o que levar. Chega no susto, pela busca, quase sempre no celular; volta nos meses seguintes pra acompanhar os prazos.

## Product Purpose

O Acervo tem duas partes que trabalham juntas:
1. **Site de guias** (https://acervodocs.com): guias grátis por momento da vida, com prazo, fonte oficial e data de conferência em cada passo.
2. **App local, grátis e aberto:** marca a data do evento, calcula cada prazo e guarda tudo no aparelho, com ficha de emergência.

Sucesso é a pessoa cumprir os prazos que importam sem precisar entender a lei sozinha.

## Positioning

A fonte manda, o Acervo só reúne. Cada prazo traz a lei ou o órgão, o link e a data em que foi conferido, e diz se é prazo da lei, regulamento, recomendação ou sem prazo. Guias públicos e conferidos, num app sem conta.

## Operating Context

O site é achado pela busca do Google, do Bing e das IAs; o fim de cada guia oferece o app. O app funciona sem conta e sem internet; a sincronização é opcional, cifrada de ponta a ponta e paga. Crescimento 100% orgânico, sem anúncio pago.

## Capabilities and Constraints

- Sem conta, dados no aparelho; sync cifrado (AES-256-GCM) opcional.
- Código GPL-3.0 (app) e AGPL-3.0 (servidor de sync); guias em CC BY-SA 4.0.
- Todo prazo novo é lido na fonte antes de entrar; o que não foi lido aparece como "não conferido".
- Site em Astro (`site/`), app em Expo e React Native (`app/`), servidor em Cloudflare Worker (`sync-server/`).

## Brand Commitments

Nome Acervo. Identidade V2 em `DESIGN.md` (29/11/2026): símbolo "a." no bloco, DM Sans no título e Inter no resto (o nome e o símbolo seguem na Rubik, em curva), azul `#4051B5` em pouca dose, linha sempre reta, desenho à mão com um nó colorido. Voz calma e precisa: palavra direta, sem pêsames, sem parabéns, sem alarme, jargão explicado.

## Evidence on Hand

Em 29/11/2026: 51 guias no site, 1.050 passos, 1.011 lidos na fonte, 249 links oficiais (`DECISOES.md`, parte 13). Sem depoimento, sem número de usuário e sem avaliação de loja ainda: nada disso pode ser inventado.

## Product Principles

1. A fonte manda: nenhum prazo sem lei, link e data.
2. Calmo e preciso: o cuidado aparece na ordem, não em emoção declarada.
3. Pega no susto, segura na rotina.
4. Tudo no aparelho da pessoa, sem conta.

## Accessibility & Inclusion

Texto em contraste AA no mínimo. Leitura em momento de estresse: frase curta, um passo por vez, jargão explicado na primeira vez. Movimento reduzido respeitado.
