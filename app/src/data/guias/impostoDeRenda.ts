// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-imposto-de-renda.md, lida na fonte oficial em 29/11/2026.
// Nasceu no site de guias (site/src/guias/imposto-de-renda-quem-precisa-declarar.ts) e veio pro app em
// 29/11/2026, com o ok dela ("Sim, leva"). O site agora puxa estes passos
// com `de:`: o texto, o tipo de prazo e a fonte moram só aqui.
export const guiaImpostoDeRenda: Guia = {
  id: "imposto-de-renda",
  evento: "imposto-de-renda",
  titulo: "Quem precisa declarar Imposto de Renda",
  resumo: "Quem é obrigado a declarar depende do que você recebeu e do que tinha no ano anterior, não da idade. As regras mudam todo ano: aqui estão as da declaração de 2026, sobre o ano de 2025, e o que já está na lei pra declaração de 2027.",
  passos: [
    {
      titulo: "Renda acima de R$ 35.584,00 no ano",
      tipoPrazo: "regulamento",
      descricao: "Era obrigado quem recebeu em 2025 mais de R$ 35.584,00 em rendimentos tributáveis, como salário, aposentadoria e aluguel. Também quem recebeu mais de R$ 200.000,00 em rendimentos isentos, não tributáveis ou tributados só na fonte, como FGTS, indenização trabalhista e pensão alimentícia.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, pergunta 001 (IN RFB 2.312/2026, art. 2º), e página Quem está obrigado?",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Bens acima de R$ 800.000,00 ou venda com lucro",
      tipoPrazo: "regulamento",
      descricao: "Também era obrigado quem tinha, em 31/12/2025, bens e direitos que somavam mais de R$ 800.000,00, e quem vendeu algum bem com ganho de capital sujeito a imposto, em qualquer mês de 2025. Na bolsa de valores, quem vendeu mais de R$ 40.000,00 no ano ou teve ganho líquido sujeito a imposto.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, pergunta 001",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Outros casos: rural, mudança pro Brasil e exterior",
      tipoPrazo: "regulamento",
      descricao: "A lista de 2026 inclui ainda atividade rural com receita bruta acima de R$ 177.920,00, quem passou a morar no Brasil em 2025 e continuava aqui em 31 de dezembro, quem usou a isenção na venda de imóvel residencial com compra de outro em até 180 dias, e quem tem aplicação, empresa controlada, trust ou lucros no exterior.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, pergunta 001",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Dependente de outra pessoa não declara à parte",
      tipoPrazo: "regulamento",
      descricao: "Quem entrou como dependente na declaração de outra pessoa, com seus rendimentos e bens informados lá, fica dispensado, mesmo cumprindo um critério. A exceção é quem deixou de ser dependente durante o ano. Todo dependente precisa ter CPF.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, perguntas 001 e 059, e página Quem está obrigado?",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Idade, doença grave e empresa não decidem sozinhas",
      tipoPrazo: "sem_prazo",
      descricao: "Não existe idade que obrigue ou dispense. Ter doença grave também não dispensa, mesmo com a isenção. E ser titular ou sócio de empresa não obriga, por si só: o que vale são os critérios do ano.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, perguntas 003, 006 e 011",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "MEI: o que é isento e o que não é",
      tipoPrazo: "sem_prazo",
      descricao: "O lucro do MEI é isento de imposto até um limite: um percentual da receita bruta fixado em lei, salvo se a contabilidade mostrar lucro maior. Pró-labore, aluguel e pagamento por serviço prestado não entram nessa isenção. Quem é MEI declara se cumprir um dos critérios do ano.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, perguntas 003 e 184",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Quem não é obrigado pode declarar",
      tipoPrazo: "sem_prazo",
      descricao: "Dá pra entregar a declaração mesmo sem ser obrigado. Só não pode aparecer em duas declarações do mesmo ano, como titular numa e dependente noutra, salvo quando a dependência mudou no ano.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, pergunta 002",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "O prazo de 2026 foi de 23/03 a 29/05",
      tipoPrazo: "regulamento",
      descricao: "A declaração de 2026 podia ser entregue de 23 de março a 29 de maio de 2026, até 23h59min59s, horário de Brasília. Estar viajando no último dia não prorroga o prazo. Entregar é gratuito, pelo Meu Imposto de Renda, pelo programa da Receita ou pelo app.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, perguntas 021 e 023 (IN RFB 2.312/2026, art. 7º), e gov.br",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "A multa por atraso: a regra",
      tipoPrazo: "regulamento",
      descricao: "Quem era obrigado e entregou depois do prazo paga multa de 1% por mês de atraso sobre o imposto devido, mesmo que já pago, com mínimo de R$ 165,74 e máximo de 20% do imposto devido. Sem imposto devido, a multa é de R$ 165,74. Esses são os valores da declaração de 2026. Quem não era obrigado não paga multa. A gente não calcula o seu valor.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, perguntas 024 e 025",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Como entregar a declaração atrasada",
      tipoPrazo: "regulamento",
      descricao: "Baixe no site da Receita o programa do ano que ficou pra trás, preencha com as regras daquele ano e envie pela internet, pelo próprio programa ou pelo Meu Imposto de Renda. Também dá pra entregar numa unidade da Receita, em mídia removível. Banco não recebe declaração. Se a multa não for paga no vencimento, ela é descontada da restituição.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, perguntas 024, 040, 041 e 042",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Errou? Dá pra corrigir por 5 anos",
      tipoPrazo: "regulamento",
      descricao: "A declaração retificadora corrige a original e não tem multa por atraso. O direito de retificar acaba em 5 anos. O começo dessa contagem depende de ter havido imposto pago durante o ano, como carnê-leão ou imposto retido.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, perguntas 024 e 044",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Desde janeiro de 2026: até R$ 5 mil por mês, imposto zero",
      tipoPrazo: "legal",
      descricao: "Desde janeiro de 2026, quem recebe até R$ 5.000,00 por mês em rendimentos tributáveis tem uma redução que zera o imposto do mês. Entre R$ 5.000,01 e R$ 7.350,00, a redução é parcial e diminui conforme a renda sobe. Acima de R$ 7.350,00, não há redução. A regra vale também pro 13º salário.",
      fonte: "Lei 15.270/2025, art. 2º (art. 3º-A da Lei 9.250/1995) e art. 8º",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Na declaração de 2027: até R$ 60 mil no ano",
      tipoPrazo: "legal",
      descricao: "Na declaração de 2027, sobre o ano de 2026, quem teve até R$ 60.000,00 de rendimentos tributáveis no ano tem uma redução que zera o imposto anual. De R$ 60.000,01 a R$ 88.200,00, a redução é parcial. Acima de R$ 88.200,00, não há redução.",
      fonte: "Lei 15.270/2025, art. 2º (art. 11-A da Lei 9.250/1995)",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Mais de uma renda pode deixar imposto pra declaração",
      tipoPrazo: "sem_prazo",
      descricao: "Segundo o Ministério da Fazenda, quem tem mais de uma fonte de renda precisa complementar o imposto na declaração anual, mesmo que cada renda, sozinha, fique abaixo de R$ 5 mil por mês.",
      fonte: "Ministério da Fazenda, notícia da nova tabela do IRPF (07/01/2026)",
      url: "https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/janeiro/receita-divulga-nova-tabela-do-irpf-com-as-mudancas-apos-isencao-para-quem-ganha-ate-r-5-mil",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Renda acima de R$ 600 mil no ano: imposto mínimo",
      tipoPrazo: "legal",
      descricao: "A partir da declaração de 2027, quem somar mais de R$ 600.000,00 de rendimentos em 2026, contando também os isentos e os tributados só na fonte, fica sujeito a uma tributação mínima. A lei lista o que fica fora dessa conta. A gente não calcula esse imposto.",
      fonte: "Lei 15.270/2025, art. 2º (art. 16-A da Lei 9.250/1995)",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Aposentadoria com doença grave é isenta, com laudo oficial",
      tipoPrazo: "sem_prazo",
      descricao: "Aposentadoria, reforma e pensão de quem tem uma das doenças graves listadas em lei são isentas de imposto. A doença precisa ser comprovada por laudo pericial de serviço médico oficial da União, do estado, do Distrito Federal ou do município. A isenção não dispensa de entregar a declaração.",
      fonte: "Receita Federal, Perguntas e Respostas IRPF 2026, perguntas 011 e 282",
      url: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf",
      consultadoEm: "2026-11-29",
    },
  ],
  documentosProcurados: ["CPF seu e de cada dependente","Comprovantes de rendimentos de cada fonte pagadora do ano: salário, aposentadoria, aluguel","Comprovantes de rendimentos isentos, como FGTS, indenização trabalhista e pensão alimentícia","Lista dos seus bens e direitos em 31 de dezembro dos dois últimos anos, com o custo de compra","Dívidas e ônus em 31 de dezembro dos dois últimos anos","Laudo pericial oficial, se você tem isenção por doença grave","Cópia da declaração do ano anterior, que sai pelo e-CAC da Receita"],
  naoVerificado: ["Os critérios, os valores e o prazo da declaração de 2027, sobre o ano de 2026: não achamos a instrução normativa de 2027 até 29/11/2026.","Se o limite de R$ 35.584,00 de rendimentos tributáveis pra ser obrigado muda em 2027. A Lei 15.270/2025 não trata disso nos artigos que lemos.","O texto, artigo por artigo, da Instrução Normativa RFB 2.312/2026: lemos as respostas oficiais da Receita que citam cada artigo, não a norma publicada no Diário Oficial.","O que acontece com o CPF de quem era obrigado e não declarou.","A declaração anual da empresa MEI (DASN-Simei), que é diferente da declaração da pessoa física."],
};
