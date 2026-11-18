# Guia "Virei autônomo / comecei a ter renda de autônomo", pesquisa de 05/10/2026

Pesquisa pro guia de evento de vida "virei autônomo". Cobre carnê-leão, diferença autônomo x MEI, INSS contribuinte individual, recibo/nota de autônomo e obrigatoriedade de declarar o IRPF. **Nenhum valor de imposto ou contribuição foi calculado**, só a obrigação formal, conforme pedido.

## Aviso importante sobre o método desta rodada

Nesta sessão o acesso direto a qualquer página (ferramenta de leitura de URL) voltou bloqueado pelo proxy de rede do ambiente — **inclusive para domínios `gov.br`** (`www.gov.br`, `receita.economia.gov.br`, `www.planalto.gov.br`), e também para domínios fora do governo usados como teste (`jusbrasil.com.br`, `pt.wikipedia.org`, `example.com`). Ou seja, não é bloqueio específico da Receita ou do INSS: a ferramenta de leitura de página não funcionou pra nenhum site nesta rodada. Tentei a Receita Federal (Carnê-Leão), o INSS (quem deve contribuir) e o gov.br/MEI; todas as tentativas de abrir essas páginas retornaram erro de bloqueio de rede (`EGRESS_BLOCKED`), nunca cheguei a ler o conteúdo.

Por isso, **nenhum fato deste arquivo tem o rótulo `[li na fonte]`** nesta rodada. O que consegui fazer foi busca (ferramenta de busca, que não abre a página, só traz resumo/trecho) — isso conta como `[terceiro]` pela regra do repositório ("resumo de página feito por ferramenta conta como terceiro, não como leitura"). Dei a URL de cada fonte usada e a data da consulta (05/10/2026) pra facilitar conferência manual depois, quando o acesso a gov.br estiver liberado. Até lá, **nada aqui deve ser tratado como confirmado** — é material de apoio pra conferir, não pra publicar no app.

## 1. Carnê-Leão (recolhimento mensal do IRPF)

| Ponto | O que a busca indica | Rótulo |
|---|---|---|
| O que é | Recolhimento mensal obrigatório de IRPF sobre rendimento recebido de pessoa física (ou do exterior) sem retenção na fonte — é antecipação do IR devido na declaração anual | `[terceiro]` |
| Quem se enquadra | Autônomos e profissionais liberais (médico, advogado, dentista, psicólogo etc.) que recebem de pessoa física; quem recebe aluguel de pessoa física; quem recebe pensão alimentícia por decisão judicial; quem recebe rendimento do exterior | `[terceiro]` |
| Limite de isenção mensal | Fontes de 05/10/2026 citam que a Lei 15.270/2025 (sancionada em 26/11/2025) elevou a isenção mensal pra R$ 5.000,00, com faixa de redução parcial entre R$ 5.000,01 e R$ 7.350,00 | `[terceiro]`, **não verifiquei** o texto da lei |
| Prazo de recolhimento | Até o último dia útil do mês seguinte ao do recebimento (ex.: renda de março, DARF até o fim de abril) | `[terceiro]` |
| Penalidade por atraso | Multa isolada de 50% do valor não recolhido, mencionada por mais de uma fonte, sem citar o artigo de lei | `[terceiro]`, **não verifiquei** |

**Tipo de prazo:** provavelmente **legal** (antecipação mensal do IR é prevista em lei, não é costume), mas eu não li o artigo de lei nem o Regulamento do Imposto de Renda que fixa essa obrigação — por isso a classificação é um indício, não uma confirmação. Fontes usadas (todas `[terceiro]`, consulta 05/10/2026): [Carnê-Leão em 2026 — Omie](https://www.omie.com.br/blog/o-que-e-carne-leao-e-como-funciona/), [Carnê-Leão 2026 — Asaas](https://blog.asaas.com/carne-leao/), [Carnê-leão 2026 quem precisa pagar — Fast Company Brasil](https://fastcompanybrasil.com/money/carne-leao-2026-quem-precisa-pagar-como-preencher-e-qual-o-valor/), [Calculadora IR 2026 (cita a Lei 15.270/2025)](https://www.calculadoracerta.com.br/ir).

Página oficial que eu pretendia ler e não consegui abrir: `https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/carne-leao` — tentativa em 05/10/2026, retornou bloqueio de rede, não li.

## 2. Autônomo "pessoa física comum" x abrir MEI

Sem recomendar qual caminho a pessoa deve escolher — só a diferença formal que a busca trouxe.

| | Autônomo pessoa física (sem CNPJ) | MEI |
|---|---|---|
| Natureza jurídica | Continua pessoa física | Pessoa jurídica (CNPJ), mesmo sendo "um empreendedor individual" | 
| Formalização | Nenhum registro de empresa; recolhe IR pelo carnê-leão e INSS como contribuinte individual | Abre CNPJ no Portal do Empreendedor; paga DAS mensal (Simples Nacional + INSS reduzido) |
| Quando costuma caber (segundo os textos, sem eu validar o critério) | Atividade eventual/esporádica, sem CNAE de MEI disponível, ou que não quer ter CNPJ | Atividade constante, dentro da lista de CNAE permitida pro MEI, faturamento dentro do limite |
| Limite de faturamento do MEI | R$ 81.000/ano (≈ R$ 6.750/mês), valor citado como em vigor desde 2018, sem reajuste até 05/10/2026 | — |
| Requisitos do MEI | Não ser sócio/titular de outra empresa; atividade entre as permitidas (CNAE); no máximo 1 empregado | — |

Rótulo: tudo `[terceiro]`, consulta 05/10/2026. Fontes: [Quem pode ser MEI em 2026 — PagBank](https://blog.pagbank.com.br/quem-pode-ser-mei), [Limite MEI 2026 — Omie](https://www.omie.com.br/blog/mei-faturamento-anual-voce-sabe-qual-e/), [MEI x autônomo — Serasa Experian](https://www.serasaexperian.com.br/conteudos/profissional-autonomo-mei-qual-e-a-diferenca/).

Página oficial que eu pretendia ler e não consegui abrir: `https://www.gov.br/mei/pt-br` — tentativa em 05/10/2026, bloqueio de rede, não li. O documento oficial "Perguntas e Respostas MEI" da Receita (`www8.receita.fazenda.gov.br/simplesnacional/.../perguntaomei.pdf`) também não abriu pelo mesmo motivo.

**Nota explícita de produto:** o app não deve dizer qual caminho é "melhor" — isso é orientação de escolha, que o app não dá. Só descreve as duas situações e remete pro Portal do Empreendedor / Receita Federal pra decisão.

## 3. Contribuição ao INSS como contribuinte individual

| Ponto | O que a busca indica | Rótulo |
|---|---|---|
| O que é | Quem exerce atividade remunerada por conta própria (autônomo, profissional liberal) entra na categoria "contribuinte individual" do Regime Geral de Previdência Social | `[terceiro]` |
| Base legal citada | Lei 8.213/1991, art. 11, inciso V (Lei de Benefícios) define quem é segurado contribuinte individual; Lei 8.212/1991 trata do custeio | `[terceiro]`, **não li o texto da lei** |
| É obrigatório? | As fontes dizem que sim: quem exerce a atividade remunerada é segurado obrigatório do INSS enquanto a exerce; a contribuição não é opcional nesse caso (diferente do contribuinte facultativo, que não exerce atividade remunerada) | `[terceiro]` |
| Por que importa | Sem contribuir, a busca indica que a pessoa não conta tempo de contribuição nem tem direito aos benefícios (aposentadoria, auxílio-doença, salário-maternidade, benefício por morte aos dependentes) | `[terceiro]` |
| Responsável pelo recolhimento | O próprio contribuinte individual (diferente do empregado CLT, que tem desconto automático em folha) | `[terceiro]` |
| Prazo de recolhimento (GPS) | Dia 15 do mês seguinte ao de referência, prorrogado pro próximo dia útil se não houver expediente bancário | `[terceiro]` |

**Tipo de prazo:** a obrigação de ser segurado (se contribuir) é apontada como **legal** pelas fontes (decorre da lei que define quem é segurado obrigatório); o prazo específico do dia 15 parece de **regulamento** (norma da Receita/INSS sobre GPS), mas não confirmei em nenhuma das duas pelo texto oficial.

Fontes usadas (`[terceiro]`, consulta 05/10/2026): [Contribuinte individual — Lemos de Miranda Advogados](https://lemosdemiranda.adv.br/contribuinte-individual/), [Contribuinte individual: guia completo — Meu Tudo](https://meutudo.com.br/blog/contribuinte-individual), [Número de vias e prazo de recolhimento — página da Receita achada via busca, não aberta](https://receita.economia.gov.br/orientacao/tributaria/pagamentos-e-parcelamentos/emissao-e-pagamento-de-darf-das-gps-e-dae/gps-guia-da-previdencia-social-orientacoes-1/numero-de-vias-e-prazo-de-recolhimento), [Vencimento INSS — Koetz Advocacia](https://koetzadvocacia.com.br/contribuicao-inss/).

Página oficial que eu pretendia ler e não consegui abrir: `https://www.gov.br/inss/pt-br/direitos-e-deveres/contribuicoes/quem-deve-contribuir` — tentativa em 05/10/2026, bloqueio de rede, não li.

**Lembrete da regra do app:** nenhum valor (11%, 20%, alíquota, salário mínimo) deve aparecer calculado no guia — só que a contribuição existe, é obrigatória enquanto a pessoa tem renda de autônomo, e o link oficial (Meu INSS / gov.br) pra ela conferir o valor dela mesma.

## 4. Recibo/nota de autônomo (RPA, NFS-e)

Aqui a pesquisa mostrou duas obrigações bem diferentes, que não devem ser misturadas no guia:

- **RPA (Recibo de Pagamento Autônomo):** segundo a busca, não é um "documento fiscal do autônomo" no sentido de nota fiscal — é o recibo que **a empresa contratante** emite/preenche pra formalizar o pagamento a um autônomo sem CNPJ e documentar a retenção de IR e INSS na fonte, quando há retenção. A obrigação de gerar esse recibo seria de quem contrata, não do autônomo. As fontes não citam um artigo de lei federal específico chamado "RPA" — parece mais uma prática documental/contábil consolidada do que uma exigência com nome legal único. `[terceiro]`, **não verifiquei a base legal**.
- **Nota fiscal de serviço (NFS-e) do autônomo pessoa física:** segundo uma fonte que cita posição da Receita Federal, prestar serviço como pessoa física **não cria** obrigação federal automática de CNPJ nem de nota fiscal — a exigência de emitir NFS-e é competência de cada **município** (ISS é imposto municipal). A busca aponta que cidades como Curitiba e Florianópolis já exigem, e que São Paulo passaria a exigir NFS-e de autônomo com habitualidade a partir de 01/08/2026. `[terceiro]`, **não verifiquei** nenhuma lei municipal nem a posição exata da Receita.

**Tipo de prazo/obrigação:** NFS-e pra autônomo é **regulamento municipal**, varia de cidade pra cidade — não existe regra nacional única, pelo que a busca trouxe. Isso é importante pro app: o guia não pode afirmar "você precisa emitir nota fiscal" de forma genérica, porque depende do município. RPA, pelo que apareceu, é mais **prática** contábil do que obrigação legal com nome próprio — precisa verificar melhor antes de entrar no app.

Fontes usadas (`[terceiro]`, consulta 05/10/2026): [RPA — Contabilizei](https://www.contabilizei.com.br/contabilidade-online/rpa-recibo-de-pagamento-autonomo/), [Reforma não obriga autônomos emitir nota fiscal, diz Receita — NetCPA](https://netcpa.com.br/colunas/reforma-nao-obriga-autonomos-emitir-nota-fiscal-diz-receita/27140), [Nota fiscal é obrigatória para autônomos em 2026? — GBrasil](https://www.gbrasilcontabilidade.com.br/noticia/nota-fiscal-e-obrigatoria-para-autonomos-e-prestadores-de-servico-em-2026/).

Não achei página oficial única (Receita Federal ou Confederação Nacional de Municípios) que resuma essa regra por município; cada prefeitura teria a própria norma, o que torna essa parte do guia a mais difícil de manter com fonte única.

## 5. Declaração anual do IRPF: quando o autônomo é obrigado

| Critério (ano-calendário 2025, declaração em 2026) | Valor citado pela busca | Rótulo |
|---|---|---|
| Rendimento tributável recebido | Acima de R$ 35.584,00 no ano | `[terceiro]` |
| Rendimento isento/não tributável ou tributado exclusivamente na fonte | Acima de R$ 200.000,00 no ano | `[terceiro]` |
| Bens e direitos em 31/12/2025 | Acima de R$ 800.000,00 | `[terceiro]` |
| Ganho de capital tributável (ex.: venda de imóvel/veículo) | Qualquer valor que gere imposto | `[terceiro]` |
| Operações em bolsa | Acima de R$ 40.000,00 no ano, ou qualquer ganho tributável nesse mercado | `[terceiro]` |
| Receita bruta de atividade rural | Acima de R$ 177.920,00 | `[terceiro]` |
| Norma citada | Instrução Normativa RFB nº 2.312/2026 (Declaração de Ajuste Anual do ano-calendário 2025) | `[terceiro]`, **não li o texto da IN** |
| Prazo de entrega | 23/03/2026 a 29/05/2026 | `[terceiro]` |

**Tipo de prazo:** a obrigatoriedade de declarar é fixada por **lei** (critérios de renda/patrimônio) e **regulamento** (a IN da Receita detalha os valores e o prazo a cada ano) — mas eu não confirmei isso lendo a IN 2.312/2026 nem a lei de base, só vi o número e os valores citados por fontes de terceiros.

**Importante pro autônomo especificamente:** como o rendimento de autônomo (carnê-leão) é tributável, ele entra na conta do limite de R$ 35.584,00/ano pra obrigatoriedade — ou seja, quem tem renda de autônomo tende a cair na obrigação de declarar mesmo com valores relativamente baixos, bem antes de pensar em bens ou bolsa. Isso é dedução lógica minha a partir dos dois fatos acima, não é um fato que li direto numa fonte — rotulo como `[não verifiquei]`.

Fontes usadas (`[terceiro]`, consulta 05/10/2026): [Instrução Normativa RFB Nº 2312 DE 13/03/2026 — LegisWeb](https://www.legisweb.com.br/legislacao/?id=492395), [IRPF 2026: Receita Federal publica regras — Migalhas](https://www.migalhas.com.br/depeso/452276/irpf-2026-receita-federal-publica-regras-para-a-declaracao-de-ajuste), [Receita Federal anuncia regras — Ministério da Fazenda (achado via busca, página não aberta)](https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/marco/receita-federal-anuncia-regras-para-declaracao-do-imposto-de-renda-da-pessoa-fisica-2026).

Página oficial que eu pretendia ler e não consegui abrir: `https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/perguntas-frequentes/imposto-de-renda/dirpf` — tentativa em 05/10/2026, bloqueio de rede, não li.

## Não verificado

- **Nada neste arquivo tem o rótulo `[li na fonte]`.** Todas as páginas oficiais (Receita Federal, INSS, gov.br/MEI, Ministério da Fazenda) foram só localizadas pela busca, nunca abertas de fato nesta rodada — o acesso direto a URL ficou bloqueado pro domínio `gov.br` e também pra qualquer outro domínio testado. Antes de qualquer fato deste arquivo entrar no app, alguém (pessoa ou uma sessão com acesso liberado) precisa abrir cada link e confirmar o texto.
- Base legal exata (número de lei/artigo/decreto) do Carnê-Leão: não verifiquei. Só vi menção de terceiros à Lei 15.270/2025 pra isenção de 2026.
- Multa de 50% por atraso no Carnê-Leão: citada por fontes de terceiros, sem artigo de lei. Não verifiquei.
- Base legal do RPA como documento com esse nome: não achei um artigo de lei federal específico que o defina assim; pode ser mais prática contábil que obrigação legal nomeada. Precisa de pesquisa dedicada antes de entrar no app.
- Regra de nota fiscal de autônomo por município: só os exemplos de Curitiba, Florianópolis e São Paulo (NFS-e a partir de 01/08/2026) apareceram na busca; não existe fonte única nacional, e cada cidade da pessoa usuária teria regra própria — risco de o app generalizar demais.
- Alíquota, valor da GPS e valor mínimo de contribuição do contribuinte individual: propositalmente não pesquisado nem calculado, por regra do app.
- Se o autônomo com renda baixa e nenhum bem relevante ainda assim pode ficar de fora da obrigação de declarar o IR (por não bater nenhum dos critérios de valor): não verifiquei caso a caso, só listei os critérios gerais encontrados.
- Diferença entre MEI e "profissional liberal" enquanto categoria própria (ex.: alguns liberais têm regra previdenciária específica por categoria, como advogados com a OAB): não pesquisei nesta rodada.

## Próximo passo

Repetir esta pesquisa numa sessão com acesso liberado a `gov.br`, abrindo de fato: Carnê-Leão (Receita Federal), "quem deve contribuir" (INSS/Meu INSS), gov.br/MEI e a página de perguntas frequentes do IRPF — só então promover os fatos de `[terceiro]` para `[li na fonte]` e decidir o que entra no guia publicado no app.
