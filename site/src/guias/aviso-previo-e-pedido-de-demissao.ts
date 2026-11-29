// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, todo passo inline. Os fatos vêm de
// docs/pesquisa/guia-aviso-previo.md (normas lidas na fonte oficial em 29/11/2026: Constituição, art. 7º,
// Lei 12.506/2011, LC 150/2015 e as leis que deram a redação dos arts. 391-A, 484-A, 487 e 488 da CLT, no
// Planalto; o texto consolidado da CLT no texto atualizado da Câmara dos Deputados, porque a página da CLT
// no Planalto para no art. 313; perguntas frequentes do Ministério do Trabalho; Livro de Súmulas do TST).
// Nenhum dia de aviso nem valor é calculado aqui, de propósito. Súmula e OJ do TST entram como entendimento
// do tribunal, nunca como prazo da lei. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CAMARA = "https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-5452-1-maio-1943-415500-normaatualizada-pe.html";
const CLT = (art: string) => P(`CLT, ${art} (texto atualizado da Câmara dos Deputados)`, CAMARA);
const CF = P("Constituição Federal, art. 7º, XXI", "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm");
const L12506 = (art: string) => P(`Lei 12.506/2011, ${art}`, "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm");
const L7093 = P("CLT, art. 488, parágrafo único (Lei 7.093/1983)", "https://www.planalto.gov.br/ccivil_03/leis/l7093.htm");
const L10218 = (par: string) => P(`CLT, art. 487, ${par} (Lei 10.218/2001)`, "https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10218.htm");
const L13467 = (par: string) => P(`CLT, art. 484-A, ${par} (Lei 13.467/2017)`, "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13467.htm");
const L12812 = P("CLT, art. 391-A (Lei 12.812/2013)", "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12812.htm");
const LC150 = (art: string) => P(`Lei Complementar 150/2015, ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm");
const MTE_URL = "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/acoes-e-programas/programas-projetos-acoes-obras-e-atividades/proteja/duvidas-frequentes";
const MTE = P("Ministério do Trabalho e Emprego, Perguntas Frequentes (programa Proteja)", MTE_URL);
const TST = (o: string) => P(`TST, ${o} (Livro de Súmulas, OJs e PNs, versão de 2025): entendimento do tribunal`, "https://www.tst.jus.br/documents/d/guest/livrointernet-12-pdf");
const RH = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "aviso-previo-e-pedido-de-demissao",
  ordem: 46,
  categoria: "trabalho-e-renda",
  pergunta: "Aviso prévio: quantos dias e como funciona no pedido de demissão",
  tituloSeo: "Aviso prévio: quantos dias, pedido de demissão e acordo",
  descricao: "Aviso prévio de 30 dias, mais 3 por ano de casa, até 90. Redução de 2 horas ou 7 dias, desconto se quem pede demissão não avisa, e o acordo.",
  resumo: "Quem quer encerrar o contrato sem justo motivo avisa a outra parte. Pela lei, o aviso é de 30 dias pra quem tem até 1 ano de empresa, mais 3 dias por ano de serviço, até 90 no total. Se é você quem pede demissão e não avisa, a empresa pode descontar. A gente mostra a regra e não calcula os seus dias.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "calendario",
  pressa: [
    { ancora: "quantos-dias", titulo: "Quantos dias de aviso", sub: "30 dias, mais 3 por ano, até 90" },
    { ancora: "pedido", titulo: "Pedi demissão", sub: "o aviso e o desconto" },
    { ancora: "empresa", titulo: "A empresa me dispensou", sub: "trabalhado ou indenizado" },
    { ancora: "acordo", titulo: "Saída por acordo", sub: "metade do aviso indenizado" },
  ],
  linha: {
    titulo: "Do aviso ao pagamento da rescisão",
    nota: "Os dias do aviso dependem do tempo de casa, e a gente não calcula. Por isso esta linha não tem campo de data. Pela Súmula 380 do TST, o prazo do aviso conta excluindo o dia do começo e incluindo o do vencimento. Os 10 dias pra pagar a rescisão contam do fim do contrato.",
    marcos: [
      { quando: "No dia do aviso", titulo: "Quem quer encerrar o contrato avisa a outra parte", tipoPrazo: "legal", ancora: "quantos-dias" },
      { quando: "Durante o aviso", titulo: "Se a empresa dispensou: 2 horas a menos por dia ou 7 dias livres", tipoPrazo: "legal", ancora: "empresa" },
      { quando: "Fim do aviso", titulo: "O contrato termina, salvo se a volta atrás for aceita", tipoPrazo: "legal", ancora: "durante" },
      { quando: "Até 10 dias", titulo: "Prazo da empresa pra pagar a rescisão, contado do fim do contrato", tipoPrazo: "legal", ancora: "durante" },
    ],
  },
  secoes: [
    {
      id: "quantos-dias",
      curto: "Quantos dias",
      titulo: "Quantos dias de aviso prévio",
      intro: "Vale pro contrato sem prazo certo, o mais comum na carteira assinada. A regra é igual pra empresa e pra quem trabalha: quem quer encerrar o contrato sem justo motivo avisa a outra parte.",
      passos: [
        {
          titulo: "No mínimo 30 dias, pela Constituição",
          texto: "A Constituição garante aviso prévio proporcional ao tempo de serviço, de no mínimo 30 dias, nos termos da lei.",
          prazo: "no mínimo 30 dias",
          tipoPrazo: "legal",
          fonte: CF,
        },
        {
          titulo: "Até 1 ano de empresa: 30 dias",
          texto: "A Lei 12.506/2011 diz que o aviso prévio é de 30 dias pra quem tem até 1 ano de serviço na mesma empresa.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: L12506("art. 1º"),
        },
        {
          titulo: "Mais 3 dias por ano de casa, até 90 no total",
          texto: "A cada ano de serviço na mesma empresa, o aviso ganha 3 dias, até 60 dias a mais, num total de até 90 dias. A gente não conta os seus dias. O Ministério do Trabalho publica uma tabela por anos completos de serviço, de 30 a 90 dias, e diz que ela se aplica quando não há norma coletiva da categoria sobre isso.",
          prazo: "até 90 dias",
          tipoPrazo: "legal",
          onde: { nome: "Tabela do aviso no site do Ministério do Trabalho", url: MTE_URL },
          fonte: { ...L12506("art. 1º, parágrafo único"), nome: "Lei 12.506/2011, art. 1º, parágrafo único, e perguntas frequentes do Ministério do Trabalho" },
        },
        {
          titulo: "Quem recebe por semana: o texto antigo fala em 8 dias",
          texto: "A CLT, num texto de 1951, diz que o aviso é de 8 dias se o pagamento é por semana ou tempo menor, e de 30 dias se é por quinzena ou mês, ou se a pessoa tem mais de 12 meses de empresa. A Constituição de 1988 fala em no mínimo 30 dias, e o texto atualizado da CLT na Câmara põe ao lado dos 8 dias uma nota que remete à Constituição. A gente não interpretou como as duas regras convivem.",
          prazo: "8 ou 30 dias",
          tipoPrazo: "legal",
          fonte: CLT("art. 487, caput, I e II (Lei 1.530/1951)"),
        },
      ],
    },
    {
      id: "empresa",
      curto: "Fui dispensado",
      titulo: "Quando a empresa dá o aviso: trabalhado ou indenizado",
      passos: [
        {
          titulo: "Aviso indenizado: a empresa paga o período",
          texto: "Se a empresa dispensa sem dar o aviso, você tem direito aos salários do prazo do aviso. Esse período sempre conta como tempo de serviço.",
          tipoPrazo: "legal",
          onde: RH,
          fonte: CLT("art. 487, § 1º"),
        },
        {
          titulo: "Horas extras habituais entram no aviso indenizado",
          texto: "O valor das horas extras que você fazia de forma habitual faz parte do aviso prévio indenizado.",
          tipoPrazo: "sem_prazo",
          fonte: L10218("§ 5º"),
        },
        {
          titulo: "Reajuste da categoria durante o aviso vale pra você",
          texto: "Se sai um reajuste coletivo de salário durante o aviso, ele beneficia quem foi avisado da dispensa, mesmo que já tenha recebido antes os salários do aviso.",
          tipoPrazo: "sem_prazo",
          fonte: L10218("§ 6º"),
        },
        {
          titulo: "Aviso trabalhado: 2 horas a menos por dia",
          texto: "Quando é a empresa que encerra o contrato, sua jornada durante o aviso diminui 2 horas por dia, sem desconto no salário.",
          prazo: "2 horas por dia",
          tipoPrazo: "legal",
          fonte: CLT("art. 488, caput"),
        },
        {
          titulo: "Ou 7 dias corridos de folga: a escolha é sua",
          texto: "A CLT deixa o empregado trabalhar o horário normal, sem as 2 horas a menos, e faltar 7 dias corridos sem desconto no aviso de 30 dias. No aviso de 8 dias, a folga é de 1 dia.",
          prazo: "7 dias corridos",
          tipoPrazo: "legal",
          fonte: L7093,
        },
        {
          titulo: "As 2 horas não podem virar hora extra paga",
          texto: "Pela Súmula 230 do TST, é ilegal trocar as horas que a jornada perde no aviso pelo pagamento delas. É entendimento do tribunal, não texto de lei.",
          tipoPrazo: "sem_prazo",
          fonte: TST("Súmula 230"),
        },
        {
          titulo: "Pediu pra não cumprir o aviso?",
          texto: "Pela Súmula 276 do TST, o empregado não pode abrir mão do direito ao aviso prévio. Se ele pede pra não cumprir, a empresa continua tendo de pagar o valor do aviso, a não ser que fique comprovado que ele conseguiu outro emprego. É entendimento do tribunal.",
          tipoPrazo: "sem_prazo",
          fonte: TST("Súmula 276, reafirmada em 2025"),
        },
        {
          titulo: "O aviso tem depósito de FGTS",
          texto: "Pela Súmula 305 do TST, o pagamento do período de aviso prévio, trabalhado ou não, tem depósito de FGTS.",
          tipoPrazo: "sem_prazo",
          fonte: TST("Súmula 305"),
        },
        {
          titulo: "Rescisão indireta também tem aviso",
          texto: "Quando o contrato termina por falta grave da empresa, a chamada rescisão indireta, a CLT diz que o aviso prévio é devido. O que mais entra nesse caso está no guia da rescisão.",
          tipoPrazo: "legal",
          fonte: CLT("art. 487, § 4º (Lei 7.108/1983)"),
        },
      ],
    },
    {
      id: "pedido",
      curto: "Pedi demissão",
      titulo: "Pedido de demissão: quem avisa é você",
      passos: [
        {
          titulo: "Quem pede demissão também dá o aviso",
          texto: "A regra do aviso vale pra qualquer parte que queira encerrar o contrato sem justo motivo, inclusive o empregado. Pela CLT, são 8 dias se você recebe por semana ou tempo menor, e 30 dias se recebe por quinzena ou mês, ou se tem mais de 12 meses de empresa.",
          prazo: "8 ou 30 dias",
          tipoPrazo: "legal",
          onde: RH,
          fonte: CLT("art. 487, caput, I e II"),
        },
        {
          titulo: "Sem o aviso, a empresa pode descontar",
          texto: "Se você sai sem dar o aviso, a empresa tem o direito de descontar os salários correspondentes ao prazo do aviso.",
          tipoPrazo: "legal",
          fonte: CLT("art. 487, § 2º"),
        },
        {
          titulo: "No pedido de demissão não há redução de jornada",
          texto: "A redução de 2 horas por dia, ou os 7 dias de folga, vale quando é a empresa que encerra o contrato. O Ministério do Trabalho diz que ela não é devida no pedido de demissão.",
          tipoPrazo: "sem_prazo",
          fonte: { ...MTE, nome: "Ministério do Trabalho e Emprego, Perguntas Frequentes (programa Proteja), e CLT, art. 488" },
        },
        {
          titulo: "Por escrito: orientação do Ministério do Trabalho",
          texto: "A CLT não diz a forma do pedido de demissão. O Ministério do Trabalho orienta fazer o pedido por escrito.",
          tipoPrazo: "pratica",
          fonte: MTE,
        },
        {
          titulo: "O que você recebe está no guia da rescisão",
          texto: "Pelo Ministério do Trabalho, quem pede demissão não tem a multa rescisória do FGTS, o saque do FGTS nem o seguro-desemprego. O que entra na rescisão, verba por verba, e o prazo de pagamento estão no guia da rescisão.",
          tipoPrazo: "sem_prazo",
          fonte: MTE,
        },
        {
          titulo: "Mudou de ideia: a outra parte aceita ou não",
          texto: "Quem deu o aviso pode voltar atrás antes do fim do prazo, e a outra parte decide se aceita. Se aceita, ou se o trabalho continua depois do fim do aviso, o contrato segue como se o aviso não tivesse sido dado.",
          tipoPrazo: "legal",
          fonte: CLT("art. 489"),
        },
      ],
    },
    {
      id: "acordo",
      curto: "Acordo",
      titulo: "Saída por acordo entre você e a empresa",
      intro: "Desde 2017, a CLT tem a extinção do contrato por acordo entre empregado e empregador, no art. 484-A.",
      passos: [
        {
          titulo: "Metade do aviso, se for indenizado",
          texto: "No acordo, o aviso prévio indenizado é pago pela metade. A metade também vale pra indenização sobre o saldo do FGTS. As outras verbas são pagas por inteiro.",
          tipoPrazo: "legal",
          fonte: L13467("caput, I e II"),
        },
        {
          titulo: "Saque de até 80% do FGTS e sem seguro-desemprego",
          texto: "O acordo libera o saque do FGTS limitado a 80% dos depósitos e não dá direito ao seguro-desemprego.",
          tipoPrazo: "legal",
          fonte: L13467("§§ 1º e 2º"),
        },
        {
          titulo: "Por escrito: orientação do Ministério do Trabalho",
          texto: "O Ministério do Trabalho orienta formalizar o acordo por escrito, pra não haver dúvida sobre datas e aviso prévio.",
          tipoPrazo: "pratica",
          fonte: MTE,
        },
      ],
    },
    {
      id: "durante",
      curto: "Durante o aviso",
      titulo: "Durante o aviso e no fim dele",
      passos: [
        {
          titulo: "Como se contam os dias",
          texto: "Pela Súmula 380 do TST, a contagem do aviso segue a regra do Código Civil: exclui o dia do começo e inclui o do vencimento. É entendimento do tribunal.",
          tipoPrazo: "sem_prazo",
          fonte: TST("Súmula 380"),
        },
        {
          titulo: "O contrato termina no fim do aviso",
          texto: "Dado o aviso, a rescisão só vale depois que o prazo acaba.",
          tipoPrazo: "legal",
          fonte: CLT("art. 489"),
        },
        {
          titulo: "Falta grave no aviso",
          texto: "O empregado que, durante o aviso, comete uma das faltas que a lei considera justa causa perde o direito ao resto do prazo.",
          tipoPrazo: "legal",
          fonte: CLT("art. 491"),
        },
        {
          titulo: "Gravidez confirmada durante o aviso",
          texto: "A confirmação da gravidez durante o contrato, mesmo no prazo do aviso, trabalhado ou indenizado, garante à empregada a estabilidade da gestante. O prazo dessa estabilidade está no guia dos direitos da gestante.",
          tipoPrazo: "sem_prazo",
          fonte: L12812,
        },
        {
          titulo: "A data de saída na carteira",
          texto: "Pela OJ 82 do TST, a data de saída anotada na carteira de trabalho é a do fim do prazo do aviso, mesmo quando ele é indenizado. É entendimento do tribunal.",
          tipoPrazo: "sem_prazo",
          fonte: TST("Orientação Jurisprudencial 82 da SBDI-1"),
        },
        {
          titulo: "A rescisão sai em até 10 dias do fim do contrato",
          texto: "A empresa paga a rescisão e entrega os documentos em até 10 dias, contados do fim do contrato. O Ministério do Trabalho diz que são 10 dias corridos, qualquer que seja o tipo de aviso. O resto está no guia da rescisão.",
          prazo: "até 10 dias",
          tipoPrazo: "legal",
          fonte: { ...CLT("art. 477, § 6º (Lei 13.467/2017)"), nome: "CLT, art. 477, § 6º (Lei 13.467/2017), no texto atualizado da Câmara, e perguntas frequentes do Ministério do Trabalho" },
        },
      ],
    },
    {
      id: "experiencia",
      curto: "Experiência",
      titulo: "Contrato de experiência",
      intro: "O contrato de experiência tem data pra acabar. Por isso a regra de quem sai antes é outra.",
      passos: [
        {
          titulo: "No máximo 90 dias",
          texto: "O contrato de experiência não pode passar de 90 dias.",
          prazo: "até 90 dias",
          tipoPrazo: "legal",
          fonte: CLT("art. 445, parágrafo único (Decreto-Lei 229/1967)"),
        },
        {
          titulo: "Sair antes do fim: a CLT fala em indenizar a empresa",
          texto: "No contrato com prazo, o empregado que sai antes do fim sem justa causa fica obrigado a indenizar a empresa pelos prejuízos que isso causar. A CLT diz que essa indenização não pode passar da que o empregado teria em condições idênticas.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 480 e § 1º"),
        },
        {
          titulo: "A empresa dispensa antes: metade do que faltava",
          texto: "No contrato com prazo, a empresa que dispensa sem justa causa antes do fim paga, como indenização, metade da remuneração que o empregado teria até o fim do contrato.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 479"),
        },
        {
          titulo: "Com cláusula de saída antecipada, vale a regra do aviso",
          texto: "Se o contrato tem cláusula que deixa qualquer lado encerrar antes do fim, e ela é usada, valem as regras do contrato sem prazo. A Súmula 163 do TST diz que, nesse caso, cabe aviso prévio no contrato de experiência.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CLT("art. 481"), nome: "CLT, art. 481 (texto atualizado da Câmara), e TST, Súmula 163: entendimento do tribunal" },
        },
      ],
    },
    {
      id: "domestico",
      curto: "Doméstico",
      titulo: "Empregado doméstico",
      intro: "O empregado doméstico tem regra própria, na Lei Complementar 150/2015.",
      passos: [
        {
          titulo: "30 dias, mais 3 por ano, devidos ao empregado",
          texto: "O aviso é de 30 dias pra quem tem até 1 ano com o mesmo empregador. A lei diz que, no aviso devido ao empregado, entram mais 3 dias por ano de serviço, até 60 a mais, num total de até 90 dias.",
          prazo: "até 90 dias",
          tipoPrazo: "legal",
          fonte: LC150("art. 23, §§ 1º e 2º"),
        },
        {
          titulo: "Sem aviso de nenhum dos lados",
          texto: "Se o empregador não dá o aviso, paga os salários do prazo, que contam como tempo de serviço. Se o empregado não dá o aviso, o empregador pode descontar os salários do prazo.",
          tipoPrazo: "legal",
          fonte: LC150("art. 23, §§ 3º e 4º"),
        },
        {
          titulo: "2 horas a menos ou 7 dias corridos",
          texto: "Quando o empregador encerra o contrato, a jornada no aviso diminui 2 horas por dia, sem desconto. O empregado pode trabalhar o horário normal e faltar 7 dias corridos no lugar.",
          prazo: "7 dias corridos",
          tipoPrazo: "legal",
          fonte: LC150("art. 24"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "O aviso ou o pedido de demissão por escrito, com a data (o Ministério do Trabalho orienta fazer por escrito)",
      "No acordo, o documento do acordo por escrito",
      "Holerites com as horas extras habituais, que entram no aviso indenizado",
      "O termo de rescisão e o comprovante de pagamento",
      "A data de saída na Carteira de Trabalho Digital",
      "A convenção coletiva da categoria, que pode ter regra própria de aviso",
    ],
  },
  cuidados: [
    { titulo: "Os 3 dias a mais no pedido de demissão", texto: "A Lei 12.506/2011 não diz se o acréscimo de 3 dias por ano vale quando é o empregado quem avisa. Pro doméstico, a lei diz que o acréscimo é do aviso devido ao empregado. A norma do Ministério do Trabalho sobre isso não abriu." },
    { titulo: "Súmula não é lei", texto: "As regras do TST neste guia (Súmulas 163, 230, 276, 305 e 380 e a OJ 82) são entendimento do tribunal. Elas não estão escritas na CLT." },
    { titulo: "Quinzena fica nos 30 dias", texto: "A página do Ministério do Trabalho fala em 8 dias pra quem recebe por quinzena. A CLT põe a quinzena nos 30 dias. O guia segue a CLT." },
    { titulo: "A convenção da categoria conta", texto: "O Ministério do Trabalho diz que a tabela da Lei 12.506/2011 vale quando não há norma coletiva sobre o aviso. A convenção da sua categoria pode ter regra própria." },
  ],
  faq: [
    { p: "Aviso prévio: quantos dias?", r: "No mínimo 30 dias, pela Constituição. Pela Lei 12.506/2011, são 30 dias pra quem tem até 1 ano na empresa, mais 3 dias por ano de serviço, até 90 dias no total. A gente não calcula o seu." },
    { p: "Aviso prévio indenizado: o que significa?", r: "É quando a empresa dispensa sem dar o aviso e paga os salários do período. Esse período conta como tempo de serviço, e as horas extras habituais entram no valor." },
    { p: "Aviso prévio: redução de 2 horas ou 7 dias?", r: "Quando a empresa dispensa, a jornada cai 2 horas por dia, sem desconto. A CLT deixa o empregado trabalhar o horário normal e faltar 7 dias corridos no lugar. No pedido de demissão, não há essa redução." },
    { p: "Pedido de demissão sem cumprir aviso: a empresa pode descontar?", r: "Pode. A CLT diz que a falta do aviso por parte do empregado dá à empresa o direito de descontar os salários do prazo do aviso." },
    { p: "Pedido de demissão dá direito a seguro-desemprego?", r: "Não. Pelo Ministério do Trabalho, quem pede demissão não tem seguro-desemprego nem saque do FGTS. Na saída por acordo, a CLT também diz que não há seguro." },
    { p: "Aviso prévio conta dias corridos ou úteis?", r: "A CLT fala em dias corridos nos 7 dias de folga. Pra contar o prazo do aviso, a Súmula 380 do TST manda excluir o dia do começo e incluir o do vencimento. É entendimento do tribunal." },
    { p: "Pedido de demissão no período de experiência: como fica?", r: "A CLT diz que, no contrato com prazo, quem sai antes do fim sem justa causa pode ter de indenizar os prejuízos da empresa, até o limite do que o empregado teria em condições idênticas. Se o contrato tem cláusula de saída antecipada, valem as regras do aviso prévio." },
  ],
  ajuda: "Pergunte no RH da empresa ou no sindicato da sua categoria, que conhece a convenção coletiva. Se a empresa descontou o aviso sem base ou não pagou a rescisão no prazo, procure o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o aviso, o termo de rescisão e outros documentos do trabalho, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se o acréscimo de 3 dias por ano vale quando é o empregado quem pede demissão: a Nota Técnica 184/2012 do Ministério do Trabalho não abriu, e não lemos decisão oficial do TST sobre isso.",
    "Como os 8 dias da CLT pra quem recebe por semana convivem com o mínimo de 30 dias da Constituição.",
    "Se quem pede demissão e prova que conseguiu outro emprego fica livre do desconto do aviso: a CLT não fala disso, e a Súmula 276 do TST não menciona o pedido de demissão.",
    "Se o pedido de demissão da gestante precisa da assistência do sindicato: a CLT, no art. 500, exige isso pro empregado estável, e não lemos norma que ligue essa regra à gestante.",
    "O texto do art. 490 da CLT no Planalto, sobre falta da empresa durante o aviso: a página do Planalto não chega a esse artigo.",
    "Regras de aviso do trabalhador rural, do professor e de categorias com convenção própria.",
    "Desconto de INSS e de imposto de renda sobre o aviso indenizado.",
    "Aviso no contrato de experiência sem a cláusula de saída antecipada.",
  ],
  relacionados: ["rescisao-o-que-receber-e-prazo", "seguro-desemprego-quem-tem-direito", "fgts-quando-posso-sacar", "direitos-da-gestante-e-pre-natal", "carteira-de-trabalho-digital-primeiro-emprego", "falta-justificada-licencas-clt"],
};
