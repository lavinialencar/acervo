// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/curatela.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-curatela.md (lidos na fonte oficial em 29/11/2026: Código Civil
// compilado, Estatuto da Pessoa com Deficiência, Lei 8.213/1991 e CPC arts. 98, 99, 103, 185 e 219 no Planalto;
// CPC arts. 747 a 763 no texto atualizado da Câmara dos Deputados, porque a página do CPC no Planalto para no
// art. 737; tudo conferido com a cópia local). Nenhuma data de prazo é calculada: os prazos do processo contam
// em dias úteis e partem de datas diferentes. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaCuratela as app } from "../../../app/src/data/guias/curatela";

const DEFENSORIA = { nome: "Defensoria Pública do seu estado, ou advogado" };
const JUIZ = { nome: "Juiz do processo de interdição" };

export const guia: GuiaSite = {
  slug: "curatela-interdicao-como-pedir",
  ordem: 48,
  categoria: "familia",
  app,
  pergunta: "Curatela: o que é, quem pode pedir e como fazer",
  tituloSeo: "Curatela (interdição): o que é, quem pede e como fazer",
  descricao: "Pede o cônjuge, um parente ou o Ministério Público, com laudo médico. O passo a passo na Justiça, o que a curatela não alcança e a prestação de contas.",
  resumo: "Curatela é a decisão do juiz que nomeia um curador pra cuidar dos atos de patrimônio e de negócios de um adulto, nos casos da lei, como quem não consegue exprimir a vontade. O pedido se chama interdição e é feito na Justiça, com advogado ou Defensoria Pública. A curatela não alcança o voto, o casamento, a saúde nem o próprio corpo da pessoa.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
  tema: "justica",
  linha: {
    titulo: "As etapas do pedido na Justiça",
    resumo: "As etapas do pedido na Justiça",
    nota: "Os prazos contam de datas diferentes: os 15 dias, da entrevista; os 5 dias, da nomeação do curador. No processo, o CPC conta só dias úteis, por isso a gente não calcula datas. A lei não fixa quanto tempo o processo leva.",
    marcos: [
      { quando: "Pedido", titulo: "Os fatos e o laudo médico vão ao juiz", tipoPrazo: "sem_prazo", ancora: "passo-a-passo" },
      { quando: "Entrevista", titulo: "O juiz conversa com a pessoa", tipoPrazo: "sem_prazo", ancora: "passo-a-passo" },
      { quando: "15 dias úteis", titulo: "Prazo pra pessoa contestar, contado da entrevista", tipoPrazo: "legal", ancora: "passo-a-passo" },
      { quando: "Perícia", titulo: "O laudo diz pra quais atos precisa de curatela", tipoPrazo: "sem_prazo", ancora: "passo-a-passo" },
      { quando: "Sentença", titulo: "O juiz nomeia o curador e fixa os limites", tipoPrazo: "sem_prazo", ancora: "passo-a-passo" },
      { quando: "5 dias", titulo: "Prazo pro curador prestar compromisso", tipoPrazo: "legal", ancora: "curador" },
      { quando: "Todo ano", titulo: "O curador presta contas ao juiz", tipoPrazo: "legal", ancora: "contas" },
    ],
  },
  secoes: [
    {
      id: "o-que-e",
      curto: "O que é",
      resumo: "Quando cabe e pra quem",
      titulo: "O que é curatela e quando ela cabe",
      passos: [
        { de: "Interdição é o processo, curatela é o resultado" },
        { de: "Quem pode ficar sob curatela" },
        { de: "Deficiência não tira a capacidade" },
      ],
    },
    {
      id: "alcance",
      curto: "O que alcança",
      nome: "O que a curatela alcança",
      resumo: "Patrimônio e negócios, não o voto",
      titulo: "O que a curatela alcança, e o que não",
      passos: [
        { de: "Só patrimônio e negócios" },
        { de: "Voto, casamento, saúde e corpo ficam com a pessoa" },
        { de: "Documento oficial não depende de curatela" },
        { de: "Imóvel só se vende com o juiz" },
        { de: "Na curatela do pródigo" },
        { de: "Procuração acaba com a interdição" },
      ],
    },
    {
      id: "quem-pode",
      curto: "Quem pede",
      nome: "Quem pode pedir",
      resumo: "Cônjuge, parentes ou Ministério Público",
      titulo: "Quem pode pedir a curatela",
      passos: [
        { de: "Cônjuge, companheiro, parentes ou tutores" },
        { de: "O Ministério Público, só em doença mental grave" },
        { de: "Não precisa ser todo mundo junto" },
      ],
    },
    {
      id: "passo-a-passo",
      curto: "Passo a passo",
      nome: "Como é o processo",
      resumo: "Entrevista, perícia e sentença",
      titulo: "Como é o pedido na Justiça",
      intro: "A curatela é decidida por um juiz, num processo que o CPC chama de interdição. As etapas abaixo estão nos arts. 749 a 755 do CPC.",
      passos: [
        { de: "Advogado ou Defensoria Pública", onde: DEFENSORIA },
        { de: "O pedido: os fatos e desde quando" },
        { de: "O laudo médico" },
        { de: "A entrevista com o juiz", onde: JUIZ },
        { de: "15 dias úteis pra pessoa contestar", prazo: "15 dias úteis" },
        { de: "A perícia" },
        { de: "A sentença" },
      ],
    },
    {
      id: "provisoria",
      curto: "Urgência",
      nome: "Se for urgente",
      resumo: "Curador provisório, pra atos determinados",
      titulo: "Curatela provisória, em caso de urgência",
      passos: [
        { de: "Curador provisório pra atos determinados" },
      ],
    },
    {
      id: "curador",
      curto: "O curador",
      resumo: "Quem pode ser e o que faz",
      titulo: "Quem é o curador e o que ele faz",
      passos: [
        { de: "A ordem do Código Civil" },
        { de: "Pode ser mais de um curador" },
        { de: "Compromisso em 5 dias", onde: JUIZ, prazo: "5 dias" },
        { de: "Recusar o encargo: também 5 dias", onde: JUIZ, prazo: "5 dias" },
        { de: "Apoio e convivência" },
        { de: "Benefício do INSS" },
      ],
    },
    {
      id: "contas",
      curto: "Contas e fim",
      nome: "Contas, troca e fim",
      resumo: "Contas ao juiz todo ano",
      titulo: "Prestação de contas, troca e fim da curatela",
      passos: [
        { de: "Contas ao juiz todo ano", onde: JUIZ, prazo: "todo ano" },
        { de: "Remoção e suspensão do curador" },
        { de: "Levantamento: quando a causa acaba" },
      ],
    },
    {
      id: "apoio",
      curto: "Decisão apoiada",
      nome: "Tomada de decisão apoiada",
      resumo: "Pedida pela própria pessoa",
      titulo: "Tomada de decisão apoiada: a outra opção",
      intro: "O Estatuto da Pessoa com Deficiência criou uma alternativa em que a própria pessoa escolhe quem vai apoiá-la, pra exercer a própria capacidade.",
      passos: [
        { de: "A pessoa escolhe 2 apoiadores" },
        { de: "O termo e o juiz", onde: { nome: "Juiz, a pedido da própria pessoa" } },
        { de: "A decisão continua sendo dela" },
        { de: "Dá pra encerrar o acordo" },
      ],
    },
  ],
  checklist: {
    titulo: "O que separar pro pedido",
    itens: [
      "Documento que prove o vínculo com a pessoa (o CPC não diz qual)",
      "Laudo médico, ou a explicação de por que não foi possível",
      "Os fatos que mostram a dificuldade da pessoa, e desde quando ela aparece",
      "Se for pedir gratuidade: a declaração de que não tem como pagar as custas",
      "Depois da sentença: o termo de compromisso do curador",
      "Todo ano: o balanço das contas pro juiz",
    ],
  },
  cuidados: [
    { titulo: "A curatela tem limites", texto: "Ela alcança só os atos de patrimônio e de negócios. Voto, casamento, saúde, trabalho, privacidade e o próprio corpo seguem com a pessoa." },
    { titulo: "Provisória, sem prazo na lei", texto: "As normas que lemos não fixam por quanto tempo vale a curatela provisória. Ela é dada pra atos determinados, quando há urgência." },
    { titulo: "Não achamos curatela em cartório", texto: "O CPC descreve um processo na Justiça, com entrevista, perícia e sentença. A gente não achou norma que permita fazer curatela em cartório." },
    { titulo: "A procuração não continua", texto: "Pelo Código Civil, o mandato acaba com a interdição de quem deu a procuração. Depois do compromisso, quem administra os bens, nos limites da curatela, é o curador." },
  ],
  faq: [
    { p: "Curatela: o que é?", r: "É a decisão do juiz que nomeia um curador pra cuidar dos atos de patrimônio e de negócios de um adulto, nos casos da lei, como quem não consegue exprimir a vontade. O processo se chama interdição." },
    { p: "Curatela: quem pode pedir?", r: "O cônjuge ou companheiro, os parentes ou tutores, o representante da entidade onde a pessoa está abrigada e, em caso de doença mental grave, o Ministério Público." },
    { p: "Curatela de idoso: como fazer?", r: "A lei não fala em idade: fala em quem não consegue exprimir a vontade, entre outros casos. O pedido é feito na Justiça, com advogado ou Defensoria, com os fatos e laudo médico. Depois vêm a entrevista com o juiz, a perícia e a sentença." },
    { p: "Curatelado pode votar e casar?", r: "O Estatuto da Pessoa com Deficiência diz que a curatela não alcança o voto, o casamento, a saúde, o trabalho, a educação, a privacidade, a sexualidade e o próprio corpo." },
    { p: "Curatela pode ser feita em cartório?", r: "A gente não achou norma que permita. O CPC trata a interdição como processo na Justiça, com entrevista, perícia e sentença." },
    { p: "Curatela tem prazo de validade?", r: "As normas que lemos não fixam data de vencimento. A curatela de pessoa com deficiência deve durar o menor tempo possível e é levantada quando acaba a causa que levou a ela. O curador presta contas ao juiz todo ano." },
    { p: "Curatela ou tomada de decisão apoiada: qual a diferença?", r: "Na curatela, o juiz nomeia um curador a pedido de familiares ou do Ministério Público. Na decisão apoiada, a própria pessoa com deficiência pede e escolhe pelo menos 2 apoiadores, e a decisão continua sendo dela." },
  ],
  ajuda: "Pra fazer o pedido, procure a Defensoria Pública do seu estado, se não tem como pagar advogado, ou um advogado. A Defensoria orienta e defende de graça quem precisa. O Ministério Público acompanha todo processo de interdição. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o laudo, a sentença, o termo de compromisso e os outros documentos. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Curatela em cartório: não achamos norma que permita.",
    "Prazo de validade da curatela provisória: as normas lidas não fixam.",
    "Quanto tempo o processo leva, qual vara cuida do pedido e quanto custa.",
    "O que acontece com a curatela e as contas quando a pessoa curatelada morre: não achamos artigo específico.",
    "Pedido feito pela própria pessoa: o artigo do Código Civil que tratava disso aparece revogado pelo CPC, e o CPC não lista a própria pessoa.",
    "Se a prestação de contas anual do Estatuto vale também pra curatela de quem não tem deficiência, como o pródigo.",
    "Regulamento do INSS sobre o termo de curatela no pedido de benefício: não lemos.",
  ],
  relacionados: ["guarda-compartilhada-como-funciona", "bpc-loas-quem-tem-direito", "como-fazer-testamento", "uniao-estavel-como-fazer", "o-que-fazer-quando-alguem-morre"],
};
