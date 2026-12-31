// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/auxilioIncapacidade.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-auxilio-incapacidade.md (normas lidas na fonte
// oficial em 29/11/2026: Lei 8.213/1991 e Decreto 3.048/1999 no Planalto; páginas do INSS e do gov.br
// sobre o auxílio, a prorrogação e o recurso ordinário).
// O valor do benefício não é calculado aqui, de propósito. As portarias do Atestmed de 2026 não foram lidas
// no Diário Oficial: o guia usa a lei e a página do INSS, e o resto ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaAuxilioIncapacidade as app } from "../../../app/src/data/guias/auxilioIncapacidade";

const D = "2026-11-29";
const INSS = { nome: "INSS, página do auxílio por incapacidade temporária", url: "https://www.gov.br/inss/pt-br/direitos-e-deveres/beneficios-por-incapacidade/auxilio-por-incapacidade-temporaria", consultadoEm: D, status: "lido" as const };
const PRORROGACAO = { nome: "gov.br, pedido de prorrogação do auxílio", url: "https://www.gov.br/pt-br/servicos/solicitar-pericia-de-prorrogacao-e-transformacao-de-especie", consultadoEm: D, status: "lido" as const };
const RECURSO = { nome: "gov.br, Apresentar Recurso Ordinário (Inicial)", url: "https://www.gov.br/pt-br/servicos/apresentar-recurso-ordinario-inicial", consultadoEm: D, status: "lido" as const };
const MEU_INSS = { nome: "Meu INSS (site ou aplicativo) ou telefone 135", url: "https://meu.inss.gov.br" };

export const guia: GuiaSite = {
  slug: "auxilio-por-incapacidade-pericia-inss",
  ordem: 25,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Auxílio-doença: quem tem direito e como funciona a perícia do INSS",
  tituloSeo: "Auxílio-doença: quem tem direito, perícia e Atestmed",
  descricao: "A empresa paga os 15 primeiros dias, e a carência é de 12 contribuições. Ponha o primeiro dia de afastamento e veja cada prazo, do Atestmed ao recurso.",
  resumo: "O auxílio por incapacidade temporária, o antigo auxílio-doença, é pago pelo INSS a quem fica mais de 15 dias seguidos sem poder trabalhar. O pedido é feito no Meu INSS, e a incapacidade é avaliada pelo atestado, no Atestmed, ou numa perícia.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "calendario",
  tema: "inss",
  linha: {
    titulo: "A linha do tempo, a partir do primeiro dia de afastamento",
    resumo: "A partir do primeiro dia de afastamento",
    rotuloData: "Qual foi o primeiro dia de afastamento?",
    nota: "Coloque a data e a gente mostra o 16º dia. A prorrogação conta do fim do benefício, e o recurso conta do dia em que você soube da decisão. Nada sai do seu aparelho.",
    marcos: [
      { quando: "1º ao 15º dia", titulo: "Empregado: a empresa paga o salário", tipoPrazo: "legal", ancora: "quem-paga" },
      { quando: "16º dia", dias: 15, titulo: "Empregado: o INSS passa a pagar", tipoPrazo: "legal", ancora: "quem-paga" },
      { quando: "30 dias", titulo: "Pedido depois disso é pago só a partir do pedido", tipoPrazo: "legal", ancora: "pedir" },
      { quando: "últimos 15 dias", titulo: "Pedir prorrogação antes do fim do benefício", tipoPrazo: "regulamento", ancora: "prorrogar" },
      { quando: "30 dias da decisão", titulo: "Recorrer, se o pedido foi negado", tipoPrazo: "regulamento", ancora: "negado" },
    ],
  },
  secoes: [
    {
      id: "direito",
      curto: "Quem tem direito",
      nome: "Tenho direito?",
      resumo: "Carência e os 15 dias",
      titulo: "Quem tem direito",
      intro: "O benefício é do INSS, pra quem contribui. A lei olha três coisas: se a incapacidade passa de 15 dias, se você é segurado e se cumpriu a carência, quando ela é exigida.",
      passos: [
        { de: "Ficar mais de 15 dias sem poder trabalhar" },
        { de: "Ser segurado do INSS" },
        { de: "Carência: 12 contribuições" },
        { de: "Quando não precisa de carência", onde: { nome: "INSS, página do auxílio (lista de doenças)", url: INSS.url } },
      ],
    },
    {
      id: "quem-paga",
      curto: "15 primeiros dias",
      nome: "Os primeiros 15 dias",
      resumo: "Quem paga, a empresa ou o INSS",
      titulo: "Quem paga os primeiros 15 dias",
      intro: "Pra quem é empregado, o começo do afastamento fica com a empresa. O INSS entra a partir do 16º dia.",
      passos: [
        { de: "Empregado: a empresa paga os 15 primeiros dias", prazo: "15 dias" },
        { de: "Do 16º dia em diante, paga o INSS", prazo: "16º dia" },
        { de: "Afastou de novo pela mesma doença", prazo: "60 dias" },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      nome: "Quero pedir agora",
      resumo: "Meu INSS e o atestado",
      titulo: "Como pedir e como é a avaliação",
      intro: "O pedido é feito pela internet. O INSS pode decidir olhando o atestado, sem perícia presencial: é o Atestmed. A perícia presencial fica pra algumas situações previstas em lei.",
      passos: [
        { de: "Pedir pelo Meu INSS", onde: MEU_INSS },
        { de: "Pedir antes de completar 30 dias de afastamento", onde: MEU_INSS, prazo: "30 dias" },
        { de: "O que o atestado precisa ter" },
        { de: "Atestmed: até quantos dias" },
        { de: "Quando há perícia presencial" },
      ],
    },
    {
      id: "prorrogar",
      curto: "Prorrogação",
      nome: "Vai acabar e não melhorei",
      resumo: "A prorrogação",
      titulo: "Quando o benefício vai acabar",
      intro: "O benefício tem data pra acabar. Se você ainda não pode trabalhar, o pedido de prorrogação é feito antes do fim.",
      passos: [
        { de: "O benefício já vem com data de fim", prazo: "120 dias" },
        { de: "Pedir prorrogação nos últimos 15 dias", onde: { nome: "gov.br, pedido de prorrogação", url: PRORROGACAO.url }, prazo: "últimos 15 dias" },
        { de: "O INSS pode chamar pra nova avaliação" },
        { de: "Sem recuperação pra atividade de sempre" },
      ],
    },
    {
      id: "negado",
      curto: "Foi negado",
      resumo: "Recurso em 30 dias",
      titulo: "Se o pedido foi negado",
      intro: "Dá pra contestar a decisão no próprio INSS, sem ir à Justiça. O prazo é curto.",
      passos: [
        { de: "Recorrer em até 30 dias", onde: { nome: "Meu INSS, \"Recurso ordinário\", ou telefone 135", url: RECURSO.url }, prazo: "30 dias" },
        { de: "Benefício cortado depois de reavaliação", prazo: "30 dias" },
      ],
    },
  ],
  checklist: {
    titulo: "O que separar",
    itens: [
      "Documento de identificação com foto (RG, CIN, CNH ou CTPS)",
      "CPF e senha do gov.br (nível bronze, prata ou ouro)",
      "Atestado, laudo ou relatório médico com sua identificação, CID ou descrição da doença, data, tempo de afastamento e assinatura com registro do profissional",
      "Comunicação da concessão, com a data de fim do benefício",
      "Resultado do pedido, se for recorrer",
      "Procuração ou termo de tutela, curatela ou guarda, se outra pessoa pedir por você",
    ],
  },
  cuidados: [
    { titulo: "Passou de 30 dias de afastamento", texto: "Pedir depois de 30 dias de afastamento não tira o direito, mas o benefício passa a contar só do dia do pedido." },
    { titulo: "Atestado sem um dos itens", texto: "O INSS lista o que o atestado precisa ter pro Atestmed. Confira antes de enviar: identificação, CID ou descrição da doença, data, tempo de repouso e assinatura com registro do profissional." },
    { titulo: "Prorrogação tem janela", texto: "A prorrogação é pedida nos últimos 15 dias antes do fim. Anote a data de fim que vem na comunicação do INSS." },
    { titulo: "Doença que já existia", texto: "Se a doença ou a lesão já existia quando você começou a contribuir, o benefício não é devido, a não ser que a incapacidade venha da piora dela." },
  ],
  faq: [
    { p: "Perícia do INSS: o que levar?", r: "A página do serviço pede documento de identificação (RG, CIN, CNH ou CTPS), CPF e laudo, relatório ou atestado legível e sem rasuras. Não achamos uma lista oficial só pro dia da perícia." },
    { p: "Auxílio-doença: quem tem direito?", r: "Quem é segurado do INSS e fica mais de 15 dias seguidos sem poder trabalhar, com carência de 12 contribuições. A carência não é exigida em acidente, em doença do trabalho e nas doenças da lista oficial." },
    { p: "Atestmed: como funciona?", r: "É o pedido do auxílio pela análise do atestado, sem perícia presencial. Você pede no Meu INSS e envia o atestado com identificação, CID ou descrição da doença, data, tempo de afastamento e assinatura com registro do profissional. Em novembro de 2026, a página do INSS informa que, por esse caminho, o benefício dura até 90 dias." },
    { p: "Auxílio-doença negado: o que fazer?", r: "Dá pra recorrer em até 30 dias contados do dia em que você soube da decisão, pelo Meu INSS, na opção \"Recurso ordinário\", ou pelo 135. O recurso vai pra Junta de Recursos do Conselho de Recursos da Previdência Social." },
    { p: "Como pedir a prorrogação do auxílio-doença?", r: "Pelo Meu INSS, em \"Benefício por Incapacidade\", ou pelo 135, nos últimos 15 dias antes do fim do benefício. Durante a análise, você pode ser chamado pra perícia." },
    { p: "Quem paga os primeiros 15 dias de afastamento?", r: "Pro empregado, a empresa, com o salário integral. O INSS paga a partir do 16º dia. Pros demais segurados, o INSS paga desde o início da incapacidade, se o afastamento passar de 15 dias." },
    { p: "Quem recebe auxílio-doença tem direito a 13º?", r: "Tem. A Lei 8.213 garante o abono anual, o 13º do INSS, a quem recebeu auxílio-doença durante o ano. Ele segue a regra da gratificação de Natal, tendo como base o valor do benefício de dezembro." },
    { p: "Quem recebe auxílio-doença pode trabalhar?", r: "A lei diz que quem passa a exercer, durante o auxílio, uma atividade que garanta o próprio sustento pode ter o benefício cancelado a partir da volta ao trabalho. Se a atividade for diferente da que gerou o benefício, o INSS verifica a incapacidade pra cada uma das atividades." },
    { p: "Auxílio-doença acidentário dá estabilidade no emprego?", r: "Dá. Quem sofreu acidente do trabalho tem o contrato garantido na empresa por pelo menos 12 meses depois que acaba o auxílio-doença acidentário, mesmo sem receber auxílio-acidente. Durante a licença por acidente do trabalho, a empresa também continua obrigada a depositar o [FGTS](/guias/fgts-quando-posso-sacar)." },
    { p: "MEI tem direito a auxílio-doença?", r: "Tem. O [MEI](/guias/virei-autonomo-mei-e-carne-leao) que recolhe em valor fixo mensal é segurado obrigatório do INSS, como contribuinte individual, e segue as mesmas regras: carência de 12 contribuições, com as exceções da lei, e benefício desde o início da incapacidade, se o afastamento passar de 15 dias. O pedido é feito pelo Meu INSS, como pros outros segurados." },
    { p: "Auxílio-doença conta como tempo de contribuição?", r: "Conta o tempo intercalado em que a pessoa recebeu o auxílio, como manda a Lei 8.213. O regulamento do INSS exclui esse tempo da carência, mas o STF entende que ele vale também pra carência, desde que intercalado com atividade laborativa (Tema 1125, de 2021)." },
  ],
  ajuda: "Procure o telefone 135 ou uma agência do INSS se o pedido travar por dado errado ou por falta de documento. Procure a Defensoria Pública se não tem como pagar advogado, e um advogado se o recurso foi negado, se a empresa não pagou os 15 primeiros dias ou se a doença tem ligação com o trabalho. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, os atestados, os laudos e a comunicação do INSS. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O texto das portarias do Atestmed de 2026 (Portarias Conjuntas MPS/INSS 13, 14, 43 e 54). Usamos a lei e a página do INSS; a ampliação pra 90 dias e o pedido de reanálise depois de uma negativa só conferimos por notícia e por terceiros.",
    "Se o limite de 90 dias do Atestmed é somado entre pedidos diferentes e até quando a ampliação vale.",
    "Se o empregado doméstico segue a regra dos 15 primeiros dias pagos pelo empregador.",
    "Uma lista oficial do que levar no dia da perícia presencial.",
    "O que acontece com quem falta à perícia marcada no primeiro pedido.",
    "O valor do benefício: a regra está na lei, mas o guia não calcula valor.",
  ],
  relacionados: ["como-dar-entrada-na-aposentadoria", "seguro-desemprego-quem-tem-direito", "bpc-loas-quem-tem-direito", "rescisao-o-que-receber-e-prazo"],
};
