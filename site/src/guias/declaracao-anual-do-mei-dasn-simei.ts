// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia da declaração do MEI, então todo
// passo é inline. Os fatos seguem docs/pesquisa/guia-declaracao-anual-mei.md (consulta de 03/12/2026):
// LC 123/2006, arts. 18-A, 25-B, 36-A e 38, lida no texto vigente (cópia local de normas.leg.br e texto
// atualizado da Câmara, conferidos com o Planalto); página do serviço DASN-Simei no gov.br; notícia da
// Receita de 11/05/2026; Perguntas e Respostas MEI e Simei e Manual da DASN-Simei, da Receita.
// Conferência de 11/12/2026: a Resolução CGSN 140/2018 foi lida no texto compilado do sistema de normas da
// Receita (arts. 109, 117 e 118, com alterações até a CGSN 198/2026), e a LC 214/2025 no Planalto (arts. 517,
// 542 e 544, na redação da LC 227/2026). O prazo de maio, que a lei deixa pro CGSN, entra como "regulamento".
// Nenhum valor de imposto ou de multa é calculado. O teto do MEI fica no guia virei-autonomo-mei-e-carne-leao.
import type { GuiaSite } from "../data/tipos";
import { guiaDeclaracaoAnualMei as app } from "../../../app/src/data/guias/declaracaoAnualMei";

const D = "2026-12-03";
const C = "2026-12-11";
const N = "2026-12-31"; // virada do ano: art. 38 da LC 123 com a redação que vale a partir de 01/01/2027
const URL_CGSN = "https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=92278";
const CGSN = (art: string) => ({ nome: `Resolução CGSN 140/2018, ${art}`, url: URL_CGSN, consultadoEm: C, status: "lido" as const });
const URL_SERVICO = "https://www.gov.br/pt-br/servicos/declarar-receita-bruta-anual-para-o-mei";
const ONDE = { nome: "App MEI ou Portal do Simples Nacional", url: URL_SERVICO };

export const guia: GuiaSite = {
  slug: "declaracao-anual-do-mei-dasn-simei",
  ordem: 62,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Declaração anual do MEI (DASN-Simei): prazo, multa e quem entrega",
  tituloSeo: "Declaração anual do MEI (DASN-Simei): prazo e multa",
  descricao: "Todo MEI entrega até o último dia de maio, mesmo sem faturar. Atraso: 2% ao mês, até 20%, com mínimo de R$ 50. E o que muda ao fechar ou sair do MEI.",
  resumo: "A DASN-Simei é a declaração anual do MEI, com o faturamento do ano anterior. Todo MEI entrega até o último dia de maio, mesmo que não tenha faturado nada. Entregar depois gera multa de 2% ao mês sobre os tributos declarados, até 20%, com mínimo de R$ 50. Quem fecha o MEI ou sai dele tem prazos próprios. Aqui está cada regra, com a fonte.",
  publicadoEm: D,
  conferidoEm: N,
  desenho: "calendario",
  tema: "imposto",
  linha: {
    titulo: "Os prazos da declaração do MEI",
    resumo: "A entrega, a saída do MEI e a baixa",
    nota: "A declaração de todo ano tem data fixa. Os outros prazos contam do mês do fato: o faturamento que passou do teto, a mudança que tirou você do MEI ou a baixa do CNPJ. Por isso a gente não calcula datas.",
    marcos: [
      { quando: "Janeiro", titulo: "A declaração do ano anterior fica disponível", tipoPrazo: "sem_prazo", ancora: "prazo" },
      { quando: "Até 31 de maio", titulo: "Entregar a DASN-Simei com os dados do ano anterior", tipoPrazo: "regulamento", ancora: "prazo" },
      { quando: "Mês seguinte", titulo: "Saiu do MEI: comunicar até o último dia útil do mês seguinte ao fato", tipoPrazo: "legal", ancora: "desenquadramento" },
      { quando: "depende da baixa", titulo: "Fechou o MEI: entregar a declaração de extinção", tipoPrazo: "regulamento", ancora: "baixa" },
    ],
  },
  secoes: [
    {
      id: "quem-entrega",
      curto: "Quem entrega",
      resumo: "Todo MEI, mesmo sem faturamento",
      titulo: "Quem entrega e o que a declaração informa",
      intro: "A DASN-Simei é a declaração anual da empresa MEI à Receita Federal. É curta: o faturamento do ano e se houve empregado.",
      passos: [
        { de: "Todo MEI entrega uma declaração por ano" },
        { de: "Mesmo sem faturamento" },
        { de: "O que a declaração informa" },
        { de: "Não é a declaração de imposto de renda" },
      ],
    },
    {
      id: "prazo",
      curto: "Prazo",
      nome: "Até quando",
      resumo: "Último dia de maio",
      titulo: "Até quando entregar",
      intro: "A lei deixa o prazo pro Comitê Gestor do Simples Nacional. A regra dele, na Resolução CGSN 140/2018, é o último dia de maio.",
      passos: [
        { de: "Até o último dia de maio, com os dados do ano anterior", onde: ONDE, prazo: "até 31 de maio" },
        { de: "Fim de semana não muda o prazo" },
        { de: "Abre em janeiro do ano seguinte" },
        { de: "Onde entregar: App MEI ou Portal do Simples Nacional", onde: ONDE },
      ],
    },
    {
      id: "multa",
      curto: "Multa",
      nome: "Perdi o prazo",
      resumo: "A multa e a redução",
      titulo: "Multa por atraso",
      intro: "A multa está na lei do Simples Nacional. A gente não calcula o valor do seu caso.",
      passos: [
        { de: "2% por mês de atraso, até 20%, com mínimo de R$ 50" },
        { de: "Entregar antes da fiscalização reduz a multa à metade" },
        { de: "A multa sai na hora da entrega atrasada" },
        { de: "Pagar a multa no prazo dá outra redução", prazo: "até o vencimento" },
        { de: "Informação errada: a multa de R$ 100 sai da lei em 2027" },
        { de: "A multa por atraso continua a mesma em 2027", prazo: "1º/01/2027" },
      ],
    },
    {
      id: "desenquadramento",
      curto: "Saí do MEI",
      resumo: "Passou do teto ou mudou",
      titulo: "Saiu do MEI: passou do teto ou mudou a empresa",
      intro: "Sair do MEI sem fechar o CNPJ é o desenquadramento. A empresa continua, mas passa a pagar pela regra geral do Simples Nacional.",
      passos: [
        { de: "Passou do teto: comunicar até o último dia útil do mês seguinte", onde: { nome: "Portal do Simples Nacional, comunicação de desenquadramento do Simei" }, prazo: "último dia útil do mês seguinte" },
        { de: "Outros motivos: mesmo prazo", prazo: "último dia útil do mês seguinte" },
        { de: "Sem comunicar: desenquadramento de ofício e multa de R$ 50" },
        { de: "A declaração dos meses como MEI vai até 31 de maio do ano seguinte", prazo: "até 31 de maio" },
        { de: "12 meses sem pagar nem declarar: o CNPJ pode ser cancelado", prazo: "12 meses" },
      ],
    },
    {
      id: "baixa",
      curto: "Fechei o MEI",
      resumo: "A declaração de extinção",
      titulo: "Fechou o MEI: a declaração de extinção",
      passos: [
        { de: "Declaração de extinção: até junho ou até o mês seguinte", onde: ONDE, prazo: "junho ou o mês seguinte" },
        { de: "Fechar não apaga o que ficou devendo" },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter à mão pra declarar",
    itens: [
      "CNPJ do MEI",
      "Total faturado no ano anterior",
      "Relatório mensal das receitas brutas, que o MEI guarda",
      "Notas fiscais emitidas e recebidas no ano",
      "Dados do empregado, se contratou alguém",
      "Comprovantes dos DAS pagos",
    ],
  },
  cuidados: [
    { titulo: "Sem faturamento também entrega", texto: "Segundo a Receita, a declaração vale pra todo MEI do ano, mesmo quem não faturou nada ou ficou parado." },
    { titulo: "Multa mesmo com o DAS em dia", texto: "A multa por atraso incide sobre os tributos declarados mesmo que todos tenham sido pagos. Ter o DAS em dia não dispensa a declaração." },
    { titulo: "Fim de semana não empurra o prazo", texto: "Segundo a Receita, se o último dia de maio cai num fim de semana ou feriado, o prazo acaba nesse dia mesmo." },
    { titulo: "Não confunda com o imposto de renda", texto: "A DASN-Simei é da empresa. A [declaração de imposto de renda](/guias/imposto-de-renda-quem-precisa-declarar) da pessoa física é outra, e ser MEI não obriga nem dispensa de entregá-la." },
    { titulo: "Passou do teto, avise", texto: "Se faturou acima do [teto do MEI](/guias/virei-autonomo-mei-e-carne-leao), comunique o desenquadramento até o último dia útil do mês seguinte, além de entregar a declaração de maio." },
  ],
  faq: [
    { p: "Qual o prazo da declaração anual do MEI?", r: "Até o último dia de maio de cada ano, com o faturamento do ano anterior. A de 2025 foi até 31/05/2026; pela mesma regra, a de 2026 vai até 31/05/2027. Segundo a Receita, se o dia cai num fim de semana, o prazo não muda." },
    { p: "MEI sem faturamento precisa fazer a declaração anual?", r: "Precisa. Segundo a Receita, entregam todos os que foram MEI em algum período do ano, mesmo sem faturamento. Ficar parado também não dispensa." },
    { p: "Quanto é a multa da declaração do MEI atrasada?", r: "2% por mês ou fração de atraso sobre os tributos informados na declaração, até 20%, com mínimo de R$ 50. Cai à metade quando a entrega é feita antes de qualquer procedimento da fiscalização, sem ficar abaixo do mínimo. A gente não calcula o valor." },
    { p: "Perdi o prazo da DASN-Simei: ainda dá pra entregar?", r: "Dá. Segundo a Receita, a multa é gerada na hora em que a declaração atrasada é transmitida. Pela lei, ela cai à metade quando a entrega vem antes de qualquer procedimento da fiscalização." },
    { p: "O que acontece se o MEI não entregar a declaração?", r: "A Receita pode intimar a entregar, e a multa corre até a entrega. A lei também permite cancelar a inscrição do MEI depois de 12 meses seguidos sem pagamento ou declarações." },
    { p: "Fechei o MEI: ainda preciso declarar?", r: "Precisa. Na baixa entra a declaração de extinção: até o último dia de junho, se a baixa foi entre janeiro e abril, ou até o último dia do mês seguinte à baixa, nos outros casos. A regra é da Resolução CGSN 140/2018, art. 109, § 1º. A página do gov.br que fala em 3 meses está desatualizada." },
    { p: "Passei do limite do MEI: como fica a declaração?", r: "Você comunica o desenquadramento até o último dia útil do mês seguinte ao do excesso e entrega a DASN-Simei dos meses em que foi MEI até o último dia de maio do ano seguinte. Se passou até 20% do teto, a diferença do imposto é paga junto com a guia de janeiro." },
  ],
  ajuda: "Dúvidas sobre a declaração, a multa ou a saída do MEI vão pra Receita Federal, pelo Portal do Simples Nacional. Quando houve faturamento acima do teto, saída do MEI ou débito em aberto, um contador pode olhar o seu caso. Este guia organiza as regras e aponta a fonte. Ele não substitui quem vai cuidar da sua situação.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o certificado do MEI, os comprovantes do DAS e o recibo da declaração. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se a multa de R$ 100 por grupo de 10 informações erradas continua sendo aplicada em 2027, quando sai da lei mas segue escrita na Resolução CGSN 140/2018: a Receita ainda não disse.",
    "Se o CNPJ fica inapto por falta da declaração: não lemos a norma da Receita sobre inaptidão.",
    "O imposto sobre o faturamento acima do teto e o valor da multa de cada caso: a gente não calcula.",
  ],
  relacionados: ["mei-e-simples-nacional-2027-o-que-muda", "virei-autonomo-mei-e-carne-leao", "imposto-de-renda-quem-precisa-declarar", "como-registrar-marca-no-inpi", "juizado-especial-pequenas-causas"],
};
