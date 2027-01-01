// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de certidão de antecedentes, então todo
// passo é inline. Os fatos vêm de docs/pesquisa/guia-antecedentes-criminais.md (consulta de 29/11/2026): páginas
// da Polícia Federal no gov.br lidas direto; Leis 12.037/2009, 9.051/1995, 14.811/2024 e 7.210/1984, Código Penal
// e Código de Processo Penal lidos no Planalto (pelo WebFetch, com citação literal, conferida na cópia local);
// notícia do CJF sobre a certidão unificada da Justiça Federal; tese do Tema 1 do TST na página do TRT6.
// O formulário da PF (Cloudflare) e a página de apostila do Itamaraty (CAPTCHA) bloquearam a leitura.
// A regra de cada estado fica de fora, de propósito: cada um tem a sua certidão.
import type { GuiaSite } from "../data/tipos";
import { guiaAntecedentesCriminais as app } from "../../../app/src/data/guias/antecedentesCriminais";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const PF = P("Polícia Federal, página Antecedentes Criminais", "https://www.gov.br/pf/pt-br/assuntos/antecedentes-criminais");
const CJF = P("Conselho da Justiça Federal, notícia da certidão unificada (27/06/2024)", "https://www.cjf.jus.br/cjf/2024/06/cjf-lancara-sistema-de-certidao-unificada-da-justica-federal-durante-o-encontro-nacional-das-secoes-judiciarias");
const ECA = P("Lei 8.069/1990 (ECA), art. 59-A, incluído pela Lei 14.811/2024", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm");
const TST = P("TST, Tema 1 de recursos repetitivos (IRR-RR-243000-58.2013.5.13.0023), na página do TRT6", "https://www.trt6.jus.br/portal/jurisprudencia/temas-e-precedentes/14444");
const SITE_PF = { nome: "Site da Polícia Federal pra emitir a certidão", url: "https://servicos.pf.gov.br/epol-sinic-publico/" };
const UNIDADE_PF = { nome: "Unidade da Polícia Federal (atendimento ao público ou cartório)" };
const VALIDAR_PF = { nome: "Validar certidão, no site da Polícia Federal", url: "https://servicos.pf.gov.br/epol-sinic-publico/validar-cac" };
const CJF_SISTEMA = { nome: "Certidão unificada da Justiça Federal (CJF)", url: "https://certidao-unificada.cjf.jus.br/" };

export const guia: GuiaSite = {
  slug: "certidao-de-antecedentes-criminais",
  ordem: 53,
  categoria: "documentos-e-golpe",
  app,
  pergunta: "Certidão de antecedentes criminais: como tirar, validade e homônimo",
  tituloSeo: "Certidão de antecedentes criminais: como tirar e validade",
  descricao: "Sai de graça pela internet, na Polícia Federal, e vale 90 dias. Ponha a data de emissão e veja até quando vale. Com homônimo, leva até 15 dias.",
  resumo: "A certidão de antecedentes criminais da Polícia Federal sai de graça, pela internet, e vale 90 dias. Ela diz nada consta quando não há condenação definitiva no nome da pessoa. Ela não reúne tudo dos estados: a Justiça Estadual e a Justiça Federal têm certidões próprias.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "documento",
  tema: "documentos",
  linha: {
    titulo: "Contado da emissão da certidão da PF",
    resumo: "A partir da emissão da certidão",
    rotuloData: "Quando a certidão foi emitida?",
    nota: "Os 90 dias de validade contam da emissão. Os 6 meses valem pra quem trabalha em instituição que atende crianças e adolescentes, que tem de manter a certidão atualizada, e aparecem sem data calculada. Nada sai do seu aparelho.",
    marcos: [
      { quando: "na emissão", titulo: "Certidão emitida pela internet", tipoPrazo: "sem_prazo", ancora: "emitir" },
      { quando: "90 dias", dias: 90, titulo: "A certidão da PF deixa de valer", tipoPrazo: "regulamento", ancora: "emitir" },
      { quando: "a cada 6 meses", titulo: "Instituição com crianças: certidão atualizada", tipoPrazo: "legal", ancora: "pedir" },
    ],
  },
  secoes: [
    {
      id: "o-que-e",
      curto: "O que mostra",
      nome: "O que a certidão mostra",
      resumo: "Só entra condenação definitiva",
      titulo: "O que a certidão da Polícia Federal mostra",
      passos: [
        { de: "Nada consta, quando não há condenação definitiva" },
        { de: "Investigação e processo em andamento não entram" },
        { de: "Pela internet, a PF não emite certidão que diz consta" },
        { de: "A base é nacional, mas não tem tudo dos estados" },
        { de: "De graça e pra qualquer pessoa" },
      ],
    },
    {
      id: "emitir",
      curto: "Como emitir",
      nome: "Tirar a certidão agora",
      resumo: "Grátis, no site da PF",
      titulo: "Como emitir pela internet",
      passos: [
        { de: "Preencher o formulário no site da PF", onde: SITE_PF, prazo: "na hora" },
        { de: "Vale por 90 dias", prazo: "90 dias" },
        { de: "O site não funcionou: pop-up, e-mail ou unidade da PF", onde: UNIDADE_PF },
        { de: "Conferir se uma certidão é verdadeira", onde: VALIDAR_PF },
        { de: "Pra usar fora do Brasil: só em português" },
      ],
    },
    {
      id: "homonimo",
      curto: "Homônimo",
      nome: "Não saiu pela internet",
      resumo: "Homônimo: até 15 dias",
      titulo: "Não saiu pela internet: homônimo ou CPF",
      intro: "A PF explica que algumas pessoas não conseguem emitir a certidão pela internet por causa de homônimo ou de diferença nos dados do CPF.",
      passos: [
        { de: "Mesmo nome ou CPF com dados diferentes" },
        { de: "Levar o protocolo a uma unidade da PF", onde: UNIDADE_PF },
        { de: "Pronta em até 15 dias", prazo: "até 15 dias" },
        { de: "A lei das certidões: 15 dias sem prorrogação", prazo: "15 dias" },
      ],
    },
    {
      id: "estados",
      curto: "Estado e Justiça Federal",
      nome: "Estadual e federal",
      resumo: "Cada um emite a sua",
      titulo: "Certidão do estado e da Justiça Federal",
      intro: "Os registros criminais ficam em lugares diferentes, e cada um emite a sua certidão.",
      passos: [
        { de: "Cada estado tem a sua" },
        { de: "Justiça Federal: certidão unificada do CJF", onde: CJF_SISTEMA },
        { de: "Negativa na hora, positiva por e-mail", onde: CJF_SISTEMA, prazo: "até 6 horas" },
      ],
    },
    {
      id: "pena",
      curto: "Pena cumprida",
      resumo: "O que deixa de aparecer e a reabilitação",
      titulo: "Pena cumprida e reabilitação",
      passos: [
        { de: "Pena cumprida não aparece na certidão da polícia" },
        { de: "Reabilitação: pedido depois de 2 anos", prazo: "2 anos" },
        { de: "Reabilitado: a condenação não vai pra certidão do juízo" },
      ],
    },
    {
      id: "pedir",
      curto: "Quem pede",
      nome: "Empresa pode pedir?",
      resumo: "A lei e o que o TST entende",
      titulo: "Quem pode pedir a certidão",
      intro: "Quem pede a certidão é quem vai contratar, nomear ou receber o documento. Uma lei e uma tese do TST tratam disso.",
      passos: [
        { de: "Quem trabalha com criança e adolescente", prazo: "a cada 6 meses" },
        { de: "Empresa pode pedir? O que o TST entende" },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter à mão pra tirar a certidão",
    itens: [
      "Seus dados do jeito que estão no CPF, na Receita Federal",
      "Navegador com as janelas pop-up liberadas",
      "Se o site gerar protocolo: o número dele",
      "Se o site gerar protocolo: os documentos originais que você quer que constem da certidão",
      "Pra Justiça Federal pelo CJF: CPF e um e-mail",
      "Pra usar fora do Brasil: tradução e apostila do documento",
    ],
  },
  cuidados: [
    { titulo: "Nada consta da PF não cobre tudo", texto: "A certidão da PF não reúne todas as informações dos estados. Pra Justiça Estadual, cada estado emite a sua." },
    { titulo: "A PF não emite consta pela internet", texto: "Na dúvida por homônimo, a confirmação é presencial, numa unidade da Polícia Federal." },
    { titulo: "A certidão da PF é de graça", texto: "A Polícia Federal diz que o serviço de emissão e o de validação são gratuitos." },
    { titulo: "Certidão só em português", texto: "Pra uso no exterior, a PF fala em tradução e apostila. A página do Itamaraty sobre apostila não abriu pra gente." },
  ],
  faq: [
    { p: "Certidão de antecedentes criminais: qual a validade?", r: "A da Polícia Federal vale 90 dias. A dos estados e a da Justiça Federal seguem a regra de quem emite." },
    { p: "Como tirar certidão de antecedentes criminais federal?", r: "No site da Polícia Federal, pelo serviço Emitir Certidão de Antecedentes Criminais do gov.br. É de graça e, sem homônimo nem problema nos dados do CPF, sai na hora." },
    { p: "Certidão de antecedentes criminais tem que pagar?", r: "A da Polícia Federal, não: a PF diz que o serviço é gratuito. A validação da certidão também é de graça." },
    { p: "Qual a diferença da certidão de antecedentes criminais estadual e federal?", r: "A da PF usa o sistema nacional, que tem obrigatoriamente os crimes federais e só parte das informações dos estados. Pra processos da Justiça Estadual, a PF diz que é preciso tirar certidão em cada estado. A Justiça Federal tem ainda a certidão unificada do CJF." },
    { p: "Certidão de antecedentes criminais: quanto tempo demora?", r: "Pela internet, sai na hora. Se o site gerar protocolo por homônimo ou por dado do CPF, você leva o protocolo a uma unidade da PF, e a certidão fica pronta em até 15 dias." },
    { p: "Empresa pode pedir certidão de antecedentes criminais?", r: "O TST entende que sim quando a lei manda ou quando a função justifica, como doméstico, cuidador, motorista de carga, bancário e quem lida com arma ou informação sigilosa. Fora disso, o tribunal entende que a exigência gera dano moral. É entendimento do tribunal, não lei." },
    { p: "Certidão negativa de antecedentes criminais: Lei 14.811", r: "A Lei 14.811/2024 incluiu no ECA a regra de que instituições que atendem crianças e adolescentes com dinheiro público exigem certidão de todos os colaboradores, atualizada a cada 6 meses. Escolas, mesmo sem dinheiro público, mantêm as certidões atualizadas." },
  ],
  ajuda: "Se a certidão não sai e a unidade da Polícia Federal não resolve, ou se aparece registro que não é seu, a ouvidoria da PF, indicada no gov.br, recebe a reclamação, e a Defensoria Pública ou um advogado podem ajudar. Se a exigência da certidão num emprego parecer discriminatória, o caminho é a Defensoria, o sindicato ou um advogado. Este guia organiza as regras e aponta a norma. Ele não substitui o atendimento da Polícia Federal.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a certidão e os outros documentos. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O texto que vem impresso na certidão da PF e a tela do formulário: o sistema da PF bloqueou a leitura automática.",
    "Página de apostilamento do Itamaraty: pediu CAPTCHA e não lemos.",
    "Se a certidão unificada do CJF já inclui o TRF da 6ª Região: a notícia de 2024 cita os TRFs da 1ª à 5ª Região, e o sistema só abre com JavaScript.",
    "Validade das certidões dos estados e da Justiça Federal: cada órgão define a sua.",
    "Certidões da Justiça Eleitoral e da Justiça Militar: não lemos.",
    "As condições da reabilitação (incisos do art. 94 do Código Penal) e o caminho do pedido na Justiça.",
    "Qual certidão cada concurso, embaixada ou empresa aceita: depende de quem pede.",
  ],
  relacionados: ["alistamento-militar-prazo", "como-tirar-passaporte", "carteira-de-trabalho-digital-primeiro-emprego", "segunda-via-de-certidao", "perdi-meus-documentos"],
};
