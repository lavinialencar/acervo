// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de Imposto de Renda, então todo
// passo é inline. Os fatos vêm de docs/pesquisa/guia-imposto-de-renda.md (lidos na fonte oficial em
// 29/11/2026: Perguntas e Respostas IRPF 2026 e página "Quem está obrigado?" da Receita Federal, serviço
// "Declarar meu imposto de renda" no gov.br, Lei 15.270/2025 no Planalto e notícia do Ministério da Fazenda).
// Nenhum imposto ou multa é calculado aqui, de propósito. Cada regra diz a que ano vale.
// O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const URL_PR = "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf";
const PR = (p: string) => ({ nome: `Receita Federal, Perguntas e Respostas IRPF 2026, ${p}`, url: URL_PR, consultadoEm: D, status: "lido" as const });
const QUEM = { nome: "Receita Federal, Quem está obrigado?", url: "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/perguntas-frequentes/imposto-de-renda/dirpf/obrigacao/quem", consultadoEm: D, status: "lido" as const };
const L15270 = (art: string) => ({ nome: `Lei 15.270/2025, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm", consultadoEm: D, status: "lido" as const });
const FAZENDA = { nome: "Ministério da Fazenda, notícia da nova tabela do IRPF (07/01/2026)", url: "https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/janeiro/receita-divulga-nova-tabela-do-irpf-com-as-mudancas-apos-isencao-para-quem-ganha-ate-r-5-mil", consultadoEm: D, status: "lido" as const };
const DECLARAR = { nome: "Meu Imposto de Renda, programa IRPF ou app Receita Federal (gov.br)", url: "https://www.gov.br/pt-br/servicos/declarar-meu-imposto-de-renda" };

export const guia: GuiaSite = {
  slug: "imposto-de-renda-quem-precisa-declarar",
  ordem: 29,
  categoria: "trabalho-e-renda",
  pergunta: "Quem precisa declarar Imposto de Renda",
  tituloSeo: "Quem precisa declarar Imposto de Renda em 2026 e 2027",
  descricao: "Os critérios da declaração de 2026, o prazo que foi até 29/05/2026, a multa por atraso e o que a isenção até R$ 5 mil muda na declaração de 2027.",
  resumo: "Quem é obrigado a declarar depende do que você recebeu e do que tinha no ano anterior, não da idade. As regras mudam todo ano: aqui estão as da declaração de 2026, sobre o ano de 2025, e o que já está na lei pra declaração de 2027.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "recibo",
  pressa: [
    { ancora: "obrigado", titulo: "Sou obrigado?", sub: "os critérios de 2026" },
    { ancora: "prazo", titulo: "Perdi o prazo", sub: "a multa e como entregar" },
    { ancora: "isencao", titulo: "Isenção até R$ 5 mil", sub: "o que muda em 2027" },
    { ancora: "documentos", titulo: "O que separar", sub: "a lista pra marcar" },
  ],
  secoes: [
    {
      id: "obrigado",
      curto: "Quem declara",
      titulo: "Quem era obrigado a declarar em 2026, sobre 2025",
      intro: "Todo ano a Receita Federal publica as regras numa instrução normativa nova. Na declaração de 2026, que olha o ano de 2025, bastava cumprir um dos critérios abaixo pra ser obrigado.",
      passos: [
        {
          titulo: "Renda acima de R$ 35.584,00 no ano",
          texto: "Era obrigado quem recebeu em 2025 mais de R$ 35.584,00 em rendimentos tributáveis, como salário, aposentadoria e aluguel. Também quem recebeu mais de R$ 200.000,00 em rendimentos isentos, não tributáveis ou tributados só na fonte, como FGTS, indenização trabalhista e pensão alimentícia.",
          tipoPrazo: "regulamento",
          fonte: { ...PR("pergunta 001"), nome: "Receita Federal, Perguntas e Respostas IRPF 2026, pergunta 001 (IN RFB 2.312/2026, art. 2º), e página Quem está obrigado?" },
        },
        {
          titulo: "Bens acima de R$ 800.000,00 ou venda com lucro",
          texto: "Também era obrigado quem tinha, em 31/12/2025, bens e direitos que somavam mais de R$ 800.000,00, e quem vendeu algum bem com ganho de capital sujeito a imposto, em qualquer mês de 2025. Na bolsa de valores, quem vendeu mais de R$ 40.000,00 no ano ou teve ganho líquido sujeito a imposto.",
          tipoPrazo: "regulamento",
          fonte: PR("pergunta 001"),
        },
        {
          titulo: "Outros casos: rural, mudança pro Brasil e exterior",
          texto: "A lista de 2026 inclui ainda atividade rural com receita bruta acima de R$ 177.920,00, quem passou a morar no Brasil em 2025 e continuava aqui em 31 de dezembro, quem usou a isenção na venda de imóvel residencial com compra de outro em até 180 dias, e quem tem aplicação, empresa controlada, trust ou lucros no exterior.",
          tipoPrazo: "regulamento",
          fonte: PR("pergunta 001"),
        },
        {
          titulo: "Dependente de outra pessoa não declara à parte",
          texto: "Quem entrou como dependente na declaração de outra pessoa, com seus rendimentos e bens informados lá, fica dispensado, mesmo cumprindo um critério. A exceção é quem deixou de ser dependente durante o ano. Todo dependente precisa ter CPF.",
          tipoPrazo: "regulamento",
          fonte: { ...PR("perguntas 001 e 059"), nome: "Receita Federal, Perguntas e Respostas IRPF 2026, perguntas 001 e 059, e página Quem está obrigado?" },
        },
        {
          titulo: "Idade, doença grave e empresa não decidem sozinhas",
          texto: "Não existe idade que obrigue ou dispense. Ter doença grave também não dispensa, mesmo com a isenção. E ser titular ou sócio de empresa não obriga, por si só: o que vale são os critérios do ano.",
          tipoPrazo: "sem_prazo",
          fonte: PR("perguntas 003, 006 e 011"),
        },
        {
          titulo: "MEI: o que é isento e o que não é",
          texto: "O lucro do MEI é isento de imposto até um limite: um percentual da receita bruta fixado em lei, salvo se a contabilidade mostrar lucro maior. Pró-labore, aluguel e pagamento por serviço prestado não entram nessa isenção. Quem é MEI declara se cumprir um dos critérios do ano.",
          tipoPrazo: "sem_prazo",
          fonte: PR("perguntas 003 e 184"),
        },
        {
          titulo: "Quem não é obrigado pode declarar",
          texto: "Dá pra entregar a declaração mesmo sem ser obrigado. Só não pode aparecer em duas declarações do mesmo ano, como titular numa e dependente noutra, salvo quando a dependência mudou no ano.",
          tipoPrazo: "sem_prazo",
          fonte: PR("pergunta 002"),
        },
      ],
    },
    {
      id: "prazo",
      curto: "Prazo e multa",
      titulo: "Prazo, multa e declaração atrasada",
      intro: "O prazo de 2026 já acabou. Quem era obrigado e não entregou ainda pode entregar, com multa.",
      passos: [
        {
          titulo: "O prazo de 2026 foi de 23/03 a 29/05",
          texto: "A declaração de 2026 podia ser entregue de 23 de março a 29 de maio de 2026, até 23h59min59s, horário de Brasília. Estar viajando no último dia não prorroga o prazo. Entregar é gratuito, pelo Meu Imposto de Renda, pelo programa da Receita ou pelo app.",
          prazo: "23/03 a 29/05/2026",
          tipoPrazo: "regulamento",
          onde: DECLARAR,
          fonte: { ...PR("perguntas 021 e 023"), nome: "Receita Federal, Perguntas e Respostas IRPF 2026, perguntas 021 e 023 (IN RFB 2.312/2026, art. 7º), e gov.br" },
        },
        {
          titulo: "A multa por atraso: a regra",
          texto: "Quem era obrigado e entregou depois do prazo paga multa de 1% por mês de atraso sobre o imposto devido, mesmo que já pago, com mínimo de R$ 165,74 e máximo de 20% do imposto devido. Sem imposto devido, a multa é de R$ 165,74. Esses são os valores da declaração de 2026. Quem não era obrigado não paga multa. A gente não calcula o seu valor.",
          tipoPrazo: "regulamento",
          fonte: PR("perguntas 024 e 025"),
        },
        {
          titulo: "Como entregar a declaração atrasada",
          texto: "Baixe no site da Receita o programa do ano que ficou pra trás, preencha com as regras daquele ano e envie pela internet, pelo próprio programa ou pelo Meu Imposto de Renda. Também dá pra entregar numa unidade da Receita, em mídia removível. Banco não recebe declaração. Se a multa não for paga no vencimento, ela é descontada da restituição.",
          tipoPrazo: "regulamento",
          onde: DECLARAR,
          fonte: PR("perguntas 024, 040, 041 e 042"),
        },
        {
          titulo: "Errou? Dá pra corrigir por 5 anos",
          texto: "A declaração retificadora corrige a original e não tem multa por atraso. O direito de retificar acaba em 5 anos. O começo dessa contagem depende de ter havido imposto pago durante o ano, como carnê-leão ou imposto retido.",
          prazo: "5 anos",
          tipoPrazo: "regulamento",
          fonte: PR("perguntas 024 e 044"),
        },
      ],
    },
    {
      id: "isencao",
      curto: "Isenção e 2027",
      titulo: "Quem é isento e o que muda na declaração de 2027",
      intro: "A Lei 15.270/2025 produz efeitos desde 1º de janeiro de 2026. Ela não mudou a declaração de 2026. Muda a de 2027, que olha os rendimentos de 2026. Quem é obrigado a declarar em 2027 depende da instrução normativa da Receita daquele ano, que não achamos até 29/11/2026.",
      passos: [
        {
          titulo: "Desde janeiro de 2026: até R$ 5 mil por mês, imposto zero",
          texto: "Desde janeiro de 2026, quem recebe até R$ 5.000,00 por mês em rendimentos tributáveis tem uma redução que zera o imposto do mês. Entre R$ 5.000,01 e R$ 7.350,00, a redução é parcial e diminui conforme a renda sobe. Acima de R$ 7.350,00, não há redução. A regra vale também pro 13º salário.",
          tipoPrazo: "legal",
          fonte: L15270("art. 2º (art. 3º-A da Lei 9.250/1995) e art. 8º"),
        },
        {
          titulo: "Na declaração de 2027: até R$ 60 mil no ano",
          texto: "Na declaração de 2027, sobre o ano de 2026, quem teve até R$ 60.000,00 de rendimentos tributáveis no ano tem uma redução que zera o imposto anual. De R$ 60.000,01 a R$ 88.200,00, a redução é parcial. Acima de R$ 88.200,00, não há redução.",
          tipoPrazo: "legal",
          fonte: L15270("art. 2º (art. 11-A da Lei 9.250/1995)"),
        },
        {
          titulo: "Mais de uma renda pode deixar imposto pra declaração",
          texto: "Segundo o Ministério da Fazenda, quem tem mais de uma fonte de renda precisa complementar o imposto na declaração anual, mesmo que cada renda, sozinha, fique abaixo de R$ 5 mil por mês.",
          tipoPrazo: "sem_prazo",
          fonte: FAZENDA,
        },
        {
          titulo: "Renda acima de R$ 600 mil no ano: imposto mínimo",
          texto: "A partir da declaração de 2027, quem somar mais de R$ 600.000,00 de rendimentos em 2026, contando também os isentos e os tributados só na fonte, fica sujeito a uma tributação mínima. A lei lista o que fica fora dessa conta. A gente não calcula esse imposto.",
          tipoPrazo: "legal",
          fonte: L15270("art. 2º (art. 16-A da Lei 9.250/1995)"),
        },
        {
          titulo: "Aposentadoria com doença grave é isenta, com laudo oficial",
          texto: "Aposentadoria, reforma e pensão de quem tem uma das doenças graves listadas em lei são isentas de imposto. A doença precisa ser comprovada por laudo pericial de serviço médico oficial da União, do estado, do Distrito Federal ou do município. A isenção não dispensa de entregar a declaração.",
          tipoPrazo: "sem_prazo",
          fonte: PR("perguntas 011 e 282"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que separar pra declarar",
    itens: [
      "CPF seu e de cada dependente",
      "Comprovantes de rendimentos de cada fonte pagadora do ano: salário, aposentadoria, aluguel",
      "Comprovantes de rendimentos isentos, como FGTS, indenização trabalhista e pensão alimentícia",
      "Lista dos seus bens e direitos em 31 de dezembro dos dois últimos anos, com o custo de compra",
      "Dívidas e ônus em 31 de dezembro dos dois últimos anos",
      "Laudo pericial oficial, se você tem isenção por doença grave",
      "Cópia da declaração do ano anterior, que sai pelo e-CAC da Receita",
    ],
  },
  cuidados: [
    { titulo: "Isento não é o mesmo que dispensado", texto: "Ter renda isenta, como a da aposentadoria com doença grave, não tira a obrigação de declarar. O que decide são os critérios do ano." },
    { titulo: "Os números mudam todo ano", texto: "Os valores de obrigação deste guia são os da declaração de 2026. A Receita publica as regras de cada ano numa instrução normativa nova." },
    { titulo: "Uma pessoa, uma declaração", texto: "A mesma pessoa não pode aparecer em duas declarações do mesmo ano, nem como titular numa e dependente noutra, salvo quando a dependência mudou no ano." },
    { titulo: "A multa sai da restituição", texto: "Se a multa por atraso não for paga no vencimento, a Receita desconta o valor da restituição." },
  ],
  faq: [
    { p: "Quem precisa declarar imposto de renda 2026?", r: "Na declaração de 2026, sobre 2025, era obrigado quem recebeu mais de R$ 35.584,00 em rendimentos tributáveis, ou mais de R$ 200.000,00 em isentos ou tributados só na fonte, quem tinha mais de R$ 800.000,00 em bens em 31/12/2025, quem teve ganho de capital, entre outros casos." },
    { p: "Quem precisa declarar imposto de renda em 2027?", r: "As regras de 2027 saem numa instrução normativa da Receita, que não achamos até 29/11/2026. O que já está na lei: na declaração de 2027, quem teve até R$ 60.000,00 de rendimentos tributáveis em 2026 tem uma redução que zera o imposto anual." },
    { p: "MEI precisa declarar imposto de renda?", r: "Ser MEI ou sócio de empresa não obriga, por si só. Quem é MEI declara se cumprir um dos critérios do ano. O lucro do MEI é isento até um limite, mas pró-labore, aluguel e pagamento por serviço não são isentos." },
    { p: "Imposto de renda: quem é isento?", r: "Desde janeiro de 2026, quem recebe até R$ 5.000,00 por mês em rendimentos tributáveis tem uma redução que zera o imposto do mês. Aposentadoria e pensão de quem tem doença grave listada em lei também são isentas, com laudo oficial. Isenção não é dispensa de declarar." },
    { p: "Quem ganha mais de 5 mil paga imposto de renda?", r: "Entre R$ 5.000,01 e R$ 7.350,00 por mês, o imposto tem uma redução parcial, que diminui conforme a renda sobe. Acima de R$ 7.350,00 não há redução. A regra vale desde janeiro de 2026." },
    { p: "Quem é obrigado a declarar imposto de renda?", r: "Quem cumpre pelo menos um dos critérios da Receita pro ano, como renda tributável ou bens acima do limite. Idade não conta, e ser MEI ou sócio de empresa não obriga sozinho." },
    { p: "Como declarar imposto de renda atrasado?", r: "Baixe no site da Receita o programa do ano atrasado, preencha com as regras daquele ano e envie pela internet ou pelo Meu Imposto de Renda. Quem era obrigado paga multa por atraso: na declaração de 2026, a mínima era de R$ 165,74." },
  ],
  ajuda: "Procure a Receita Federal, pelo e-CAC ou numa unidade de atendimento, se a declaração ficou retida em malha ou se você recebeu notificação de multa. Se a sua renda vem de várias fontes, do exterior ou de empresa, um contador pode olhar o seu caso. Se uma cobrança está sendo discutida, procure a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a fonte. Ele não substitui quem vai cuidar da sua situação.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os comprovantes de rendimento, os recibos e a cópia da declaração, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Os critérios, os valores e o prazo da declaração de 2027, sobre o ano de 2026: não achamos a instrução normativa de 2027 até 29/11/2026.",
    "Se o limite de R$ 35.584,00 de rendimentos tributáveis pra ser obrigado muda em 2027. A Lei 15.270/2025 não trata disso nos artigos que lemos.",
    "O texto, artigo por artigo, da Instrução Normativa RFB 2.312/2026: lemos as respostas oficiais da Receita que citam cada artigo, não a norma publicada no Diário Oficial.",
    "O que acontece com o CPF de quem era obrigado e não declarou.",
    "A declaração anual da empresa MEI (DASN-Simei), que é diferente da declaração da pessoa física.",
  ],
  relacionados: ["virei-autonomo-mei-e-carne-leao", "bebe-nasceu-registro-e-documentos", "como-dar-entrada-na-aposentadoria", "rescisao-o-que-receber-e-prazo"],
};
