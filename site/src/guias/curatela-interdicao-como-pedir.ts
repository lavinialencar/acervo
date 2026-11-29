// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de curatela, então todo passo é
// inline. Os fatos vêm de docs/pesquisa/guia-curatela.md (lidos na fonte oficial em 29/11/2026: Código Civil
// compilado, Estatuto da Pessoa com Deficiência, Lei 8.213/1991 e CPC arts. 98, 99, 103, 185 e 219 no Planalto;
// CPC arts. 747 a 763 no texto atualizado da Câmara dos Deputados, porque a página do CPC no Planalto para no
// art. 737; tudo conferido com a cópia local). Nenhuma data de prazo é calculada: os prazos do processo contam
// em dias úteis e partem de datas diferentes. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CAMARA_CPC = "https://www2.camara.leg.br/legin/fed/lei/2015/lei-13105-16-marco-2015-780273-normaatualizada-pl.html";
const CPCC = (art: string) => P(`CPC, ${art} (texto atualizado da Câmara dos Deputados)`, CAMARA_CPC);
const CPCP = (art: string) => P(`CPC, ${art}`, "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm");
const CC = (art: string) => P(`Código Civil, ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm");
const EPD = (art: string) => P(`Lei 13.146/2015 (Estatuto da Pessoa com Deficiência), ${art}`, "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm");
const L8213 = P("Lei 8.213/1991, arts. 110 e 110-A", "https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm");
const DEFENSORIA = { nome: "Defensoria Pública do seu estado, ou advogado" };
const JUIZ = { nome: "Juiz do processo de interdição" };

export const guia: GuiaSite = {
  slug: "curatela-interdicao-como-pedir",
  ordem: 48,
  categoria: "familia",
  pergunta: "Curatela: o que é, quem pode pedir e como fazer",
  tituloSeo: "Curatela (interdição): o que é, quem pede e como fazer",
  descricao: "Pedido na Justiça pelo cônjuge, parente ou Ministério Público, com laudo médico. Entrevista, 15 dias úteis pra contestar, perícia e contas todo ano.",
  resumo: "Curatela é a decisão do juiz que nomeia um curador pra cuidar dos atos de patrimônio e de negócios de um adulto, nos casos da lei, como quem não consegue exprimir a vontade. O pedido se chama interdição e é feito na Justiça, com advogado ou Defensoria Pública. A curatela não alcança o voto, o casamento, a saúde nem o próprio corpo da pessoa.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
  pressa: [
    { ancora: "quem-pode", titulo: "Quem pode pedir", sub: "cônjuge, parentes ou Ministério Público" },
    { ancora: "passo-a-passo", titulo: "Como é o processo", sub: "entrevista, perícia e sentença" },
    { ancora: "alcance", titulo: "O que a curatela alcança", sub: "patrimônio e negócios, não o voto" },
    { ancora: "apoio", titulo: "Tomada de decisão apoiada", sub: "pedida pela própria pessoa" },
  ],
  linha: {
    titulo: "As etapas do pedido na Justiça",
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
      titulo: "O que é curatela e quando ela cabe",
      passos: [
        {
          titulo: "Interdição é o processo, curatela é o resultado",
          texto: "O Código de Processo Civil chama o processo de interdição. No fim, se o juiz decretar a curatela, ele nomeia um curador e fixa os limites dela. Tutela é outra coisa: vale pra filho menor de idade quando os pais morrem, são julgados ausentes ou perdem o poder familiar.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CPCC("art. 755, I"), nome: "CPC, art. 755, I (texto atualizado da Câmara dos Deputados), e Código Civil, art. 1.728" },
        },
        {
          titulo: "Quem pode ficar sob curatela",
          texto: "O Código Civil lista três casos: quem, por causa passageira ou permanente, não consegue exprimir a vontade; os ébrios habituais e os viciados em tóxico; e os pródigos. A lei usa essas palavras e não fala em idade.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.767 (redação da Lei 13.146/2015)"),
        },
        {
          titulo: "Deficiência não tira a capacidade",
          texto: "O Estatuto da Pessoa com Deficiência diz que a deficiência não afeta a plena capacidade civil, inclusive pra casar e ter união estável. A curatela de pessoa com deficiência só vem quando necessária: é medida extraordinária, proporcional ao caso, e dura o menor tempo possível.",
          tipoPrazo: "sem_prazo",
          fonte: EPD("arts. 6º e 84, §§ 1º e 3º"),
        },
      ],
    },
    {
      id: "alcance",
      curto: "O que alcança",
      titulo: "O que a curatela alcança, e o que não",
      passos: [
        {
          titulo: "Só patrimônio e negócios",
          texto: "Pelo Estatuto, a curatela afeta só os atos ligados a direitos de natureza patrimonial e negocial. A sentença tem de trazer as razões da curatela e os limites dela.",
          tipoPrazo: "sem_prazo",
          fonte: EPD("art. 85, caput e § 2º"),
        },
        {
          titulo: "Voto, casamento, saúde e corpo ficam com a pessoa",
          texto: "A curatela não alcança o direito ao próprio corpo, à sexualidade, ao casamento, à privacidade, à educação, à saúde, ao trabalho e ao voto.",
          tipoPrazo: "sem_prazo",
          fonte: EPD("art. 85, § 1º"),
        },
        {
          titulo: "Documento oficial não depende de curatela",
          texto: "Pra emitir documento oficial, não pode ser exigido que a pessoa com deficiência esteja sob curatela.",
          tipoPrazo: "sem_prazo",
          fonte: EPD("art. 86"),
        },
        {
          titulo: "Imóvel só se vende com o juiz",
          texto: "O Código Civil manda aplicar à curatela as regras da tutela. Nessas regras, imóvel só é vendido quando há vantagem manifesta, com avaliação e aprovação do juiz.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.774, 1.781 e 1.750"),
        },
        {
          titulo: "Na curatela do pródigo",
          texto: "O pródigo sob curatela só fica impedido de, sem o curador, emprestar, fazer acordo, dar quitação, vender ou transferir bens, hipotecar, entrar ou responder na Justiça e praticar atos que não sejam de simples administração.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.782"),
        },
        {
          titulo: "Procuração acaba com a interdição",
          texto: "Procuração é dada pela própria pessoa. O Código Civil diz que as pessoas capazes podem dar procuração por instrumento particular, e que o mandato acaba com a morte ou com a interdição de quem deu ou de quem recebeu os poderes.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 654 e 682, II"),
        },
      ],
    },
    {
      id: "quem-pode",
      curto: "Quem pede",
      titulo: "Quem pode pedir a curatela",
      passos: [
        {
          titulo: "Cônjuge, companheiro, parentes ou tutores",
          texto: "O pedido pode ser feito pelo cônjuge ou companheiro, pelos parentes ou tutores, pelo representante da entidade onde a pessoa está abrigada ou pelo Ministério Público. Quem pede prova o vínculo com documentos junto do pedido.",
          tipoPrazo: "sem_prazo",
          documentos: ["Documento que prove o vínculo com a pessoa (o CPC não diz qual)"],
          fonte: CPCC("art. 747"),
        },
        {
          titulo: "O Ministério Público, só em doença mental grave",
          texto: "O Ministério Público só faz o pedido em caso de doença mental grave, e só se as pessoas da lista não existirem, não pedirem ou forem incapazes.",
          tipoPrazo: "sem_prazo",
          fonte: CPCC("art. 748"),
        },
        {
          titulo: "Não precisa ser todo mundo junto",
          texto: "O CPC lista quem pode pedir e não exige que todos os parentes peçam juntos nem que concordem. Durante o processo, o juiz pode ouvir parentes e pessoas próximas.",
          tipoPrazo: "sem_prazo",
          fonte: CPCC("arts. 747 e 751, § 4º"),
        },
      ],
    },
    {
      id: "passo-a-passo",
      curto: "Passo a passo",
      titulo: "Como é o pedido na Justiça",
      intro: "A curatela é decidida por um juiz, num processo que o CPC chama de interdição. As etapas abaixo estão nos arts. 749 a 755 do CPC.",
      passos: [
        {
          titulo: "Advogado ou Defensoria Pública",
          texto: "Na Justiça, a parte é representada por advogado. A Defensoria Pública orienta e defende de graça quem precisa. Quem não tem como pagar as custas e os honorários pode pedir a gratuidade da justiça, e a declaração da pessoa física se presume verdadeira.",
          tipoPrazo: "sem_prazo",
          onde: DEFENSORIA,
          fonte: CPCP("arts. 98, 99, § 3º, 103 e 185"),
        },
        {
          titulo: "O pedido: os fatos e desde quando",
          texto: "O pedido conta os fatos que mostram que a pessoa não consegue administrar os bens e, se for o caso, praticar atos da vida civil, e o momento em que isso apareceu.",
          tipoPrazo: "sem_prazo",
          fonte: CPCC("art. 749"),
        },
        {
          titulo: "O laudo médico",
          texto: "Quem pede junta um laudo médico. Se não conseguir, informa ao juiz que não foi possível.",
          tipoPrazo: "sem_prazo",
          documentos: ["Laudo médico, ou a explicação de por que não foi possível"],
          fonte: CPCC("art. 750"),
        },
        {
          titulo: "A entrevista com o juiz",
          texto: "A pessoa é chamada pra uma entrevista com o juiz, que pergunta sobre a vida, os negócios, os bens, as vontades, as preferências e os laços de família e de afeto dela. Se ela não pode se deslocar, o juiz a ouve onde ela estiver. Pode haver especialista junto e recursos de tecnologia que ajudem a pessoa a se expressar.",
          tipoPrazo: "sem_prazo",
          onde: JUIZ,
          fonte: CPCC("art. 751"),
        },
        {
          titulo: "15 dias úteis pra pessoa contestar",
          texto: "Depois da entrevista, a pessoa tem 15 dias pra contestar o pedido, e no processo esse prazo conta só dias úteis. Ela pode ter advogado; se não tiver, o juiz nomeia um curador especial. O Ministério Público acompanha o processo.",
          prazo: "15 dias úteis",
          tipoPrazo: "legal",
          fonte: { ...CPCC("art. 752"), nome: "CPC, art. 752 (texto atualizado da Câmara dos Deputados), e art. 219 (Planalto)" },
        },
        {
          titulo: "A perícia",
          texto: "Depois, o juiz manda fazer uma perícia sobre a capacidade da pessoa, que pode ser feita por uma equipe de várias áreas. O laudo indica, se for o caso, pra quais atos a curatela é necessária.",
          tipoPrazo: "sem_prazo",
          fonte: CPCC("art. 753"),
        },
        {
          titulo: "A sentença",
          texto: "Com o laudo e as outras provas, o juiz decide. Se decretar a curatela, nomeia o curador e fixa os limites dela, levando em conta as vontades e as preferências da pessoa. A sentença é inscrita no registro civil das pessoas naturais e publicada, com os atos que a pessoa pode praticar sozinha, quando a curatela não é total.",
          tipoPrazo: "sem_prazo",
          fonte: CPCC("arts. 754 e 755"),
        },
      ],
    },
    {
      id: "provisoria",
      curto: "Urgência",
      titulo: "Curatela provisória, em caso de urgência",
      passos: [
        {
          titulo: "Curador provisório pra atos determinados",
          texto: "Com urgência justificada, o juiz pode nomear um curador provisório pra atos determinados, antes da sentença. O Estatuto também prevê essa nomeação em casos de relevância e urgência, ouvido o Ministério Público.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CPCC("art. 749, parágrafo único"), nome: "CPC, art. 749, parágrafo único (texto atualizado da Câmara dos Deputados), e Lei 13.146/2015, art. 87" },
        },
      ],
    },
    {
      id: "curador",
      curto: "O curador",
      titulo: "Quem é o curador e o que ele faz",
      passos: [
        {
          titulo: "A ordem do Código Civil",
          texto: "O cônjuge ou companheiro, se não estiver separado, é o curador. Na falta dele, o pai ou a mãe; na falta destes, o descendente mais apto, e os mais próximos vêm antes. Sem nenhum deles, o juiz escolhe. O CPC manda dar a curatela a quem melhor atenda aos interesses da pessoa.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CC("art. 1.775"), nome: "Código Civil, art. 1.775, e CPC, art. 755, § 1º" },
        },
        {
          titulo: "Pode ser mais de um curador",
          texto: "Pra pessoa com deficiência, o juiz pode estabelecer curatela compartilhada entre mais de uma pessoa. Se a pessoa vive em instituição, o juiz dá preferência a quem tem vínculo de família, de afeto ou de comunidade com ela.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CC("art. 1.775-A"), nome: "Código Civil, art. 1.775-A, e Lei 13.146/2015, art. 85, § 3º" },
        },
        {
          titulo: "Compromisso em 5 dias",
          texto: "O curador nomeado é intimado a prestar compromisso em 5 dias, contados da nomeação. O compromisso é assinado em termo. Depois dele, o curador assume a administração dos bens.",
          prazo: "5 dias",
          tipoPrazo: "legal",
          onde: JUIZ,
          fonte: CPCC("art. 759"),
        },
        {
          titulo: "Recusar o encargo: também 5 dias",
          texto: "Quem nomeado não pode ser curador apresenta a escusa ao juiz em 5 dias, contados da intimação pra prestar compromisso ou, se já está no encargo, do dia em que surgiu o motivo. Passado o prazo, perde o direito de alegar.",
          prazo: "5 dias",
          tipoPrazo: "legal",
          onde: JUIZ,
          fonte: CPCC("art. 760"),
        },
        {
          titulo: "Apoio e convivência",
          texto: "O curador deve buscar tratamento e apoio pra que a pessoa conquiste autonomia. A lei também garante apoio pra preservar a convivência familiar e comunitária, evitando o recolhimento em instituição que afaste a pessoa desse convívio.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CPCC("art. 758"), nome: "CPC, art. 758 (texto atualizado da Câmara dos Deputados), e Código Civil, art. 1.777" },
        },
        {
          titulo: "Benefício do INSS",
          texto: "A lei da Previdência diz que o benefício de quem é civilmente incapaz é pago ao cônjuge, pai, mãe, tutor ou curador. E que, no pedido de benefício de pessoa com deficiência, o INSS não exige o termo de curatela, conforme regulamento.",
          tipoPrazo: "sem_prazo",
          fonte: L8213,
        },
      ],
    },
    {
      id: "contas",
      curto: "Contas e fim",
      titulo: "Prestação de contas, troca e fim da curatela",
      passos: [
        {
          titulo: "Contas ao juiz todo ano",
          texto: "Pelo Estatuto da Pessoa com Deficiência, o curador presta contas ao juiz todo ano, com o balanço do ano. O cônjuge casado em comunhão universal não é obrigado, salvo se o juiz mandar. Quando a curatela acaba, a prestação de contas é indispensável.",
          prazo: "todo ano",
          tipoPrazo: "legal",
          onde: JUIZ,
          fonte: { ...EPD("art. 84, § 4º"), nome: "Lei 13.146/2015, art. 84, § 4º; Código Civil, art. 1.783; CPC, art. 763, § 2º" },
        },
        {
          titulo: "Remoção e suspensão do curador",
          texto: "O Ministério Público, ou quem tenha interesse legítimo, pode pedir a remoção do curador nos casos da lei. Em caso de extrema gravidade, o juiz pode suspender o curador e nomear um substituto provisório.",
          tipoPrazo: "sem_prazo",
          fonte: CPCC("arts. 761 e 762"),
        },
        {
          titulo: "Levantamento: quando a causa acaba",
          texto: "A curatela é levantada quando acaba a causa que levou a ela. O pedido pode ser feito pela própria pessoa, pelo curador ou pelo Ministério Público. O juiz manda fazer exame e marca audiência. O levantamento pode ser parcial, se a pessoa mostra que consegue praticar alguns atos.",
          tipoPrazo: "sem_prazo",
          fonte: CPCC("art. 756"),
        },
      ],
    },
    {
      id: "apoio",
      curto: "Decisão apoiada",
      titulo: "Tomada de decisão apoiada: a outra opção",
      intro: "O Estatuto da Pessoa com Deficiência criou uma alternativa em que a própria pessoa escolhe quem vai apoiá-la, pra exercer a própria capacidade.",
      passos: [
        {
          titulo: "A pessoa escolhe 2 apoiadores",
          texto: "Na tomada de decisão apoiada, a pessoa com deficiência escolhe pelo menos 2 pessoas idôneas e de confiança, com quem tem vínculo, pra apoiá-la nas decisões da vida civil. Quem pede é a própria pessoa, indicando os apoiadores.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CC("art. 1.783-A, caput e § 2º"), nome: "Código Civil, art. 1.783-A, caput e § 2º, e Lei 13.146/2015, art. 84, § 2º" },
        },
        {
          titulo: "O termo e o juiz",
          texto: "A pessoa e os apoiadores apresentam um termo com os limites do apoio, os compromissos dos apoiadores e o prazo do acordo. Antes de decidir, o juiz, com equipe de várias áreas e depois de ouvir o Ministério Público, ouve pessoalmente a pessoa e os apoiadores.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Juiz, a pedido da própria pessoa" },
          fonte: CC("art. 1.783-A, §§ 1º e 3º"),
        },
        {
          titulo: "A decisão continua sendo dela",
          texto: "A decisão da pessoa apoiada vale perante terceiros, sem restrições, dentro dos limites do apoio. Quem negocia com ela pode pedir que os apoiadores assinem junto. Em negócio com risco ou prejuízo relevante, se a pessoa e um apoiador discordam, o juiz decide.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.783-A, §§ 4º a 6º"),
        },
        {
          titulo: "Dá pra encerrar o acordo",
          texto: "A pessoa pode pedir o fim do acordo a qualquer momento. O apoiador pode pedir pra sair, e o juiz decide. Apoiador negligente ou que faça pressão indevida pode ser denunciado ao Ministério Público ou ao juiz, e trocado.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.783-A, §§ 7º a 10"),
        },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o laudo, a sentença, o termo de compromisso e os outros documentos, e avisa o que vence, como a validade de um documento.",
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
