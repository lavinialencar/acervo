// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/provaDeVida.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de
// docs/pesquisa/guia-prova-de-vida.md (lidos na fonte oficial em 29/11/2026: Lei 8.212/1991, art. 69, e
// Lei 14.199/2021 no Planalto; páginas do INSS, da Secom e do Governo Digital no gov.br, de 2024 a 2026).
// As portarias da prova de vida não foram lidas: o Diário Oficial bloqueou. O guia usa a lei e o que o INSS
// publicou sobre elas, e o resto ficou em naoVerificado. Nenhum valor é calculado aqui.
import type { GuiaSite } from "../data/tipos";
import { guiaProvaDeVida as app } from "../../../app/src/data/guias/provaDeVida";

const MEU_INSS = { nome: "Meu INSS (site ou aplicativo), serviço Prova de Vida, ou telefone 135", url: "https://meu.inss.gov.br" };
const BANCO = { nome: "Agência do banco onde você recebe o benefício" };

export const guia: GuiaSite = {
  slug: "prova-de-vida-inss",
  ordem: 39,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Prova de vida do INSS: como fazer e quem precisa fazer em 2026",
  tituloSeo: "Prova de vida do INSS: como fazer e como consultar",
  descricao: "Desde 2023, o próprio INSS faz a prova de vida cruzando dados. Só quem recebe aviso faz, no banco ou no Meu INSS. Como saber se é com você e os golpes.",
  resumo: "A prova de vida é anual, mas desde 2023 o próprio INSS faz a checagem, cruzando dados do governo, como o voto nas eleições. Quem não aparece em nenhuma base recebe aviso e faz a prova de vida no banco ou pelo Meu INSS.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "celular",
  tema: "inss",
  secoes: [
    {
      id: "como-funciona",
      curto: "Como funciona",
      resumo: "O INSS cruza os dados sozinho",
      titulo: "Como funciona hoje: o INSS cruza os dados",
      intro: "A prova de vida é a confirmação, uma vez por ano, de que quem recebe o benefício está vivo. Desde 2023, quem faz essa checagem é o próprio INSS.",
      passos: [
        { de: "A lei manda comprovar todo ano", prazo: "1 vez por ano" },
        { de: "O INSS faz sozinho, cruzando dados" },
        { de: "Ir ao banco deixou de ser obrigação" },
        { de: "O que conta como prova de vida" },
        { de: "Votar nas eleições de 2026 contou" },
        { de: "Conta da última prova de vida, por 10 meses", prazo: "10 meses" },
      ],
    },
    {
      id: "quem",
      curto: "Quem precisa",
      resumo: "Benefícios de longa duração",
      titulo: "Quem precisa",
      passos: [
        { de: "Benefícios de longa duração" },
        { de: "Quem não precisa" },
        { de: "Servidor federal aposentado: outro sistema" },
      ],
    },
    {
      id: "aviso",
      curto: "Recebi o aviso",
      resumo: "No banco ou no Meu INSS",
      titulo: "Recebi o aviso: como fazer a prova de vida",
      intro: "O INSS só chama quem não foi encontrado em nenhuma fonte de dados.",
      passos: [
        { de: "Só é chamado quem não aparece nos dados" },
        { de: "O aviso vem pelo WhatsApp do Governo do Brasil e pelo banco" },
        { de: "No banco, com documento com foto", onde: BANCO },
        { de: "Pelo celular, no Meu INSS, com biometria facial", onde: MEU_INSS },
        { de: "Procurador ou representante pode fazer" },
        { de: "80 anos ou mais, ou dificuldade de locomoção" },
      ],
    },
    {
      id: "consultar",
      curto: "Já fiz?",
      nome: "Já fiz a prova de vida?",
      resumo: "A data no Meu INSS ou no 135",
      titulo: "Como saber se a prova de vida já foi feita",
      passos: [
        { de: "No Meu INSS aparece a data da última", onde: MEU_INSS },
      ],
    },
    {
      id: "se-nao-fizer",
      curto: "Se não fizer",
      resumo: "A lei permite bloquear o pagamento",
      titulo: "O que acontece se a prova de vida não for feita",
      intro: "Até 31/12/2026, não achamos a portaria que diz se o bloqueio está valendo. Abaixo, a lei e o que o governo publicou.",
      passos: [
        { de: "A lei permite bloquear o pagamento" },
        { de: "Em 2025, o bloqueio foi suspenso por 6 meses", prazo: "6 meses" },
      ],
    },
    {
      id: "exterior",
      curto: "Mora fora",
      nome: "Moro fora do Brasil",
      resumo: "Atestado de vida de 90 dias",
      titulo: "Quem mora no exterior",
      intro: "Pra quem mora fora do Brasil, o INSS pede a comprovação uma vez por ano, no mês do aniversário, pra evitar o bloqueio do pagamento e a suspensão do benefício.",
      passos: [
        { de: "Atestado de vida no consulado", onde: { nome: "Consulado ou embaixada do Brasil no país onde você mora" } },
        { de: "Formulário do INSS, com notário e apostila", onde: { nome: "INSS, formulários de acordos internacionais", url: "https://www.gov.br/inss/pt-br/direitos-e-deveres/acordos-internacionais/formularios" } },
        { de: "O documento vale 90 dias", prazo: "90 dias" },
        { de: "Envio pelo Meu INSS ou pelos Correios", onde: { nome: "Meu INSS, Acordo Internacional - Solicitar Atualização de Atestado de Vida", url: "https://meu.inss.gov.br" } },
      ],
    },
    {
      id: "golpe",
      curto: "Golpe",
      nome: "É golpe?",
      resumo: "O que o INSS não pede",
      titulo: "Golpe: o que o INSS não faz",
      passos: [
        { de: "A mensagem verdadeira não pede dado nem manda link" },
        { de: "O INSS não liga nem vai à sua casa pra isso" },
        { de: "SMS com número de telefone é golpe" },
        { de: "Não precisa comprar nada do banco" },
        { de: "Visita de falso servidor: onde denunciar", onde: { nome: "Fala.BR ou telefone 135", url: "https://gov.br/falabr" } },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter à mão",
    itens: [
      "Documento oficial com foto, pra fazer no banco",
      "Celular com o aplicativo Meu INSS, pra fazer por biometria facial",
      "Acesso ao Meu INSS, pra ver a data da última prova de vida",
      "Se for por procurador: procuração cadastrada no INSS",
      "No exterior: atestado de vida do consulado ou formulário do INSS apostilado, com até 90 dias",
    ],
  },
  cuidados: [
    { titulo: "A lei e o INSS falam de datas diferentes", texto: "A lei fala no mês do aniversário. O INSS diz que, desde 2024, conta da última prova de vida processada. Pra quem mora fora, a página do INSS ainda fala no mês do aniversário." },
    { titulo: "Mensagem que pede dado é golpe", texto: "O INSS diz que a mensagem oficial não pede CPF nem endereço e não manda link, e que ele não liga nem vai à casa de ninguém pedir dados ou pagamento pra prova de vida." },
    { titulo: "Votar não é a única forma", texto: "Quem não votou continua no cruzamento de dados. O INSS só manda aviso quando não acha nenhum registro." },
    { titulo: "Não achamos se o bloqueio está valendo", texto: "Até 31/12/2026, não achamos portaria que diga se o bloqueio por falta de prova de vida está suspenso. A situação do seu benefício aparece no Meu INSS e no 135." },
  ],
  faq: [
    { p: "Prova de vida INSS: como fazer?", r: "Na maioria dos casos, o INSS faz sozinho, cruzando dados. Se você receber aviso, dá pra fazer no banco onde recebe, com documento oficial com foto, ou no site ou no aplicativo Meu INSS, por biometria facial." },
    { p: "Prova de vida INSS: quem precisa fazer em 2026?", r: "Todo benefício ativo de longa duração, como aposentadoria, pensão e [auxílio por incapacidade](/guias/auxilio-por-incapacidade-pericia-inss) com mais de um ano. A pessoa precisa agir quando o INSS não a encontra nos dados e avisa, pelo WhatsApp do Governo do Brasil ou pelo banco." },
    { p: "Prova de vida INSS: como saber se preciso fazer?", r: "No Meu INSS, no serviço Prova de Vida, aparece a data da última prova de vida se a situação estiver regularizada. Também dá pra perguntar no 135, de segunda a sábado, das 7h às 22h." },
    { p: "Prova de vida INSS: como fazer pelo celular?", r: "Pelo aplicativo ou pelo site Meu INSS, por biometria facial. Não precisa ir a uma agência do INSS." },
    { p: "Prova de vida INSS para quem mora no exterior: como fazer?", r: "Uma vez por ano: atestado de vida no consulado, ou formulário do INSS assinado na frente de notário e apostilado, entre outras formas. O documento vale 90 dias e vai pelo Meu INSS ou pelos Correios, nunca por e-mail." },
    { p: "Prova de vida INSS: de quanto em quanto tempo?", r: "Uma vez por ano. A lei fala no mês do aniversário; o INSS diz que, desde 2024, conta da última prova de vida processada e que tem 10 meses a partir dela pra achar um novo registro seu." },
    { p: "Votar vale como prova de vida do INSS?", r: "Vale. O TSE manda ao INSS quem votou, e em 2026 o voto no primeiro ou no segundo turno pôde atualizar a prova de vida sozinho." },
  ],
  ajuda: "Ligue no 135 ou procure o banco ou uma agência do INSS se a prova de vida não aparecer no Meu INSS ou se o pagamento parar. Quem mora fora pode procurar o consulado pro atestado de vida. Se o benefício foi suspenso ou cessado e não voltou, procure a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a fonte. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, os documentos do benefício e o atestado de vida. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se o bloqueio por falta de prova de vida está suspenso: a última suspensão que lemos é a de janeiro de 2025, e até 31/12/2026 não achamos outra.",
    "O texto das portarias do INSS e do Ministério da Previdência sobre a prova de vida: o Diário Oficial bloqueou a leitura.",
    "Quantos dias há depois do aviso e quando o benefício é suspenso ou cessado: as regras que achamos são de 2023 e não confirmamos que valem hoje.",
    "Como pedir hoje o atendimento em casa que a lei prevê pra quem tem 80 anos ou mais ou dificuldade de locomoção.",
    "Se a biometria facial do Meu INSS pede CNH ou biometria do TSE, como pede a prova de vida no aplicativo gov.br.",
    "Como cadastrar procurador pra prova de vida.",
  ],
  relacionados: ["como-dar-entrada-na-aposentadoria", "calendario-inss-2027-pagamento", "revisao-da-aposentadoria-prazo", "bpc-loas-quem-tem-direito", "auxilio-por-incapacidade-pericia-inss", "golpe-do-pix-o-que-fazer", "mudei-de-endereco"],
};
