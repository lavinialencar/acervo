// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/impostoDeRenda.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-imposto-de-renda.md (lidos na fonte oficial em
// 29/11/2026: Perguntas e Respostas IRPF 2026 e página "Quem está obrigado?" da Receita Federal, serviço
// "Declarar meu imposto de renda" no gov.br, Lei 15.270/2025 no Planalto e notícia do Ministério da Fazenda).
// Nenhum imposto ou multa é calculado aqui, de propósito. Cada regra diz a que ano vale.
// O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaImpostoDeRenda as app } from "../../../app/src/data/guias/impostoDeRenda";

const DECLARAR = { nome: "Meu Imposto de Renda, programa IRPF ou app Receita Federal (gov.br)", url: "https://www.gov.br/pt-br/servicos/declarar-meu-imposto-de-renda" };

export const guia: GuiaSite = {
  slug: "imposto-de-renda-quem-precisa-declarar",
  ordem: 29,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Quem precisa declarar Imposto de Renda",
  tituloSeo: "Quem precisa declarar Imposto de Renda em 2026 e 2027",
  descricao: "Quem declara depende do que recebeu e do que tinha, não da idade. Os critérios da declaração de 2026 e o que a isenção até R$ 5 mil muda em 2027.",
  resumo: "Quem é obrigado a declarar depende do que você recebeu e do que tinha no ano anterior, não da idade. As regras mudam todo ano: aqui estão as da declaração de 2026, sobre o ano de 2025, e o que já está na lei pra declaração de 2027.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "recibo",
  tema: "imposto",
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
        { de: "Renda acima de R$ 35.584,00 no ano" },
        { de: "Bens acima de R$ 800.000,00 ou venda com lucro" },
        { de: "Outros casos: rural, mudança pro Brasil e exterior" },
        { de: "Dependente de outra pessoa não declara à parte" },
        { de: "Idade, doença grave e empresa não decidem sozinhas" },
        { de: "MEI: o que é isento e o que não é" },
        { de: "Quem não é obrigado pode declarar" },
      ],
    },
    {
      id: "prazo",
      curto: "Prazo e multa",
      titulo: "Prazo, multa e declaração atrasada",
      intro: "O prazo de 2026 já acabou. Quem era obrigado e não entregou ainda pode entregar, com multa.",
      passos: [
        { de: "O prazo de 2026 foi de 23/03 a 29/05", onde: DECLARAR, prazo: "23/03 a 29/05/2026" },
        { de: "A multa por atraso: a regra" },
        { de: "Como entregar a declaração atrasada", onde: DECLARAR },
        { de: "Errou? Dá pra corrigir por 5 anos", prazo: "5 anos" },
      ],
    },
    {
      id: "isencao",
      curto: "Isenção e 2027",
      titulo: "Quem é isento e o que muda na declaração de 2027",
      intro: "A Lei 15.270/2025 produz efeitos desde 1º de janeiro de 2026. Ela não mudou a declaração de 2026. Muda a de 2027, que olha os rendimentos de 2026. Quem é obrigado a declarar em 2027 depende da instrução normativa da Receita daquele ano, que não achamos até 14/12/2026.",
      passos: [
        { de: "Desde janeiro de 2026: até R$ 5 mil por mês, imposto zero" },
        { de: "Na declaração de 2027: até R$ 60 mil no ano" },
        { de: "Mais de uma renda pode deixar imposto pra declaração" },
        { de: "Renda acima de R$ 600 mil no ano: imposto mínimo" },
        { de: "Aposentadoria com doença grave é isenta, com laudo oficial" },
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
    { titulo: "Isento não é o mesmo que dispensado", texto: "Ter renda isenta, como a da [aposentadoria](/guias/como-dar-entrada-na-aposentadoria) com doença grave, não tira a obrigação de declarar. O que decide são os critérios do ano." },
    { titulo: "Os números mudam todo ano", texto: "Os valores de obrigação deste guia são os da declaração de 2026. A Receita publica as regras de cada ano numa instrução normativa nova." },
    { titulo: "Uma pessoa, uma declaração", texto: "A mesma pessoa não pode aparecer em duas declarações do mesmo ano, nem como titular numa e dependente noutra, salvo quando a dependência mudou no ano." },
    { titulo: "A multa sai da restituição", texto: "Se a multa por atraso não for paga no vencimento, a Receita desconta o valor da restituição." },
  ],
  faq: [
    { p: "Quem precisa declarar imposto de renda 2026?", r: "Na declaração de 2026, sobre 2025, era obrigado quem recebeu mais de R$ 35.584,00 em rendimentos tributáveis, ou mais de R$ 200.000,00 em isentos ou tributados só na fonte, quem tinha mais de R$ 800.000,00 em bens em 31/12/2025, quem teve ganho de capital, entre outros casos." },
    { p: "Quem precisa declarar imposto de renda em 2027?", r: "As regras de 2027 saem numa instrução normativa da Receita, que não achamos até 14/12/2026. O que já está na lei: na declaração de 2027, quem teve até R$ 60.000,00 de rendimentos tributáveis em 2026 tem uma redução que zera o imposto anual." },
    { p: "MEI precisa declarar imposto de renda?", r: "Ser [MEI](/guias/virei-autonomo-mei-e-carne-leao) ou sócio de empresa não obriga, por si só. Quem é MEI declara se cumprir um dos critérios do ano. O lucro do MEI é isento até um limite, mas pró-labore, aluguel e pagamento por serviço não são isentos." },
    { p: "Imposto de renda: quem é isento?", r: "Desde janeiro de 2026, quem recebe até R$ 5.000,00 por mês em rendimentos tributáveis tem uma redução que zera o imposto do mês. Aposentadoria e pensão de quem tem doença grave listada em lei também são isentas, com laudo oficial. Isenção não é dispensa de declarar." },
    { p: "Quem ganha mais de 5 mil paga imposto de renda?", r: "Entre R$ 5.000,01 e R$ 7.350,00 por mês, o imposto tem uma redução parcial, que diminui conforme a renda sobe. Acima de R$ 7.350,00 não há redução. A regra vale desde janeiro de 2026." },
    { p: "Quem é obrigado a declarar imposto de renda?", r: "Quem cumpre pelo menos um dos critérios da Receita pro ano, como renda tributável ou bens acima do limite. Idade não conta, e ser MEI ou sócio de empresa não obriga sozinho." },
    { p: "Como declarar imposto de renda atrasado?", r: "Baixe no site da Receita o programa do ano atrasado, preencha com as regras daquele ano e envie pela internet ou pelo Meu Imposto de Renda. Quem era obrigado paga multa por atraso: na declaração de 2026, a mínima era de R$ 165,74." },
  ],
  ajuda: "Procure a Receita Federal, pelo e-CAC ou numa unidade de atendimento, se a declaração ficou retida em malha ou se você recebeu notificação de multa. Se a sua renda vem de várias fontes, do exterior ou de empresa, um contador pode olhar o seu caso. Se uma cobrança está sendo discutida, procure a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a fonte. Ele não substitui quem vai cuidar da sua situação.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os comprovantes de rendimento, os recibos e a cópia da declaração, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Os critérios, os valores e o prazo da declaração de 2027, sobre o ano de 2026: não achamos a instrução normativa de 2027 até 14/12/2026.",
    "Se o limite de R$ 35.584,00 de rendimentos tributáveis pra ser obrigado muda em 2027. A Lei 15.270/2025 não trata disso nos artigos que lemos.",
    "O texto, artigo por artigo, da Instrução Normativa RFB 2.312/2026: lemos as respostas oficiais da Receita que citam cada artigo, não a norma publicada no Diário Oficial.",
    "O que acontece com o CPF de quem era obrigado e não declarou.",
    "A declaração anual da empresa MEI (DASN-Simei), que é diferente da declaração da pessoa física.",
  ],
  relacionados: ["virei-autonomo-mei-e-carne-leao", "mei-e-simples-nacional-2027-o-que-muda", "declaracao-anual-do-mei-dasn-simei", "bebe-nasceu-registro-e-documentos", "como-dar-entrada-na-aposentadoria", "rescisao-o-que-receber-e-prazo"],
};
