// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de revisão de benefício, então todo passo
// é inline. Os fatos vêm de docs/pesquisa/guia-revisao-aposentadoria.md (consulta de 29/11/2026): Lei 8.213/1991
// no Planalto (arts. 29-A e 103, conferidos com a cópia local); decisões e andamentos da ADI 6.096 e do RE 1.276.977
// (Tema 1.102) no portal do STF; ementa da ADI 6.096 no Senado; notícias do STF; páginas do INSS e serviços do gov.br.
// Decisão do STF aparece como decisão do tribunal, nunca como prazo da lei. Nenhum valor de benefício, diferença
// ou atrasado é calculado aqui, de propósito. O art. 347 do Decreto 3.048/1999 não abriu no Planalto e ficou de fora.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const L8213 = (art: string) => P(`Lei 8.213/1991, ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm");
const ADI6096 = P("STF, ADI 6.096, decisão de 13/10/2020, definitiva desde 03/08/2021", "https://portal.stf.jus.br/processos/detalhe.asp?incidente=5647251");
const ADI6096_EMENTA = P("STF, ADI 6.096, ementa do acórdão (publicada pelo Senado Federal)", "https://legis.senado.leg.br/norma/32906445/publicacao/34644862");
const TEMA1102 = P("STF, RE 1.276.977 (Tema 1.102), decisões de 26/11/2025 e 18/05/2026", "https://portal.stf.jus.br/processos/detalhe.asp?incidente=5945131");
const STF_2025 = P("STF, notícia de 27/11/2025, Supremo reafirma decisão que superou tese da revisão da vida toda", "https://noticias.stf.jus.br/postsnoticias/stf-reafirma-decisao-que-superou-tese-da-revisao-da-vida-toda/");
const STF_2024 = P("STF, notícia de 30/09/2024, STF mantém decisão que definiu que segurado não pode escolher cálculo mais benéfico", "https://noticias.stf.jus.br/postsnoticias/stf-mantem-decisao-que-definiu-que-segurado-nao-pode-escolher-calculo-mais-benefico-para-aposentadoria/");
const SERVICO = P("gov.br, serviço Solicitar Revisão de Benefício", "https://www.gov.br/pt-br/servicos/solicitar-revisao-de-beneficio");
const INSS_REVISAO = P("INSS, página Revisão", "https://www.gov.br/inss/pt-br/saiba-mais/seu-beneficio/revisao");
const INSS_2019 = P("INSS, notícia Recurso, Revisão e Cópia de Processo agora são pelo Meu INSS", "https://www.gov.br/inss/pt-br/noticias/noticias/recurso-revisao-e-copia-de-processo-agora-sao-pelo-meu-inss");
const RECURSO = P("gov.br, serviço Apresentar Recurso Ordinário (Inicial)", "https://www.gov.br/pt-br/servicos/apresentar-recurso-ordinario-inicial");
const MEU_INSS = { nome: "Meu INSS (site ou app) ou telefone 135", url: "https://meu.inss.gov.br" };

export const guia: GuiaSite = {
  slug: "revisao-da-aposentadoria-prazo",
  ordem: 56,
  categoria: "trabalho-e-renda",
  pergunta: "Revisão da aposentadoria: qual o prazo e como pedir no INSS",
  tituloSeo: "Revisão da aposentadoria: prazo de 10 anos e como pedir",
  descricao: "A lei dá 10 anos, contados do mês seguinte à 1ª parcela, e o pedido no Meu INSS é grátis. O que pode ser revisto e o que o STF decidiu sobre a vida toda.",
  resumo: "A revisão é o pedido pro INSS analisar de novo um benefício já concedido, como a aposentadoria. A lei dá 10 anos, contados do dia 1º do mês seguinte ao da primeira parcela. O pedido é feito no Meu INSS e é gratuito. A gente mostra a regra e onde pedir: não diz se o seu benefício tem erro nem calcula valor.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "recibo",
  tema: "inss",
  linha: {
    titulo: "Os prazos de quem discorda do benefício",
    resumo: "O recurso, a revisão e as parcelas antigas",
    nota: "Cada prazo conta de uma data diferente, por isso esta linha não tem campo de data. Os 30 dias do recurso contam de quando você soube da decisão do INSS. Os 10 anos da revisão começam no dia 1º do mês seguinte ao da primeira parcela. Os 5 anos contam da data em que cada parcela deveria ter sido paga.",
    marcos: [
      { quando: "30 dias", titulo: "Prazo do recurso, contado de quando você soube da decisão", tipoPrazo: "regulamento", ancora: "recurso" },
      { quando: "mês seguinte", titulo: "No dia 1º do mês seguinte ao da 1ª parcela, começam os 10 anos", tipoPrazo: "legal", ancora: "prazo" },
      { quando: "5 anos", titulo: "Diferença de parcela mais antiga que isso prescreve", tipoPrazo: "legal", ancora: "prazo" },
      { quando: "10 anos", titulo: "Fim do prazo pra pedir a revisão do benefício concedido", tipoPrazo: "legal", ancora: "prazo" },
    ],
  },
  secoes: [
    {
      id: "prazo",
      curto: "Prazo",
      nome: "Qual o prazo",
      resumo: "10 anos da 1ª parcela",
      titulo: "O prazo de 10 anos pra pedir a revisão",
      intro: "O prazo está no art. 103 da lei dos benefícios do INSS, a Lei 8.213/1991. A lei chama esse prazo de decadência: passado ele, não dá mais pra pedir a revisão do ato que concedeu o benefício.",
      passos: [
        {
          titulo: "10 anos pra pedir a revisão do benefício concedido",
          texto: "O prazo pra pedir a revisão do ato de concessão de um benefício do INSS, como a aposentadoria, é de 10 anos. Vale pro segurado e pra quem recebe o benefício, como o pensionista.",
          prazo: "10 anos",
          tipoPrazo: "legal",
          fonte: L8213("art. 103, caput"),
        },
        {
          titulo: "Os 10 anos contam do mês seguinte à primeira parcela",
          texto: "A contagem começa no dia 1º do mês seguinte ao do recebimento da primeira parcela do benefício. A página do INSS sobre revisão diz o mesmo. A gente não faz a conta da sua data.",
          prazo: "dia 1º do mês seguinte",
          tipoPrazo: "legal",
          fonte: { ...L8213("art. 103, I"), nome: "Lei 8.213/1991, art. 103, I, e página Revisão do INSS" },
        },
        {
          titulo: "Diferença de parcela com mais de 5 anos prescreve",
          texto: "Se a revisão der direito a diferença, a lei diz que a cobrança de parcela atrasada prescreve em 5 anos, contados da data em que ela deveria ter sido paga. A exceção da lei é o direito de menores, incapazes e ausentes, na forma do Código Civil. A gente não calcula diferença nenhuma.",
          prazo: "5 anos",
          tipoPrazo: "legal",
          fonte: L8213("art. 103, parágrafo único"),
        },
      ],
    },
    {
      id: "negado",
      curto: "Pedido negado",
      nome: "Benefício negado",
      resumo: "O que o STF decidiu",
      titulo: "Benefício negado, cancelado ou cessado: o que o STF decidiu",
      intro: "Em 2019, uma lei estendeu os 10 anos também ao benefício negado, cancelado ou cessado. O Supremo Tribunal Federal julgou essa mudança em 2020. O que vem abaixo é decisão do tribunal, não prazo novo da lei.",
      passos: [
        {
          titulo: "O STF declarou inconstitucional a mudança de 2019",
          texto: "Na ADI 6.096, o STF declarou inconstitucional a redação que a Lei 13.846/2019 deu ao art. 103 da Lei 8.213. A decisão é de outubro de 2020 e ficou definitiva em agosto de 2021, sem possibilidade de recurso.",
          tipoPrazo: "sem_prazo",
          fonte: ADI6096,
        },
        {
          titulo: "Pro STF, o prazo vale pra rediscutir o valor, não a negativa",
          texto: "Na decisão, o STF diz que o prazo de 10 anos pode valer pra rediscutir o cálculo ou o valor de um benefício já concedido. Mas, pro tribunal, ele não pode impedir quem teve o benefício negado, cancelado ou cessado de rediscutir essa negativa, porque aí o próprio direito ao benefício ficaria comprometido.",
          tipoPrazo: "sem_prazo",
          fonte: ADI6096_EMENTA,
        },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      resumo: "No Meu INSS, de graça",
      titulo: "Como pedir a revisão no Meu INSS",
      intro: "O pedido é feito pela internet, sem ir ao INSS, e é gratuito. Precisa da conta gov.br.",
      passos: [
        {
          titulo: "No Meu INSS, busque Revisão",
          texto: "Entre no Meu INSS, no site ou no aplicativo, com CPF e senha da conta gov.br. Em \"Do que você precisa?\", digite Revisão, escolha o serviço e siga as orientações. Se o sistema estiver fora do ar, o telefone é o 135, de segunda a sábado, das 7h às 22h.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          documentos: ["Documento de identificação: RG, CIN, CNH ou carteira de trabalho", "CPF", "Número do benefício"],
          fonte: SERVICO,
        },
        {
          titulo: "Diga os motivos e junte as provas",
          texto: "A página do INSS pede a lista dos motivos, de acordo com a lei, pelos quais o benefício deve ser revisto, e os documentos que provam o que você quer corrigir. Dá pra juntar outros, como uma simulação de tempo de contribuição. Se for preciso ir ao INSS pra comprovar algo, o INSS avisa antes.",
          tipoPrazo: "sem_prazo",
          fonte: INSS_REVISAO,
        },
        {
          titulo: "Outra pessoa pode pedir por você",
          texto: "Quem tem procuração, no modelo do INSS ou pública, e quem é tutor, curador ou guardião pode fazer o pedido, com o próprio documento de identificação e CPF.",
          tipoPrazo: "sem_prazo",
          documentos: ["Procuração no modelo do INSS ou pública", "Ou termo de tutela, curatela ou guarda", "Documento de identificação e CPF de quem pede"],
          fonte: SERVICO,
        },
        {
          titulo: "A resposta sai em Consultar Pedidos",
          texto: "O andamento e a resposta aparecem no Meu INSS, no botão \"Consultar Pedidos\". A página do serviço estima, em média, 30 dias corridos. Isso é uma estimativa do órgão: não achamos norma que fixe quando o INSS tem de responder a revisão.",
          prazo: "em média 30 dias",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          fonte: SERVICO,
        },
      ],
    },
    {
      id: "o-que",
      curto: "O que se revisa",
      nome: "O que costuma ser revisto",
      resumo: "Salário, vínculo, tempo e dependentes",
      titulo: "O que costuma ser revisto",
      intro: "O INSS dá exemplos. Se o seu benefício tem erro, quem diz é a análise do pedido.",
      passos: [
        {
          titulo: "Salário ou vínculo que não entrou na conta",
          texto: "A página do INSS diz que a revisão é pra quem não concorda com algum dado usado na concessão do benefício, por exemplo um salário de contribuição ou um vínculo de emprego que não foi computado.",
          tipoPrazo: "sem_prazo",
          fonte: INSS_REVISAO,
        },
        {
          titulo: "Valor, tempo de contribuição, dependentes e documento novo",
          texto: "O serviço do gov.br cita, como exemplos, o ajuste do valor do benefício ou do tempo de contribuição considerado, a inclusão, a alteração ou a exclusão de dependentes, e a apresentação de documentos novos.",
          tipoPrazo: "sem_prazo",
          fonte: SERVICO,
        },
        {
          titulo: "O CNIS pode ser corrigido a qualquer momento",
          texto: "O INSS usa o CNIS, o cadastro dos seus vínculos e salários, pra calcular o benefício e contar o tempo de contribuição. A lei deixa o segurado pedir, a qualquer momento, a inclusão, a exclusão ou a correção de dados do CNIS, com documentos que provem o dado certo.",
          tipoPrazo: "sem_prazo",
          fonte: L8213("art. 29-A, caput e § 2º"),
        },
      ],
    },
    {
      id: "recurso",
      curto: "Recurso",
      nome: "Revisão ou recurso?",
      resumo: "O valor ou a decisão",
      titulo: "Revisão ou recurso?",
      intro: "São dois pedidos diferentes no Meu INSS, com prazos diferentes.",
      passos: [
        {
          titulo: "Revisão é sobre o valor, recurso é sobre a decisão",
          texto: "Pelo INSS, a revisão é pra quando você não concorda com o valor do benefício, e o recurso, pra quando não concorda com a decisão do INSS sobre o seu pedido, como uma negativa. Os dois são feitos pelo Meu INSS ou pelo telefone 135.",
          tipoPrazo: "sem_prazo",
          fonte: INSS_2019,
        },
        {
          titulo: "Recurso em até 30 dias depois de saber da decisão",
          texto: "O recurso ordinário vai pra Junta de Recursos, a primeira instância do Conselho de Recursos da Previdência Social. O prazo é de 30 dias depois de você tomar conhecimento do resultado com o qual não concorda. No Meu INSS, o serviço é \"Recurso ordinário\", e você escreve os motivos.",
          prazo: "30 dias",
          tipoPrazo: "regulamento",
          onde: MEU_INSS,
          fonte: RECURSO,
        },
      ],
    },
    {
      id: "vida-toda",
      curto: "Vida toda",
      nome: "Revisão da vida toda",
      resumo: "A decisão final do STF",
      titulo: "Revisão da vida toda: o que o STF decidiu por último",
      intro: "Tudo nesta parte é decisão do Supremo Tribunal Federal, não lei nova.",
      passos: [
        {
          titulo: "O que era a revisão da vida toda",
          texto: "Era o pedido pra usar, no cálculo do benefício, a regra definitiva da Lei 8.213 (art. 29) no lugar da regra de transição da Lei 9.876/1999, quando a definitiva fosse mais favorável. O STF tinha fixado uma tese a favor disso em 2022.",
          tipoPrazo: "sem_prazo",
          fonte: STF_2025,
        },
        {
          titulo: "Em 2024, o STF mudou de entendimento",
          texto: "Em 21/03/2024, no julgamento das ADIs 2.110 e 2.111, o STF decidiu que a regra de transição é obrigatória e que o segurado não pode escolher o cálculo que considerar mais favorável. Em setembro de 2024, manteve essa decisão.",
          tipoPrazo: "sem_prazo",
          fonte: STF_2024,
        },
        {
          titulo: "A tese que vale hoje",
          texto: "Em novembro de 2025, o STF cancelou a tese de 2022 e fixou outra no Tema 1.102: o segurado que se enquadra na regra de transição \"não pode optar pela regra definitiva\" da lei, \"independentemente de lhe ser mais favorável\".",
          tipoPrazo: "sem_prazo",
          fonte: TEMA1102,
        },
        {
          titulo: "Quem recebeu por decisão judicial até 5/4/2024 não devolve",
          texto: "O STF decidiu que os valores recebidos por decisão judicial dada até 5/4/2024 com base na revisão da vida toda não precisam ser devolvidos, e que não se cobram honorários, custas e perícias contábeis de quem tinha ação pendente até essa data.",
          tipoPrazo: "sem_prazo",
          fonte: TEMA1102,
        },
        {
          titulo: "Decisão definitiva desde maio de 2026",
          texto: "Em maio de 2026, o STF não conheceu dos últimos embargos e mandou certificar o trânsito em julgado. Pelo portal do STF, o processo tem decisão definitiva, sem possibilidade de recurso.",
          tipoPrazo: "sem_prazo",
          fonte: TEMA1102,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que separar pro pedido de revisão",
    itens: [
      "Documento de identificação: RG, CIN, CNH ou carteira de trabalho",
      "CPF",
      "Número do benefício",
      "A lista dos motivos do pedido, de acordo com a lei",
      "Os documentos que provam o que você quer corrigir",
      "Se outra pessoa pedir: procuração no modelo do INSS ou pública, ou termo de tutela, curatela ou guarda",
    ],
  },
  cuidados: [
    { titulo: "O site do Planalto ainda mostra o texto de 2019", texto: "O art. 103 aparece com a redação da lei de 2019, que inclui o benefício negado, cancelado ou cessado, e com a nota \"Vide ADIN 6096\". O que o STF decidiu sobre essa redação está na parte do benefício negado." },
    { titulo: "Revisão não é recurso", texto: "O recurso contra uma decisão do INSS tem 30 dias. A revisão do benefício concedido tem 10 anos. São serviços diferentes no Meu INSS." },
    { titulo: "30 dias é média, não prazo", texto: "O tempo de resposta da revisão que aparece no gov.br é uma estimativa. Não achamos norma que obrigue o INSS a responder num prazo certo." },
    { titulo: "A gente não diz se o seu benefício tem erro", texto: "O guia mostra a regra e onde pedir. Quem analisa é o INSS, com os seus documentos. A gente não calcula valor, diferença nem atrasado." },
  ],
  faq: [
    { p: "Qual o prazo para pedir revisão da aposentadoria?", r: "Pela Lei 8.213/1991, 10 anos, contados do dia 1º do mês seguinte ao do recebimento da primeira parcela. A lei chama esse prazo de decadência." },
    { p: "Revisão da aposentadoria após 10 anos: ainda dá?", r: "Pra rediscutir o cálculo ou o valor do benefício concedido, a lei fixa os 10 anos. Pro benefício negado, cancelado ou cessado, o STF decidiu na ADI 6.096 que o prazo de 10 anos posto pela lei de 2019 é inconstitucional. Se o seu caso entra numa regra ou na outra, quem diz é a análise do pedido." },
    { p: "Como pedir revisão da aposentadoria no INSS?", r: "Pelo Meu INSS, no site ou no aplicativo: em \"Do que você precisa?\", digite Revisão e escolha o serviço. Tenha à mão documento de identificação, CPF e o número do benefício. O serviço é gratuito, e o telefone 135 atende se o sistema estiver fora do ar." },
    { p: "Quanto tempo demora a revisão da aposentadoria?", r: "A página do serviço no gov.br estima, em média, 30 dias corridos. É uma estimativa do órgão, não um prazo da lei. A resposta aparece em \"Consultar Pedidos\", no Meu INSS." },
    { p: "Quem tem direito a revisão da aposentadoria do INSS?", r: "Pode pedir quem recebe benefício do INSS. A revisão é pra quando a pessoa não concorda com algum dado usado na concessão, como um salário ou um vínculo que não entrou na conta. Se o pedido vai ser aceito, quem decide é o INSS, na análise." },
    { p: "Como ficou a revisão da vida toda?", r: "O STF decidiu que a regra de transição de 1999 é obrigatória e que o segurado não pode escolher o cálculo mais favorável. A decisão ficou definitiva em maio de 2026. Quem recebeu valores por decisão judicial dada até 5/4/2024 não precisa devolver." },
    { p: "Revisão da aposentadoria por invalidez tem o mesmo prazo?", r: "A lei fala em revisão do ato de concessão de benefício, sem separar por tipo. A regra dos 10 anos é a mesma pra aposentadoria por incapacidade permanente, o nome atual da aposentadoria por invalidez." },
    { p: "O que é a revisão do artigo 29?", r: "Foi uma revisão automática feita pelo INSS por ordem de uma ação civil pública, pra auxílio-doença e pensões derivadas com início a partir de 17/04/2002 e despacho até 29/10/2009. A página do INSS sobre ela é de 2018 e tem consulta online." },
    { p: "Precisa de advogado para pedir revisão da aposentadoria?", r: "A própria pessoa pode fazer o pedido no Meu INSS, pela internet e de graça. Uma página do INSS diz que o atendimento da Previdência é gratuito e dispensa intermediários." },
  ],
  ajuda: "Pra dúvida sobre o pedido, ligue 135, do INSS, de segunda a sábado, das 7h às 22h. Se a revisão ou o recurso forem negados e você quiser levar o caso à Justiça, procure a Defensoria Pública, se não tiver como pagar advogado, ou um advogado de direito previdenciário. Este guia organiza as regras e aponta a lei. Ele não diz se o seu benefício tem erro nem calcula valor.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a carta do INSS, o extrato do CNIS e os documentos que provam o que você quer corrigir, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O art. 347 do Decreto 3.048/1999, que regulamenta o prazo de revisão: o site do Planalto não entregou o trecho na nossa leitura. Também não achamos norma do INSS que diga como ele aplica hoje a decisão da ADI 6.096.",
    "Desde quando o INSS paga a diferença quando a revisão é aceita com documento novo: fica no decreto, que não lemos no Planalto.",
    "Prazo de norma pro INSS responder a revisão: só achamos a estimativa de 30 dias do gov.br.",
    "Revisão por ação trabalhista, tempo especial, teto, atividade concomitante e da pessoa com deficiência: não pesquisamos.",
    "Revisão de aposentadoria de servidor público e de militar, que têm regras próprias.",
    "O inteiro teor dos acórdãos do STF: lemos as decisões, a ementa da ADI 6.096 e as notícias do tribunal.",
  ],
  relacionados: ["como-dar-entrada-na-aposentadoria", "prova-de-vida-inss", "pensao-por-morte-quem-tem-direito", "auxilio-por-incapacidade-pericia-inss", "carteira-de-trabalho-digital-primeiro-emprego"],
};
