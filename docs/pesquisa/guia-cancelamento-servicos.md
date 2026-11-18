# Guia "Cancelar serviço (telecom, assinatura)", pesquisa de 05/10/2026

## Nota de método (importante, leia antes do resto)

Nesta sessão, o acesso direto a domínios oficiais (`gov.br`, `planalto.gov.br`, `camara.leg.br`, `senado.leg.br`, `anatel.gov.br`, `consumidor.gov.br`, e também sites de terceiros como `jusbrasil.com.br`, `legisweb.com.br`) foi bloqueado pelo proxy de rede do ambiente (`EGRESS_BLOCKED`), tanto pela ferramenta de leitura de página quanto por `curl` direto. Não contornei o bloqueio, como manda o `AGENTS.md`.

Isso significa que **nenhum fato abaixo é `[li na fonte]`**. Tudo vem de resultado de busca (resumo de terceiro sobre a página oficial), então está rotulado `[terceiro]`, com a URL de onde o resumo veio. Onde o resumo trouxe divergência ou não cobriu o ponto, está `[não verifiquei]`. Antes de publicar qualquer regra deste arquivo no app, alguém precisa abrir a URL e confirmar o texto exato (fora deste ambiente bloqueado).

Data da consulta: 05/10/2026.

## 1. Cancelar serviço de telecom a qualquer momento

- O consumidor pode pedir o cancelamento do contrato de telecom (celular, internet fixa, TV por assinatura) a qualquer momento, sem precisar justificar. `[terceiro]` — [gov.br/anatel, página "Cancelamento"](https://www.gov.br/anatel/pt-br/consumidor/conheca-seus-direitos/telefonia-fixa/cancelamento), consulta 05/10/2026.
- Prazo pra efetivar e parar de cobrar, segundo o resumo da página da Anatel:
  - **Pedido com atendente** (ligação, chat com humano, loja): efeito **imediato** a partir do protocolo. A prestadora só pode cobrar pelo que já foi prestado até o pedido. `[terceiro]` — mesma página.
  - **Pedido sem intervenção de atendente** (app, site, URA sem humano): efeito em **até 2 dias úteis**; nesse intervalo o consumidor continua sendo cobrado pelo que consumir. `[terceiro]` — mesma página e [VC-X Solutions, "Prazos e regras comuns de atendimento das operadoras"](https://vcx.solutions/prazos-e-regras-comuns-de-atendimento-das-operadoras/), consulta 05/10/2026.
- **Tipo de prazo: regulamento.** A regra vem de resolução da Anatel (norma infralegal), não de lei.
- Divergência que não consegui resolver (ver "Não verificado"): um resultado de busca aponta a **Resolução 632/2014** como a norma de cancelamento; outro aponta o **Regulamento Geral de Direitos do Consumidor (RGC) da Resolução 765/2023**, com vigência da maior parte dos artigos a partir de **01/09/2025**, como a norma hoje em vigor. Não confirmei qual resolução rege o cancelamento agora, nem o número exato do artigo. `[não verifiquei]`

## 2. Direito de arrependimento (CDC art. 49 + Decreto 7962/2013)

- **Quando se aplica:** contratação feita fora do estabelecimento comercial — por telefone, internet ou a domicílio. Cobre, portanto, a assinatura de telecom, streaming ou app fechada pelo site ou app da empresa (não presencial em loja). `[terceiro]` — [Art. 49 do CDC, texto citado via LegJur/JusBrasil](https://www.legjur.com/legislacao/art/lei_00080781990-49), consulta 05/10/2026.
- **Prazo: 7 dias corridos**, contados da assinatura do contrato ou do recebimento do produto/serviço, o que vier depois. **Tipo de prazo: legal** (CDC, Lei 8.078/1990, art. 49, caput). `[terceiro]` — mesma fonte.
- **Efeito:** desistência sem precisar justificar; os valores pagos no período são devolvidos de imediato, com atualização monetária (CDC art. 49, parágrafo único). `[terceiro]` — mesma fonte.
- **Como exercer**, pelo Decreto 7.962/2013 (regulamenta o CDC pra comércio eletrônico):
  - O fornecedor tem que informar, de forma clara e visível, o meio de exercer o arrependimento (art. 5º, caput). `[terceiro]` — [resumo do Decreto 7.962/2013, art. 5º, via JurisHand/ModeloInicial](https://jurishand.com/decreto-7962-de-15-marco-2013/artigo-5), consulta 05/10/2026.
  - O consumidor pode exercer pelo **mesmo canal usado pra contratar**, sem prejuízo de outros meios disponíveis (art. 5º, §1º). `[terceiro]` — mesma fonte.
  - O fornecedor tem que enviar confirmação imediata do recebimento do pedido de arrependimento (art. 5º, §4º, segundo o resumo). `[terceiro]` — mesma fonte.
  - Exercido o arrependimento, a cobrança não entra na fatura, ou é revertida se já tiver sido feita. `[terceiro]` — mesma fonte.
- **O que não confirmei:** se há exceção pra serviço digital já consumido (ex.: um mês de streaming já assistido) dentro do prazo de 7 dias — ponto comum de dúvida, mas não achei a regra exata nesta pesquisa. `[não verifiquei]`

## 3. Multa de fidelidade em telecom

- A Anatel limita o **prazo de permanência (fidelidade)** a **12 meses**, e isso está no Regulamento Geral de Direitos do Consumidor (Resolução 765/2023, citado como art. 36 em um dos resumos). `[terceiro]` — [gov.br/anatel, "Prazo de permanência"](https://www.gov.br/anatel/pt-br/consumidor/destaques/prazo-de-permanencia), consulta 05/10/2026, e [Correio Braziliense, matéria sobre multa de fidelidade](https://www.correiobraziliense.com.br/cbradar/assinante-muda-de-cidade-pede-cancelamento-da-internet-e-a-operadora-cobra-r-480-de-multa-por-fidelidade-a-anatel-limita-a-fidelidade-a-12-meses-e-exige-multa-proporcional-ao-tempo-restante-e-o-co/), consulta 05/10/2026.
- A fidelidade só pode existir em troca de um benefício dado pela prestadora (desconto, aparelho etc.), e a prestadora tem que informar o prazo, o valor do benefício e o valor da multa em caso de saída antecipada. `[terceiro]` — mesmas fontes.
- **Cálculo da multa** (segundo o resumo): proporcional ao tempo que falta pra acabar a fidelidade, e não pode passar o valor do próprio benefício dado. Fórmula citada: `multa = (valor total do benefício ÷ meses do contrato) × meses restantes`. `[terceiro]` — [Ronalt Almeida Advocacia, "Multa de fidelidade: limite de 12 meses e cálculo proporcional"](https://ronaltalmeida.adv.br/blog/artigo/multa-de-fidelidade-12-meses-e-calculo-proporcional/), consulta 05/10/2026.
- **Quando a multa não pode ser cobrada** (exceções citadas no resumo): mudança no rol de canais pela prestadora, ou descumprimento de obrigação legal ou contratual pela própria prestadora. `[terceiro]` — mesma fonte.
- **Tipo de prazo/regra: regulamento** (norma da Anatel), não lei.
- Renovação automática da fidelidade é proibida, segundo o mesmo resumo. `[terceiro]` — mesma fonte. Não confirmei o artigo exato.

## 4. "Cancelamento tão fácil quanto a contratação" — o que já é lei e o que é só projeto

Aqui é fácil confundir projeto com lei em vigor. O que a pesquisa separou:

| Norma | Status real | O que faz | Fonte |
|---|---|---|---|
| **Lei 13.828/2019** (federal, altera a Lei 12.485/2011) | **Lei em vigor** desde 13/06/2019 (30 dias após publicação em 14/05/2019) | Dá ao assinante de **TV por assinatura** o direito de cancelar o serviço por telefone ou pela internet (art. 33, inciso VII da Lei 12.485/2011) | `[terceiro]` — [Dizer o Direito](https://www.dizerodireito.com.br/2019/05/lei-138282019-consumidor-pode-cancelar.html), [Anatel, "Lei nº 13.828, de 13 de maio de 2019"](https://informacoes.anatel.gov.br/legislacao/leis/1415-lei-13828), consulta 05/10/2026 |
| **Lei estadual de SP nº 16.383/2017** (altera a Lei estadual 12.281/2006) | **Lei estadual em vigor**, só vale em SP | Obriga serviço contínuo (TV paga, provedor de internet, telefonia, academia, cartão, entre outros) a oferecer cancelamento pelo **mesmo meio da contratação** (telefone, internet, correio) | `[terceiro]` — resumo de busca sobre a Lei 16.383/2017-SP, consulta 05/10/2026 |
| **PL 4734/2024** (Adriana Ventura, NOVO-SP), altera o CDC | **Ainda projeto**, aprovado só na Comissão de Defesa do Consumidor da Câmara (texto do relator Márcio Marinho); falta passar pela CCJC e pelo plenário | Criaria regra **geral** (qualquer contrato de adesão com renovação automática): cancelamento "tão fácil quanto a contratação"; cobrança futura suspensa no pedido; aviso de 30 dias antes de renovar contrato de 12 meses ou mais | `[terceiro]` — [Câmara dos Deputados, notícia sobre o PL 4734/2024](https://www.camara.leg.br/noticias/1137972-projeto-busca-simplificar-cancelamento-de-contratos-de-renovacao-automatica/), consulta 05/10/2026 |
| **PL 4983/2026** (Pastor Gil, PL-MA) | **Ainda projeto**, em fase inicial (despacho) | Focado em **streaming**: cancelamento imediato, qualquer canal disponibilizado pela empresa, proibição de exigir ligação, atendente, justificativa ou múltiplas telas de confirmação | `[terceiro]` — resumo de busca sobre o PL 4983/2026, consulta 05/10/2026 |

- **Conclusão pro app:** hoje, **lei federal específica** de "cancelar tão fácil quanto assinar" só existe pra **TV por assinatura** (Lei 13.828/2019). Pra assinatura de streaming/app em geral e pra renovação automática, a regra **ainda é projeto de lei**, não é lei federal em vigor. SP tem lei estadual própria, mas só vale em SP. O app não pode tratar o PL 4734/2024 ou o PL 4983/2026 como regra já obrigatória.
- **Tipo de prazo:** a Lei 13.828/2019 é **legal** (lei federal), mas só cobre TV por assinatura, não impõe prazo numérico pra efetivar — só a obrigação do canal de cancelamento. Os PLs citados **não contam como prazo nenhum**, porque não são lei.

## 5. Onde reclamar se a empresa dificultar o cancelamento

- **Consumidor.gov.br** (Ministério da Justiça/Senacon): plataforma onde as grandes operadoras (Vivo, Claro, Tim, Oi, Sky, Algar, entre outras) são cadastradas; a reclamação é enviada direto pra empresa, que tem prazo pra responder na própria plataforma. `[terceiro]` — resumo de busca sobre consumidor.gov.br e canais de reclamação, consulta 05/10/2026. **Não confirmei** o número exato de dias que a empresa tem pra responder (um resumo citou 10 dias, mas não abri a página oficial). `[não verifiquei]`
- **Anatel:** reclamação pelo site, central 1331 ou app "Anatel Consumidor"; é o canal certo pra problema de cancelamento, cobrança indevida ou descumprimento de regra da própria Anatel (ex.: prazo de 2 dias úteis, multa de fidelidade fora da regra). `[terceiro]` — mesma busca.
- **Procon** (estadual ou municipal): alternativa pra abrir reclamação formal e, se precisar, ir a audiência de conciliação. Indicado quando a empresa não resolve nem pelo SAC nem pelo consumidor.gov.br. `[terceiro]` — mesma busca.
- Recomendação prática repetida nas fontes resumidas: sempre guardar o **número de protocolo** do pedido de cancelamento, é a prova de que o pedido foi feito e quando. `[terceiro]` — mesma busca.

## Resumo de prazos por tipo (pra montar o guia no app)

| Prazo/regra | Tipo | Base |
|---|---|---|
| Cancelamento com atendente: efeito imediato | regulamento | Anatel, RGC (resolução não confirmada com certeza, ver "Não verificado") |
| Cancelamento sem atendente: até 2 dias úteis | regulamento | Anatel, RGC |
| Direito de arrependimento: 7 dias corridos | legal | CDC art. 49 (Lei 8.078/1990) |
| Fidelidade em telecom: máximo 12 meses, multa proporcional | regulamento | Anatel, RGC (art. 36 citado, não confirmado) |
| Cancelar TV por assinatura por telefone/internet | legal | Lei 13.828/2019 |
| Cancelamento "tão fácil quanto a contratação" (streaming/app em geral) | sem prazo / não é lei ainda | PL 4734/2024 e PL 4983/2026 (projetos) |
| Cancelamento pelo mesmo canal da contratação (SP, serviço contínuo) | legal (só em SP) | Lei estadual SP 16.383/2017 |

## Não verificado

- **Toda a pesquisa é de segunda mão.** O ambiente bloqueou acesso a `gov.br`, `planalto.gov.br`, `camara.leg.br`, `anatel.gov.br` e outros domínios (inclusive por `curl` direto, retornando 403). Nenhuma fonte deste arquivo foi lida na página original; tudo veio de resumo de busca. Antes de usar qualquer regra daqui no app, alguém precisa abrir a URL listada e confirmar o texto.
- Não confirmei se a norma de cancelamento em vigor hoje é a Resolução 632/2014 ou o Regulamento Geral de Direitos do Consumidor da Resolução 765/2023 (vigência da maior parte dos artigos desde 01/09/2025), nem o número exato dos artigos sobre cancelamento e sobre multa de fidelidade (um resumo citou art. 36 pra fidelidade e art. 9º pra cancelamento, sem confirmação cruzada).
- Não confirmei o prazo de resposta da empresa no consumidor.gov.br (um resumo citou 10 dias).
- Não confirmei se existe exceção ao direito de arrependimento (CDC art. 49) pra serviço digital já consumido dentro do prazo de 7 dias (ex.: assinatura de streaming já usada).
- Não confirmei a situação de tramitação mais recente do PL 4734/2024 e do PL 4983/2026 além do que os resumos de busca trouxeram em 05/10/2026 — projeto de lei muda de estágio com frequência; antes de publicar, checar de novo na página da Câmara.
- Não pesquisei celular pré-pago, portabilidade numérica nem cancelamento de linha por falta de uso (sem movimentação) — ficou fora do recorte pedido.
- Não pesquisei como o cancelamento interage com débito automático e cartão de crédito recorrente (quem tem que avisar o banco/operadora de cartão: o consumidor ou o fornecedor) além da menção rápida no resumo do PL 4734/2024.
