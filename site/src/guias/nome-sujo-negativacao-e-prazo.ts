// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/nomeSujo.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos seguem docs/pesquisa/guia-nome-sujo.md (consulta de 29/11/2026), só itens marcados [li na fonte]:
// CDC (Lei 8.078/1990) arts. 42, 42-A, 43, 54-A, 71, 72, 73, 104-A e 104-C, Código Civil arts. 189, 205
// e 206, Lei 12.414/2011 no Planalto; Súmulas 323, 359, 385, 404 e 548 do STJ no Arquivo Cidadão do
// STJ; páginas do Registrato no Banco Central e no gov.br.
// Sem empresa de "limpar nome", sem valor de dívida, juro ou indenização calculado.
import type { GuiaSite } from "../data/tipos";
import { guiaNomeSujo as app } from "../../../app/src/data/guias/nomeSujo";

const REGISTRATO = { nome: "Registrato, no Meu BC (Banco Central)", url: "https://www.bcb.gov.br/meubc/registrato" };

export const guia: GuiaSite = {
  slug: "nome-sujo-negativacao-e-prazo",
  ordem: 23,
  categoria: "consumo",
  app,
  pergunta: "Nome sujo: quanto tempo dura e quando sai do cadastro",
  tituloSeo: "Nome sujo: quanto tempo dura, aviso e prazo pra sair",
  descricao: "A anotação fica no máximo 5 anos e precisa de aviso por escrito antes. Pagou a dívida? O credor tem 5 dias úteis pra tirar seu nome. Com as súmulas do STJ.",
  resumo: "Nome sujo é a dívida em atraso anotada num cadastro de proteção ao crédito, e a anotação fica no máximo 5 anos. Depois que a dívida é paga por inteiro, o credor tem 5 dias úteis pra tirar o nome do cadastro, pelo entendimento do STJ. A lei também exige aviso por escrito antes da anotação. Aqui estão as regras, cada uma com a fonte.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
  tema: "contas",
  secoes: [
    {
      id: "quanto-tempo",
      curto: "Quanto tempo",
      nome: "Quanto tempo dura",
      resumo: "O limite de 5 anos",
      titulo: "Quanto tempo o nome fica sujo",
      intro: "O limite é o mesmo pra qualquer cadastro de proteção ao crédito. Ele é um teto: o nome pode sair antes, com o pagamento.",
      passos: [
        { de: "No máximo 5 anos", prazo: "até 5 anos" },
        { de: "Cobrança prescrita não pode atrapalhar seu crédito" },
        { de: "O prazo de prescrição depende da dívida" },
      ],
    },
    {
      id: "aviso",
      curto: "Aviso",
      nome: "O aviso antes",
      resumo: "Por escrito, antes da anotação",
      titulo: "O aviso antes de negativar",
      intro: "Ninguém deve descobrir a anotação só na hora de pedir crédito. A lei exige um aviso antes.",
      passos: [
        { de: "O aviso tem que ser por escrito", prazo: "antes da anotação" },
        { de: "Quem avisa é a empresa do cadastro" },
        { de: "A carta não precisa ter aviso de recebimento" },
      ],
    },
    {
      id: "paguei",
      curto: "Paguei",
      nome: "Já paguei a dívida",
      resumo: "5 dias úteis pra sair",
      titulo: "Paguei: quando o nome sai",
      passos: [
        { de: "O credor tem 5 dias úteis pra tirar o nome", prazo: "5 dias úteis" },
      ],
    },
    {
      id: "erro",
      curto: "Anotação errada",
      nome: "A anotação está errada",
      resumo: "Correção e prazo",
      titulo: "Anotação errada ou dívida que não é sua",
      passos: [
        { de: "Você pode exigir a correção na hora", prazo: "5 dias úteis" },
        { de: "Não corrigir é crime" },
        { de: "Anotação errada e indenização" },
      ],
    },
    {
      id: "consultar",
      curto: "Consultar",
      nome: "Ver meu nome de graça",
      resumo: "O cadastro e o Registrato",
      titulo: "Como consultar o seu nome",
      passos: [
        { de: "Você tem direito de ver o que o cadastro guarda" },
        { de: "Registrato: suas dívidas com bancos, de graça", onde: REGISTRATO },
      ],
    },
    {
      id: "positivo",
      curto: "Cadastro positivo",
      resumo: "Abre sem você pedir, e dá pra cancelar",
      titulo: "Cadastro positivo",
      intro: "É outro cadastro, com lei própria. Em vez das dívidas atrasadas, ele guarda o histórico das contas pagas.",
      passos: [
        { de: "Aberto sem você pedir, com aviso em até 30 dias", prazo: "até 30 dias" },
        { de: "Cancelar ou reabrir é de graça" },
        { de: "Consulta gratuita, entregue em até 10 dias", prazo: "até 10 dias" },
        { de: "Erro corrigido em até 10 dias, em todos os cadastros", prazo: "até 10 dias" },
      ],
    },
    {
      id: "cobranca",
      curto: "Cobrança",
      nome: "Cobrança e muitas dívidas",
      resumo: "Como podem cobrar, e como repactuar",
      titulo: "Cobrança e muitas dívidas ao mesmo tempo",
      passos: [
        { de: "Cobrança sem ameaça nem constrangimento" },
        { de: "A cobrança tem que dizer quem cobra" },
        { de: "Pagou um valor cobrado a mais: devolução em dobro" },
        { de: "Muitas dívidas: o pedido de repactuação", prazo: "plano de até 5 anos" },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter em mãos",
    itens: [
      "Documento de identidade e CPF",
      "Comprovante do pagamento da dívida, com a data",
      "Carta ou mensagem que avisou da negativação, se chegou",
      "Contrato, fatura ou boleto da dívida",
      "Documento de cobrança, com nome e CPF ou CNPJ de quem cobra",
      "Conta gov.br nível prata ou ouro, pra entrar no Registrato",
      "Número de protocolo de cada pedido de correção ou de retirada",
    ],
  },
  cuidados: [
    { titulo: "5 anos é o teto, não o tempo certo", texto: "O limite de 5 anos vale pra dívida que não foi paga. Pagou, o credor tem 5 dias úteis pra tirar a anotação. E se a cobrança prescrever antes, o cadastro também não pode mais atrapalhar seu crédito." },
    { titulo: "Cadastro negativo e cadastro positivo são diferentes", texto: "O negativo guarda dívida em atraso, por até 5 anos. O positivo guarda contas pagas, por até 15 anos, e pode ser cancelado de graça a qualquer momento." },
    { titulo: "Atraso antigo continua no Registrato", texto: "O relatório de empréstimos do Banco Central não apaga o histórico. Um atraso do passado continua aparecendo nos meses em que aconteceu, mesmo depois de pago." },
    { titulo: "O Registrato mostra o que os bancos informam", texto: "Ele mostra o que os bancos e financeiras informam ao Banco Central. As páginas do BC que lemos não dizem que ele mostra as anotações dos cadastros de proteção ao crédito." },
  ],
  faq: [
    { p: "Nome sujo quanto tempo dura?", r: "No máximo 5 anos. A lei proíbe informação negativa por mais tempo que isso, e o STJ confirma esse teto. Se a dívida for paga antes, o credor tem 5 dias úteis pra tirar a anotação." },
    { p: "Depois de pagar, quanto tempo o nome fica limpo?", r: "O credor tem até 5 dias úteis, contados do pagamento da dívida inteira, pra tirar a anotação do cadastro. A regra é da Súmula 548 do STJ." },
    { p: "Nome sujo no Serasa segue as mesmas regras?", r: "As regras do Código de Defesa do Consumidor e as súmulas do STJ valem pros cadastros de proteção ao crédito em geral, seja qual for a empresa: aviso por escrito antes, no máximo 5 anos e saída em 5 dias úteis depois do pagamento." },
    { p: "Nome sujo consulta: como ver de graça?", r: "A lei garante acesso ao que os cadastros guardam sobre você e à origem de cada dado. No cadastro positivo, a lei diz que a consulta é gratuita e sai em até 10 dias. As dívidas com bancos e financeiras aparecem no Registrato, do Banco Central, de graça, com conta gov.br prata ou ouro." },
    { p: "Posso ser negativado sem aviso?", r: "Não. O CDC exige aviso por escrito quando você não pediu o cadastro, e o STJ diz que quem avisa é a empresa do cadastro, antes de anotar. A carta não precisa ter aviso de recebimento." },
    { p: "Dívida caducou: sai do cadastro?", r: "Quando a cobrança prescreve, o CDC proíbe que os cadastros passem informação que atrapalhe seu crédito. O prazo de prescrição depende da dívida: o Código Civil fala em 5 anos pra dívida de valor certo num documento, e 10 anos como regra geral." },
    { p: "Nome sujo pode abrir conta em banco?", r: "A gente não achou norma do Banco Central sobre abrir conta com o nome negativado, nem proibindo nem garantindo. Pergunte ao banco quais são as regras dele." },
    { p: "Nome sujo impede de arrumar emprego?", r: "Nenhuma lei federal que a gente leu proíbe contratar quem está com o nome sujo, nem autoriza recusar por isso: a decisão é de cada empresa, dentro do que a lei proíbe. A Lei 9.029/1995 proíbe prática discriminatória pra entrar ou continuar num emprego. A lista de motivos dela cita sexo, origem, raça, cor, estado civil, situação familiar, deficiência, reabilitação profissional e idade, e termina com entre outros, sem falar de dívida." },
    { p: "Nome sujo bloqueia a CNH?", r: "Os requisitos do Código de Trânsito pra tirar a CNH são ser penalmente imputável, saber ler e escrever e ter documento de identidade: estar com o nome num cadastro de proteção ao crédito não está entre eles. Numa ação de cobrança, o CPC deixa o juiz tomar medidas pra garantir o cumprimento da ordem judicial, inclusive quando a ação é por dinheiro. Em 2023, o STF entendeu, na ADI 5941, que essas medidas podem incluir apreender a CNH e suspender o direito de dirigir, desde que não avancem sobre direitos fundamentais e sejam proporcionais e razoáveis." },
    { p: "Nome sujo impede de tirar passaporte?", r: "As condições do decreto do [passaporte](/guias/como-tirar-passaporte) comum são ser brasileiro, comprovar a identidade, estar quite com o [serviço militar](/guias/alistamento-militar-prazo), comprovar que votou, justificou ou pagou a multa eleitoral, pagar a taxa, fazer a biometria e não ser procurado pela Justiça nem impedido judicialmente de ter passaporte. Dívida em cadastro de proteção ao crédito não está nessa lista. O impedimento judicial pode vir de uma ação de cobrança: em 2023, o STF entendeu, na ADI 5941, que o juiz pode mandar apreender o passaporte pra garantir o cumprimento da ordem judicial, desde que não avance sobre direitos fundamentais e seja proporcional e razoável." },
    { p: "Nome sujo pode abrir MEI?", r: "Os requisitos do [MEI](/guias/virei-autonomo-mei-e-carne-leao) publicados pelo Comitê Gestor do Simples Nacional incluem faturar até o teto, exercer atividade permitida, ter um só estabelecimento, não participar de outra empresa como titular, sócio ou administrador e ter no máximo 1 empregado. Estar com o nome num cadastro de proteção ao crédito não aparece nessa lista." },
    { p: "Sou obrigado a pagar uma dívida de mais de 10 anos?", r: "O Código Civil diz que a prescrição acaba com o direito de exigir a dívida e que o prazo geral é de 10 anos, quando a lei não fixa um prazo menor. Esse prazo pode recomeçar do zero uma vez, por exemplo quando o devedor reconhece a dívida, mesmo fora da Justiça. Quem paga uma dívida já prescrita não pode pedir o dinheiro de volta." },
  ],
  ajuda: "Procure o Procon quando o nome continuar no cadastro depois de 5 dias úteis do pagamento, quando a anotação estiver errada ou quando a cobrança tiver ameaça ou constrangimento. Com muitas dívidas ao mesmo tempo, a Defensoria Pública ou um órgão de defesa do consumidor podem explicar como pedir a repactuação. Pra levar o caso à Justiça, procure a Defensoria, se não puder pagar advogado, ou um advogado. Este guia organiza as regras e aponta a fonte. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o comprovante de pagamento, a carta de aviso e o contrato da dívida. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "De que data se contam os 5 anos do cadastro negativo: a lei e a Súmula 323 não dizem.",
    "Quantos dias antes da anotação o aviso precisa chegar: o CDC e as súmulas lidas não fixam número de dias.",
    "Se a consulta ao cadastro negativo nas empresas privadas tem que ser gratuita: o CDC garante o acesso, mas não achamos a palavra gratuito.",
    "O prazo de prescrição de cada tipo de dívida, como cartão, conta de consumo, cheque e empréstimo.",
    "Se a dívida prescrita pode continuar sendo cobrada fora da Justiça, por carta, telefone ou plataforma de negociação.",
    "Se acordo parcelado obriga a tirar o nome antes do pagamento total: a Súmula 548 fala em pagamento integral.",
    "Se banco pode recusar abrir conta pra quem está negativado: não achamos norma do Banco Central sobre isso.",
    "Lista oficial e atual das empresas que mantêm cadastro de proteção ao crédito: as fontes que achamos divergem.",
    "A página de pesquisa de súmulas do STJ recusou a leitura automática (403); lemos as súmulas no Arquivo Cidadão do STJ.",
  ],
  relacionados: ["como-cancelar-plano-ou-assinatura", "golpe-do-pix-o-que-fazer", "corte-de-energia-falta-de-pagamento", "mudei-de-endereco"],
};
