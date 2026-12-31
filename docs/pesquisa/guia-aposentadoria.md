# Guia Aposentadoria, pesquisa, 05/10/2026

**Reconferido em 18/11/2026, com acesso normal à rede.**

Consulta feita em 05/10/2026. Tema sensível (previdência, regra que muda com reforma e com o calendário de transição). Segue a regra do `AGENTS.md`: cada fato rotulado, URL e data, prazo classificado como legal, regulamento, prática ou sem prazo.

## Aviso sobre acesso às fontes (histórico da sessão de 05/10/2026, mantido para registro)

Na sessão de 05/10/2026, todo domínio `gov.br` e `leg.br` foi bloqueado pelo proxy de rede daquele ambiente, então nenhuma fonte primária pôde ser aberta diretamente e tudo ficou `[terceiro]`/`[não verifiquei]`.

**Em 18/11/2026, com acesso normal à rede, reabri as fontes abaixo com WebFetch e confirmei, corrigi ou deixei como não verificado cada ponto.** As fontes efetivamente lidas nesta rodada:

- `https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm` (Emenda Constitucional 103/2019), lido em 18/11/2026.
- `https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm` (Lei 8.213/1991, texto consolidado), lido em 18/11/2026. Página muito longa (370.455 caracteres); li do caractere 0 ao 300.000 (cerca de 80% do texto, até perto do art. 115), não os últimos ~70 mil caracteres.
- `https://www.planalto.gov.br/ccivil_03/leis/l9784.htm` (Lei 9.784/1999), lido em 18/11/2026.
- `https://www.planalto.gov.br/ccivil_03/decreto/d3048.htm` (Decreto 3.048/1999, Regulamento da Previdência Social), lido em 18/11/2026, do caractere 0 ao 200.000 e também de 400.000 a 474.214 (fim do arquivo); não li o trecho entre 200.000 e 400.000.
- `https://www.gov.br/inss/pt-br/direitos-e-deveres/aposentadorias`, lido em 18/11/2026.
- `https://www.gov.br/pt-br/servicos/simular-aposentadoria`, lido em 18/11/2026.
- `https://www.gov.br/inss/pt-br/direitos-e-deveres/aposentadorias/aposentadoria-por-incapacidade-permanente`, lido em 18/11/2026 (o conteúdo central da página veio nos primeiros 100 mil caracteres; o restante era só menu de navegação).

## O que o app vai e não vai fazer aqui (regra fixa, repetir na tela)

- O app **nunca calcula o valor do benefício** (proibido pela regra do Acervo, sem exceção).
- O app **nunca diz "você já pode se aposentar" ou "faltam X anos para você"**. Isso depende do CNIS completo e correto da pessoa e de regras com data de corte que mudam ano a ano; só o INSS, pelo simulador oficial do Meu INSS, pode calcular isso caso a caso.
- O app mostra: o nome da modalidade, o que ela exige em tese (idade, tempo de contribuição, pontos, pedágio), a fonte da regra, a data da consulta, e um link para o simulador oficial ou para o INSS.
- Toda regra de prazo ou valor numérico mostrada na tela carrega o rótulo de confiança e a data de verificação. Nenhuma regra numérica entra sem fonte.

## 1. Modalidades de aposentadoria hoje (RGPS, trabalhador urbano/rural fora de regime próprio)

Página `https://www.gov.br/inss/pt-br/direitos-e-deveres/aposentadorias` `[li na fonte]`, 18/11/2026: confirma que existem hoje, no INSS, como modalidades listadas: Aposentadoria Especial, Aposentadoria por Idade Rural, Aposentadoria por Idade Urbana, Aposentadoria por Idade da Pessoa com Deficiência, Aposentadoria por Incapacidade Permanente, Aposentadoria por Tempo de Contribuição da Pessoa com Deficiência, Aposentadoria por Tempo de Contribuição do Professor, Aposentadoria Programada e Aposentadoria Programada do Professor. A página não detalha os números de idade/tempo/carência de cada uma (isso está na EC 103/2019 e na Lei 8.213/1991, citadas abaixo, não nessa página do INSS). A página também tem uma notícia de 17/12/2024 dizendo que as regras de cálculo e as regras de transição de 50% e 100% "não vão mudar" para quem já cumpria certas condições em 13/11/2019, o que é consistente com os artigos 17 e 20 da EC 103/2019 lidos abaixo.

### 1.1 Aposentadoria por idade ("aposentadoria programada", regra permanente)

Fonte lida: EC 103/2019, `https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm`, `[li na fonte]`, 18/11/2026.

- **Art. 201, §7º, I da Constituição** (redação dada pela EC 103/2019): a aposentadoria no RGPS exige "65 (sessenta e cinco) anos de idade, se homem, e 62 (sessenta e dois) anos de idade, se mulher, observado tempo mínimo de contribuição". A própria Constituição não fixa o número desse tempo mínimo, delega à lei.
- **Art. 19 da EC 103/2019** (regra de transição permanente, vale enquanto não houver lei específica do art. 201, §7º, I): mulher com 62 anos e 15 anos de contribuição; homem com 65 anos e 20 anos de contribuição. Confirmado.
- **Carência:** **Art. 25, II da Lei 8.213/1991** (`https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm`, `[li na fonte]`, 18/11/2026) fixa carência de **180 contribuições mensais** para aposentadoria por idade, por tempo de serviço/contribuição e especial. Esse número (180 meses) **não é por gênero**, é um piso único de número de contribuições pagas.
- **Correção da dúvida do rascunho de 05/10/2026** ("20 anos de contribuição" x "180 meses de carência" para o homem, são a mesma coisa ou coisas diferentes): **são coisas diferentes**, mesmo coincidindo em número para a mulher.
  - Carência (art. 25, II, Lei 8.213/1991) é o piso de contribuições mensais pagas, igual para os dois sexos: 180 meses = 15 anos.
  - Tempo mínimo de contribuição (art. 19 da EC 103/2019) é a exigência específica da regra permanente de aposentadoria por idade, e é diferente por sexo: 15 anos para mulher, 20 anos para homem.
  - Para a mulher, os dois números coincidem (15 anos = 180 meses), por isso parecem "a mesma regra" dita de duas formas. Para o homem, o tempo mínimo de contribuição exigido (20 anos = 240 meses) é **maior** que o piso de carência (180 meses): quem cumpre os 20 anos automaticamente já cumpriu a carência, então a carência deixa de ser o fator limitante para ele.
- Classificação do prazo/regra: **legal** (fixado por Emenda Constitucional, no caso da idade e do tempo mínimo de contribuição, e por lei ordinária, no caso da carência).

### 1.2 Aposentadoria por tempo de contribuição, hoje chamada "aposentadoria programada", com regras de transição

A EC 103/2019 extinguiu a aposentadoria por tempo de contribuição "pura" para quem entrou no sistema depois de 13/11/2019, e criou a regra permanente do item 1.1 mais regras de transição para quem já contribuía antes dessa data. Fonte: EC 103/2019, artigos próprios da emenda (não inseridos no corpo da Constituição), `[li na fonte]`, 18/11/2026.

**Regras de transição, confirmadas e recalculadas para 2026:**

| Regra | Artigo da EC 103/2019 | Como funciona, confirmado no texto | Mulher em 2026 | Homem em 2026 |
|---|---|---|---|---|
| Por pontos | Art. 15 | Idade + tempo de contribuição somados; pontuação inicial em 2019 de 86 (mulher)/96 (homem), sobe 1 ponto por ano a partir de 1º/1/2020, até o limite de 100 (mulher)/105 (homem) | 93 pontos (86 + 7 anos de incremento, 2020 a 2026), tempo mínimo de contribuição 30 anos | 103 pontos (96 + 7), tempo mínimo de contribuição 35 anos |
| Idade mínima progressiva | Art. 16 | Tempo de contribuição fixo (30/35 anos); idade mínima em 2019 de 56 anos (mulher)/61 anos (homem), sobe 6 meses por ano a partir de 1º/1/2020, até 62/65 anos | 59 anos e 6 meses (56 + 7 incrementos de 6 meses), 30 anos de contribuição | 64 anos e 6 meses (61 + 7 incrementos de 6 meses), 35 anos de contribuição |
| Pedágio de 50% | Art. 17 | Só para quem, em 13/11/2019, já tinha mais de 28 anos (mulher)/33 anos (homem) de contribuição; exige completar 30/35 anos de contribuição com um período adicional de 50% do tempo que faltava em 13/11/2019; **sem idade mínima no artigo** | tempo que faltava em 13/11/2019 + 50% dele, sem idade mínima | tempo que faltava em 13/11/2019 + 50% dele, sem idade mínima |
| Pedágio de 100% | Art. 20 | Idade mínima de 57 anos (mulher)/60 anos (homem) + 30/35 anos de contribuição + período adicional igual ao dobro do tempo que faltava em 13/11/2019; sem incremento anual de idade nesse artigo | 57 anos + 30 anos de contribuição + dobro do tempo que faltava | 60 anos + 35 anos de contribuição + dobro do tempo que faltava |

Os números de 2026 do rascunho de 05/10/2026 (93/103 pontos; 59a6m/64a6m de idade) **foram confirmados corretos** ao recalcular a partir do texto da emenda: começam em 2019 e sobem a cada 1º de janeiro desde 2020, e 2026 é o sétimo incremento. Não houve erro a corrigir nesses dois números. O pedágio de 50% e o de 100% também foram confirmados como descritos no rascunho.

Classificação do prazo/regra: **legal** quanto à existência da regra de transição e aos valores iniciais/limites (vêm da própria Emenda Constitucional, texto `[li na fonte]`); o valor de cada ano (como "93 pontos em 2026") é uma consequência aritmética direta do texto legal, não uma estimativa.

**Atenção para o app:** os números de pontos e idade sobem todo 1º de janeiro, até o limite (100/105 pontos; 62/65 anos). Qualquer tela que mostre esses números precisa de data de verificação visível.

### 1.3 Aposentadoria por incapacidade permanente (antiga "aposentadoria por invalidez")

Fontes lidas: Lei 8.213/1991, arts. 25, I, 26, II e 42 a 47, `[li na fonte]`, 18/11/2026; página `https://www.gov.br/inss/pt-br/direitos-e-deveres/aposentadorias/aposentadoria-por-incapacidade-permanente`, `[li na fonte]` para os requisitos qualitativos, 18/11/2026.

- **Requisito de incapacidade (confirmado, art. 42, Lei 8.213/1991):** o segurado precisa ser considerado "incapaz e insuscetível de reabilitação para o exercício de atividade que lhe garanta a subsistência", mediante exame médico-pericial a cargo da Previdência Social (art. 42, §1º). A página do INSS confirma a mesma ideia com outras palavras: incapacidade permanente para qualquer atividade laborativa, sem possibilidade de reabilitação, atestada por perícia.
- **Quem já tinha a doença antes de entrar no sistema:** confirmado pela página do INSS, quem se filia já com doença ou lesão que geraria o benefício não tem direito a ele, salvo se a incapacidade decorrer de agravamento da doença depois da filiação.
- **Carência (confirmado, art. 25, I, Lei 8.213/1991):** 12 contribuições mensais para auxílio-doença e aposentadoria por invalidez/incapacidade permanente.
- **Dispensa de carência (confirmado, art. 26, II, Lei 8.213/1991):** não se exige carência em caso de acidente de qualquer natureza ou causa, de doença profissional ou do trabalho, e também "em casos de doença" que conste de uma lista elaborada em conjunto pelos Ministérios da Saúde e da Previdência Social, atualizada a cada 3 anos.
  - **[não verifiquei]** a lista de doenças em si. Tentei achá-la no Decreto 3.048/1999 (Regulamento da Previdência Social, `https://www.planalto.gov.br/ccivil_03/decreto/d3048.htm`), lendo do caractere 0 ao 200.000 e de 400.000 até o fim (474.214): encontrei o Anexo III do decreto (art. 104), mas é a lista de sequelas para auxílio-acidente, não a lista de doenças que dispensam carência. A lista de doenças citada no art. 26, II da Lei 8.213/1991 provavelmente está em portaria interministerial própria (Saúde + Previdência) ou no trecho do Decreto 3.048/1999 entre os caracteres 200.000 e 400.000, que não li. Fica como pendência.
- **Adicional de 25% (confirmado, art. 45, Lei 8.213/1991):** quem precisa de assistência permanente de outra pessoa tem o valor do benefício acrescido de 25%, inclusive sobre o 13º salário. A página do INSS confirma que: o pedido é feito pelo Meu INSS, no serviço "Solicitação de Acréscimo de 25%"; o segurado passa por nova avaliação médico-pericial; o valor não se incorpora à pensão por morte deixada aos dependentes. **O app só descreve a existência desse adicional, nunca calcula o valor.**
- **Documentos médicos exigidos:** não encontrados com detalhe nem na Lei 8.213/1991 (arts. 42 a 47) nem na parte lida da página do INSS; a página só detalha os documentos do adicional de 25% (CPF, procuração se houver representante, documentos médicos que comprovem a necessidade de assistência). **[não verifiquei]** a lista específica de requisitos do laudo/atestado (nome completo, CID, assinatura do profissional etc.) citada no rascunho de 05/10/2026; não achei a página exata que lista isso.
- Classificação: **legal** quanto à existência do benefício, à carência de 12 meses e à dispensa por acidente/doença profissional/doença da lista (todos no texto da lei); **sem prazo** para pedir (a pessoa pode solicitar quando a incapacidade ocorrer).

## 2. Documentos para dar entrada, citados pelas fontes de busca

Esta lista **não foi reconfirmada em fonte primária única** nesta rodada (não existe uma página oficial consolidada que liste exatamente estes itens para todas as modalidades); permanece como estava:

`[terceiro]`, sem confirmação em página oficial única:

- Documento de identificação com foto (RG, CIN, CNH ou CTPS)
- CPF
- Comprovante de residência
- Carteira de Trabalho (CTPS, física ou digital) e carnês de contribuição, quando houver
- Extrato do CNIS (Cadastro Nacional de Informações Sociais), tirado no Meu INSS
- Certidão de nascimento ou casamento
- Documentos de tempo especial ou rural, quando for o caso (não detalhado aqui, fora do escopo pedido)
- Para incapacidade permanente: laudo/atestado médico com CID, nos termos da seção 1.3
- Procuração, se for pedido por terceiro

A página oficial do simulador (seção 3) confirma, de forma pontual, que para simular é preciso apenas "documento de identificação (RG, CIN, CNH ou CTPS) e CPF" `[li na fonte]`, 18/11/2026 — o que é consistente com os dois primeiros itens da lista acima, mas não confirma o restante.

Classificação: **sem prazo** fixo para reunir os documentos (é prática recomendada antes de pedir, não uma obrigação legal com data).

## 3. Onde e como dar entrada

Fonte lida: `https://www.gov.br/pt-br/servicos/simular-aposentadoria`, `[li na fonte]`, 18/11/2026, mais a informação já pública sobre a Central 135 (não reconfirmada nesta rodada).

- **Confirmado:** existe, de fato, o serviço "Simular Aposentadoria" no portal gov.br, operado pelo INSS pelo Meu INSS (site `meu.inss.gov.br` ou aplicativo). Ele usa os dados que já estão na base do INSS para dizer quanto tempo falta ou se a pessoa já cumpre os requisitos (por idade ou por tempo de contribuição), permite ajustar vínculos ou data de nascimento, e ao final oferece as opções "Pedir Aposentadoria" ou "Baixar PDF". A página confirma que o serviço é gratuito, feito pela internet, e exige conta gov.br nível Bronze, Prata ou Ouro. **O resultado da simulação é só informativo e não garante o direito à aposentadoria** (aviso que está na própria página oficial).
- **Confirmado, mesma página:** os únicos documentos citados para usar o simulador são "documento de identificação (RG, CIN, CNH ou CTPS) e CPF".
- Central 135 (atendimento por telefone, de segunda a sábado) e atendimento presencial só com agendamento prévio pelo Meu INSS ou pelo 135: **não reconfirmado em página oficial nesta rodada**, mantém-se `[terceiro]`.

**Este é o simulador para o qual o app deve apontar a pessoa**, porque o Acervo nunca faz essa conta. Classificação: **prática/procedimento do órgão** quanto aos canais de atendimento (não é norma com prazo); a existência do simulador oficial e seus requisitos de acesso estão confirmados em fonte primária.

## 4. Checagem do CNIS

Esta seção **não foi alvo de busca de fonte primária nova nesta rodada** (não estava entre as páginas-chave indicadas para reconferir); mantém-se como estava em 05/10/2026, com o aviso de que segue pendente de confirmação:

- O CNIS é a base de dados onde o INSS registra vínculos de trabalho e contribuições. O simulador oficial e o próprio pedido de aposentadoria usam só o que está nessa base — vínculo que não está lá, por erro ou falta de recolhimento da empresa, não entra na conta. `[terceiro]`
- Um vínculo "em aberto" ou sem remuneração registrada aparece no extrato, mas não é automaticamente contado. `[terceiro]`
- Correção de vínculo faltante, segundo fontes de busca: ligar para a Central 135 e pedir "Atualização de Vínculos e Remunerações", depois anexar documentação comprobatória pelo Meu INSS (CTPS, holerites, declaração da empresa com CNPJ, GFIP, extrato do FGTS). `[terceiro]`
- Prazo de análise desse pedido de atualização: cerca de 45 dias, citado por fontes de busca. **[não verifiquei]** se é prazo legal fixo ou médio observado; não pesquisei isso nesta rodada. Nota: a Lei 8.213/1991 tem, sim, um prazo de **180 dias** para o INSS fornecer ao segurado informações sobre vínculos e remunerações do CNIS (**art. 29-A, §1º**, `[li na fonte]`, 18/11/2026), mas esse prazo é para o INSS *informar* o que consta na base, não necessariamente o mesmo procedimento de "atualização de vínculos" descrito aqui. Os dois podem ser coisas diferentes; não resolvido.
- Classificação da checagem do CNIS em si: **sem prazo** fixo para a pessoa fazer (quanto antes, melhor, é recomendação). O prazo de 45 dias de resposta do INSS citado pelas fontes de busca continua **não verificado**; o prazo de 180 dias do art. 29-A, §1º da Lei 8.213/1991 está confirmado, mas é sobre outro procedimento (fornecer informação do CNIS, não corrigir vínculo).

## 5. Prazo do INSS para analisar e responder o pedido de aposentadoria

Fontes lidas nesta rodada: Lei 8.213/1991 (do caractere 0 ao 300.000 de 370.455, cerca de 80% do texto), `[li na fonte]`, 18/11/2026; Lei 9.784/1999, `[li na fonte]`, 18/11/2026; Decreto 3.048/1999 (0 a 200.000 e 400.000 ao fim, de 474.214), `[li na fonte]` para o que foi lido, 18/11/2026.

- **Lei 9.784/1999, art. 49 (confirmado):** "concluída a instrução de processo administrativo, a Administração tem o prazo de até trinta dias para decidir, salvo prorrogação por igual período expressamente motivada." Ou seja, **30 dias, prorrogáveis por mais 30, com justificativa**. Essa é a regra geral do processo administrativo federal, e se aplica de forma subsidiária quando não há prazo específico na lei do próprio benefício.
- **Lei 8.213/1991 (correção do rascunho de 05/10/2026):** **não encontrei**, na parte lida (até cerca do art. 115, de uma lei que tem mais de 150 artigos), nenhum prazo de 90 dias para aposentadorias em geral, 45 dias para aposentadoria por incapacidade, ou 60 dias para pensão por morte. A tabela do rascunho com esses três números **não pôde ser confirmada nem refutada**: pode estar nos cerca de 70 mil caracteres finais da lei que não consegui ler nesta rodada, ou pode não existir como prazo fixado nessa lei especificamente (podendo estar em instrução normativa do INSS, que não tem força de lei).
  - O que **encontrei e confirma uma distinção real** que o rascunho já suspeitava: **art. 41-A, §5º, Lei 8.213/1991** fixa que "o primeiro pagamento do benefício será efetuado até quarenta e cinco dias após a data da apresentação" (dos documentos necessários). Esse é um prazo de **pagamento depois de aprovado o requerimento**, não um prazo para o INSS decidir se aprova ou não. Fica confirmado que são duas coisas diferentes, como o rascunho suspeitava, mas o prazo de 45 dias que a lei realmente fixa é o de pagamento, não de decisão sobre aposentadoria por incapacidade.
  - Também encontrei, no mesmo bloco de artigos, o **art. 73-A**: o salário-maternidade pago diretamente pela Previdência Social "será concedido no prazo de até 30 (trinta) dias, a contar do requerimento administrativo" — prazo de concessão real e com força de lei, mas para outro benefício (salário-maternidade), não para aposentadoria.
- **Decreto 3.048/1999 (Regulamento):** não encontrei o prazo de decisão nas partes lidas (0 a 200.000 cobrem filiação, dependentes, carência e salário-de-benefício; 400.000 ao fim cobrem salário-família até pensão por morte e os Anexos finais). O trecho entre 200.000 e 400.000 não foi lido; o prazo específico de decisão sobre aposentadoria pode estar aí.

**Diga-se com clareza: não achei fonte primária que confirme os números 90/45/60 dias da tabela do rascunho.** Tabela mantida abaixo só como registro do que foi dito por fontes de busca em 05/10/2026, agora explicitamente marcada como não confirmada:

| Benefício | Prazo citado por fontes de busca (05/10/2026) | Situação após reconferência em 18/11/2026 |
|---|---|---|
| Aposentadorias, exceto por incapacidade | 90 dias | **não achei** na parte lida da Lei 8.213/1991; não achei no Decreto 3.048/1999 nas partes lidas |
| Aposentadoria por incapacidade permanente | 45 dias | **não achei** como prazo de decisão; achei um prazo de 45 dias no art. 41-A, §5º, mas é prazo de **pagamento** após aprovado, não de decisão |
| Pensão por morte | 60 dias | **não achei** na parte lida |
| Lei geral do processo administrativo federal (9.784/1999) | 30 dias, prorrogável por mais 30 | **confirmado**, art. 49, Lei 9.784/1999 |

Classificação: **legal** quanto ao prazo geral de 30+30 dias da Lei 9.784/1999 (confirmado); os prazos específicos de 90/45/60 dias por tipo de benefício seguem **não verificados em fonte primária**, nem confirmados nem refutados.

## Não verificado

- **Lista de doenças que dispensam carência na aposentadoria por incapacidade permanente** (art. 26, II, Lei 8.213/1991, cuja existência está confirmada): tentei achar no Decreto 3.048/1999, lendo boa parte do texto (0 a 200.000 e 400.000 ao fim de 474.214 caracteres); encontrei apenas o Anexo III (sequelas de auxílio-acidente, outro assunto). A lista em si provavelmente está em portaria interministerial Saúde/Previdência própria, ou no trecho do decreto entre 200.000 e 400.000 que não li. Pendente.
- **Prazos específicos de 90/45/60 dias do INSS para decidir aposentadoria/incapacidade/pensão por morte**: não achei na Lei 8.213/1991 (li cerca de 80% do texto) nem no Decreto 3.048/1999 (li boa parte, não o trecho entre 200.000 e 400.000 de caracteres). Pode estar no restante não lido desses dois textos, ou em instrução normativa do INSS (que tem natureza de prática/regulamento interno, não de lei).
- **Prazo de 45 dias para o INSS corrigir vínculo/remuneração no CNIS** (seção 4): não pesquisei fonte primária nesta rodada; mantém-se `[não verifiquei]`. Existe, sim, confirmado, um prazo diferente de 180 dias (art. 29-A, §1º, Lei 8.213/1991) para o INSS informar vínculos e remunerações do CNIS ao segurado, mas não está confirmado que seja o mesmo prazo ou procedimento citado pelas fontes de busca para "atualização de vínculo".
- **Lista de documentos para dar entrada no pedido (seção 2)** e **documentos exigidos no laudo médico da incapacidade permanente** (nome completo, CID, assinatura do profissional etc., seção 1.3): não achei página oficial que detalhe exatamente essas listas; seguem `[terceiro]`/`[não verifiquei]`.
- **Central 135 e atendimento presencial** (horários, forma de agendamento): não reconfirmado em página oficial nesta rodada.
- Regras específicas de aposentadoria especial (atividade de risco/insalubre) e de trabalhador rural: não pesquisadas, fora do escopo pedido para esta rodada.
- Regras de transição para servidor público (RPPS): fora do escopo, este guia trata só do Regime Geral (RGPS).
- Qualquer mudança de regra publicada depois de 18/11/2026 não está refletida aqui.

## Conferência de 11/12/2026

- EC 103/2019, art. 18: quem já era filiado antes da emenda se aposenta por idade com 15 anos de contribuição, homem ou mulher. Os 20 anos do homem são do art. 19, pra quem se filiou depois de 13/11/2019. Cuidado e FAQ corrigidos.
- Lei 8.213, art. 41-A, § 5º (redação da Lei 11.665/2008, texto riscado tirado antes de ler): o primeiro pagamento sai em até 45 dias da apresentação da documentação, não da aprovação. Cuidado corrigido.
- EC 103, arts. 15, § 1º, e 16, § 1º: em 2027 são 94 e 104 pontos e 60 e 65 anos. Os valores de 2027 entraram ao lado dos de 2026.

## Conferência de 31/12/2026

- EC 103/2019, arts. 15 e 16, relidos. Os números de 2027 passaram a vir na frente: 94 e 104 pontos, ou 60 e 65 anos. Entraram no passo os 30 e 35 anos de contribuição, que a regra exige e o texto não dizia, e a ressalva do professor (art. 15, § 3º, e art. 16, § 2º).
- O app passou a citar as regras com pedágio de 50% e de 100% (EC 103/2019, arts. 17 e 20), e o título do passo diz "antes da reforma de 2019".
- EC 103/2019, art. 18, relido: quem se filiou ao INSS até 13/11/2019, "até a data de entrada em vigor", se aposenta por idade com 15 anos de contribuição, "para ambos os sexos". Em 11/12 só o cuidado e uma pergunta tinham sido corrigidos: o passo da aposentadoria por idade, a outra pergunta e o app ainda davam 20 anos pra todo homem. Corrigidos nos três.
