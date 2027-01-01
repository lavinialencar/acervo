// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de férias, então todo passo é inline.
// Os fatos vêm de docs/pesquisa/guia-ferias-clt.md (consulta de 29/11/2026): CLT, arts. 129 a 149, no Planalto,
// com o texto completo conferido no texto atualizado da Câmara dos Deputados (arts. 58-A, 142 e 153 só na
// Câmara); Constituição, art. 7º, Emenda Constitucional 141/2026, Leis 13.467/2017, 15.371/2026, 14.457/2022 e
// 4.749/1965 e LC 150/2015 no Planalto; perguntas frequentes do Ministério do Trabalho no gov.br; Livro de
// Súmulas do TST. Súmula e decisão de tribunal entram como entendimento do tribunal, nunca como prazo da lei.
// Nenhum valor de férias, terço ou abono é calculado aqui, e o guia não conta os dias de férias de ninguém.
// Em 31/12/2026 a Lei 15.371/2026 foi relida inteira: no parto antecipado, os 30 dias de antecedência caem.
import type { GuiaSite } from "../data/tipos";
import { guiaFerias as app } from "../../../app/src/data/guias/ferias";

const D = "2026-11-29";
const PLANALTO_CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm";
const TST = "https://www.tst.jus.br/documents/d/guest/livrointernet-12-pdf";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CLT = (art: string) => P(`CLT, ${art}`, PLANALTO_CLT);
const RH = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "ferias-clt-regras-e-prazos",
  ordem: 55,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Férias CLT: regras, prazos e como dividir",
  tituloSeo: "Férias CLT: regras, prazo de pagamento e divisão",
  descricao: "Férias depois de 12 meses, pagas até 2 dias antes, com 1/3 a mais, e divididas em até 3 períodos. Ponha o início do período e veja até quando a empresa dá.",
  resumo: "Pela CLT, a cada 12 meses de contrato você ganha direito a férias, que a empresa tem de dar nos 12 meses seguintes. São até 30 dias corridos, conforme as faltas, avisados 30 dias antes e pagos até 2 dias antes, com um terço a mais pela Constituição. Com a sua concordância, dá pra dividir em até 3 períodos. A gente mostra a regra e não calcula valor.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "calendario",
  tema: "emprego",
  linha: {
    titulo: "Contado do começo do período aquisitivo",
    resumo: "A partir do começo do período aquisitivo",
    rotuloData: "Quando começou o seu período aquisitivo?",
    nota: "No primeiro ano, o período aquisitivo começa na admissão; depois, um começa quando o outro termina. Afastamentos longos podem fazer a contagem recomeçar (CLT, art. 133). O pedido do abono conta do fim do período aquisitivo, e o aviso e o pagamento contam do dia em que as férias começam: por isso aparecem sem data. Nada sai do seu aparelho.",
    marcos: [
      { quando: "15 dias antes", titulo: "Último dia pra pedir o abono (vender 1/3), antes de fechar os 12 meses", tipoPrazo: "legal", ancora: "vender" },
      { quando: "12 meses", meses: 12, titulo: "Fecha o período aquisitivo: nasce o direito às férias", tipoPrazo: "legal", ancora: "direito" },
      { quando: "30 dias antes", titulo: "A empresa avisa por escrito, 30 dias antes do início das férias", tipoPrazo: "legal", ancora: "quando" },
      { quando: "2 dias antes", titulo: "O pagamento sai até 2 dias antes do início das férias", tipoPrazo: "legal", ancora: "pagamento" },
      { quando: "24 meses", meses: 24, titulo: "Fim do prazo pra empresa dar as férias; depois, pagamento em dobro", tipoPrazo: "legal", ancora: "dobro" },
    ],
  },
  secoes: [
    {
      id: "direito",
      curto: "Direito",
      nome: "Quando nasce o direito",
      resumo: "12 meses de contrato, até 30 dias",
      titulo: "Quando nasce o direito e quantos dias",
      intro: "Vale pra quem tem carteira assinada. O empregado doméstico tem regra própria, no fim do guia.",
      passos: [
        { de: "Férias todo ano, com um terço a mais" },
        { de: "O direito nasce depois de 12 meses de contrato", prazo: "12 meses" },
        { de: "Até 30 dias corridos, conforme as faltas", prazo: "até 30 dias corridos" },
        { de: "Falta não pode ser descontada das férias" },
        { de: "Ausência justificada não conta como falta" },
        { de: "Quando se perde o direito às férias daquele período" },
        { de: "Tempo parcial segue a mesma tabela" },
      ],
    },
    {
      id: "quando",
      curto: "Quando tirar",
      nome: "Quando posso tirar",
      resumo: "Quem marca a data e o aviso",
      titulo: "Quem marca a data e o aviso",
      passos: [
        { de: "A empresa tem 12 meses pra dar as férias", onde: RH, prazo: "12 meses" },
        { de: "A data é escolha da empresa" },
        { de: "Família na mesma empresa e estudante menor de 18" },
        { de: "Aviso por escrito com 30 dias", onde: RH, prazo: "30 dias antes" },
        { de: "Não pode começar nos 2 dias antes de feriado ou folga" },
        { de: "Nas férias, não pode trabalhar pra outra empresa" },
        { de: "A partir de 2027: férias logo depois da licença-paternidade", prazo: "30 dias antes do parto" },
      ],
    },
    {
      id: "dividir",
      curto: "Dividir",
      nome: "Dividir as férias",
      resumo: "Até 3 períodos, um de 14 dias",
      titulo: "Dividir, férias coletivas e antecipação",
      passos: [
        { de: "Até 3 períodos, se você concordar", prazo: "um de 14 dias, os outros de 5" },
        { de: "Sem regra especial por idade desde 2017" },
        { de: "Férias coletivas: até 2 períodos de 10 dias ou mais", prazo: "15 dias antes" },
        { de: "Coletivas com menos de 12 meses de casa" },
        { de: "Antecipação pra quem tem filho pequeno", prazo: "mínimo de 5 dias" },
      ],
    },
    {
      id: "pagamento",
      curto: "Pagamento",
      nome: "Quando cai o pagamento",
      resumo: "Até 2 dias antes, com 1/3",
      titulo: "Pagamento das férias",
      passos: [
        { de: "Até 2 dias antes do início", onde: RH, prazo: "até 2 dias antes" },
        { de: "O terço a mais vale pras férias inteiras ou proporcionais" },
        { de: "Salário da data das férias, com médias quando varia" },
        { de: "Pagamento atrasado: a súmula da dobra caiu" },
        { de: "Descumprir a regra de férias é infração com multa" },
        { de: "A 1ª parcela do 13º junto das férias, se pedir em janeiro", prazo: "pedido em janeiro" },
      ],
    },
    {
      id: "dobro",
      curto: "Em dobro",
      nome: "Férias em dobro",
      resumo: "Quando a empresa passa do prazo",
      titulo: "Férias dadas fora do prazo: pagamento em dobro",
      passos: [
        { de: "Depois dos 12 meses, a empresa paga em dobro" },
        { de: "O TST: os dias tirados fora do prazo são em dobro" },
        { de: "Venceu e não deram: a Justiça pode marcar a data" },
        { de: "Prazo pra cobrar as férias", prazo: "5 anos, até 2 após a saída" },
      ],
    },
    {
      id: "vender",
      curto: "Vender",
      nome: "Vender férias",
      resumo: "Um terço em dinheiro, pedido 15 dias antes",
      titulo: "Vender um terço das férias (abono)",
      passos: [
        { de: "Um terço pode virar dinheiro, se você quiser", onde: RH },
        { de: "Pedido até 15 dias antes de fechar os 12 meses", onde: RH, prazo: "15 dias antes do fim do aquisitivo" },
        { de: "Nas coletivas, depende de acordo com o sindicato" },
      ],
    },
    {
      id: "saida",
      curto: "Na saída",
      nome: "Na saída da empresa",
      resumo: "As vencidas e as proporcionais",
      titulo: "Férias quando o contrato termina",
      intro: "O que entra em cada tipo de saída está no guia da rescisão. Aqui fica só a regra das férias.",
      passos: [
        { de: "Férias vencidas são pagas em qualquer saída" },
        { de: "Proporcionais, salvo na justa causa" },
        { de: "Pediu demissão antes de 1 ano: o que diz o TST" },
      ],
    },
    {
      id: "domestico",
      curto: "Doméstico",
      nome: "Empregado doméstico",
      resumo: "30 dias com um terço, a cada 12 meses",
      titulo: "Empregado doméstico",
      intro: "O empregado doméstico tem regra própria, na Lei Complementar 150/2015, art. 17.",
      passos: [
        { de: "30 dias com um terço, a cada 12 meses", prazo: "30 dias" },
        { de: "Até 2 períodos, a critério do empregador", prazo: "um de 14 dias" },
        { de: "Venda de um terço pedida até 30 dias antes", prazo: "30 dias antes do fim do aquisitivo" },
        { de: "Quem mora no trabalho pode ficar lá" },
        { de: "Proporcionais na saída, salvo justa causa" },
      ],
    },
  ],
  checklist: {
    titulo: "O que conferir e guardar",
    itens: [
      "O aviso de férias por escrito, com a data, entregue pelo menos 30 dias antes",
      "O recibo de pagamento das férias, com a data de início e a de fim",
      "Se vendeu um terço: o pedido do abono, feito até 15 dias antes do fim do período aquisitivo",
      "Se dividiu as férias: o que foi combinado sobre cada período",
      "A anotação das férias na Carteira de Trabalho Digital",
      "Os holerites do período aquisitivo, se o salário varia",
      "A data de início do seu período aquisitivo",
    ],
  },
  cuidados: [
    { titulo: "A gente não calcula valor", texto: "O guia mostra a regra do pagamento, do terço e do abono, mas não faz conta. O valor aparece no recibo de férias." },
    { titulo: "Vender 10 dias ou um terço", texto: "A página do Ministério do Trabalho fala em vender 10 dias. A CLT fala em um terço do período a que você tem direito, que pode ser menor que 30 dias se houve faltas. O guia segue a CLT." },
    { titulo: "Súmula não é lei", texto: "As regras do TST neste guia (Súmulas 81, 261 e 328, e a Súmula 450, cancelada) são entendimento do tribunal. Elas não estão escritas na CLT." },
    { titulo: "Com 2 folgas por semana, sobram menos dias pra começar", texto: "Desde 16/12/2026, são [2 folgas por semana](/guias/fim-da-escala-6x1-o-que-muda), e as férias não começam nos 2 dias antes de cada uma. Exemplo do Ministério do Trabalho: quem folga quarta e domingo não começa na segunda, na terça, na sexta nem no sábado." },
  ],
  faq: [
    { p: "Férias CLT: são quantos dias?", r: "Até 30 dias corridos, depois de cada 12 meses de contrato. Com mais de 5 faltas no período, cai pra 24, 18 ou 12 dias, pela tabela do art. 130 da CLT. As ausências que a lei justifica, como as do art. 473, não contam como falta." },
    { p: "Férias CLT pode ser dividida?", r: "Pode, em até 3 períodos, se você concordar. Um deles tem de ter pelo menos 14 dias corridos, e cada um dos outros, pelo menos 5." },
    { p: "Férias CLT pode começar na sexta?", r: "Pra quem folga no sábado ou no domingo, não. A CLT proíbe começar as férias nos 2 dias que vêm antes de um feriado ou de um dia de repouso semanal remunerado." },
    { p: "Prazo para pagamento de férias CLT?", r: "Até 2 dias antes do início das férias, com um terço a mais. A súmula do TST que mandava pagar em dobro pelo atraso foi derrubada pelo STF e cancelada." },
    { p: "Pode vender férias CLT?", r: "Pode vender um terço do período a que você tem direito, se pedir até 15 dias antes do fim do período aquisitivo. A escolha é sua. Pro doméstico, o pedido é até 30 dias antes." },
    { p: "Férias CLT: quem escolhe o período?", r: "A empresa, pela CLT. Há exceções: pessoas da mesma família na mesma empresa podem tirar juntas, se não prejudicar o serviço; o estudante menor de 18 anos pode fazer coincidir com as férias da escola; e, a partir de 2027, quem tira licença-paternidade pode emendar as férias nela, avisando 30 dias antes da data esperada do parto ou do termo de guarda." },
    { p: "Férias em dobro: quando a empresa paga?", r: "Quando as férias são dadas depois do período concessivo, que são os 12 meses seguintes ao direito. Vencido esse prazo, você também pode pedir à Justiça do Trabalho que marque a data." },
  ],
  ajuda: "Pergunte no RH da empresa ou no sindicato da sua categoria, que conhece a convenção coletiva. Se as férias venceram sem ser dadas, se o pagamento não veio ou se você discorda das faltas contadas, procure o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado trabalhista. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o aviso e o recibo de férias e outros documentos do trabalho. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Férias do aprendiz além da regra do estudante menor de 18 anos.",
    "Férias do professor, do trabalhador rural e do intermitente: não lemos as normas próprias.",
    "Antecipação de férias em estado de calamidade.",
    "Se a empresa pode cancelar ou mudar férias já avisadas: não achamos norma.",
    "Desconto de empréstimo consignado nas férias, e INSS e imposto de renda sobre férias e abono.",
    "Regras da convenção coletiva de cada categoria.",
  ],
  relacionados: ["falta-justificada-licencas-clt", "decimo-terceiro-salario-quando-cai", "feriados-nacionais-2027", "rescisao-o-que-receber-e-prazo", "licenca-paternidade-quantos-dias", "demissao-por-justa-causa", "aviso-previo-e-pedido-de-demissao"],
};
