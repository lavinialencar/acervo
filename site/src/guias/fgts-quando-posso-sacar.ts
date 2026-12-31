// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/fgts.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas).
// Os fatos vêm de docs/pesquisa/guia-fgts.md (lidos na fonte oficial em 29/11/2026: Lei 8.036/1990, Decreto
// 99.684/1990 e CLT no Planalto; serviço "Sacar o FGTS" no gov.br; páginas do Portal do FGTS, mantido pela
// Caixa; página do Ministério do Trabalho sobre o saque-aniversário).
// Nenhum valor de saque é calculado aqui, de propósito. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaFgts as app } from "../../../app/src/data/guias/fgts";

const U_DOENCA = "https://www.fgts.gov.br/Paginas/subpaginas/saque-por-doencas-graves.aspx";
const U_MORADIA = "https://www.fgts.gov.br/Paginas/trabalhador/fgts-na-moradia.aspx";
const APP = { nome: "App FGTS (gov.br, Sacar o FGTS)", url: "https://www.gov.br/pt-br/servicos/sacar-o-fgts" };

export const guia: GuiaSite = {
  slug: "fgts-quando-posso-sacar",
  ordem: 22,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "FGTS: quando posso sacar",
  tituloSeo: "FGTS: quando posso sacar, saque-aniversário e prazo",
  descricao: "O FGTS só sai nos casos da lei. No saque-aniversário, quem é demitido saca só a multa de 40%, e a volta leva 25 meses. O dinheiro cai em até 5 dias úteis.",
  resumo: "O FGTS só sai da conta nos casos que a lei lista, como demissão sem justa causa, aposentadoria, casa própria e doença grave. Antes de tudo, veja se você está no saque-rescisão ou no saque-aniversário: isso muda o que você recebe se for demitido.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "calendario",
  tema: "dinheiro",
  secoes: [
    {
      id: "consultar",
      curto: "Consultar",
      nome: "Ver o saldo e pedir",
      resumo: "App FGTS, Caixa ou lotérica",
      titulo: "Como ver o saldo e pedir o saque",
      passos: [
        { de: "Ver o saldo e pedir pelo app FGTS", onde: APP },
        { de: "O dinheiro cai em até 5 dias úteis", prazo: "até 5 dias úteis" },
        { de: "Sem app: agência da Caixa ou lotérica" },
      ],
    },
    {
      id: "demissao",
      curto: "Demissão",
      nome: "Fui demitido",
      resumo: "O que libera e quando cai",
      titulo: "Saída do emprego",
      intro: "A saída do emprego libera o FGTS só em alguns casos. E quem está no saque-aniversário recebe só a multa (veja a seção seguinte).",
      passos: [
        { de: "Demissão sem justa causa, inclusive a indireta", onde: APP },
        { de: "Acordo com a empresa: até 80%" },
        { de: "Fim do contrato com data marcada" },
        { de: "Empresa fechou ou o patrão morreu" },
        { de: "Pedido de demissão e justa causa não liberam" },
        { de: "O saque depende de a empresa informar a saída", prazo: "até 10 dias" },
      ],
    },
    {
      id: "aniversario",
      curto: "Saque-aniversário",
      resumo: "Como funciona e o bloqueio",
      titulo: "Saque-rescisão ou saque-aniversário",
      intro: "Todo trabalhador começa no saque-rescisão. O saque-aniversário é opcional e muda o que você recebe se for demitido. As duas regras valem pra todas as suas contas do FGTS ao mesmo tempo.",
      passos: [
        { de: "Saque-rescisão é o padrão" },
        { de: "Saque-aniversário: uma parte do saldo todo ano", prazo: "até o fim do 2º mês após o aniversário" },
        { de: "Demitido no saque-aniversário: só a multa" },
        { de: "Voltar ao saque-rescisão leva 25 meses", onde: APP, prazo: "25º mês após o pedido" },
        { de: "Empréstimo com o saque-aniversário trava o saldo" },
      ],
    },
    {
      id: "doenca",
      curto: "Doença",
      nome: "Doença grave",
      resumo: "Quem pode e o que levar",
      titulo: "Doença grave e deficiência",
      intro: "Vale quando a doença é sua ou de um dependente seu.",
      passos: [
        { de: "Câncer, HIV, estágio terminal e doença rara" },
        { de: "A lista do FGTS é maior que a da lei", onde: { nome: "Portal do FGTS, Saque por Doenças Graves", url: U_DOENCA } },
        { de: "O que levar no pedido por doença" },
        { de: "Órtese ou prótese pra pessoa com deficiência" },
      ],
    },
    {
      id: "moradia",
      curto: "Casa própria",
      resumo: "As condições da lei",
      titulo: "Casa própria",
      intro: "Todo uso do FGTS na moradia passa por um banco ou por uma administradora de consórcio.",
      passos: [
        { de: "Comprar a casa própria", onde: { nome: "Portal do FGTS, FGTS na Moradia Própria", url: U_MORADIA } },
        { de: "Pagar parcelas ou quitar o financiamento" },
        { de: "Quando não dá pra usar na moradia" },
      ],
    },
    {
      id: "outros",
      curto: "Outros casos",
      nome: "Outros casos da lei",
      resumo: "Aposentadoria, morte, desastre e conta parada",
      titulo: "Outros casos da lei",
      passos: [
        { de: "Aposentadoria ou 70 anos" },
        { de: "Morte do trabalhador" },
        { de: "3 anos fora do FGTS ou saldo abaixo de R$ 80" },
        { de: "Desastre natural: até 90 dias", prazo: "até 90 dias do reconhecimento" },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "Documento de identificação com foto",
      "CPF ou número do PIS/PASEP/NIS",
      "Carteira de Trabalho",
      "Dados de uma conta bancária no seu nome, de qualquer banco",
      "Termo de rescisão, se a saída foi até 10/11/2017 ou se a empresa não comunicou o desligamento",
      "Para doença grave: o Relatório Médico de Doenças Graves do FGTS, exames e laudos",
      "Para dependente doente: documento que prova a dependência e a identidade dele",
      "Para órtese ou prótese: laudo e prescrição médica",
    ],
  },
  cuidados: [
    { titulo: "Saque-aniversário muda a demissão", texto: "Quem está no saque-aniversário e é demitido sem justa causa saca só a multa de 40%. A volta ao saque-[rescisão](/guias/rescisao-o-que-receber-e-prazo) leva 25 meses pra valer." },
    { titulo: "A liberação de 2025 não vale pra demissões novas", texto: "Uma medida provisória de dezembro de 2025 liberou o saldo retido de quem estava no saque-aniversário e foi demitido até 23/12/2025. Quem é demitido depois dessa data continua com o saldo retido." },
    { titulo: "Empréstimo trava a volta", texto: "Com empréstimo garantido pelo saque-aniversário, parte do saldo fica bloqueada e não dá pra voltar ao saque-rescisão." },
    { titulo: "A conta tem de ser sua", texto: "A conta indicada no app FGTS pra receber o dinheiro tem de estar no seu nome. Pode ser da Caixa ou de outro banco." },
  ],
  faq: [
    { p: "FGTS: quando posso sacar?", r: "Nos casos da lei: demissão sem justa causa (inclusive a indireta), acordo com a empresa (até 80%), fim de contrato a prazo, [aposentadoria](/guias/como-dar-entrada-na-aposentadoria), 70 anos, casa própria, doença grave sua ou de dependente, morte do trabalhador, desastre natural e outros. Pedido de demissão e [justa causa](/guias/demissao-por-justa-causa) não liberam o saldo." },
    { p: "Saque-aniversário do FGTS: como funciona?", r: "É opcional. Você recebe todo ano uma parte do saldo no mês do aniversário. Em troca, se for demitido sem justa causa, saca só a multa de 40%. A volta ao saque-rescisão só vale no 25º mês depois do pedido." },
    { p: "FGTS na demissão: quanto tempo cai?", r: "Se a empresa já informou a dispensa e você tem conta indicada no app FGTS, o dinheiro entra em até 5 dias úteis. A empresa tem até 10 dias, do fim do contrato, pra comunicar a saída." },
    { p: "Posso sacar o FGTS por doença?", r: "Pode, se você ou um dependente tem uma das doenças aceitas: a lei cita câncer, HIV, estágio terminal e doença rara, e a página do FGTS lista outras. O pedido vai com relatório médico e exames, e a Perícia Médica Federal confirma." },
    { p: "Posso usar o FGTS para comprar imóvel?", r: "Pode, com pelo menos 3 anos de trabalho com FGTS, numa compra nas condições do Sistema Financeiro da Habitação, e se você não tem outro imóvel na cidade onde mora nem outro financiamento desse sistema. O uso passa por um banco." },
    { p: "Quem pede demissão pode sacar o FGTS?", r: "Não pela saída. O saldo fica na conta e só pode ser sacado por outro motivo da lei, como a aposentadoria ou a compra da casa própria." },
    { p: "Como consultar o saldo do FGTS?", r: "Pelo app FGTS, que mostra o saldo e o extrato. Também há atendimento nas agências da Caixa e pelo telefone 0800 726 0207." },
    { p: "Por que tenho saldo no FGTS e não consigo sacar?", r: "O FGTS só sai nos casos que a lei lista, como demissão sem justa causa, aposentadoria, casa própria ou doença grave. Pedido de demissão e justa causa não liberam o saldo. Quem está no saque-aniversário e é demitido saca só a multa de 40%, e quem fez empréstimo com o saque-aniversário fica com parte do saldo bloqueada." },
    { p: "Como sacar o FGTS de pessoa que faleceu?", r: "Pelo app FGTS, em \"Meus Saques\", \"Outras Situações de Saques\" e o motivo \"Falecimento do Trabalhador\", com os documentos pedidos no app. Na agência da Caixa, a página do FGTS pede, entre os documentos, a declaração de dependentes do instituto oficial de previdência, federal, estadual ou municipal. Sem dependentes, o saldo vai pros herdeiros indicados em alvará judicial, sem precisar de [inventário](/guias/inventario-extrajudicial)." },
    { p: "Quanto dá pra sacar do FGTS em caso de enchente ou calamidade?", r: "O Decreto 5.113/2004 limita o saque a R$ 6.220,00 de cada conta, sem passar do saldo, por desastre, valor fixado em 2012 e em vigor em novembro de 2026. Entre um saque e outro tem de haver pelo menos 12 meses, salvo autorização do Ministério do Trabalho em casos justificados, e enchentes, enxurradas e alagamentos estão na lista de desastres do decreto. O pedido só abre depois que o município é habilitado na Caixa e vai até 90 dias da publicação do reconhecimento da emergência ou da calamidade." },
    { p: "Quem tem fibromialgia pode sacar o FGTS?", r: "A fibromialgia não está na lista de doenças graves que liberam o saque na página oficial do FGTS, consultada em 29/11/2026. A lista completa e os documentos estão na página \"Saque por Doenças Graves\" do Portal do FGTS." },
  ],
  ajuda: "Procure a Caixa, numa agência ou pelo 0800 726 0207, se o saque não aparecer liberado no app ou se houver dado seu errado no cadastro. Se a empresa não depositou o FGTS ou não comunicou a sua saída, procure o sindicato, a Defensoria Pública ou um advogado trabalhista. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a carteira de trabalho, o termo de rescisão e os laudos. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O texto da resolução de 2025 do Conselho Curador sobre o empréstimo do saque-aniversário. Lemos só o resumo no Portal do FGTS.",
    "O texto da medida provisória de dezembro de 2025 e se ela virou lei.",
    "A norma que amplia a lista de doenças graves aceitas pelo FGTS além das citadas na lei.",
    "As páginas de FGTS no site da Caixa, que não abriram na nossa leitura.",
    "O prazo atual pra empresa depositar o FGTS da rescisão e a multa.",
    "O que acontece com o saque-aniversário que não é retirado no prazo.",
  ],
  relacionados: ["rescisao-o-que-receber-e-prazo", "seguro-desemprego-quem-tem-direito"],
};
