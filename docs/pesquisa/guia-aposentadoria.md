# Guia Aposentadoria, pesquisa, 05/10/2026

Consulta feita em 05/10/2026. Tema sensível (previdência, regra que muda com reforma e com o calendário de transição). Segue a regra do `AGENTS.md`: cada fato rotulado, URL e data, prazo classificado como legal, regulamento, prática ou sem prazo.

## Aviso sobre acesso às fontes (leia antes do resto)

Nesta sessão de pesquisa, **todo domínio `gov.br` e `leg.br` foi bloqueado pelo proxy de rede** (erro `EGRESS_BLOCKED`, "Access to ... is blocked by the network egress proxy"), nas seguintes tentativas, todas em 05/10/2026:

- `www.gov.br/inss/...` (várias páginas: aposentadorias, aposentadoria por incapacidade permanente, notícia sobre regras de 2026)
- `www.gov.br/pt-br/servicos/...` (páginas de serviço do benefício por incapacidade)
- `meu.inss.gov.br`
- `www.planalto.gov.br` (texto da EC 103/2019)
- `legis.senado.leg.br` e `www2.camara.leg.br` (texto da EC 103/2019 e normas)

Ou seja: **não consegui abrir nenhuma fonte primária oficial diretamente** (nem INSS, nem Meu INSS, nem Planalto, nem Câmara/Senado). Isso não é um 403 de uma página específica, é bloqueio de rede do ambiente desta sessão para o domínio inteiro. Segui a regra "página bloqueada: diga qual e que não leu, não contornar bloqueio".

Como consequência, **nenhum fato abaixo está rotulado `[li na fonte]`**. Tudo vem de busca (`WebSearch`), que por sua vez cita e resume páginas (inclusive páginas oficiais do gov.br, que aparecem nos resultados de busca mas não puderam ser abertas). Pela regra do repositório, resumo de ferramenta conta como `[terceiro]`, não como leitura. Os números abaixo aparecem repetidos em várias fontes (bancas de advocacia previdenciária, portais de notícia) e nos títulos de páginas oficiais do INSS que apareceram na busca, mas sem ter lido o texto oficial eu não posso confirmar que são exatamente isso que a norma diz, nem a data de vigência exata, nem eventuais exceções.

**Antes de este guia entrar no app, alguém precisa:** (a) tentar de novo em ambiente sem esse bloqueio de rede, ou (b) abrir manualmente `gov.br/inss`, `meu.inss.gov.br` e o texto da EC 103/2019 no Planalto e confirmar cada número. Até isso acontecer, trato todo o conteúdo como não confirmado em fonte primária.

## O que o app vai e não vai fazer aqui (regra fixa, repetir na tela)

- O app **nunca calcula o valor do benefício** (proibido pela regra do Acervo, sem exceção).
- O app **nunca diz "você já pode se aposentar" ou "faltam X anos para você"**. Isso depende do CNIS completo e correto da pessoa e de regras com data de corte que mudam ano a ano; só o INSS, pelo simulador oficial do Meu INSS, pode calcular isso caso a caso.
- O app mostra: o nome da modalidade, o que ela exige em tese (idade, tempo de contribuição, pontos, pedágio), a fonte da regra, a data da consulta, e um link para o simulador oficial ou para o INSS.
- Toda regra de prazo ou valor numérico mostrada na tela carrega o rótulo de confiança e a data de verificação. Nenhuma regra numérica entra sem fonte.

## 1. Modalidades de aposentadoria hoje (RGPS, trabalhador urbano/rural fora de regime próprio)

Tudo abaixo é `[terceiro]`, cruzado entre várias fontes de busca em 05/10/2026, sem leitura direta da norma. Falta confirmação em fonte primária.

### 1.1 Aposentadoria por idade

- Regra permanente (quem começou a contribuir depois de 13/11/2019, Emenda Constitucional 103/2019): mulher 62 anos; homem 65 anos. `[terceiro]`
- Tempo de contribuição mínimo citado junto com a idade: mulher 15 anos; homem 20 anos (esse valor para homem é dito como resultado de um aumento progressivo previsto na própria reforma, não confirmei o texto). `[terceiro]`, **[não verifiquei]** a diferença entre a carência de 180 contribuições mensais e o tempo de contribuição de 20 anos citado para o homem — fontes diferentes descrevem isso de forma um pouco distinta, pode haver erro de alguma delas.
- Carência (número mínimo de contribuições mensais) citada: 180 contribuições mensais (equivalente a 15 anos). `[terceiro]`
- Classificação do prazo/regra: **legal** (fixado por Emenda Constitucional e lei, não é recomendação).

### 1.2 Aposentadoria por tempo de contribuição, hoje chamada "aposentadoria programada", com regras de transição

A reforma de 2019 (EC 103/2019) extinguiu a aposentadoria por tempo de contribuição "pura" para quem entrou depois dela, e criou regra permanente nova mais regras de transição para quem já contribuía antes de 13/11/2019. Todo o bloco é `[terceiro]`.

**Regra permanente (quem entrou no sistema depois de 13/11/2019, "aposentadoria programada"):**

| | Idade | Tempo de contribuição | Carência |
|---|---|---|---|
| Mulher | 62 anos | 15 anos | 180 meses |
| Homem | 65 anos | 20 anos | 180 meses |

`[terceiro]`, não verifiquei no texto da EC 103/2019.

**Regras de transição (só para quem já contribuía antes de 13/11/2019), números citados para 2026:**

| Regra | Como funciona | Mulher em 2026 | Homem em 2026 |
|---|---|---|---|
| Por pontos | Idade + tempo de contribuição somados; a pontuação exigida sobe 1 ponto por ano desde 2019 | 93 pontos, tempo mínimo de contribuição 30 anos | 103 pontos, tempo mínimo de contribuição 35 anos |
| Idade mínima progressiva | Tempo de contribuição fixo, idade mínima sobe 6 meses por ano | 59 anos e 6 meses, 30 anos de contribuição | 64 anos e 6 meses, 35 anos de contribuição |
| Pedágio de 50% | Só para quem, em 13/11/2019, estava a até 2 anos de completar o tempo (30 mulher / 35 homem); paga o tempo que faltava + 50% dele; sem idade mínima | tempo que faltava em 13/11/2019 + 50% | tempo que faltava em 13/11/2019 + 50% |
| Pedágio de 100% | Idade mínima + o dobro do tempo que faltava em 13/11/2019; sem redutor no cálculo (dito como vantagem) | 57 anos + 30 anos de contribuição + dobro do tempo que faltava | 60 anos + 35 anos de contribuição + dobro do tempo que faltava |

Fontes de busca que citam esses números (inclusive uma página de notícia do próprio `gov.br/inss`, "Regras de transição mudam os requisitos para aposentadoria em 2026", que não consegui abrir): `[terceiro]`. Classificação do prazo/regra: **legal** quanto à existência da regra de transição (vem da Emenda Constitucional); os números que mudam ano a ano (pontos, meses de idade) são de **regulamento/cronograma legal** dentro da própria emenda, não "prática".

**Atenção para o app:** os números de pontos e idade sobem todo mês de janeiro. Qualquer tela que mostre esses números precisa de data de verificação visível e aviso de que pode ter mudado.

### 1.3 Aposentadoria por incapacidade permanente (antiga "aposentadoria por invalidez")

- Exige três coisas, segundo fontes de busca que citam a página oficial `gov.br/inss/.../aposentadoria-por-incapacidade-permanente` (página não aberta diretamente): (1) incapacidade total e permanente para o trabalho, atestada por perícia do INSS; (2) qualidade de segurado; (3) carência mínima de 12 contribuições mensais, dispensada em caso de acidente de qualquer natureza ou algumas doenças graves listadas em lei/regulamento (lista de doenças não verificada aqui). `[terceiro]`
- Documentos médicos citados: laudo, relatório ou atestado legível, sem rasura, com nome completo do paciente, data de emissão, assinatura e identificação do profissional (CRM, CRO ou RMS) e indicação da doença ou CID. `[terceiro]`
- Existe também um adicional de 25% sobre o valor da aposentadoria por incapacidade permanente para quem precisa de ajuda permanente de outra pessoa (gov.br/pt-br/servicos/solicitar-acrescimo-de-25-por-cento-..., página vista só no título da busca, não aberta). **Isso é só descrição do que existe, o app nunca calcula esse valor.** `[terceiro]`
- Classificação: **legal** quanto à existência do benefício e aos três requisitos; **sem prazo** para pedir (a pessoa pode solicitar quando a incapacidade ocorrer, não há prazo de decadência para dar entrada em si, mas há prazo para o INSS decidir, ver seção 4).

## 2. Documentos para dar entrada, citados pelas fontes de busca

Lista combinada de várias fontes `[terceiro]`, sem confirmação em página oficial:

- Documento de identificação com foto (RG, CIN, CNH ou CTPS)
- CPF
- Comprovante de residência
- Carteira de Trabalho (CTPS, física ou digital) e carnês de contribuição, quando houver
- Extrato do CNIS (Cadastro Nacional de Informações Sociais), tirado no Meu INSS
- Certidão de nascimento ou casamento
- Documentos de tempo especial ou rural, quando for o caso (não detalhado aqui, fora do escopo pedido)
- Para incapacidade permanente: laudo/atestado médico com CID, nos termos da seção 1.3
- Procuração, se for pedido por terceiro

Classificação: **sem prazo** fixo para reunir os documentos (é prática recomendada antes de pedir, não uma obrigação legal com data).

## 3. Onde e como dar entrada

Segundo fontes de busca (nenhuma aberta diretamente), o pedido pode ser feito por três canais:

1. **Meu INSS** (site `meu.inss.gov.br` ou aplicativo): login com CPF e senha gov.br, opção "Novo Pedido" ou buscar o nome do benefício em "Do que você precisa?".
2. **Central 135**: atendimento por telefone, segunda a sábado, das 7h às 22h, usado tanto para pedir quanto para agendar atendimento presencial.
3. **Presencial**: só com agendamento prévio feito pelo Meu INSS ou pelo 135.

`[terceiro]`. Classificação: **prática/procedimento do órgão**, não uma norma com prazo.

### Simulador oficial

Existe um simulador oficial de aposentadoria dentro do Meu INSS ("Simular Aposentadoria"), citado em notícias do próprio `gov.br/inss` e em uma página de serviço `gov.br/pt-br/servicos/simular-aposentadoria` (nenhuma aberta diretamente). Ele usa os dados que já estão no CNIS da pessoa para dizer quanto tempo falta ou se a pessoa já cumpre os requisitos, em várias regras diferentes (idade, pontos, pedágio etc.). `[terceiro]`

**Esse é o simulador para o qual o app deve apontar a pessoa**, porque o Acervo nunca faz essa conta.

## 4. Checagem do CNIS

- O CNIS é a base de dados onde o INSS registra vínculos de trabalho e contribuições. O simulador oficial e o próprio pedido de aposentadoria usam só o que está nessa base — vínculo que não está lá, por erro ou falta de recolhimento da empresa, não entra na conta. `[terceiro]`
- Um vínculo "em aberto" ou sem remuneração registrada aparece no extrato, mas não é automaticamente contado. `[terceiro]`
- Correção de vínculo faltante, segundo fontes de busca: ligar para a Central 135 e pedir "Atualização de Vínculos e Remunerações", depois anexar documentação comprobatória pelo Meu INSS (CTPS, holerites, declaração da empresa com CNPJ, GFIP, extrato do FGTS). `[terceiro]`
- Prazo de análise desse pedido de atualização: cerca de 45 dias, citado por fontes de busca (sem confirmar se é prazo legal fixo ou médio observado). **[não verifiquei]** se é prazo legal ou só prática/estimativa.
- Classificação da checagem do CNIS em si: **sem prazo** fixo para a pessoa fazer (quanto antes, melhor, é recomendação). O prazo de 45 dias de resposta do INSS, se confirmado, seria **regulamento/prática administrativa**, não vi a base legal exata.

## 5. Prazo do INSS para analisar e responder o pedido de aposentadoria

Fontes de busca citam prazos diferentes para tipos diferentes de benefício, atribuídos à Lei 8.213/1991 e à Lei 9.784/1999 (nenhuma lida diretamente):

| Benefício | Prazo citado |
|---|---|
| Aposentadorias, exceto por incapacidade | 90 dias |
| Aposentadoria por incapacidade permanente | 45 dias |
| Pensão por morte | 60 dias |
| Lei geral do processo administrativo federal (9.784/1999) | 30 dias, prorrogável por mais 30 |

`[terceiro]`, **[não verifiquei]** os artigos exatos de cada lei. Uma fonte também citou um prazo de "45 dias para implantar o pagamento após deferido", que pode estar sendo confundido com o prazo de análise — os dois prazos (decidir vs. pagar depois de decidido) apareceram descritos de forma inconsistente entre as fontes.

Classificação: **legal** quanto à existência de um prazo (se os números acima se confirmarem na lei), mas os valores específicos de cada benefício **não foram verificados em fonte primária**.

## Não verificado

- Todo o conteúdo deste arquivo é `[terceiro]` ou `[não verifiquei]`; nenhuma página `gov.br` ou `leg.br` pôde ser aberta nesta sessão (bloqueio de rede, ver seção no topo). Antes de usar qualquer número aqui no app, alguém precisa reabrir e confirmar em: `gov.br/inss`, `meu.inss.gov.br`, texto da EC 103/2019 no Planalto, e a Lei 8.213/1991 atualizada.
- Diferença entre "20 anos de contribuição" e "180 meses de carência" para homem na aposentadoria por idade: fontes se contradizem ou são imprecisas, não resolvido aqui.
- Lista de doenças que dispensam carência na aposentadoria por incapacidade permanente: não pesquisada em detalhe, fora do escopo desta rodada.
- Prazo exato e base legal para o INSS corrigir vínculo no CNIS (os "45 dias" citados): não confirmado se é prazo legal, regulamento ou só prática observada.
- Regras específicas de aposentadoria especial (atividade de risco/insalubre) e de trabalhador rural: não pesquisadas, fora do escopo que foi pedido para esta rodada.
- Regras de transição para servidor público (RPPS): fora do escopo, este guia trata só do Regime Geral (RGPS).
- Qualquer mudança de regra publicada depois de 05/10/2026 não está refletida aqui.
