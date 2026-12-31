// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/avisoPrevio.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de
// docs/pesquisa/guia-aviso-previo.md (normas lidas na fonte oficial em 29/11/2026: Constituição, art. 7º,
// Lei 12.506/2011, LC 150/2015 e as leis que deram a redação dos arts. 391-A, 484-A, 487 e 488 da CLT, no
// Planalto; o texto consolidado da CLT no texto atualizado da Câmara dos Deputados, porque a página da CLT
// no Planalto para no art. 313; perguntas frequentes do Ministério do Trabalho; Livro de Súmulas do TST).
// Nenhum dia de aviso nem valor é calculado aqui, de propósito. Súmula e OJ do TST entram como entendimento
// do tribunal, nunca como prazo da lei. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaAvisoPrevio as app } from "../../../app/src/data/guias/avisoPrevio";

const MTE_URL = "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/acoes-e-programas/programas-projetos-acoes-obras-e-atividades/proteja/duvidas-frequentes";
const RH = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "aviso-previo-e-pedido-de-demissao",
  ordem: 46,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Aviso prévio: quantos dias e como funciona no pedido de demissão",
  tituloSeo: "Aviso prévio: quantos dias, pedido de demissão e acordo",
  descricao: "São 30 dias, mais 3 por ano de empresa, até 90. Se você pede demissão e não cumpre, a empresa pode descontar. A redução de horário e o acordo.",
  resumo: "Quem quer encerrar o contrato sem justo motivo avisa a outra parte. Pela lei, o aviso é de 30 dias pra quem tem até 1 ano de empresa, mais 3 dias por ano de serviço, até 90 no total. Se é você quem pede demissão e não avisa, a empresa pode descontar. A gente mostra a regra e não calcula os seus dias.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "calendario",
  tema: "emprego",
  linha: {
    titulo: "Do aviso ao pagamento da rescisão",
    resumo: "Do aviso ao pagamento da rescisão",
    nota: "Os dias do aviso dependem do tempo de casa, e a gente não calcula. Por isso esta linha não tem campo de data. Pela Súmula 380 do TST, o prazo do aviso conta excluindo o dia do começo e incluindo o do vencimento. Os 10 dias pra pagar a rescisão contam do fim do contrato.",
    marcos: [
      { quando: "No dia do aviso", titulo: "Quem quer encerrar o contrato avisa a outra parte", tipoPrazo: "legal", ancora: "quantos-dias" },
      { quando: "Durante o aviso", titulo: "Se a empresa dispensou: 2 horas a menos por dia ou 7 dias livres", tipoPrazo: "legal", ancora: "empresa" },
      { quando: "Fim do aviso", titulo: "O contrato termina, salvo se a volta atrás for aceita", tipoPrazo: "legal", ancora: "durante" },
      { quando: "Até 10 dias", titulo: "Prazo da empresa pra pagar a rescisão, contado do fim do contrato", tipoPrazo: "legal", ancora: "durante" },
    ],
  },
  secoes: [
    {
      id: "quantos-dias",
      curto: "Quantos dias",
      nome: "Quantos dias de aviso",
      resumo: "30 dias, mais 3 por ano, até 90",
      titulo: "Quantos dias de aviso prévio",
      intro: "Vale pro contrato sem prazo certo, o mais comum na carteira assinada. A regra é igual pra empresa e pra quem trabalha: quem quer encerrar o contrato sem justo motivo avisa a outra parte.",
      passos: [
        { de: "No mínimo 30 dias, pela Constituição", prazo: "no mínimo 30 dias" },
        { de: "Até 1 ano de empresa: 30 dias", prazo: "30 dias" },
        { de: "Mais 3 dias por ano de casa, até 90 no total", onde: { nome: "Tabela do aviso no site do Ministério do Trabalho", url: MTE_URL }, prazo: "até 90 dias" },
        { de: "Quem recebe por semana: o texto antigo fala em 8 dias", prazo: "8 ou 30 dias" },
      ],
    },
    {
      id: "empresa",
      curto: "Fui dispensado",
      nome: "A empresa me dispensou",
      resumo: "Trabalhado ou indenizado",
      titulo: "Quando a empresa dá o aviso: trabalhado ou indenizado",
      passos: [
        { de: "Aviso indenizado: a empresa paga o período", onde: RH },
        { de: "Horas extras habituais entram no aviso indenizado" },
        { de: "Reajuste da categoria durante o aviso vale pra você" },
        { de: "Aviso trabalhado: 2 horas a menos por dia", prazo: "2 horas por dia" },
        { de: "Ou 7 dias corridos de folga: a escolha é sua", prazo: "7 dias corridos" },
        { de: "As 2 horas não podem virar hora extra paga" },
        { de: "Pediu pra não cumprir o aviso?" },
        { de: "O aviso tem depósito de FGTS" },
        { de: "Rescisão indireta também tem aviso" },
      ],
    },
    {
      id: "pedido",
      curto: "Pedi demissão",
      resumo: "O aviso e o desconto",
      titulo: "Pedido de demissão: quem avisa é você",
      passos: [
        { de: "Quem pede demissão também dá o aviso", onde: RH, prazo: "8 ou 30 dias" },
        { de: "Sem o aviso, a empresa pode descontar" },
        { de: "No pedido de demissão não há redução de jornada" },
        { de: "Por escrito: orientação do Ministério do Trabalho (pedido de demissão)", titulo: "Por escrito: orientação do Ministério do Trabalho" },
        { de: "O que você recebe está no guia da rescisão" },
        { de: "Mudou de ideia: a outra parte aceita ou não" },
      ],
    },
    {
      id: "acordo",
      curto: "Acordo",
      nome: "Saída por acordo",
      resumo: "Metade do aviso indenizado",
      titulo: "Saída por acordo entre você e a empresa",
      intro: "Desde 2017, a CLT tem a extinção do contrato por acordo entre empregado e empregador, no art. 484-A.",
      passos: [
        { de: "Metade do aviso, se for indenizado" },
        { de: "Saque de até 80% do FGTS e sem seguro-desemprego" },
        { de: "Por escrito: orientação do Ministério do Trabalho (acordo)", titulo: "Por escrito: orientação do Ministério do Trabalho" },
      ],
    },
    {
      id: "durante",
      curto: "Durante o aviso",
      resumo: "Como se contam os dias e quando acaba",
      titulo: "Durante o aviso e no fim dele",
      passos: [
        { de: "Como se contam os dias" },
        { de: "O contrato termina no fim do aviso" },
        { de: "Falta grave no aviso" },
        { de: "Gravidez confirmada durante o aviso" },
        { de: "A data de saída na carteira" },
        { de: "A rescisão sai em até 10 dias do fim do contrato", prazo: "até 10 dias" },
      ],
    },
    {
      id: "experiencia",
      curto: "Experiência",
      nome: "Contrato de experiência",
      resumo: "Até 90 dias, e a regra de quem sai antes",
      titulo: "Contrato de experiência",
      intro: "O contrato de experiência tem data pra acabar. Por isso a regra de quem sai antes é outra.",
      passos: [
        { de: "No máximo 90 dias", prazo: "até 90 dias" },
        { de: "Sair antes do fim: a CLT fala em indenizar a empresa" },
        { de: "A empresa dispensa antes: metade do que faltava" },
        { de: "Com cláusula de saída antecipada, vale a regra do aviso" },
      ],
    },
    {
      id: "domestico",
      curto: "Doméstico",
      nome: "Empregado doméstico",
      resumo: "30 dias, mais 3 por ano, até 90",
      titulo: "Empregado doméstico",
      intro: "O empregado doméstico tem regra própria, na Lei Complementar 150/2015.",
      passos: [
        { de: "30 dias, mais 3 por ano, devidos ao empregado", prazo: "até 90 dias" },
        { de: "Sem aviso de nenhum dos lados" },
        { de: "2 horas a menos ou 7 dias corridos", prazo: "7 dias corridos" },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "O aviso ou o pedido de demissão por escrito, com a data (o Ministério do Trabalho orienta fazer por escrito)",
      "No acordo, o documento do acordo por escrito",
      "Holerites com as horas extras habituais, que entram no aviso indenizado",
      "O termo de rescisão e o comprovante de pagamento",
      "A data de saída na Carteira de Trabalho Digital",
      "A convenção coletiva da categoria, que pode ter regra própria de aviso",
    ],
  },
  cuidados: [
    { titulo: "Os 3 dias a mais no pedido de demissão", texto: "A Lei 12.506/2011 não diz se o acréscimo de 3 dias por ano vale quando é o empregado quem avisa. Pro doméstico, a lei diz que o acréscimo é do aviso devido ao empregado. A norma do Ministério do Trabalho sobre isso não abriu." },
    { titulo: "Súmula não é lei", texto: "As regras do TST neste guia (Súmulas 163, 230, 276, 305 e 380 e a OJ 82) são entendimento do tribunal. Elas não estão escritas na CLT." },
    { titulo: "Quinzena fica nos 30 dias", texto: "A página do Ministério do Trabalho fala em 8 dias pra quem recebe por quinzena. A CLT põe a quinzena nos 30 dias. O guia segue a CLT." },
    { titulo: "A convenção da categoria conta", texto: "O Ministério do Trabalho diz que a tabela da Lei 12.506/2011 vale quando não há norma coletiva sobre o aviso. A convenção da sua categoria pode ter regra própria." },
  ],
  faq: [
    { p: "Aviso prévio: quantos dias?", r: "No mínimo 30 dias, pela Constituição. Pela Lei 12.506/2011, são 30 dias pra quem tem até 1 ano na empresa, mais 3 dias por ano de serviço, até 90 dias no total. A gente não calcula o seu." },
    { p: "Aviso prévio indenizado: o que significa?", r: "É quando a empresa dispensa sem dar o aviso e paga os salários do período. Esse período conta como tempo de serviço, e as horas extras habituais entram no valor." },
    { p: "Aviso prévio: redução de 2 horas ou 7 dias?", r: "Quando a empresa dispensa, a jornada cai 2 horas por dia, sem desconto. A CLT deixa o empregado trabalhar o horário normal e faltar 7 dias corridos no lugar. No pedido de demissão, não há essa redução." },
    { p: "Pedido de demissão sem cumprir aviso: a empresa pode descontar?", r: "Pode. A CLT diz que a falta do aviso por parte do empregado dá à empresa o direito de descontar os salários do prazo do aviso." },
    { p: "Pedido de demissão dá direito a seguro-desemprego?", r: "Não. Pelo Ministério do Trabalho, quem pede demissão não tem [seguro-desemprego](/guias/seguro-desemprego-quem-tem-direito) nem saque do FGTS. Na saída por acordo, a CLT também diz que não há seguro." },
    { p: "Aviso prévio conta dias corridos ou úteis?", r: "A CLT fala em dias corridos nos 7 dias de folga. Pra contar o prazo do aviso, a Súmula 380 do TST manda excluir o dia do começo e incluir o do vencimento. É entendimento do tribunal." },
    { p: "Pedido de demissão no período de experiência: como fica?", r: "A CLT diz que, no contrato com prazo, quem sai antes do fim sem justa causa pode ter de indenizar os prejuízos da empresa, até o limite do que o empregado teria em condições idênticas. Se o contrato tem cláusula de saída antecipada, valem as regras do aviso prévio." },
  ],
  ajuda: "Pergunte no RH da empresa ou no sindicato da sua categoria, que conhece a convenção coletiva. Se a empresa descontou o aviso sem base ou não pagou a rescisão no prazo, procure o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o aviso, o termo de rescisão e outros documentos do trabalho. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se o acréscimo de 3 dias por ano vale quando é o empregado quem pede demissão: a Nota Técnica 184/2012 do Ministério do Trabalho não abriu, e não lemos decisão oficial do TST sobre isso.",
    "Como os 8 dias da CLT pra quem recebe por semana convivem com o mínimo de 30 dias da Constituição.",
    "Se quem pede demissão e prova que conseguiu outro emprego fica livre do desconto do aviso: a CLT não fala disso, e a Súmula 276 do TST não menciona o pedido de demissão.",
    "Se o pedido de demissão da gestante precisa da assistência do sindicato: a CLT, no art. 500, exige isso pro empregado estável, e não lemos norma que ligue essa regra à gestante.",
    "O texto do art. 490 da CLT no Planalto, sobre falta da empresa durante o aviso: a página do Planalto não chega a esse artigo.",
    "Regras de aviso do trabalhador rural, do professor e de categorias com convenção própria.",
    "Desconto de INSS e de imposto de renda sobre o aviso indenizado.",
    "Aviso no contrato de experiência sem a cláusula de saída antecipada.",
  ],
  relacionados: ["contrato-de-experiencia-prazo-e-direitos", "rescisao-o-que-receber-e-prazo", "demissao-por-justa-causa", "ferias-clt-regras-e-prazos", "seguro-desemprego-quem-tem-direito", "fgts-quando-posso-sacar", "direitos-da-gestante-e-pre-natal", "carteira-de-trabalho-digital-primeiro-emprego", "falta-justificada-licencas-clt"],
};
