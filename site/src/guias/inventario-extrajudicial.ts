// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/pensaoMorteInventario.ts
// (só inventário e ITCMD, reconferido na fonte em 18/11/2026). Os inline seguem a seção de
// inventário e ITCMD de docs/pesquisa/guia-pensao-morte-inventario.md.
// Aprofunda o guia geral o-que-fazer-quando-alguem-morre sem contradizer: o CPC, art. 611,
// manda terminar "nos 12 meses subsequentes", e o percentual do teto do ITCMD não é citado
// porque ainda não foi lido na letra da resolução do Senado.
// Tema de luto: texto sóbrio, sem frase de efeito, sem pressa forçada.
import type { GuiaSite } from "../data/tipos";
import { guiaPensaoMorteInventario as app } from "../../../app/src/data/guias/pensaoMorteInventario";

const CPC610 = { nome: "CPC (Lei 13.105/2015), art. 610", url: "http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm", consultadoEm: "2026-11-18", status: "lido" as const };
const L6015 = { nome: "Lei 6.015/1973, art. 78", url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm", consultadoEm: "2026-11-18", status: "lido" as const };
const EC132 = { nome: "Constituição, art. 155, § 1º, VI (redação da EC 132/2023)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm", consultadoEm: "2026-11-18", status: "lido" as const };
const E_NOTARIADO = { nome: "e-Notariado (inventário em cartório)", url: "https://www.notariado.org.br/e-notariado/" };

export const guia: GuiaSite = {
  slug: "inventario-extrajudicial",
  ordem: 2,
  categoria: "perda-e-luto",
  app,
  pergunta: "Inventário extrajudicial: documentos e passo a passo",
  tituloSeo: "Inventário extrajudicial: documentos e passo a passo",
  descricao: "Em cartório, quando a família concorda e tem advogado. Abre em 2 meses do óbito e termina em 12. Ponha a data do óbito e veja cada prazo e o ITCMD.",
  resumo: "O inventário em cartório é o caminho mais rápido quando a família está de acordo. Aqui estão as condições da lei, o que levar, os prazos e o imposto, em ordem.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "balanca",
  tema: "luto",
  pressa: [
    { ancora: "quem-pode", titulo: "Dá pra fazer em cartório?", sub: "as condições da lei" },
    { ancora: "documentos", titulo: "Lista de documentos", sub: "pra marcar e imprimir" },
    { ancora: "prazos", titulo: "Prazos", sub: "2 meses pra abrir" },
    { ancora: "itcmd", titulo: "Imposto da herança", sub: "o ITCMD é do estado" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir do dia do óbito",
    rotuloData: "Qual foi o dia do óbito?",
    nota: "Coloque a data e a gente mostra o dia de cada prazo que conta do óbito. Nada sai do seu aparelho.",
    marcos: [
      { quando: "24 horas", dias: 1, titulo: "Registrar o óbito e tirar a certidão", tipoPrazo: "legal", ancora: "passo-a-passo" },
      { quando: "2 meses", meses: 2, titulo: "Abrir o inventário", tipoPrazo: "legal", ancora: "prazos" },
      { quando: "12 meses", titulo: "Terminar o inventário, nos 12 meses seguintes à abertura", tipoPrazo: "legal", ancora: "prazos" },
    ],
  },
  secoes: [
    {
      id: "quem-pode",
      curto: "Quem pode",
      titulo: "Quem pode fazer o inventário em cartório",
      intro: "Inventário extrajudicial é o feito em cartório, sem processo na Justiça. O CPC dá a regra, e desde 2024 o CNJ abriu exceções pra herdeiro menor e testamento.",
      passos: [
        { de: "Inventário em cartório: a regra do CPC", titulo: "A regra: todos capazes e de acordo", texto: "Pelo CPC, todos os herdeiros precisam ser capazes e estar de acordo com a partilha. A lei manda testamento e herdeiro incapaz pra Justiça, mas o CNJ abriu exceções pros dois casos, no passo seguinte." },
        { de: "Exceções do CNJ: herdeiro menor e testamento", titulo: "Herdeiro menor ou testamento: as exceções do CNJ" },
        {
          titulo: "Advogado ou defensor público é obrigatório",
          texto: "O tabelião só faz a escritura se todos estiverem acompanhados de advogado ou de defensor público. Pode ser um advogado comum a todos os herdeiros, ou um pra cada.",
          tipoPrazo: "legal",
          fonte: { ...CPC610, nome: "CPC (Lei 13.105/2015), art. 610, § 2º" },
        },
      ],
    },
    {
      id: "passo-a-passo",
      curto: "Passo a passo",
      titulo: "Passo a passo",
      passos: [
        {
          titulo: "Ter a certidão de óbito",
          texto: "É o primeiro documento que o cartório pede. O registro do óbito é feito em até 24 horas. Se não der, pela distância ou outro motivo forte, é feito depois, com a maior urgência.",
          prazo: "24 horas",
          tipoPrazo: "legal",
          onde: { nome: "Cartório de Registro Civil do lugar onde a pessoa faleceu" },
          fonte: L6015,
        },
        {
          titulo: "Reunir os documentos",
          texto: "A lista completa está mais abaixo. É a lista de costume dos cartórios: cada tabelionato pode pedir um papel a mais ou a menos, então confirme com o que for fazer a escritura.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Orientação de cartórios e escritórios, citada por terceiros", consultadoEm: "2026-10-05", status: "orientacao" },
        },
        {
          titulo: "Fazer a escritura no tabelionato de notas",
          texto: "Com todos de acordo, o inventário e a partilha são feitos por escritura pública, num tabelionato de notas. Não há processo judicial.",
          tipoPrazo: "sem_prazo",
          onde: E_NOTARIADO,
          fonte: { ...CPC610, nome: "CPC (Lei 13.105/2015), art. 610, § 1º" },
        },
        {
          titulo: "Quanto tempo costuma levar",
          texto: "Resumos de cartórios e escritórios falam em 30 a 90 dias no cartório. É estimativa de prática, não prazo da lei.",
          tipoPrazo: "pratica",
          fonte: { nome: "Estimativa citada por cartórios e escritórios", consultadoEm: "2026-10-05", status: "orientacao" },
        },
      ],
    },
    {
      id: "prazos",
      curto: "Prazos",
      titulo: "Os prazos do inventário",
      intro: "Os prazos estão no Código de Processo Civil, no capítulo do inventário. O artigo não diz se valem do mesmo jeito no cartório, e isso a gente não conferiu à parte.",
      passos: [
        { de: "Abrir o inventário", titulo: "Abrir em até 2 meses", prazo: "até 2 meses", texto: "O inventário precisa ser aberto em até 2 meses contados do óbito. O juiz pode prorrogar, por conta própria ou a pedido." },
        { de: "Concluir o inventário", titulo: "Terminar nos 12 meses seguintes", prazo: "12 meses", texto: "Depois de aberto, o inventário deve terminar nos 12 meses subsequentes. O juiz também pode prorrogar esse prazo." },
      ],
    },
    {
      id: "itcmd",
      curto: "ITCMD",
      titulo: "O imposto da herança: ITCMD",
      intro: "Na herança há um imposto, e ele é estadual.",
      passos: [
        { de: "ITCMD: imposto estadual, sem valor calculado aqui", titulo: "Cada estado tem sua regra", onde: { nome: "Secretaria da Fazenda do estado onde está o imóvel" }, texto: "O ITCMD é cobrado pelo estado, e cada um tem sua alíquota e seu prazo, até um teto nacional fixado pelo Senado. Atrasar o inventário pode gerar multa sobre esse imposto. A gente não calcula valor." },
        { de: "Cartório não exige o ITCMD pago antes da escritura", titulo: "Não precisa pagar o ITCMD antes da escritura" },
        {
          titulo: "O imposto tem que ser progressivo",
          texto: "Desde a Emenda Constitucional 132, de 2023, a Constituição manda que o ITCMD seja progressivo conforme o valor do quinhão, do legado ou da doação: quanto maior a parte, maior a alíquota.",
          tipoPrazo: "sem_prazo",
          fonte: EC132,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que o cartório costuma pedir",
    itens: [
      "Certidão de óbito",
      "Certidão de casamento ou prova da união estável de quem faleceu",
      "RG e CPF de todos os herdeiros",
      "Matrícula atualizada dos imóveis",
      "Documentos de carro, contas e investimentos",
      "Última declaração de Imposto de Renda de quem faleceu",
      "Comprovante de pagamento do ITCMD, se já foi pago",
    ],
  },
  cuidados: [
    { titulo: "Testamento começa na Justiça", texto: "Mesmo pra fazer a partilha em cartório, o [testamento](/guias/como-fazer-testamento) precisa antes ser aberto na Justiça e o juiz precisa autorizar, com sentença definitiva. Testamento que reconhece filho leva tudo pra Justiça." },
    { titulo: "Mesmo no cartório, precisa de advogado", texto: "O tabelião não lavra a escritura sem advogado ou defensor público acompanhando as partes." },
    { titulo: "Herdeiro menor tem regra própria", texto: "Com herdeiro menor ou incapaz, o cartório só faz se a parte dele for paga em fração de cada bem e o Ministério Público concordar. Os bens dele não podem ser vendidos nesse ato." },
    { titulo: "Imposto de herança não é igual em todo lugar", texto: "Alíquota, prazo e multa do ITCMD mudam de estado pra estado. Desconfie de quem fala um valor sem saber onde estão os bens." },
  ],
  faq: [
    { p: "Quais documentos para inventário extrajudicial?", r: "Os de costume são certidão de óbito, certidão de casamento ou prova da [união estável](/guias/uniao-estavel-como-fazer), RG e CPF dos herdeiros, matrícula dos imóveis, documentos dos outros bens e última declaração de IR de quem faleceu. Desde 2026 o comprovante do ITCMD não é mais exigido antes da escritura. Confirme a lista com o tabelionato." },
    { p: "Inventário extrajudicial precisa de advogado?", r: "Precisa. A lei exige advogado ou defensor público. Pode ser um advogado comum a todos os herdeiros, ou um pra cada." },
    { p: "Quanto custa um inventário extrajudicial?", r: "Não conferimos custos de cartório nem de advogado. O imposto, o ITCMD, depende do estado, e a gente não calcula valor." },
    { p: "Quanto tempo demora um inventário extrajudicial?", r: "Resumos de cartórios falam em 30 a 90 dias. É estimativa de prática, não prazo da lei." },
    { p: "Qual o prazo para fazer o inventário?", r: "Abrir em até 2 meses do óbito e terminar nos 12 meses subsequentes, pelo art. 611 do CPC. O juiz pode prorrogar os dois." },
    { p: "Dá pra fazer inventário em cartório com testamento?", r: "Desde 2024, dá, com condições: o testamento precisa ser aberto na Justiça, o juiz autoriza com sentença definitiva, e todos os herdeiros precisam ser capazes, concordar e ter advogado. Se o testamento reconhece filho, fica na Justiça." },
    { p: "Herdeiro menor de idade pode fazer inventário em cartório?", r: "Desde 2024, pode, se a parte do menor for paga em fração de cada bem e o Ministério Público concordar. Sem isso, vai pra Justiça." },
    { p: "O que não entra no inventário?", r: "[FGTS](/guias/fgts-quando-posso-sacar), PIS-PASEP, valores que o empregador ainda devia e restituição de imposto de renda são pagos aos dependentes habilitados na Previdência Social ou, na falta deles, aos herdeiros indicados em alvará do juiz, sem inventário. Se não houver outros bens pra inventariar, vale o mesmo pra saldos de banco, poupança e fundos de investimento até o limite da Lei 6.858. E o capital do seguro de vida pago por morte não é considerado herança, pela lei de seguros de 2024." },
    { p: "Dá pra abrir o inventário depois dos 2 meses?", r: "O CPC manda abrir o inventário em até 2 meses do óbito e deixa o juiz prorrogar esse prazo, e o artigo não fala em perda do direito. O que a jurisprudência admite é a multa: pela Súmula 542, o STF entende que não é inconstitucional a multa do estado pelo atraso em começar ou terminar o inventário. Se existe multa e de quanto é, depende da lei de cada estado." },
    { p: "Bens em estados diferentes: qual estado cobra o ITCMD?", r: "Depende do tipo de bem. O ITCMD de imóvel é do estado onde o imóvel fica. O de bens móveis, títulos e créditos é do estado onde a pessoa que morreu tinha domicílio, regra da Emenda Constitucional 132, de 20/12/2023, que vale pras mortes a partir da publicação dela." },
  ],
  ajuda: "Procure a Defensoria Pública se a família não tem como pagar advogado. Um advogado ou defensor é obrigatório no inventário em cartório, e é ele quem vai cuidar do caso, sobretudo se houver briga entre herdeiros, dívida maior que os bens ou dúvida sobre testamento. Pra dúvida sobre o imposto, a Secretaria da Fazenda do estado. Este guia organiza os passos e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, você marca a data do óbito e o app cria as pendências com vencimento dos prazos do inventário, como abrir em 2 meses. Os documentos ficam guardados no seu celular, sem conta e sem nuvem.",
  naoVerificado: [
    "Se o prazo do art. 611 do CPC vale do mesmo jeito pro inventário em cartório: é a referência que os tabelionatos usam, mas não está escrito no artigo.",
    "Custo de cartório e honorários de advogado.",
    "Inventário negativo, quando a pessoa não deixou bens: não pesquisamos.",
    "A lista de documentos de cada estado, inclusive São Paulo: é a lista de costume, não conferimos norma estadual.",
    "O percentual do teto do ITCMD na letra da Resolução do Senado 9/1992.",
    "Prazo e multa do ITCMD em cada estado.",
    "O efeito da Lei Complementar 227/2026 sobre o ITCMD estado por estado.",
  ],
  relacionados: ["o-que-fazer-quando-alguem-morre"],
};
