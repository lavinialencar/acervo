# Guia "Faleceu familiar: pensão por morte e inventário", pesquisa de 05/10/2026

Perder alguém já é duro demais pra ainda ter que decifrar lei, cartório e INSS no meio do luto. Este guia não troca isso por carinho: ele organiza os passos práticos, com prazo e documento, pra sobrar menos burocracia e mais tempo pra cuidar de quem ficou. O app nunca calcula valor de pensão, herança ou imposto, e nunca diz o que a família "deveria" fazer — só mostra o caminho oficial.

**Aviso sobre o método desta rodada.** Nesta sessão, o acesso à internet está bloqueado pela política de rede do ambiente (proxy nega a conexão) para todos os domínios testados: `planalto.gov.br`, `gov.br` (inclusive a página do INSS), e também sites de terceiros como `jusbrasil.com.br`, blogs de advocacia e até a Wikipédia. O WebFetch devolveu `EGRESS_BLOCKED` pra cada um desses domínios, e o `curl` via Bash foi rejeitado pela mesma política. Não tentei contornar o bloqueio. A única ferramenta que respondeu foi a busca (WebSearch), que devolve um resumo já sintetizado a partir de várias páginas indexadas — isso é `[terceiro]` pela regra do repositório, nunca `[li na fonte]`, mesmo quando a resposta cita a lei certa. **Então: nenhum fato deste arquivo tem o selo `[li na fonte]`. Tudo aqui precisa ser confirmado por alguém abrindo a página oficial antes de entrar no app ou em qualquer guia publicado.** Dei a URL que a busca indicou e a data de hoje (05/10/2026) em cada bloco, pra facilitar essa conferência.

Arquivo irmão: `hub-vida-adulta-guias-2.md` (seção 2, "quando alguém morre", e seção 4, herança e doação) já tem parte deste conteúdo num resumo mais curto; este arquivo aprofunda pensão por morte e inventário especificamente.

## 1. Primeiros passos práticos, logo depois do óbito

- **Certidão de óbito:** é tirada no Cartório de Registro Civil das Pessoas Naturais mais próximo de onde a pessoa faleceu (não precisa ser o cartório da cidade onde ela morava). `[terceiro]`, ARPEN-SP e ANOREG/BR via busca, consulta 05/10/2026: https://www.arpensp.org.br/noticia/94633 e https://www.anoreg.org.br/site/atos-extrajudiciais/registro-civil/obito/.
  - Documentos pedidos: a declaração de óbito (DO) emitida pelo médico ou pelo IML; RG e CPF do falecido; certidão de nascimento ou casamento do falecido; se houver, título de eleitor. `[terceiro]`.
  - A primeira via é gratuita quando pedida no cartório que fez o registro, dentro do prazo. Segunda via, qualquer pessoa pode pedir, em qualquer cartório. `[terceiro]`.
  - Hoje também é possível pedir pela internet (ex.: plataforma Registro Civil), com entrega digital ou pelos Correios. `[terceiro]`.
- **Prazo pra registrar o óbito (Lei 6.015/1973, art. 77):** a regra é 24 horas depois do falecimento. Se não for possível por motivo relevante, o prazo sobe pra 15 dias; em lugar a mais de 30 km da sede do cartório, até 3 meses. Passado isso, o registro só sai com autorização do juiz corregedor (registro tardio). **Legal** (prazo vem da própria Lei de Registros Públicos). `[terceiro]`, consulta 05/10/2026, texto da lei não lido diretamente (bloqueado); resumos convergentes em https://www.jusbrasil.com.br/artigos/qual-e-o-prazo-para-registro-de-certidao-de-obito/2187153705 e https://www.jusbrasil.com.br/topicos/11326802/artigo-77-da-lei-n-6015-de-31-de-dezembro-de-1973. Na prática, quem organiza o velório raramente perde esse prazo porque a funerária e o hospital já encaminham o registro — mas vale saber que ele existe, caso o óbito tenha sido fora de hospital ou em situação incomum.
- **Avisos que a família costuma precisar fazer** (banco, INSS, plano de saúde, empregador): não achei, nesta rodada, uma lei que fixe um prazo único e geral pra avisar cada uma dessas instituições — o que existe é orientação de cada órgão pra fazer isso **o quanto antes**, com a certidão de óbito em mãos. Classificação: **prática** (recomendação, sem força de lei), não **legal**. `[terceiro]`, consulta 05/10/2026: https://blog.bancomercantil.com.br/para-voce/como-receber-inss-de-pessoa-falecida/, https://inventarioparaleigos.com.br/o-banco-bloqueia-a-conta-do-falecido-automaticamente/.
  - **INSS:** o cartório de registro civil já envia a informação de óbito ao INSS, mas isso não é instantâneo — a orientação é a família comunicar direto pelo Meu INSS (site ou app) ou pelo telefone 135, pra suspender o benefício do falecido o quanto antes. Atrasar pode gerar valor a devolver (benefício pago depois da morte é "recebimento indevido"). `[terceiro]`.
  - **Banco:** avisar com a certidão de óbito em mãos; o banco bloqueia a conta como proteção aos herdeiros (evita movimentação não autorizada) até o inventário resolver a partilha. `[terceiro]`.
  - **Plano de saúde e empregador:** a orientação geral é a mesma — contato direto com a certidão de óbito; não achei prazo legal específico nesta rodada. `[não verifiquei]`.
- **O app, aqui, só organiza uma lista de quem avisar e com qual documento (sem prazo inventado) — não é regra legal, é checklist prático.**

## 2. Pensão por morte do INSS

### Quem tem direito (dependentes)

Os dependentes do segurado falecido são organizados em classes, e uma classe só é chamada se não houver ninguém da classe anterior:

| Classe | Quem entra |
|---|---|
| 1ª | Cônjuge, companheiro(a) em união estável, filho não emancipado menor de 21 anos, filho de qualquer idade com deficiência ou invalidez |
| 2ª | Pais, desde que comprovem dependência econômica do falecido |
| 3ª | Irmãos menores de 21 anos ou inválidos, com prova de dependência econômica |

`[terceiro]`, consulta 05/10/2026, convergente em várias fontes (Lei 8.213/1991, art. 16, segundo os resumos): https://sousaadvogados.adv.br/pensao-por-morte, https://soubrasilia.com/pensao-por-morte-inss-2026/.

### Carência: não exige tempo mínimo de contribuição

A pensão por morte **não tem carência** — não é preciso um número mínimo de contribuições. Basta que o falecido tivesse "qualidade de segurado" no momento da morte (estivesse contribuindo, ou dentro do chamado período de graça depois de parar de contribuir). **Regulamento/legal** (Lei 8.213/1991, art. 74 e art. 26, segundo os resumos). `[terceiro]`, consulta 05/10/2026: https://www.ieprev.com.br/beneficios/pensao-por-morte-do-inss-entenda-as-regras-em-2026.

### Duração do benefício (afeta só cônjuge/companheiro, não é cálculo de valor)

Isto não é cálculo de valor — é sobre **por quanto tempo** o benefício dura, o que o app pode mostrar sem nunca sugerir quanto a pessoa vai receber:
- Se o óbito foi por acidente de qualquer natureza, ou se o segurado já tinha pelo menos 18 contribuições mensais **e** o casamento/união estável já durava 2 anos antes do óbito, a pensão do cônjuge/companheiro dura por tempo determinado pela idade dele na data do óbito (quanto mais jovem, menos tempo; a partir de certa idade, é vitalícia).
- Se não cumprir esses requisitos (menos de 18 contribuições ou menos de 2 anos de união), a pensão do cônjuge/companheiro dura só 4 meses.
- Essa regra de prazo por idade vem da Lei 13.135/2015 segundo os resumos (não é a mesma lei que mudou a data de início do benefício). `[terceiro]`, consulta 05/10/2026: https://www.ieprev.com.br/beneficios/pensao-por-morte-do-inss-entenda-as-regras-em-2026, https://luanbarbosa.com.br/pensao-por-morte-inss-2026/.

### Documentos pra requerer

Reunidos a partir de vários resumos convergentes, `[terceiro]`, consulta 05/10/2026 (https://www.ribeirocavalcante.com.br/como-solicitar-pensao-por-morte-2026, https://adominguesadvocacia.com.br/blog/artigos/pensao-por-morte-quem-tem-direito.html):
- certidão de óbito;
- RG e CPF do requerente (dependente) e do falecido;
- certidão de casamento ou documento que prove a união estável (declaração, contrato de convivência, outros);
- certidão de nascimento dos filhos dependentes;
- CTPS do falecido e documentos que comprovem a qualidade de segurado (contribuições, vínculos);
- número do CPF ou PIS/PASEP do falecido;
- dados bancários do dependente, pra receber o benefício.

### Prazo pra requerer sem perder parcela retroativa (Lei 13.846/2019)

Este é o ponto que o guia precisa deixar bem claro, porque muda o valor que a família recebe (sem o app calcular esse valor — só avisando o prazo):

- A **Lei 13.846/2019** alterou o art. 74 da Lei 8.213/1991 e criou uma diferença conforme **quando** o pedido é feito, contado da data do óbito:
  - Se o dependente é **filho menor de 16 anos**: requerendo em até **180 dias** depois do óbito, a data de início do benefício (DIB) volta pra data do óbito — ou seja, paga tudo desde a morte.
  - Para os **demais dependentes** (cônjuge, companheiro, maiores de 16 anos etc.): requerendo em até **90 dias** depois do óbito, a DIB também volta pra data do óbito.
  - Se o pedido é feito **depois** desses prazos, a DIB passa a ser a data do próprio requerimento (DER) — ou seja, a família perde as parcelas do período entre o óbito e o pedido. Não é prescrição da pensão (o direito continua existindo), é perda das parcelas retroativas daquele intervalo.
- **Classificação do prazo: regulamento** (decorre de lei que alterou a Lei 8.213/1991, administrada pelo INSS) — e importa porque, apesar de vir de lei, o efeito é sobre o cálculo administrativo da data de início, não sobre a existência do direito. Pelo critério do app (legal / regulamento / prática / sem prazo), trato como **legal**, por alterar uma lei (8.213/1991) diretamente, mas o ponto central pro app é: perder o prazo não tira o direito à pensão, só tira o retroativo.
- `[terceiro]`, consulta 05/10/2026, convergente em: https://desmistificando.com.br/prazo-para-pedir-pensao-por-morte/, https://mariateixeiraadv.com.br/pensao-por-morte-prazo-retroativos/, https://rvmadvogados.com.br/artigo/alteracoes-legislativas-que-dificultam-a-obtencao-da-pensao-por-morte. **Isso precisa ser confirmado lendo o art. 74 da Lei 8.213/1991 direto no planalto.gov.br antes de entrar no app** — o texto da lei não foi aberto nesta rodada (bloqueio de rede).
- **Como requerer:** pelo site ou app Meu INSS, ou pela central telefônica 135. `[terceiro]`.

## 3. Inventário

### Correção importante antes de tudo: o prazo não é do Código Civil

O pedido original falava em "Código Civil, art. 611" para o prazo de abrir inventário. Pelos resumos encontrados, **esse artigo é do Código de Processo Civil (Lei 13.105/2015), não do Código Civil (Lei 10.406/2002)**. O Código Civil trata de quem herda e em que ordem (livro de sucessões, a partir do art. 1.784); o **prazo pra abrir e concluir o inventário é processual**, está no CPC. Isso é uma confusão comum até em texto de advocacia. `[terceiro]`, consulta 05/10/2026: https://www.juruadocs.com/legislacao/art/lei_00131052015-611, https://cnbsp.org.br/2025/07/01/artigo-prazo-para-abertura-do-inventario-quais-os-riscos-do-atraso/. **O app deve citar "CPC, art. 611", não "Código Civil, art. 611" — e isso precisa ser confirmado lendo o texto oficial antes de publicar.**

### Prazo legal

- **Abrir o inventário:** em até **2 meses** a contar da abertura da sucessão (ou seja, da data do óbito).
- **Concluir (ultimar) o inventário:** nos **12 meses** seguintes.
- O juiz pode prorrogar os dois prazos, de ofício ou a pedido de uma das partes.
- Esses prazos valem tanto pro inventário judicial quanto pro extrajudicial (em cartório), segundo os resumos.
- **Classificação: legal** (CPC, art. 611). `[terceiro]`, consulta 05/10/2026, texto do CPC não lido diretamente (bloqueio de rede): https://www.tjdft.jus.br/consultas/jurisprudencia/jurisprudencia-em-temas/novo-codigo-de-processo-civil/inventario, https://anoregms.org.br/jornal-contabil-qual-e-o-prazo-para-abrir-o-inventario-e-o-que-fazer-se-passar-do-prazo/.

### O que acontece se passar do prazo de 2 meses

- A consequência prática apontada pelos resumos **não é multa processual nem perda de direito à herança** — é **multa sobre o ITCMD** (o imposto estadual de herança), por atraso no pagamento. Cada estado define a própria multa e o próprio prazo de pagamento do imposto (ver seção 4). **A multa é estadual, não federal, e varia de estado pra estado.**
- Durante a pandemia, o CNJ chegou a afastar essa multa por atraso em período específico (inaplicabilidade excepcional) — não é regra permanente, é exceção pontual já encerrada. `[terceiro]`, consulta 05/10/2026: https://ibdfam.org.br/artigos/1440 (link truncado na busca).
- **Classificação do prazo de pagamento/multa do ITCMD: regulamento** (norma estadual — Sefaz de cada estado), não lei federal. Varia por estado; o app não deve embutir um número fixo.

### Inventário extrajudicial (em cartório) vs. judicial

**Extrajudicial (Lei 11.441/2007), mais rápido, exige:**
- todos os herdeiros serem **capazes** (maiores de 18 anos e sem incapacidade civil) — se houver herdeiro menor ou incapaz, tem que ser judicial;
- **consenso** entre todos os herdeiros sobre a partilha dos bens;
- **ausência de testamento** — ou, segundo alguns resumos, o testamento já ter sido homologado judicialmente ou declarado caduco/inválido, caso em que ainda seria possível ir pra via extrajudicial (este detalhe específico precisa de confirmação na fonte, ainda não lido);
- presença de advogado — comum às partes ou um para cada uma;
- feito por escritura pública num tabelionato de notas, sem processo judicial.
- Tempo estimado nos resumos: entre 30 e 90 dias, bem mais rápido que o judicial. **Esse prazo é estimativa de prática de mercado, não previsão legal** — classificação **prática**.
- `[terceiro]`, consulta 05/10/2026: https://www.23tabeliao.com.br/inventario/, https://falchetmarques.com.br/blog/inventario-extrajudicial, https://cartorioconceicaoaraguaia.com.br/interacoes-do-cartorio/inventario-extrajudicial-requisitos-e-documentos-necessarios/6, https://cristianecosta.com.br/inventario-extrajudicial-2026/.

**Judicial, exigido quando:**
- há herdeiro menor de idade ou incapaz;
- há discordância entre os herdeiros sobre a partilha;
- há testamento válido ainda não homologado (ponto a confirmar: alguns resumos tratam isso como impeditivo absoluto do extrajudicial, outros abrem exceção para testamento homologado ou caduco — **não verifiquei** qual é a regra exata e atual).
- `[terceiro]`, mesma consulta de 05/10/2026.

### Documentos geralmente pedidos (lista de organização, não exaustiva)

A partir dos resumos e do que já está no arquivo irmão `hub-vida-adulta-guias-2.md`: certidão de óbito; certidão de casamento ou união estável do falecido; RG e CPF de todos os herdeiros; testamento (se houver); certidão de bens imóveis (matrícula atualizada); documentos de bens móveis (veículo, conta, investimento); última declaração de IR do falecido; comprovante de pagamento do ITCMD; escritura (extrajudicial) ou formal de partilha (judicial). `[terceiro]`.

## 4. ITCMD: o imposto estadual, sem calcular valor nenhum

- **ITCMD é imposto estadual** (Imposto sobre Transmissão Causa Mortis e Doação), previsto na Constituição Federal (art. 155, I, segundo os resumos). Cada estado tem sua própria lei, própria alíquota e próprio prazo — **o app nunca deve embutir uma alíquota ou prazo nacional**, só apontar que a pessoa precisa consultar a Sefaz do estado onde o imóvel está (bens imóveis) ou onde o falecido/doador tinha domicílio (bens móveis).
- **Teto nacional de 8%:** fixado pela Resolução do Senado Federal nº 9/1992. Nenhum estado pode cobrar acima disso. `[terceiro]`, consulta 05/10/2026: https://alteracapital.com.br/blog/itcmd-estado-imposto-pesa/, https://www.e-auditoria.com.br/blog/itcmd-na-reforma-tributaria/.
- **Progressividade agora é obrigatória:** a Emenda Constitucional 132/2023 (reforma tributária) tornou obrigatória a progressividade do ITCMD em todos os estados — ou seja, quanto maior o patrimônio transmitido, maior a alíquota, dentro do teto de 8%. Isso significa que estados que hoje têm alíquota única e fixa (ex.: São Paulo, segundo pesquisa anterior) vão ter que mudar a lei estadual pra se adequar. A Lei Complementar 227/2026 teria fixado normas gerais sobre isso (dado já levantado em `hub-vida-adulta-guias-2.md`, repito aqui como `[terceiro]`, não recoletado nesta rodada).
- Há um projeto de resolução no Senado (PRS 57/2019) propondo dobrar o teto de 8% para 16%; está parado, mas pode voltar a tramitar. **Isso não é lei em vigor**, é só projeto — o app não deve tratar como regra atual. `[terceiro]`, consulta 05/10/2026: https://alteracapital.com.br/blog/itcmd-estado-imposto-pesa/.
- **O que o app faz aqui:** avisa que existe o imposto, que ele é estadual, que a alíquota e o prazo de pagamento variam por estado (consultar a Sefaz do estado certo), e que o atraso no inventário pode gerar multa sobre esse imposto. **Nunca calcula o valor do imposto nem diz quanto a família vai pagar.**

## Quadro-resumo dos prazos deste guia

| Prazo | Quando conta | Tipo | Fonte apontada (não lida diretamente) |
|---|---|---|---|
| Registrar o óbito | 24h (regra), 15 dias ou 3 meses (exceções) | Legal | Lei 6.015/1973, art. 77 |
| Avisar banco/INSS/plano/empregador | "o quanto antes", sem prazo fixo encontrado | Prática / sem prazo | Orientação dos próprios órgãos |
| Pedir pensão por morte sem perder retroativo (filho <16) | até 180 dias do óbito | Legal/regulamento | Lei 13.846/2019, alterou art. 74 da Lei 8.213/1991 |
| Pedir pensão por morte sem perder retroativo (demais dependentes) | até 90 dias do óbito | Legal/regulamento | Lei 13.846/2019, alterou art. 74 da Lei 8.213/1991 |
| Abrir o inventário | até 2 meses do óbito | Legal | CPC (Lei 13.105/2015), art. 611 |
| Concluir o inventário | até 12 meses depois de aberto | Legal | CPC, art. 611 |
| Pagar o ITCMD sem multa | varia por estado | Regulamento (estadual) | Lei estadual / Sefaz de cada estado |

## Não verificado

Tudo neste arquivo é, na classificação da regra do repositório, `[terceiro]` — nenhuma página oficial foi aberta e lida diretamente nesta rodada, porque o acesso de rede desta sessão bloqueou `planalto.gov.br`, `gov.br` (inclusive a página do INSS sobre pensão por morte), e também sites de terceiros (`jusbrasil.com.br`, blogs de advocacia, Wikipédia), tanto pelo WebFetch quanto pelo `curl`. A ferramenta de busca (WebSearch) foi a única que respondeu, e ela devolve síntese de várias páginas, não leitura de uma página específica. Antes de qualquer um destes fatos entrar no app ou em um guia publicado, alguém com acesso à internet sem esse bloqueio precisa abrir e ler:
- Lei 6.015/1973, art. 77 (prazo de registro do óbito) — planalto.gov.br.
- Lei 8.213/1991, art. 74, com a redação dada pela Lei 13.846/2019 (prazo de 90/180 dias e regra da DIB da pensão por morte) — planalto.gov.br.
- Lei 8.213/1991, arts. 16 e 74-77 (classes de dependentes, carência, duração do benefício) e a Lei 13.135/2015 (regra de duração por idade/tempo de união) — planalto.gov.br.
- Código de Processo Civil (Lei 13.105/2015), art. 611 (prazo de abertura e conclusão do inventário) — confirmar que realmente é este artigo e não outro, e que a numeração não mudou.
- Lei 11.441/2007 e o texto atual do CPC sobre inventário extrajudicial (arts. 610-618) — confirmar a regra exata sobre testamento homologado/caduco permitir ou não a via extrajudicial.
- Resolução do Senado Federal nº 9/1992 (teto de 8% do ITCMD) e a Emenda Constitucional 132/2023 (progressividade obrigatória) — Senado Federal e planalto.gov.br.
- Lei estadual de ITCMD do estado específico que o app for atender (alíquota, prazo de pagamento, multa por atraso) — cada Sefaz estadual.
- Se existe algum prazo legal (não só prática) para avisar banco, plano de saúde ou empregador do óbito — não achei nesta rodada, pode não existir prazo legal mesmo.
- Se há exceção que permita inventário extrajudicial mesmo havendo testamento (homologado ou caduco) — resumos divergem.
- A Lei Complementar 227/2026 e seu efeito exato sobre a progressividade do ITCMD estado por estado (dado herdado de `hub-vida-adulta-guias-2.md`, não recoletado nesta rodada).

**Decisão tomada:** nenhuma — este arquivo é só pesquisa, pronta para conferência. Se a autora quiser aprovar o conteúdo pra entrar num guia do app, a conferência das fontes acima tem que acontecer primeiro (regra do repositório: "guia sem fonte não entra"), e a decisão de aprovar vai para `DECISOES.md` com data.
