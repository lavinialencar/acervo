// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/licencaPaternidade.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de
// docs/pesquisa/guia-licenca-paternidade.md (normas lidas na fonte oficial em 29/11/2026: Lei 15.371/2026,
// Lei 11.770/2008, CLT art. 473 pela Lei 14.457/2022, Lei 8.112/1990 e Decreto 8.737/2016 no Planalto;
// ADCT art. 10 no texto atualizado da Câmara dos Deputados; tutorial do SouGov no gov.br). Em 31/12/2026 entraram o
// Decreto 13.213/2026, que regulamenta a licença e o salário-paternidade, e a notícia do INSS de como pedir.
// O valor do salário-paternidade não é calculado aqui, de propósito. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaLicencaPaternidade as app } from "../../../app/src/data/guias/licencaPaternidade";

const RH = { nome: "Setor de pessoal ou RH da empresa" };
const MEU_INSS = { nome: "Meu INSS (site ou app) ou telefone 135", url: "https://meu.inss.gov.br" };
const SOUGOV_ONDE = { nome: "SouGov.br (site ou app), menu Solicitações", url: "https://sougov.sigepe.gov.br/sougov" };

export const guia: GuiaSite = {
  slug: "licenca-paternidade-quantos-dias",
  ordem: 32,
  categoria: "familia",
  app,
  pergunta: "Licença-paternidade: quantos dias, em 2026 e a partir de 2027",
  tituloSeo: "Licença-paternidade: quantos dias em 2026 e 2027",
  descricao: "Até 31/12/2026 são 5 dias. A Lei 15.371 sobe pra 10 em 2027, 15 em 2028 e, se a meta fiscal for cumprida, 20 em 2029. O Empresa Cidadã soma 15.",
  resumo: "Pro empregado com carteira, a licença-paternidade é de 5 dias até 31/12/2026 e de 10 a partir de 1º/01/2027. Sobe pra 15 em 2028 e, se a meta fiscal for cumprida, pra 20 em 2029. A mesma lei cria o salário-paternidade, que a Previdência paga também a doméstico, autônomo e MEI. Servidor federal tem regra própria.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "berco",
  tema: "bebe",
  linha: {
    titulo: "Pela lei nova (a partir de 2027), a partir da data provável do parto",
    resumo: "Pela lei nova, a partir de 2027",
    rotuloData: "Qual é a data provável do parto?",
    nota: "Estes prazos valem a partir de 1º de janeiro de 2027 e aparecem sem data calculada: o aviso conta pra trás e a estabilidade conta do fim da licença. Nada sai do seu aparelho.",
    marcos: [
      { quando: "30 dias antes", titulo: "Avisar a empresa, com o atestado da data provável", tipoPrazo: "legal", ancora: "aviso" },
      { quando: "no nascimento", titulo: "A licença começa a contar", tipoPrazo: "legal", ancora: "2027" },
      { quando: "10 dias", titulo: "Fim da licença em 2027 (15 em 2028)", tipoPrazo: "legal", ancora: "2027" },
      { quando: "1 mês após", titulo: "Fim da proteção contra dispensa, contado do fim da licença", tipoPrazo: "legal", ancora: "aviso" },
    ],
  },
  secoes: [
    {
      id: "2027",
      curto: "2027",
      nome: "Quantos dias em 2027",
      resumo: "10, 15 e 20 dias",
      titulo: "A partir de 1º/01/2027: 10 dias",
      intro: "A Lei 15.371/2026 vale a partir de 1º de janeiro de 2027. A licença é de quem tem carteira assinada, inclusive o empregado doméstico. O salário-paternidade, da Previdência, alcança ainda quem é autônomo, MEI ou facultativo.",
      passos: [
        { de: "10 dias em 2027, 15 em 2028 e 20 em 2029", prazo: "10, 15 ou 20 dias" },
        { de: "Os 20 dias dependem da meta fiscal" },
        { de: "Vale pra nascimento, adoção e guarda pra adoção" },
        { de: "Se a mãe ou o pai morrer, a licença passa pra quem assume a criança" },
        { de: "Conta do dia do nascimento" },
        { de: "Criança com deficiência: mais 1/3" },
        { de: "Criança com deficiência ligada ao vírus Zika: 20 dias", prazo: "20 dias" },
        { de: "Sem a mãe no registro, vale a licença-maternidade" },
      ],
    },
    {
      id: "hoje",
      curto: "Até 2026",
      nome: "Quantos dias até 2026",
      resumo: "5 dias até 31/12/2026",
      titulo: "Até 31/12/2026: 5 dias",
      intro: "A regra da Constituição, com a contagem da CLT.",
      passos: [
        { de: "Até 31/12/2026: 5 dias, pela Constituição", prazo: "5 dias" },
        { de: "Na CLT, até 31/12/2026: 5 dias seguidos", prazo: "5 dias seguidos" },
      ],
    },
    {
      id: "empresa-cidada",
      curto: "Empresa Cidadã",
      nome: "Mais 15 dias",
      resumo: "Na empresa do Empresa Cidadã",
      titulo: "Empresa Cidadã: mais 15 dias",
      intro: "O Empresa Cidadã é um programa ao qual a empresa adere se quiser. O RH da empresa sabe dizer se ela aderiu.",
      passos: [
        { de: "Mais 15 dias, além do período obrigatório", onde: RH, prazo: "+15 dias" },
        { de: "Pedir em até 2 dias úteis depois do parto", onde: RH, prazo: "2 dias úteis após o parto" },
        { de: "Durante a prorrogação, sem outro trabalho pago" },
        { de: "Em 2027, os 15 dias continuam" },
      ],
    },
    {
      id: "aviso",
      curto: "Aviso e estabilidade",
      resumo: "A partir de 2027, avisar 30 dias antes",
      titulo: "Aviso à empresa e estabilidade (a partir de 2027)",
      passos: [
        { de: "Avisar a empresa 30 dias antes", onde: RH, prazo: "30 dias antes" },
        { de: "Parto antes da hora: afastamento na hora" },
        { de: "Sem dispensa até 1 mês depois da licença", prazo: "até 1 mês após o fim" },
        { de: "Férias logo depois da licença", prazo: "30 dias antes" },
        { de: "Na licença, sem trabalho pago e cuidando da criança" },
        { de: "Dois empregos: afastar-se dos dois ao mesmo tempo", onde: RH },
      ],
    },
    {
      id: "pagamento",
      curto: "Quem paga",
      nome: "Quem paga e como pedir",
      resumo: "A empresa ou o INSS, a partir de 2027",
      titulo: "Salário-paternidade: quem paga e como pedir (a partir de 2027)",
      intro: "A lei nova cria o salário-paternidade na Previdência Social, e um decreto de 23/12/2026 diz como ele funciona. A gente não calcula o valor.",
      passos: [
        { de: "Empregado com carteira: a empresa paga", onde: RH },
        { de: "Doméstico, avulso e outros segurados: a Previdência paga" },
        { de: "Quem recebe do INSS pede no Meu INSS ou no 135", onde: MEU_INSS },
        { de: "Sem carência, com qualidade de segurado" },
        { de: "Quanto a Previdência paga" },
        { de: "Pago com a certidão e com o afastamento" },
        { de: "Não soma com benefício por incapacidade" },
      ],
    },
    {
      id: "servidor",
      curto: "Servidor",
      nome: "Servidor público",
      resumo: "A regra do servidor federal",
      titulo: "Servidor público federal",
      intro: "Servidor federal segue a Lei 8.112. A lei nova não altera a Lei 8.112. Servidor estadual e municipal segue o estatuto do seu ente, que a gente não conferiu.",
      passos: [
        { de: "5 dias consecutivos", prazo: "5 dias seguidos" },
        { de: "Mais 15 dias, pedidos em 2 dias úteis", prazo: "2 dias úteis após o nascimento" },
        { de: "O pedido é no SouGov", onde: SOUGOV_ONDE },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "Certidão de nascimento do bebê",
      "Na adoção: registro de adoção ou termo judicial de guarda",
      "No Empresa Cidadã: o pedido dos 15 dias em até 2 dias úteis depois do parto",
      "No Empresa Cidadã: comprovante de programa ou atividade sobre paternidade responsável",
      "A partir de 2027: atestado médico com a data provável do parto, pra avisar a empresa 30 dias antes",
      "Servidor federal: certidão ou aviso de nascimento, anexados no SouGov.br",
    ],
  },
  cuidados: [
    { titulo: "O prazo do Empresa Cidadã é curto", texto: "Os 15 dias extras dependem de pedir em até 2 dias úteis depois do parto. O servidor federal tem o mesmo prazo pra pedir a prorrogação." },
    { titulo: "A virada é em 1º/01/2027", texto: "A lei nova vale a partir de 1º de janeiro de 2027. Nem ela nem o decreto de 23/12/2026 dizem como fica a licença de quem teve filho no fim de 2026 e entra em janeiro ainda afastado." },
    { titulo: "Os 20 dias de 2029 não são garantidos", texto: "Eles dependem do cumprimento de uma meta fiscal. Se a meta não for cumprida, os 20 dias ficam pra depois." },
    { titulo: "Licença é pra ficar com a criança", texto: "Na prorrogação do Empresa Cidadã, na do servidor federal e, a partir de 2027, na própria licença, a lei proíbe outro trabalho pago. No Empresa Cidadã, o decreto abre exceção pro contrato que você já tinha antes. Na prorrogação, descumprir faz perder o direito. No salário-paternidade, o pagamento é suspenso." },
  ],
  faq: [
    { p: "Licença-paternidade: quantos dias?", r: "Até 31/12/2026, 5 dias. A partir de 1º/01/2027, 10 dias; a partir de 2028, 15; a partir de 2029, 20, se a meta fiscal for cumprida. Na empresa do Empresa Cidadã, somam-se 15 dias." },
    { p: "Licença-paternidade 2027: quantos dias?", r: "10 dias, a partir de 1º de janeiro de 2027, pela Lei 15.371/2026." },
    { p: "Licença-paternidade começa a contar a partir de quando?", r: "Até 31/12/2026, a CLT fala em 5 dias consecutivos, contados da data do nascimento do filho. A partir de 1º/01/2027, a Lei 15.371 diz que conta da data do nascimento, da [adoção](/guias/adocao-como-adotar) ou da guarda, e prorroga se a mãe ou o bebê ficar internado." },
    { p: "Licença-paternidade: são 5 dias úteis ou corridos? Conta sábado e domingo?", r: "Até 31/12/2026, a CLT fala em 5 dias consecutivos, ou seja, seguidos. A Lei 8.112, do servidor federal, também. Nenhuma das duas fala em dias úteis. Os dias úteis aparecem só no prazo de 2 dias pra pedir os 15 dias extras. Não achamos norma sobre feriado." },
    { p: "Licença-paternidade CLT: quem paga?", r: "Até 31/12/2026, a CLT diz que o empregado falta os 5 dias sem prejuízo do salário. A partir de 1º/01/2027, há o salário-paternidade: pro empregado, a empresa paga e depois é reembolsada; pro doméstico e outros segurados, a Previdência paga direto." },
    { p: "Como pedir o salário-paternidade?", r: "Pela regra geral, quem tem carteira assinada recebe da empresa. O doméstico, o intermitente, o empregado de MEI, quem tem jornada parcial e ganha abaixo do limite mínimo mensal de contribuição e os outros segurados pedem ao INSS a partir de 1º/01/2027, no Meu INSS, em \"Novo Pedido\", ou pelo telefone 135, com a certidão de nascimento, o termo de adoção ou o termo de guarda. Não há carência, mas é preciso ter qualidade de segurado." },
    { p: "MEI e autônomo têm licença-paternidade?", r: "A licença da Lei 15.371 é do empregado com carteira. O MEI e o autônomo que são segurados do INSS têm o salário-paternidade a partir de 1º/01/2027: 10 dias nesse ano, pagos direto pela Previdência, com a condição de parar de trabalhar nesse período." },
    { p: "Licença-paternidade de servidor público: quantos dias?", r: "O servidor federal tem 5 dias consecutivos, mais 15 se pedir em até 2 dias úteis depois do nascimento ou da adoção. Servidor estadual e municipal segue o estatuto do seu ente." },
    { p: "Quem adota tem licença-paternidade?", r: "Tem. Até 31/12/2026, a CLT inclui adoção e [guarda compartilhada](/guias/guarda-compartilhada-como-funciona) nos 5 dias. A partir de 2027, a lei nova vale pra adoção e guarda judicial pra adoção. O Empresa Cidadã também vale na adoção." },
  ],
  ajuda: "Pergunte no RH se a empresa aderiu ao Empresa Cidadã. Servidor fala com a área de gestão de pessoas do seu órgão. Se a licença for negada ou houver dispensa no período de proteção, procure o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a certidão de nascimento e os outros documentos. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se os 20 dias do caso do vírus Zika (CLT, art. 473, § 2º) somam com o aumento de 1/3 da lei nova: nenhuma das duas leis diz.",
    "Como fica a licença de quem teve filho no fim de 2026 e continua de licença em 2027: nem a lei nem o decreto dizem.",
    "Como a empresa pede o reembolso do salário-paternidade: o decreto deixa as condições com a Receita Federal, e não lemos esse ato.",
    "Se feriado no meio da licença muda a contagem: não achamos norma sobre isso.",
    "Se o aumento de 1/3 da criança com deficiência entra também no salário-paternidade que o INSS paga: a lei fala no período da licença, e o decreto não trata do acréscimo. Uma página do INSS diz que o afastamento aumenta 1/3.",
    "Se os servidores federais terão 10, 15 e 20 dias: a Lei 15.371 não altera a Lei 8.112, e não achamos orientação do governo federal até 31/12/2026.",
    "Licença de servidor estadual e municipal.",
    "Em que ano a meta das contas públicas vai ser conferida pros 20 dias: a lei fala em \"segundo ano\", sem dizer contado de quando.",
  ],
  relacionados: ["bebe-nasceu-registro-e-documentos", "direitos-da-gestante-e-pre-natal", "segunda-via-de-certidao", "rescisao-o-que-receber-e-prazo", "carteira-de-trabalho-digital-primeiro-emprego"],
};
