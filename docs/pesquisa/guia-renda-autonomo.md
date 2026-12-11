# Guia "Virei autônomo / comecei a ter renda de autônomo", pesquisa de 05/10/2026

**Reconferido em 18/11/2026, com acesso normal à rede.**

Pesquisa pro guia de evento de vida "virei autônomo". Cobre carnê-leão, diferença autônomo x MEI, INSS contribuinte individual, recibo/nota de autônomo e obrigatoriedade de declarar o IRPF. **Nenhum valor de imposto ou contribuição foi calculado**, só a obrigação formal, conforme pedido.

## Nota sobre esta reconferência (18/11/2026)

A rodada de 05/10/2026 rodou com a rede bloqueada pra qualquer domínio (inclusive `gov.br` e domínios de teste), então todo fato daquela versão ficou `[terceiro]`. Nesta rodada o acesso à rede funcionou normalmente. Abri de verdade (WebFetch) o Planalto (leis), páginas oficiais do `gov.br` e uma Instrução Normativa. Onde consegui abrir e ler, troquei `[terceiro]` por `[li na fonte]`, com URL e data de hoje. Onde a página travou em verificação anti-robô (CAPTCHA) ou a conexão falhou mesmo após repetidas tentativas, mantive o rótulo de bloqueio e digo isso explicitamente, sem contornar.

## 1. Carnê-Leão (recolhimento mensal do IRPF)

| Ponto | Fato confirmado | Rótulo |
|---|---|---|
| O que é | Recolhimento mensal obrigatório de IRPF sobre rendimento recebido de pessoa física (ou do exterior) sem retenção na fonte, antecipação do IR devido na declaração anual | `[li na fonte]`, [gov.br/receitafederal, página "Pagamento do carnê-leão"](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/carne-leao), consulta 18/11/2026 |
| Base legal da obrigação | Lei 7.713/1988, art. 8º: pessoa física que recebe rendimento de outra pessoa física ou de fonte no exterior, sem tributação na fonte no país, apura e paga o imposto na forma do art. 25 da mesma lei | `[li na fonte]`, [planalto.gov.br/ccivil_03/leis/l7713.htm](https://www.planalto.gov.br/ccivil_03/leis/l7713.htm), consulta 18/11/2026 |
| Prazo de recolhimento | Até o último dia útil do mês subsequente ao do recebimento do rendimento. Confirmado em duas fontes primárias: a página oficial do carnê-leão e a lei que fixou essa redação | `[li na fonte]`, [gov.br/receitafederal](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/carne-leao) ("O imposto deve ser pago até o último dia útil do mês subsequente ao do recebimento do rendimento") e Lei 8.383/1991, art. 6º, II, que alterou a redação original do art. 8º da Lei 7.713/1988 (que previa "primeira quinzena do mês subsequente") para "último dia útil do mês subsequente ao da percepção dos rendimentos" — [planalto.gov.br/ccivil_03/leis/l8383.htm](https://www.planalto.gov.br/ccivil_03/leis/l8383.htm), consulta 18/11/2026 |
| Limite de isenção mensal | Lei 15.270/2025 (sancionada 26/11/2025), art. 2º, insere o art. 3º-A na Lei 9.250/1995: redução total do imposto (ou seja, imposto zero) para rendimento tributável mensal até R$ 5.000,00; redução parcial, pela fórmula "R$ 978,62 − (0,133145 × rendimento tributável mensal)", entre R$ 5.000,01 e R$ 7.350,00; acima de R$ 7.350,00 não há redução. Vigência a partir de janeiro/2026 (art. 8º da lei) | `[li na fonte]`, [planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm), consulta 18/11/2026 |
| Penalidade por atraso | Multa isolada de 50% sobre o valor do pagamento mensal (carnê-leão) que deixou de ser feito, mesmo que não haja imposto a pagar na declaração de ajuste anual, exigida separadamente do imposto. Base: art. 44, II, "a", da Lei 9.430/1996, na redação dada pela Lei 11.488/2007, que remete ao art. 8º da Lei 7.713/1988 | `[li na fonte]`, [planalto.gov.br/ccivil_03/leis/l9430.htm](https://www.planalto.gov.br/ccivil_03/leis/l9430.htm), consulta 18/11/2026 |

**Tipo de prazo:** **legal**. A obrigação de recolhimento mensal está no art. 8º da Lei 7.713/1988, o prazo exato (último dia útil do mês subsequente) foi fixado pelo art. 6º, II, da Lei 8.383/1991, e a multa por atraso está no art. 44 da Lei 9.430/1996. As três leis foram lidas de verdade nesta rodada.

Tentativa que não abriu: `https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/carne-leao` (a URL do rascunho de 05/10) retornou **HTTP 404** em 18/11/2026 — o caminho certo hoje é o acima (`.../pagamento/carne-leao`), que abriu normalmente.

## 2. Autônomo "pessoa física comum" x abrir MEI

Sem recomendar qual caminho a pessoa deve escolher, só a diferença formal.

| | Autônomo pessoa física (sem CNPJ) | MEI |
|---|---|---|
| Natureza jurídica | Continua pessoa física | Pessoa jurídica (CNPJ), optante do Simples Nacional |
| Formalização | Nenhum registro de empresa; recolhe IR pelo carnê-leão e INSS como contribuinte individual | Abre CNPJ no Portal do Empreendedor; paga DAS mensal |
| Limite de faturamento do MEI | R$ 81.000,00 por ano-calendário (ou R$ 6.750,00 por mês de atividade, no ano de início, contando fração de mês como mês inteiro) | `[li na fonte]`, Lei Complementar 123/2006, art. 18-A, §§ 1º e 2º |
| Requisito: não ser sócio de outra empresa | O MEI não pode "participar de outra empresa como titular, sócio ou administrador" (art. 18-A, § 4º, III) | `[li na fonte]`, mesma lei |
| Requisito: CNAE permitido | O artigo não lista os códigos CNAE em si; quem define a lista de atividades autorizadas pro MEI é o Comitê Gestor do Simples Nacional (CGSN), por resolução (art. 18-A, § 4º-B). O artigo só veda, por regra própria, atividade tributada pelos Anexos V ou VI do Simples, salvo autorização para atividade isolada (§ 4º, I) | `[li na fonte]` quanto à existência da regra; `[não verifiquei]` a lista de CNAEs em si, que está em resolução do CGSN, não na lei |
| Requisito: máximo de empregados | No máximo 1 empregado, que receba só um salário mínimo ou o piso da categoria (art. 18-C). A vedação antiga a qualquer empregado (um inciso do § 4º) foi revogada pela LC 155/2016 | `[li na fonte]`, mesma lei |

Rótulo geral da tabela: `[li na fonte]`, [planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm), consulta 18/11/2026.

**Nota sobre a página oficial do MEI:** tentei abrir `https://www.gov.br/mei/pt-br`, `https://www.gov.br/mei/pt-br/o-que-e-mei` e `https://www.gov.br/empreendedor/pt-br` nesta rodada. As três vezes a página retornou um desafio anti-robô (pergunta "What code is in the image?", verificação tipo CAPTCHA) em vez do conteúdo. Não tentei contornar esse bloqueio, conforme a regra do repositório. Por isso o "gov.br/mei" continua **bloqueado, não li** — mas os mesmos fatos (limite de faturamento, requisitos) foram confirmados direto na lei que os criou (LC 123/2006), que é a fonte primária mesmo, e abriu normalmente.

**Nota explícita de produto:** o app não deve dizer qual caminho é "melhor". Só descreve as duas situações e remete pro Portal do Empreendedor / Receita Federal pra decisão.

## 3. Contribuição ao INSS como contribuinte individual

| Ponto | Fato confirmado | Rótulo |
|---|---|---|
| Quem é contribuinte individual | Lei 8.213/1991, art. 11, V, alíneas "g" e "h": é segurado obrigatório, na categoria contribuinte individual, "quem presta serviço de natureza urbana ou rural, em caráter eventual, a uma ou mais empresas, sem relação de emprego" (alínea g) e "a pessoa física que exerce, por conta própria, atividade econômica de natureza urbana, com fins lucrativos ou não" (alínea h). Essas duas alíneas cobrem o autônomo | `[li na fonte]`, [planalto.gov.br/ccivil_03/leis/l8213cons.htm](http://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm), consulta 18/11/2026 |
| Prazo de recolhimento (GPS) | Art. 30, II, da Lei 8.212/1991 (redação dada pela Lei 9.876/1999): o contribuinte individual e o facultativo recolhem a própria contribuição, por iniciativa própria, "até o dia quinze do mês seguinte ao da competência" | `[li na fonte]`, [planalto.gov.br/ccivil_03/leis/l8212cons.htm](https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm), consulta 18/11/2026 |
| É obrigatório contribuir? | Decorre do próprio art. 11 da Lei 8.213/1991: quem se enquadra numa das alíneas do inciso V é segurado **obrigatório** do RGPS enquanto exerce a atividade remunerada (diferente do segurado facultativo, que não exerce atividade remunerada e escolhe contribuir) | `[li na fonte]`, mesma lei, mesma consulta |
| Por que importa / quem recolhe | Sem contribuir, a pessoa não conta tempo de contribuição nem tem direito a benefício (aposentadoria, auxílio-doença etc.); o próprio contribuinte individual é quem recolhe, sem desconto automático em folha (diferente do empregado CLT) | `[terceiro]`, não é texto literal da lei, é a consequência prática mais citada por fontes especializadas; `[não verifiquei]` se há um artigo específico que enuncie essa consequência nesses termos exatos |

**Tipo de prazo:** **legal**, tanto a obrigação de ser segurado (art. 11, V, Lei 8.213/1991) quanto o prazo do dia 15 (art. 30, II, Lei 8.212/1991) — as duas leis foram lidas de verdade, não é regulamento infralegal como o rascunho anterior supunha.

**Lembrete da regra do app:** nenhum valor (11%, 20%, alíquota, salário mínimo) deve aparecer calculado no guia, só que a contribuição existe, é obrigatória enquanto a pessoa tem renda de autônomo, e o link oficial (Meu INSS / gov.br) pra ela conferir o valor dela mesma.

## 4. Recibo/nota de autônomo (RPA, NFS-e)

Duas obrigações bem diferentes, que não devem ser misturadas no guia.

### RPA (Recibo de Pagamento Autônomo)

Tentei de novo achar um artigo de lei federal que defina o RPA como documento nomeado. Não achei. O que a pesquisa (busca, não leitura de lei) mostra é um conjunto de normas que **se aplicam** ao RPA, mas nenhuma cria o "RPA" como instituto com esse nome:

- Lei 10.666/2003 (contribuição previdenciária do contribuinte individual) e Decreto 3.048/1999, art. 216 (regulamento da Previdência), citados como base da retenção de INSS quando há RPA.
- Lei Complementar 116/2003 (ISS, imposto municipal), citada quanto à retenção de ISS.
- Instrução Normativa RFB 971/2009 é citada por material de consultoria como norma que trata do RPA, mas não abri essa IN nesta rodada pra confirmar se ela de fato nomeia o "RPA".

O RPA é o recibo que **a empresa contratante** emite pra formalizar o pagamento a um autônomo sem CNPJ e documentar a retenção, quando há retenção. A obrigação de gerar esse recibo seria de quem contrata, não do autônomo. Rótulo: `[terceiro]` pra tudo isso, `[não verifiquei]` a existência de um artigo de lei federal que nomeie "RPA" especificamente. Continua sendo a parte mais fraca em fonte deste guia.

### Nota fiscal de serviço (NFS-e) do autônomo pessoa física

Confirmado em fonte oficial nesta rodada: a FAQ oficial do Sistema Nacional NFS-e (Receita Federal, em conjunto com a Reforma Tributária do Consumo), versão 1.3, de 06/11/2026, item 2.2 ("Meu município é obrigado a usar o CNC, ou posso usar só a base da Receita Federal?"), diz:

> "O CNC se torna obrigatório (independente da escolha acima) em 3 situações: Emissão por Pessoa Física (CPF) — profissionais autônomos precisam estar cadastrados no CNC **pelo município** para emitir [...]"

Ou seja: mesmo dentro do Ambiente Nacional da NFS-e (criado pela reforma tributária do consumo), quem autoriza e cadastra o profissional autônomo pessoa física pra emitir nota é **a prefeitura**, não existe uma regra federal única que obrigue ou libere a emissão sozinha. Isso confirma, com fonte oficial, o que o rascunho de 05/10 já apontava por busca: a exigência de NFS-e pro autônomo pessoa física é competência municipal (o ISS é imposto municipal), varia de cidade pra cidade.

Rótulo: `[li na fonte]`, [gov.br/nfse, perguntas frequentes, item 2.2](https://www.gov.br/nfse/pt-br/perguntas-frequentes#p-2-2), consulta 05/12/2026. Até 18/11/2026 a fonte era o PDF da FAQ v1.3, de 06/11/2026, p. 20, que deu 404 na conferência semanal de 30/11. A FAQ virou página (publicada em 24/11, atualizada em 26/11/2026) e o item 2.2 continua com o mesmo texto: na emissão por pessoa física, os autônomos precisam estar cadastrados no CNC pelo município para emitir.

Não achei, nem nesta rodada, uma posição isolada e citável da Receita Federal do tipo "autônomo não é obrigado a emitir nota fiscal" fora dessa FAQ técnica do sistema NFS-e. Matérias de terceiros (ex. amdjus.com.br) atribuem essa frase à Receita, mas não abri a declaração original da Receita com essas palavras — isso continua `[terceiro]`, `[não verifiquei]`.

**Tipo de prazo/obrigação:** NFS-e pra autônomo pessoa física é **regulamento municipal** dentro de um sistema nacional (não existe regra federal única que obrigue; a prefeitura decide cadastro e autorização). RPA é, pelo que apareceu até agora, mais **prática** contábil do que obrigação legal com nome próprio — ainda precisa de uma IN ou lei específica pra virar `[li na fonte]`.

## 5. Declaração anual do IRPF: quando o autônomo é obrigado

| Critério (ano-calendário 2025, declaração em 2026) | Valor confirmado | Rótulo |
|---|---|---|
| Rendimento tributável recebido | Acima de R$ 35.584,00 no ano (limite do ano anterior era R$ 33.888,00) | `[li na fonte]` |
| "Outros rendimentos" (isentos, não tributáveis, ou tributados exclusivamente na fonte) | Acima de R$ 200.000,00 no ano | `[li na fonte]` quanto ao valor; a página oficial usa a expressão "outros rendimentos acima de R$ 200 mil", não o texto completo "isentos, não tributáveis ou tributados exclusivamente na fonte" que a IN usa — a redação exata do critério fica `[não verifiquei]`, porque não consegui abrir a IN 2312/2026 em si (ver nota abaixo) |
| Bens e direitos em 31/12/2025 | Posse ou propriedade de bens acima de R$ 800.000,00 | `[li na fonte]` |
| Ganho de capital tributável | Qualquer contribuinte com ganho de capital sujeito à incidência do imposto | `[li na fonte]` |
| Operações em bolsa | Quem alienou mais de R$ 40.000,00 em bolsas de valores, ou com ganho sujeito ao imposto | `[li na fonte]` |
| Receita/renda de atividade rural | Renda acima de R$ 177.920,00 com atividade rural (ano anterior: R$ 169.440,00), ou intenção de compensar prejuízo. A página oficial usa a palavra **"renda"**, não "receita bruta" — corrijo o termo do rascunho anterior | `[li na fonte]` |
| Norma | Instrução Normativa RFB nº 2.312, de 13/03/2026 (DOU 16/03/2026), que trata da Declaração de Ajuste Anual do exercício 2026, ano-calendário 2025 | `[li na fonte]` quanto ao número, data e assunto, confirmados pela página oficial abaixo; `[não verifiquei]` o texto literal artigo por artigo da própria IN (ver nota) |
| Prazo de entrega | De 23/03/2026 (8h) a 29/05/2026 (23h59) | `[li na fonte]` |

Fonte: [gov.br/fazenda, notícia "Receita Federal anuncia regras para declaração do Imposto de Renda da Pessoa Física 2026"](https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/marco/receita-federal-anuncia-regras-para-declaracao-do-imposto-de-renda-da-pessoa-fisica-2026), consulta 18/11/2026. Essa página é do próprio Ministério da Fazenda, divulgando oficialmente o conteúdo da IN 2312/2026 com os doze critérios de obrigatoriedade.

**Nota sobre a Instrução Normativa em si:** tentei abrir o texto da IN 2312/2026 diretamente, em duas fontes: `https://normas.receita.fazenda.gov.br/sijut2consulta/...` (abriu, mas é uma página dinâmica que só mostrou a palavra "Normas", sem o texto, porque depende de JavaScript que o WebFetch não executa) e `https://in.gov.br/web/dou/-/instrucao-normativa-rfb-n-2.312-de-13-de-marco-de-2026-692748727` (falhou 3 vezes seguidas com erro de conexão, "socket hang up" / "ECONNRESET" — não é bloqueio de conteúdo, parece instabilidade do servidor do Diário Oficial no momento da consulta). Por isso a tabela acima está `[li na fonte]` pela notícia oficial do gov.br/fazenda, que resume a IN com números e prazo, mas não pelo texto artigo-por-artigo da IN, que continua **bloqueado/não li** nesta rodada. Vale tentar de novo depois.

**Importante pro autônomo especificamente:** como o rendimento de autônomo (carnê-leão) é tributável, ele entra na conta do limite de R$ 35.584,00/ano pra obrigatoriedade de declarar. Isso é dedução lógica a partir dos dois fatos confirmados acima (o que é rendimento tributável do carnê-leão, e o limite da declaração), não é uma frase que eu li literalmente numa fonte só — mantenho `[não verifiquei]` pra essa conexão específica, embora os dois fatos que a sustentam sejam `[li na fonte]`.

## Não verificado

- **RPA como documento com nome legal próprio:** continua sem um artigo de lei federal que o nomeie assim. `[não verifiquei]`, `[terceiro]` pras normas que se aplicam a ele por tabela (Lei 10.666/2003, LC 116/2003, IN RFB 971/2009 citada por terceiros, não aberta).
- **Texto literal da Instrução Normativa RFB 2.312/2026:** não abri o ato em si (normas.receita.fazenda.gov.br não carregou sem JavaScript; in.gov.br deu erro de conexão repetido). Os valores e o prazo vêm de uma notícia oficial do gov.br/fazenda que resume a IN, não do ato publicado.
- **Rótulo exato do critério "rendimentos isentos, não tributáveis ou tributados exclusivamente na fonte":** confirmei o valor (R$ 200.000,00) mas não o nome completo do critério como a IN escreve, pelo motivo acima.
- **Página oficial do MEI (gov.br/mei):** bloqueada por verificação anti-robô nas três tentativas desta rodada. Os fatos foram confirmados direto na lei (LC 123/2006), não nessa página.
- **Lista de CNAEs permitidos pro MEI:** não está na lei, é definida por resolução do Comitê Gestor do Simples Nacional (CGSN); não abri essa resolução nesta rodada.
- **"Por que importa" / "quem recolhe" no INSS contribuinte individual:** a obrigação em si e o prazo do dia 15 foram lidos na lei; a consequência prática (perda de direito a benefício, recolhimento sem desconto em folha) continua apoiada em fontes de terceiros, não em um dispositivo legal citado literalmente.
- **Se autônomo de renda baixa e sem bens relevantes ainda assim fica fora da obrigação de declarar:** não verificado caso a caso, só os critérios gerais, que agora estão confirmados em fonte oficial.
- **Diferença entre MEI e "profissional liberal" com regra previdenciária própria por categoria (ex. OAB):** não pesquisado nesta rodada.

## Próximo passo

Reabrir a Instrução Normativa RFB 2.312/2026 diretamente (in.gov.br ou normas.receita.fazenda.gov.br com uma ferramenta que execute JavaScript, já que o acesso simples não carregou o texto) pra confirmar artigo por artigo os critérios de obrigatoriedade e promover essa parte de "resumo oficial" pra "texto da norma lido". Tentar de novo a página gov.br/mei em outro horário, caso o desafio anti-robô não apareça sempre. Buscar uma IN ou lei federal que nomeie o RPA, se existir, antes de decidir como o app vai descrever esse recibo.

## Conferência de 11/12/2026

- LC 238/2026 lida no Planalto: o art. 18-C da LC 123, na nova redação, permite ao MEI "até 2 (dois) empregados" com salário mínimo ou piso, com efeito em 1º/01/2027 (art. 10, II). A condição dos orçamentos do art. 3º vale só pros limites de receita. Ajustados o passo do limite, a FAQ do nome sujo e o passo do app.
- LC 238/2026, art. 2º, parágrafo único: quem abrir o MEI em 2027 tem limite de R$ 9.166,67 por mês no primeiro ano, com a condição do art. 3º. Passo do primeiro ano ajustado.
- O endereço gov.br/mei/pt-br redireciona pro Portal do Empreendedor em https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/pt-br. Link trocado.
