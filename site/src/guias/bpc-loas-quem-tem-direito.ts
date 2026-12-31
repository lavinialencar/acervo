// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/bpcLoas.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas).
// Os fatos vêm de docs/pesquisa/guia-bpc-loas.md (normas lidas na fonte oficial em 29/11/2026: Lei 8.742/1993,
// Decreto 6.214/2007 e Lei 12.764/2012 no Planalto; páginas de serviço do gov.br e do INSS sobre o BPC e o
// recurso ordinário). O critério de renda é o da redação vigente do art. 20, § 3º (Lei 14.176/2021).
// O guia não faz a conta da renda nem promete o limite de meio salário mínimo, que depende de regulamento.
import type { GuiaSite } from "../data/tipos";
import { guiaBpcLoas as app } from "../../../app/src/data/guias/bpcLoas";

const D = "2026-11-29";
const RECURSO = { nome: "gov.br, Apresentar Recurso Ordinário (Inicial)", url: "https://www.gov.br/pt-br/servicos/apresentar-recurso-ordinario-inicial", consultadoEm: D, status: "lido" as const };
const MEU_INSS = { nome: "Meu INSS (site ou aplicativo) ou telefone 135", url: "https://meu.inss.gov.br" };

export const guia: GuiaSite = {
  slug: "bpc-loas-quem-tem-direito",
  ordem: 26,
  categoria: "familia",
  app,
  pergunta: "BPC/LOAS: quem tem direito e como pedir",
  tituloSeo: "BPC/LOAS: quem tem direito, renda e como pedir",
  descricao: "Um salário mínimo por mês pra quem tem 65 anos ou deficiência, com renda de até 1/4 do mínimo por pessoa. Não precisa ter contribuído. Como pedir.",
  resumo: "O BPC é um salário mínimo por mês, pago pelo INSS a quem tem 65 anos ou mais ou tem deficiência e vive numa família de renda muito baixa. Não precisa ter contribuído. Não é aposentadoria: tem regras próprias de renda, de cadastro e de revisão.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
  tema: "beneficio",
  linha: {
    titulo: "Se chegou aviso pra atualizar o CadÚnico",
    resumo: "Se chegou aviso do CadÚnico",
    rotuloData: "Quando chegou o aviso?",
    nota: "Vale pra quem já recebe o BPC e está fora do CadÚnico ou com o cadastro sem atualizar há mais de 24 meses. Os prazos de 45 e 90 dias contam do dia em que o aviso chegou. Nada sai do seu aparelho.",
    marcos: [
      { quando: "30 dias do envio", titulo: "Sem ciência do aviso, o pagamento é bloqueado", tipoPrazo: "legal", ancora: "revisao" },
      { quando: "45 dias", dias: 45, titulo: "Prazo pra regularizar: município de pequeno porte", tipoPrazo: "legal", ancora: "revisao" },
      { quando: "90 dias", dias: 90, titulo: "Prazo pra regularizar: município com mais de 50 mil habitantes", tipoPrazo: "legal", ancora: "revisao" },
    ],
  },
  secoes: [
    {
      id: "direito",
      curto: "Quem tem direito",
      nome: "Tenho direito?",
      resumo: "Idade, deficiência e renda",
      titulo: "Quem tem direito",
      intro: "O BPC é da assistência social, não da previdência. Por isso não pede contribuição: pede idade ou deficiência, e renda familiar muito baixa.",
      passos: [
        { de: "Idoso com 65 anos ou mais" },
        { de: "Pessoa com deficiência" },
        { de: "Autismo conta como deficiência" },
        { de: "Não precisa ter contribuído" },
        { de: "Brasileiro, ou português que mora no Brasil" },
      ],
    },
    {
      id: "renda",
      curto: "Renda",
      nome: "A conta da renda",
      resumo: "Quem entra e o que fica fora",
      titulo: "O critério de renda",
      intro: "A conta é a renda da família dividida pelas pessoas que moram juntas. A gente não faz essa conta por você: o INSS usa os dados do CadÚnico e de outros cadastros.",
      passos: [
        { de: "Renda de até 1/4 do salário mínimo por pessoa" },
        { de: "Quem entra na família" },
        { de: "O que fica fora da conta" },
        { de: "A lei abre espaço pra um limite maior" },
        { de: "O INSS confere a renda em outros cadastros" },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      nome: "Quero pedir",
      resumo: "CadÚnico e Meu INSS",
      titulo: "CadÚnico e pedido no INSS",
      intro: "Antes do pedido no INSS, a família precisa estar no Cadastro Único, que é feito no CRAS.",
      passos: [
        { de: "Estar no CadÚnico, com o cadastro atualizado", onde: { nome: "CRAS do seu município" }, prazo: "atualizado há menos de 2 anos" },
        { de: "Registro biométrico" },
        { de: "Pedir pelo Meu INSS", onde: MEU_INSS },
      ],
    },
    {
      id: "avaliacao",
      curto: "Avaliação",
      nome: "Avaliação da deficiência",
      resumo: "A parte médica e a social",
      titulo: "A avaliação da deficiência",
      intro: "Pra pessoa com deficiência, o pedido passa por duas avaliações no INSS. Pro idoso, a lei pede idade e renda.",
      passos: [
        { de: "Avaliação médica e avaliação social" },
        { de: "Avaliação também no pedido pela Justiça" },
      ],
    },
    {
      id: "nao-e-aposentadoria",
      curto: "Não é aposentadoria",
      resumo: "Sem 13º e sem pensão por morte",
      titulo: "BPC não é aposentadoria",
      intro: "O valor é de um salário mínimo, mas as regras são outras.",
      passos: [
        { de: "Não paga 13º" },
        { de: "Não deixa pensão por morte" },
        { de: "Não se soma a outro benefício" },
      ],
    },
    {
      id: "revisao",
      curto: "Revisão",
      resumo: "A cada 2 anos, e quando o BPC para",
      titulo: "Revisão e quando o BPC para",
      intro: "O BPC é revisto de tempos em tempos e pode ser suspenso se as condições mudarem.",
      passos: [
        { de: "Revisão a cada 2 anos", prazo: "a cada 2 anos" },
        { de: "Manter o CadÚnico em dia", onde: { nome: "CRAS do seu município" }, prazo: "45 ou 90 dias do aviso" },
        { de: "Começou a trabalhar" },
        { de: "Quando o BPC acaba" },
      ],
    },
    {
      id: "negado",
      curto: "Foi negado",
      resumo: "Recurso em até 30 dias",
      titulo: "Se o pedido foi negado",
      passos: [
        { de: "Recorrer em até 30 dias", onde: { nome: "Meu INSS, \"Recurso ordinário\", ou telefone 135", url: RECURSO.url }, prazo: "30 dias" },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "Documento de identificação de quem pede (RG, CIN, CNH ou CTPS)",
      "CPF de todas as pessoas que moram na casa",
      "Cadastro Único feito no CRAS e atualizado há menos de 2 anos",
      "A renda de cada pessoa da família, pra declarar no CadÚnico",
      "Documentos que comprovem a deficiência, no pedido da pessoa com deficiência",
      "Procuração e termo de tutela, curatela ou guarda, se for representante",
      "Resultado do pedido, se for recorrer",
    ],
  },
  cuidados: [
    { titulo: "BPC não vira pensão", texto: "Quando a pessoa que recebe morre, o BPC acaba e não passa pra família. Só o valor que ficou sem receber em vida vai pros herdeiros." },
    { titulo: "Cadastro velho pode suspender", texto: "Com o [CadÚnico](/guias/cadastro-unico-como-fazer) sem atualizar há mais de 24 meses, chega um aviso, e o prazo pra regularizar é de 45 ou 90 dias. Sem atualizar, o benefício é suspenso." },
    { titulo: "Vale a renda maior", texto: "O INSS cruza o que foi declarado no CadÚnico com outros cadastros, e vale a informação de renda maior. A renda de todos que moram na casa entra na conta." },
    { titulo: "Trabalho remunerado suspende", texto: "Pra pessoa com deficiência, trabalho remunerado, inclusive como [MEI](/guias/virei-autonomo-mei-e-carne-leao), suspende o BPC. Aprendiz é a exceção, por até 2 anos." },
  ],
  faq: [
    { p: "BPC/LOAS: quem tem direito?", r: "Quem tem 65 anos ou mais, ou tem deficiência com impedimento de longo prazo, e vive numa família com renda por pessoa de até 1/4 do salário mínimo. É preciso ter CPF e estar no CadÚnico. Não precisa ter contribuído pro INSS." },
    { p: "BPC/LOAS para autismo: tem direito?", r: "A lei considera a pessoa com transtorno do espectro autista pessoa com deficiência pra todos os efeitos legais. Como pra qualquer pessoa com deficiência, o BPC depende da renda da família e da avaliação médica e social do INSS." },
    { p: "Qual a renda per capita do BPC/LOAS?", r: "Até 1/4 do salário mínimo por pessoa da família que mora na mesma casa. A lei permite que o regulamento amplie até meio salário mínimo em alguns casos; não conferimos se essa ampliação já está em uso." },
    { p: "Como solicitar o BPC/LOAS?", r: "Primeiro, a família precisa estar no Cadastro Único, no CRAS, com o cadastro atualizado há menos de 2 anos. Depois, o pedido é feito no Meu INSS, em \"Benefício assistencial ao idoso\" ou \"Benefício assistencial à pessoa com deficiência\", ou pelo 135." },
    { p: "BPC/LOAS do idoso: qual a idade?", r: "65 anos ou mais. Pro idoso, a lei pede idade e renda; a avaliação médica e social é da pessoa com deficiência." },
    { p: "BPC/LOAS paga 13º?", r: "Não. O BPC não dá direito ao 13º e não deixa [pensão por morte](/guias/pensao-por-morte-quem-tem-direito)." },
    { p: "Quem recebe BPC pode trabalhar?", r: "Pra pessoa com deficiência, trabalho remunerado, inclusive como MEI, suspende o BPC, e dá pra pedir o auxílio-inclusão. Quando o trabalho acaba, dá pra pedir a volta do BPC sem nova perícia. Como aprendiz, dá pra receber os dois juntos por até 2 anos." },
    { p: "Quem recebe BPC/LOAS pode fazer empréstimo consignado?", r: "Pode. A Lei 10.820/2003 permite o consignado pra quem recebe BPC, com desconto de no máximo 35% do benefício: até 30% pra empréstimo, financiamento e arrendamento mercantil, e até 5% pra cartão de crédito consignado ou cartão consignado de benefício." },
    { p: "BPC/LOAS corta o Bolsa Família?", r: "O BPC pode ser recebido junto com o [Bolsa Família](/guias/bolsa-familia-quem-tem-direito): a LOAS proíbe somar o BPC com outro benefício, mas abre exceção pras transferências de renda da renda básica do art. 6º da Constituição, e a lei do Bolsa Família diz que ele faz parte dessa renda básica. Só que o valor do BPC entra na conta da renda por pessoa da família no Bolsa Família." },
    { p: "Quem recebe BPC pode ter dinheiro na conta?", r: "Os critérios do BPC, no art. 20 da LOAS, não trazem um limite de dinheiro guardado. O critério é a renda: a soma do que as pessoas que moram na casa ganham por mês, sem descontos que a lei não preveja. Mas a lei permite usar outros elementos pra comprovar a miserabilidade e a vulnerabilidade da família, conforme o regulamento." },
    { p: "Fibromialgia dá direito ao BPC/LOAS?", r: "Desde janeiro de 2026, a lei permite equiparar a pessoa com fibromialgia à pessoa com deficiência, mas só depois de uma avaliação biopsicossocial por equipe multiprofissional e interdisciplinar. Mesmo com a equiparação, o BPC continua dependendo da renda da família e da avaliação médica e social do INSS." },
  ],
  ajuda: "Procure o CRAS pra fazer ou atualizar o Cadastro Único, e o 135 ou uma agência do INSS se o pedido travar. Procure a Defensoria Pública se não tem como pagar advogado, e um advogado ou defensor se o pedido foi negado por causa da renda ou da avaliação. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, os documentos da família e os laudos. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se a ampliação do limite de renda até meio salário mínimo, prevista no art. 20-B da Lei 8.742/1993, já está regulamentada e em uso.",
    "Uma lista oficial dos documentos médicos pra avaliação da deficiência.",
    "Se a avaliação médica do BPC pode ser feita por telemedicina ou só por documentos (art. 40-B, § 2º): a vigência desse trecho não ficou clara na leitura.",
    "As exceções ao CadÚnico previstas em ato do governo federal, citadas no regulamento.",
    "As regras do auxílio-inclusão, citado aqui só pelo nome.",
    "O prazo de resposta do pedido: a página do serviço estima até 45 dias, mas não lemos norma que fixe esse prazo.",
  ],
  relacionados: ["bolsa-familia-quem-tem-direito", "salario-minimo-2027-valor", "cadastro-unico-como-fazer", "auxilio-por-incapacidade-pericia-inss", "como-dar-entrada-na-aposentadoria", "curatela-interdicao-como-pedir"],
};
