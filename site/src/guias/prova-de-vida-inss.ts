// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, todo passo inline. Os fatos vêm de
// docs/pesquisa/guia-prova-de-vida.md (lidos na fonte oficial em 29/11/2026: Lei 8.212/1991, art. 69, e
// Lei 14.199/2021 no Planalto; páginas do INSS, da Secom e do Governo Digital no gov.br, de 2024 a 2026).
// As portarias da prova de vida não foram lidas: o Diário Oficial bloqueou. O guia usa a lei e o que o INSS
// publicou sobre elas, e o resto ficou em naoVerificado. Nenhum valor é calculado aqui.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const LEI = (inc: string) => P(`Lei 8.212/1991, art. 69, § 8º${inc} (redação da Lei 14.199/2021)`, "https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm");
const FAQ = P("INSS, Prova de Vida: confira Perguntas & Respostas (atualizada em 01/10/2026)", "https://www.gov.br/inss/pt-br/assuntos/prova-de-vida-confira-as-perguntas-respostas-sobre-o-procedimento");
const NAOSUSP = P("INSS, Prova de vida não foi suspensa (atualizada em 28/10/2026)", "https://www.gov.br/inss/pt-br/noticias/prova-de-vida-nao-foi-suspensa-e-obrigatoria-e-por-cruzamento-de-dados");
const NOVA = P("INSS, Confira como é a nova prova de vida (atualizada em 26/10/2026)", "https://www.gov.br/inss/pt-br/noticias/inss-regulamenta-nova-prova-de-vida");
const CRUZ = P("INSS, Prova de vida do INSS é feita por cruzamento de dados (atualizada em 26/10/2026)", "https://www.gov.br/inss/pt-br/noticias/prova-de-vida-do-inss-e-feita-por-cruzamento-de-dados");
const URNAS = P("INSS, Comparecimento às urnas vale como Prova de Vida (18/09/2026)", "https://www.gov.br/inss/pt-br/assuntos/noticias/comparecimento-as-urnas-vale-como-prova-de-vida-automatica-no-inss");
const TURNO2 = P("INSS, Voto no segundo turno também vale como Prova de Vida (19/10/2026)", "https://www.gov.br/inss/pt-br/assuntos/noticias/voto-no-segundo-turno-tambem-vale-como-prova-de-vida-no-inss");
const EXT = P("INSS, Comprovação de Vida de quem mora no exterior (atualizada em 29/01/2026)", "https://www.gov.br/inss/pt-br/direitos-e-deveres/acordos-internacionais/comprovacao-de-vida-para-beneficiarios-que-moram-no-exterior");
const SMS = P("INSS, INSS não envia SMS com número de telefone para prova de vida (atualizada em 28/10/2026)", "https://www.gov.br/inss/pt-br/noticias/beneficiarios-e-servidores-do-inss-estao-recebendo-sms-de-prova-de-vida-e-golpe");
const CASA = P("INSS, Alerta de golpe: INSS não está fazendo prova de vida em casa (atualizada em 28/10/2026)", "https://www.gov.br/inss/pt-br/noticias/alerta-de-golpe-inss-nao-esta-fazendo-prova-de-vida-em-casa");
const SECOM = P("Secom, INSS suspende bloqueio do benefício por falta de prova de vida por seis meses (17/01/2025)", "https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2025/janeiro/inss-suspende-bloqueio-do-beneficio-por-falta-de-prova-de-vida-por-seis-meses");
const MEU_INSS = { nome: "Meu INSS (site ou aplicativo), serviço Prova de Vida, ou telefone 135", url: "https://meu.inss.gov.br" };
const BANCO = { nome: "Agência do banco onde você recebe o benefício" };

export const guia: GuiaSite = {
  slug: "prova-de-vida-inss",
  ordem: 39,
  categoria: "trabalho-e-renda",
  pergunta: "Prova de vida do INSS: como fazer e quem precisa fazer em 2026",
  tituloSeo: "Prova de vida do INSS: como fazer e como consultar",
  descricao: "O INSS faz a prova de vida cruzando dados. Quem recebe aviso faz no banco ou no Meu INSS, por biometria. No exterior, atestado de 90 dias. Os golpes.",
  resumo: "A prova de vida é anual, mas desde 2023 o próprio INSS faz a checagem, cruzando dados do governo, como o voto nas eleições. Quem não aparece em nenhuma base recebe aviso e faz a prova de vida no banco ou pelo Meu INSS.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "celular",
  pressa: [
    { ancora: "aviso", titulo: "Recebi o aviso", sub: "no banco ou no Meu INSS" },
    { ancora: "consultar", titulo: "Já fiz a prova de vida?", sub: "a data no Meu INSS ou no 135" },
    { ancora: "exterior", titulo: "Moro fora do Brasil", sub: "atestado de vida de 90 dias" },
    { ancora: "golpe", titulo: "É golpe?", sub: "o que o INSS não pede" },
  ],
  secoes: [
    {
      id: "como-funciona",
      curto: "Como funciona",
      titulo: "Como funciona hoje: o INSS cruza os dados",
      intro: "A prova de vida é a confirmação, uma vez por ano, de que quem recebe o benefício está vivo. Desde 2023, quem faz essa checagem é o próprio INSS.",
      passos: [
        {
          titulo: "A lei manda comprovar todo ano",
          texto: "A lei diz que quem recebe benefício faz a comprovação de vida uma vez por ano, no mês do aniversário do titular, de preferência por biometria ou por outro meio que o INSS definir.",
          prazo: "1 vez por ano",
          tipoPrazo: "legal",
          fonte: LEI(""),
        },
        {
          titulo: "O INSS faz sozinho, cruzando dados",
          texto: "O INSS diz que a prova de vida é feita automaticamente, cruzando bases do governo. Quem não é encontrado nessas bases recebe aviso pra fazer a comprovação.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ,
        },
        {
          titulo: "Ir ao banco deixou de ser obrigação",
          texto: "Desde janeiro de 2023, o INSS diz que é ele quem cruza os dados, e que ir ao banco ou ao INSS pra comprovar que está vivo não é mais obrigatório. Quem quiser ainda pode fazer no banco ou pelo Meu INSS.",
          tipoPrazo: "sem_prazo",
          fonte: NAOSUSP,
        },
        {
          titulo: "O que conta como prova de vida",
          texto: "Entre os registros que o INSS usa: entrar no Meu INSS com o selo ouro, fazer empréstimo consignado com biometria, receber o benefício com biometria, atualizar o CadÚnico quando você é o responsável pela família, ir a uma agência do INSS por vontade própria e fazer perícia médica, presencial ou por telemedicina.",
          tipoPrazo: "sem_prazo",
          fonte: NAOSUSP,
        },
        {
          titulo: "Votar nas eleições de 2026 contou",
          texto: "O TSE manda ao INSS quem votou. Aposentados, pensionistas e quem recebe o BPC que votaram no primeiro ou no segundo turno de 2026 podem ter tido a prova de vida atualizada sozinha. Isso não tem relação com liberação de empréstimo consignado.",
          tipoPrazo: "sem_prazo",
          fonte: TURNO2,
        },
        {
          titulo: "Conta da última prova de vida, por 10 meses",
          texto: "O INSS diz que, desde uma portaria de março de 2024, o marco não é mais o mês do aniversário: a contagem parte da última prova de vida processada, e o INSS tem 10 meses a partir dela pra achar um novo registro seu. A lei ainda fala no mês do aniversário.",
          prazo: "10 meses",
          tipoPrazo: "regulamento",
          fonte: NAOSUSP,
        },
      ],
    },
    {
      id: "quem",
      curto: "Quem precisa",
      titulo: "Quem precisa",
      passos: [
        {
          titulo: "Benefícios de longa duração",
          texto: "Precisa de prova de vida todo benefício ativo de longa duração do INSS, como aposentadoria, pensão e auxílio por incapacidade temporária com mais de um ano.",
          tipoPrazo: "sem_prazo",
          fonte: NOVA,
        },
        {
          titulo: "Quem não precisa",
          texto: "Não precisa o benefício curto, de menos de um ano, nem o concedido há menos de um ano. Exemplos do INSS: salário-maternidade, auxílio por incapacidade temporária de menos de um ano e seguro-defeso.",
          tipoPrazo: "sem_prazo",
          fonte: NOVA,
        },
        {
          titulo: "Servidor federal aposentado: outro sistema",
          texto: "Servidor público federal aposentado e pensionista da União fazem a prova de vida no SouGov.br, no aplicativo gov.br ou no banco, no mês do aniversário. Esse caso não é do INSS.",
          tipoPrazo: "sem_prazo",
          fonte: CRUZ,
        },
      ],
    },
    {
      id: "aviso",
      curto: "Recebi o aviso",
      titulo: "Recebi o aviso: como fazer a prova de vida",
      intro: "O INSS só chama quem não foi encontrado em nenhuma fonte de dados.",
      passos: [
        {
          titulo: "Só é chamado quem não aparece nos dados",
          texto: "Quem não votou continua no cruzamento de dados. O INSS diz que só convoca o beneficiário quando não acha nenhuma fonte que confirme que ele está vivo.",
          tipoPrazo: "sem_prazo",
          fonte: URNAS,
        },
        {
          titulo: "O aviso vem pelo WhatsApp do Governo do Brasil e pelo banco",
          texto: "Quem não foi encontrado recebe mensagem de WhatsApp do Governo do Brasil, com o selo azul de conta verificada, e a mesma mensagem na Caixa Postal do aplicativo gov.br. O banco que paga o benefício também avisa, pelo aplicativo do banco ou no extrato.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ,
        },
        {
          titulo: "No banco, com documento com foto",
          texto: "Dá pra fazer na agência do banco onde você recebe o benefício, com um documento oficial com foto. Não precisa ir a uma agência do INSS.",
          tipoPrazo: "sem_prazo",
          onde: BANCO,
          documentos: ["Documento oficial com foto"],
          fonte: FAQ,
        },
        {
          titulo: "Pelo celular, no Meu INSS, com biometria facial",
          texto: "Dá pra fazer também pelo site ou pelo aplicativo Meu INSS, por biometria facial.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          fonte: FAQ,
        },
        {
          titulo: "Procurador ou representante pode fazer",
          texto: "A lei permite que a prova de vida seja feita por representante legal ou por procurador, desde que cadastrado no INSS.",
          tipoPrazo: "sem_prazo",
          fonte: LEI(", II"),
        },
        {
          titulo: "80 anos ou mais, ou dificuldade de locomoção",
          texto: "Pra quem tem 80 anos ou mais ou dificuldade de locomoção, a lei manda oferecer meios alternativos, inclusive atendimento em casa quando necessário. O banco tem de ajudar a evitar a ida à agência e, se a pessoa for, dar a ela preferência máxima no atendimento.",
          tipoPrazo: "sem_prazo",
          fonte: LEI(", IV e IV-A"),
        },
      ],
    },
    {
      id: "consultar",
      curto: "Já fiz?",
      titulo: "Como saber se a prova de vida já foi feita",
      passos: [
        {
          titulo: "No Meu INSS aparece a data da última",
          texto: "No Meu INSS, no serviço Prova de Vida, aparece a data da última prova de vida, se a situação estiver regularizada. Também dá pra perguntar no 135, de segunda a sábado, das 7h às 22h.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          fonte: FAQ,
        },
      ],
    },
    {
      id: "se-nao-fizer",
      curto: "Se não fizer",
      titulo: "O que acontece se a prova de vida não for feita",
      intro: "A gente não conseguiu ler no Diário Oficial a portaria que vale hoje. Abaixo, a lei e o que o governo publicou.",
      passos: [
        {
          titulo: "A lei permite bloquear o pagamento",
          texto: "A lei diz que o INSS pode bloquear o pagamento do benefício até a prova de vida ser feita, e que o banco pode liberar o pagamento automaticamente depois.",
          tipoPrazo: "sem_prazo",
          fonte: LEI(", V"),
        },
        {
          titulo: "Em 2025, o bloqueio foi suspenso por 6 meses",
          texto: "Uma portaria do Ministério da Previdência de janeiro de 2025 suspendeu o bloqueio por falta de prova de vida por 6 meses, a partir de 1º/01/2025, com possibilidade de prorrogar por mais 6. A gente não achou o que vale em novembro de 2026.",
          prazo: "6 meses",
          tipoPrazo: "regulamento",
          fonte: SECOM,
        },
      ],
    },
    {
      id: "exterior",
      curto: "Mora fora",
      titulo: "Quem mora no exterior",
      intro: "Pra quem mora fora do Brasil, o INSS pede a comprovação uma vez por ano, no mês do aniversário, pra evitar o bloqueio do pagamento e a suspensão do benefício.",
      passos: [
        {
          titulo: "Atestado de vida no consulado",
          texto: "Uma das formas é pedir o Atestado de Vida no posto consular brasileiro mais próximo.",
          tipoPrazo: "regulamento",
          onde: { nome: "Consulado ou embaixada do Brasil no país onde você mora" },
          fonte: EXT,
        },
        {
          titulo: "Formulário do INSS, com notário e apostila",
          texto: "Em país da Convenção da Haia, dá pra usar o formulário do INSS, assinado na frente de um notário público local e apostilado no país. Também valem o atestado de notário ou de órgão municipal, como as Juntas de Freguesia, se apostilado, e o atestado do Organismo de Ligação do país que tem acordo com o Brasil.",
          tipoPrazo: "regulamento",
          onde: { nome: "INSS, formulários de acordos internacionais", url: "https://www.gov.br/inss/pt-br/direitos-e-deveres/acordos-internacionais/formularios" },
          fonte: EXT,
        },
        {
          titulo: "O documento vale 90 dias",
          texto: "O atestado ou o formulário vale 90 dias, contados da assinatura do documento do Organismo de Ligação, da legalização no consulado ou da apostila. A apostila tem de sair em até 30 dias depois do reconhecimento da firma pelo notário ou da data do documento do órgão municipal.",
          prazo: "90 dias",
          tipoPrazo: "regulamento",
          fonte: EXT,
        },
        {
          titulo: "Envio pelo Meu INSS ou pelos Correios",
          texto: "O documento vai uma vez por ano pelo Meu INSS, no serviço \"Acordo Internacional - Solicitar Atualização de Atestado de Vida\", ou pelos Correios, pra Agência de Previdência Social de Acordos Internacionais da sua região. O INSS avisa: não envie por e-mail. Em país sem acordo de Previdência com o Brasil, o envio é pra Coordenação-Geral de Pagamento de Benefícios, em Brasília, no endereço da página do INSS.",
          tipoPrazo: "regulamento",
          onde: { nome: "Meu INSS, Acordo Internacional - Solicitar Atualização de Atestado de Vida", url: "https://meu.inss.gov.br" },
          fonte: EXT,
        },
      ],
    },
    {
      id: "golpe",
      curto: "Golpe",
      titulo: "Golpe: o que o INSS não faz",
      passos: [
        {
          titulo: "A mensagem verdadeira não pede dado nem manda link",
          texto: "A mensagem do Governo do Brasil só avisa que falta a prova de vida. O INSS diz que ela nunca pede CPF, endereço ou outro dado, nem manda link pra regularizar. Ela só pergunta se você quer continuar recebendo informações do programa.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ,
        },
        {
          titulo: "O INSS não liga nem vai à sua casa pra isso",
          texto: "O INSS diz que não liga nem vai à casa de ninguém pra tratar da prova de vida e pedir dados pessoais ou qualquer pagamento.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ,
        },
        {
          titulo: "SMS com número de telefone é golpe",
          texto: "O INSS avisa que é golpe o SMS \"PREVIDÊNCIA SOCIAL: Seu teste de vida se encontra pendente\", com um número pra ligar, e também o falso servidor com crachá que vai à casa fazer prova de vida. Na dúvida, o INSS orienta anotar o nome completo e a matrícula da pessoa e ligar de graça no 135.",
          tipoPrazo: "sem_prazo",
          fonte: SMS,
        },
        {
          titulo: "Não precisa comprar nada do banco",
          texto: "O INSS diz que ninguém precisa comprar produto ou serviço do banco pra provar que está vivo.",
          tipoPrazo: "sem_prazo",
          fonte: CRUZ,
        },
        {
          titulo: "Visita de falso servidor: onde denunciar",
          texto: "Os falsos servidores costumam pedir fotos, dados e documentos. O INSS orienta não atender nem entregar nada, e denunciar no Fala.BR ou no 135. A polícia também pode ser chamada.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Fala.BR ou telefone 135", url: "https://gov.br/falabr" },
          fonte: CASA,
        },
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
    { titulo: "O bloqueio hoje não foi confirmado", texto: "A gente não conseguiu ler a portaria que vale em novembro de 2026. A situação do seu benefício aparece no Meu INSS e no 135." },
  ],
  faq: [
    { p: "Prova de vida INSS: como fazer?", r: "Na maioria dos casos, o INSS faz sozinho, cruzando dados. Se você receber aviso, dá pra fazer no banco onde recebe, com documento oficial com foto, ou no site ou no aplicativo Meu INSS, por biometria facial." },
    { p: "Prova de vida INSS: quem precisa fazer em 2026?", r: "Todo benefício ativo de longa duração, como aposentadoria, pensão e auxílio por incapacidade com mais de um ano. A pessoa precisa agir quando o INSS não a encontra nos dados e avisa, pelo WhatsApp do Governo do Brasil ou pelo banco." },
    { p: "Prova de vida INSS: como saber se preciso fazer?", r: "No Meu INSS, no serviço Prova de Vida, aparece a data da última prova de vida se a situação estiver regularizada. Também dá pra perguntar no 135, de segunda a sábado, das 7h às 22h." },
    { p: "Prova de vida INSS: como fazer pelo celular?", r: "Pelo aplicativo ou pelo site Meu INSS, por biometria facial. Não precisa ir a uma agência do INSS." },
    { p: "Prova de vida INSS para quem mora no exterior: como fazer?", r: "Uma vez por ano: atestado de vida no consulado, ou formulário do INSS assinado na frente de notário e apostilado, entre outras formas. O documento vale 90 dias e vai pelo Meu INSS ou pelos Correios, nunca por e-mail." },
    { p: "Prova de vida INSS: de quanto em quanto tempo?", r: "Uma vez por ano. A lei fala no mês do aniversário; o INSS diz que, desde 2024, conta da última prova de vida processada e que tem 10 meses a partir dela pra achar um novo registro seu." },
    { p: "Votar vale como prova de vida do INSS?", r: "Vale. O TSE manda ao INSS quem votou, e em 2026 o voto no primeiro ou no segundo turno pôde atualizar a prova de vida sozinho." },
  ],
  ajuda: "Ligue no 135 ou procure o banco ou uma agência do INSS se a prova de vida não aparecer no Meu INSS ou se o pagamento parar. Quem mora fora pode procurar o consulado pro atestado de vida. Se o benefício foi suspenso ou cessado e não voltou, procure a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a fonte. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os documentos do benefício e o atestado de vida, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se em novembro de 2026 o bloqueio por falta de prova de vida está suspenso: a última suspensão que lemos é a de janeiro de 2025.",
    "O texto das portarias do INSS e do Ministério da Previdência sobre a prova de vida: o Diário Oficial bloqueou a leitura.",
    "Quantos dias há depois do aviso e quando o benefício é suspenso ou cessado: as regras que achamos são de 2023 e não confirmamos que valem hoje.",
    "Como pedir hoje o atendimento em casa que a lei prevê pra quem tem 80 anos ou mais ou dificuldade de locomoção.",
    "Se a biometria facial do Meu INSS pede CNH ou biometria do TSE, como pede a prova de vida no aplicativo gov.br.",
    "Como cadastrar procurador pra prova de vida.",
  ],
  relacionados: ["como-dar-entrada-na-aposentadoria", "bpc-loas-quem-tem-direito", "auxilio-por-incapacidade-pericia-inss", "golpe-do-pix-o-que-fazer", "mudei-de-endereco"],
};
