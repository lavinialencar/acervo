// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/pensaoAlimenticia.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos seguem docs/pesquisa/guia-pensao-alimenticia.md (consulta de 29/11/2026), só itens marcados
// [li na fonte]: Código Civil arts. 197, 206, 1.634, 1.694 a 1.710; Lei de Alimentos (Lei 5.478/1968);
// CPC arts. 53, 528 a 532; Lei 11.804/2008 (alimentos gravídicos); Lei Complementar 80/1994;
// Súmula 358 do STJ. A lista de documentos é a do TJSP e entra como orientação, valendo pra São Paulo.
// Nenhum percentual de salário e nenhum cálculo: as leis lidas não fixam percentual.
import type { GuiaSite } from "../data/tipos";
import { guiaPensaoAlimenticia as app } from "../../../app/src/data/guias/pensaoAlimenticia";

const FORUM = { nome: "Fórum da cidade onde mora quem vai receber a pensão" };
const DEFENSORIA = { nome: "Defensoria Pública do estado" };

export const guia: GuiaSite = {
  slug: "pensao-alimenticia-como-pedir",
  ordem: 28,
  categoria: "familia",
  app,
  pergunta: "Pensão alimentícia: como pedir",
  tituloSeo: "Pensão alimentícia: como pedir, valor e até quando",
  descricao: "A pensão é pedida na Justiça, e quem não pode pagar advogado vai à Defensoria. Quem pode pedir, o que levar, a pensão na gravidez e o que acontece se não pagar.",
  resumo: "Pensão alimentícia é pedida na Justiça, e quem não pode pagar advogado tem a Defensoria Pública. Aqui estão quem pode pedir, o que levar, como o valor é decidido, a pensão na gravidez, até quando ela vale e o que acontece quando não é paga.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "berco",
  tema: "filhos",
  secoes: [
    {
      id: "quem-pode",
      curto: "Quem pode",
      nome: "Quem pode pedir",
      resumo: "Parentes, cônjuges e companheiros",
      titulo: "Quem pode pedir e de quem",
      intro: "Pensão alimentícia, que a lei chama de alimentos, é o valor pra quem precisa de ajuda pra viver de acordo com a sua condição social, incluindo a educação.",
      passos: [
        { de: "Parentes, cônjuges e companheiros" },
        { de: "Avós podem ser chamados a completar" },
      ],
    },
    {
      id: "valor",
      curto: "Valor",
      nome: "Como se decide o valor",
      resumo: "O que um precisa e o que o outro pode pagar",
      titulo: "Como o valor é decidido",
      intro: "Nas leis que lemos não há percentual fixo do salário. O valor é decidido caso a caso, e a gente não calcula valor de pensão.",
      passos: [
        { de: "Necessidade de quem pede, possibilidade de quem paga" },
      ],
    },
    {
      id: "como-pedir",
      curto: "Como pedir",
      nome: "Quero pedir",
      resumo: "Com advogado, defensor ou sozinho",
      titulo: "Como pedir a pensão",
      intro: "A pensão é pedida na Justiça. A Lei de Alimentos dá a esse pedido um rito especial.",
      passos: [
        { de: "Na cidade de quem vai receber", onde: FORUM },
        { de: "Com advogado, com a Defensoria ou pessoalmente", onde: DEFENSORIA },
        { de: "O que contar e provar no pedido" },
        { de: "Os documentos, no exemplo de São Paulo" },
        { de: "Pensão provisória logo no começo" },
        { de: "Acordo feito com a Defensoria", onde: DEFENSORIA },
      ],
    },
    {
      id: "gravidez",
      curto: "Na gravidez",
      nome: "Estou grávida",
      resumo: "Alimentos gravídicos",
      titulo: "Pensão na gravidez: alimentos gravídicos",
      intro: "A mulher grávida pode pedir alimentos ao futuro pai antes de o bebê nascer.",
      passos: [
        { de: "O que os alimentos gravídicos cobrem" },
        { de: "O juiz decide com indícios da paternidade", prazo: "5 dias pra resposta do réu" },
        { de: "Depois do nascimento, vira pensão da criança" },
      ],
    },
    {
      id: "ate-quando",
      curto: "Até quando",
      resumo: "Os 18 anos, a revisão e o fim",
      titulo: "Até quando vale e como mudar o valor",
      passos: [
        { de: "Fazer 18 anos não acaba a pensão sozinho" },
        { de: "Revisão: aumentar, diminuir ou acabar" },
        { de: "Quando o dever de pagar acaba pela lei" },
      ],
    },
    {
      id: "nao-paga",
      curto: "Se não pagar",
      nome: "Não está pagando",
      resumo: "Cobrança, protesto e prisão",
      titulo: "O que acontece se a pensão não é paga",
      intro: "A cobrança da pensão fixada pelo juiz segue o Código de Processo Civil, e vale tanto pra pensão definitiva quanto pra provisória.",
      passos: [
        { de: "3 dias pra pagar, provar ou justificar", prazo: "3 dias da intimação" },
        { de: "Protesto e prisão de 1 a 3 meses" },
        { de: "A prisão vale pelas 3 últimas parcelas" },
        { de: "Desconto direto no salário" },
        { de: "Atraso de propósito pode virar caso criminal" },
        { de: "Pensão atrasada: 2 anos pra cobrar cada parcela", prazo: "2 anos de cada parcela" },
      ],
    },
  ],
  checklist: {
    titulo: "O que levar ao pedir",
    itens: [
      "Documento de identidade, CPF e comprovante de residência de quem está com a criança",
      "Certidão de nascimento ou RG dos filhos",
      "Certidão de casamento, se a pensão é pro cônjuge",
      "Uma lista das necessidades de quem vai receber",
      "Nome e sobrenome de quem vai pagar",
      "Endereço ou local de trabalho de quem vai pagar",
      "Profissão e naturalidade de quem vai pagar, e quanto ganha, mais ou menos",
    ],
  },
  cuidados: [
    { titulo: "Não existe percentual fixo", texto: "Nas leis que lemos não há percentual do salário pra pensão. O valor depende da necessidade de quem recebe e dos recursos de quem paga, e quem fixa é o juiz, ou o acordo entre as partes." },
    { titulo: "Parar de pagar aos 18 anos não encerra a pensão", texto: "O cancelamento da pensão do filho que fez 18 anos depende de decisão do juiz. Parar de pagar por conta própria não resolve a obrigação." },
    { titulo: "O direito à pensão não se renuncia", texto: "Quem tem direito pode deixar de cobrar, mas não pode renunciar ao direito à pensão. O crédito da pensão também não pode ser cedido, compensado com outra dívida nem penhorado." },
    { titulo: "A lista de documentos muda por estado", texto: "A lista deste guia é a do Tribunal de Justiça de São Paulo. A Defensoria ou o fórum do seu estado podem pedir outros papéis." },
  ],
  faq: [
    { p: "Pensão alimentícia: como pedir?", r: "Na Justiça, na cidade onde mora quem vai receber. Dá pra ir pessoalmente, com advogado ou pela Defensoria Pública. Quem pede prova o parentesco e informa os dados de quem vai pagar. No começo, o juiz já fixa uma pensão provisória." },
    { p: "Pensão alimentícia até que idade?", r: "As leis que lemos não fixam uma idade final. Pela Súmula 358 do STJ, a pensão do filho que fez 18 anos só é cancelada por decisão do juiz, com o filho podendo se manifestar." },
    { p: "Qual o valor da pensão alimentícia?", r: "Não há percentual fixo nas leis que lemos. O juiz fixa na proporção das necessidades de quem recebe e dos recursos de quem paga. A gente não calcula valor de pensão." },
    { p: "Pensão alimentícia atrasada: o que acontece?", r: "Quem recebe pede a cobrança ao juiz. Quem deve tem 3 dias pra pagar, provar que pagou ou justificar. Sem isso, vem protesto e prisão de 1 a 3 meses, pelas até 3 parcelas anteriores ao pedido e as que vencerem depois. Cada parcela prescreve em 2 anos, mas entre pais e filhos o prazo não corre durante o poder familiar." },
    { p: "Como pedir pensão na Defensoria?", r: "Procure a Defensoria Pública do seu estado, que atende de graça quem não pode pagar advogado e também tenta acordo. O acordo referendado pelo defensor vale como título executivo. Leve os documentos e os dados de quem vai pagar." },
    { p: "Grávida pode pedir pensão?", r: "Pode. São os alimentos gravídicos: com indícios da paternidade, o juiz fixa um valor pras despesas da gravidez até o parto. Depois do nascimento, eles viram pensão da criança." },
    { p: "Avó tem que pagar pensão?", r: "Pode ser chamada. Se quem deve em primeiro lugar não consegue pagar tudo, os parentes do grau seguinte, como os avós, podem ser chamados a completar, cada um na proporção dos seus recursos." },
    { p: "Pensão alimentícia desconta no décimo terceiro e nas férias?", r: "Pelo entendimento do STJ, sim. Numa tese de recurso repetitivo (Tema 192), o STJ fixou que a pensão alimentícia incide sobre o [13º salário](/guias/decimo-terceiro-salario-quando-cai) e o terço constitucional de [férias](/guias/ferias-clt-regras-e-prazos)." },
    { p: "Quem paga pensão alimentícia pode deduzir no imposto de renda?", r: "Pode, quando a pensão é paga por decisão judicial, inclusive alimentos provisionais, por acordo homologado pelo juiz ou por escritura pública. A Receita Federal diz que não é possível deduzir a pensão que não esteja determinada por decisão judicial ou por escritura pública." },
    { p: "Quem recebe pensão alimentícia paga imposto de renda?", r: "No caso do filho, a Receita Federal orienta declarar a pensão como rendimento isento e não tributável. O valor é do filho: se ele está como dependente na declaração da mãe, a pensão entra na ficha de rendimentos isentos e não tributáveis recebidos pelo dependente." },
  ],
  ajuda: "Quem não pode pagar advogado procura a Defensoria Pública do estado. Em São Paulo, o Tribunal de Justiça orienta que pedido contra avós, pedido de maior de idade que não seja cônjuge e alimentos gravídicos sejam feitos por advogado, e quem não pode pagar procura a Defensoria ou, onde não houver defensor, a OAB. Revisão, cancelamento e cobrança também passam pelo juiz. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a certidão de nascimento, a decisão do juiz e os outros documentos da família. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Percentual do salário: não está nas leis que lemos, e a gente não calcula valor de pensão.",
    "Idade-limite pra filho estudante, como 24 anos: é tema de jurisprudência que não lemos.",
    "Como cobrar o acordo feito na Defensoria ou em cartório: os artigos do CPC sobre isso não abriram na fonte oficial.",
    "Limite de desconto em folha pra pagar dívida atrasada junto com a parcela.",
    "Lista de documentos de cada Defensoria e tribunal fora de São Paulo.",
    "Pensão entre ex-cônjuges depois do divórcio e pensão pra pessoa idosa.",
    "Investigação de paternidade quando o nome do pai não está na certidão.",
    "Súmula 596 do STJ, sobre a obrigação dos avós: não lemos; o guia usa só o Código Civil.",
    "O portal de súmulas do STJ recusou a leitura automática; lemos a Súmula 358 no Arquivo Cidadão do STJ.",
  ],
  relacionados: ["direitos-da-gestante-e-pre-natal", "bebe-nasceu-registro-e-documentos", "divorcio-extrajudicial", "uniao-estavel-como-fazer"],
};
