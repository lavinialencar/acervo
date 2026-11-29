// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Este guia ainda não existe no app: todos os passos são inline e
// seguem docs/pesquisa/guia-nome-sujo.md (consulta de 29/11/2026), só itens marcados [li na fonte]:
// CDC (Lei 8.078/1990) arts. 42, 42-A, 43, 54-A, 71, 72, 73, 104-A e 104-C, Código Civil arts. 189, 205
// e 206, Lei 12.414/2011 no Planalto; Súmulas 323, 359, 385, 404 e 548 do STJ no Arquivo Cidadão do
// STJ; páginas do Registrato no Banco Central e no gov.br.
// Sem empresa de "limpar nome", sem valor de dívida, juro ou indenização calculado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const LIDO = { consultadoEm: D, status: "lido" as const };
const CDC = (art: string) => ({ nome: `CDC (Lei 8.078/1990), ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm", ...LIDO });
const STJ = (n: number) => ({ nome: `Súmula ${n} do STJ`, url: `https://arquivocidadao.stj.jus.br/index.php/sumula-${n}`, ...LIDO });
const POSITIVO = (art: string) => ({ nome: `Lei 12.414/2011 (cadastro positivo), ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12414.htm", ...LIDO });
const CC = (art: string) => ({ nome: `Código Civil, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm", ...LIDO });
const REGISTRATO = { nome: "Registrato, no Meu BC (Banco Central)", url: "https://www.bcb.gov.br/meubc/registrato" };

export const guia: GuiaSite = {
  slug: "nome-sujo-negativacao-e-prazo",
  ordem: 23,
  categoria: "consumo",
  pergunta: "Nome sujo: quanto tempo dura e quando sai do cadastro",
  tituloSeo: "Nome sujo: quanto tempo dura, aviso e prazo pra sair",
  descricao: "Nome negativado fica no máximo 5 anos, com aviso por escrito antes. Pagou? O credor tem 5 dias úteis pra tirar. Com a lei e as súmulas do STJ.",
  resumo: "Nome sujo é a dívida em atraso anotada num cadastro de proteção ao crédito. A lei põe um limite de tempo, exige aviso antes da anotação e dá prazo pra ela sair depois do pagamento. Aqui estão as regras, cada uma com a fonte.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
  pressa: [
    { ancora: "quanto-tempo", titulo: "Quanto tempo dura", sub: "o limite de 5 anos" },
    { ancora: "paguei", titulo: "Já paguei a dívida", sub: "5 dias úteis pra sair" },
    { ancora: "consultar", titulo: "Ver meu nome de graça", sub: "o cadastro e o Registrato" },
    { ancora: "erro", titulo: "A anotação está errada", sub: "correção e prazo" },
  ],
  secoes: [
    {
      id: "quanto-tempo",
      curto: "Quanto tempo",
      titulo: "Quanto tempo o nome fica sujo",
      intro: "O limite é o mesmo pra qualquer cadastro de proteção ao crédito. Ele é um teto: o nome pode sair antes, com o pagamento.",
      passos: [
        {
          titulo: "No máximo 5 anos",
          texto: "A lei proíbe que o cadastro guarde informação negativa de um período maior que 5 anos. O STJ confirma: a anotação pode ficar até 5 anos, no máximo. A lei e a súmula não dizem de que data esses 5 anos são contados.",
          prazo: "até 5 anos",
          tipoPrazo: "legal",
          fonte: { ...CDC("art. 43, § 1º"), nome: "CDC (Lei 8.078/1990), art. 43, § 1º, e Súmula 323 do STJ" },
        },
        {
          titulo: "Cobrança prescrita não pode atrapalhar seu crédito",
          texto: "Toda dívida tem um prazo pra ser cobrada. Quando ele acaba, a lei chama isso de prescrição. Depois da prescrição, os cadastros de proteção ao crédito não podem passar nenhuma informação que impeça ou dificulte você conseguir crédito.",
          tipoPrazo: "legal",
          fonte: CDC("art. 43, § 5º"),
        },
        {
          titulo: "O prazo de prescrição depende da dívida",
          texto: "O Código Civil diz que prescreve em 5 anos a cobrança de dívida de valor certo que esteja num documento, público ou particular. Quando a lei não fixa um prazo menor, a regra geral é de 10 anos. A gente não conferiu o prazo de cada tipo de dívida.",
          tipoPrazo: "legal",
          fonte: CC("arts. 189, 205 e 206, § 5º, I"),
        },
      ],
    },
    {
      id: "aviso",
      curto: "Aviso",
      titulo: "O aviso antes de negativar",
      intro: "Ninguém deve descobrir a anotação só na hora de pedir crédito. A lei exige um aviso antes.",
      passos: [
        {
          titulo: "O aviso tem que ser por escrito",
          texto: "Se você não pediu pra ser cadastrado, a abertura do cadastro com seus dados precisa ser comunicada a você por escrito.",
          prazo: "antes da anotação",
          tipoPrazo: "legal",
          fonte: CDC("art. 43, § 2º"),
        },
        {
          titulo: "Quem avisa é a empresa do cadastro",
          texto: "Pelo STJ, a obrigação de avisar é de quem mantém o cadastro de proteção ao crédito, e o aviso vem antes da anotação. O CDC e as súmulas não fixam um número de dias de antecedência.",
          tipoPrazo: "sem_prazo",
          fonte: STJ(359),
        },
        {
          titulo: "A carta não precisa ter aviso de recebimento",
          texto: "O STJ diz que a carta que avisa da negativação não precisa ser enviada com AR, o aviso de recebimento dos Correios.",
          tipoPrazo: "sem_prazo",
          fonte: STJ(404),
        },
      ],
    },
    {
      id: "paguei",
      curto: "Paguei",
      titulo: "Paguei: quando o nome sai",
      passos: [
        {
          titulo: "O credor tem 5 dias úteis pra tirar o nome",
          texto: "Depois que a dívida foi paga por inteiro, cabe ao credor, e não a você, tirar a anotação do cadastro de inadimplentes. O prazo é de 5 dias úteis a partir do pagamento. Essa regra vem de uma súmula do STJ, o resumo do entendimento do tribunal.",
          prazo: "5 dias úteis",
          tipoPrazo: "regulamento",
          fonte: STJ(548),
        },
      ],
    },
    {
      id: "erro",
      curto: "Anotação errada",
      titulo: "Anotação errada ou dívida que não é sua",
      passos: [
        {
          titulo: "Você pode exigir a correção na hora",
          texto: "Achou informação errada sobre você? Você pode exigir a correção imediata. Quem mantém o cadastro tem 5 dias úteis pra avisar da correção quem recebeu a informação errada.",
          prazo: "5 dias úteis",
          tipoPrazo: "legal",
          fonte: CDC("art. 43, § 3º"),
        },
        {
          titulo: "Não corrigir é crime",
          texto: "Deixar de corrigir na hora uma informação que sabe, ou deveria saber, que está errada é crime previsto no Código de Defesa do Consumidor.",
          tipoPrazo: "sem_prazo",
          fonte: CDC("art. 73"),
        },
        {
          titulo: "Anotação errada e indenização",
          texto: "Se já existia outra anotação correta no seu nome, o STJ diz que a anotação errada não dá direito a indenização por dano moral. O direito de pedir o cancelamento da anotação errada continua.",
          tipoPrazo: "sem_prazo",
          fonte: STJ(385),
        },
      ],
    },
    {
      id: "consultar",
      curto: "Consultar",
      titulo: "Como consultar o seu nome",
      passos: [
        {
          titulo: "Você tem direito de ver o que o cadastro guarda",
          texto: "A lei garante acesso a tudo o que os cadastros guardam sobre você e também à origem de cada informação. Impedir ou dificultar esse acesso é crime.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CDC("art. 43"), nome: "CDC (Lei 8.078/1990), art. 43, caput, e art. 72" },
        },
        {
          titulo: "Registrato: suas dívidas com bancos, de graça",
          texto: "O Registrato, do Banco Central, reúne o que os bancos e financeiras informam ao BC: suas dívidas e se estão em dia ou em atraso, em quais bancos você tem ou teve conta, suas chaves Pix e cheques sem fundo. O serviço é gratuito. Pra entrar, você precisa de conta gov.br nível prata ou ouro, com verificação em duas etapas.",
          tipoPrazo: "sem_prazo",
          onde: REGISTRATO,
          fonte: { nome: "Banco Central, páginas do Registrato e do relatório SCR, e serviço do gov.br", url: "https://www.gov.br/pt-br/servicos/obter-relatorio-do-sistema-de-informacoes-de-credito-scr", ...LIDO },
        },
      ],
    },
    {
      id: "positivo",
      curto: "Cadastro positivo",
      titulo: "Cadastro positivo",
      intro: "É outro cadastro, com lei própria. Em vez das dívidas atrasadas, ele guarda o histórico das contas pagas.",
      passos: [
        {
          titulo: "Aberto sem você pedir, com aviso em até 30 dias",
          texto: "A lei autoriza abrir o cadastro positivo sem pedido seu. Depois de abrir, a empresa tem até 30 dias pra te avisar, sem custo, e o aviso tem que dizer como cancelar.",
          prazo: "até 30 dias",
          tipoPrazo: "legal",
          fonte: POSITIVO("art. 4º, I, e § 4º"),
        },
        {
          titulo: "Cancelar ou reabrir é de graça",
          texto: "Você pode pedir o cancelamento ou a reabertura do cadastro positivo quando quiser. O pedido é gratuito.",
          tipoPrazo: "sem_prazo",
          fonte: POSITIVO("art. 5º, I, e § 4º"),
        },
        {
          titulo: "Consulta gratuita, entregue em até 10 dias",
          texto: "Você pode ver de graça, sem precisar justificar, tudo o que está lá, inclusive o histórico e a nota de crédito, o score. A empresa tem até 10 dias pra entregar essas informações.",
          prazo: "até 10 dias",
          tipoPrazo: "legal",
          fonte: POSITIVO("art. 5º, II, e § 3º"),
        },
        {
          titulo: "Erro corrigido em até 10 dias, em todos os cadastros",
          texto: "Informação errada pode ser contestada. A correção ou o cancelamento tem que sair em até 10 dias, em todos os bancos de dados que receberam aquela informação.",
          prazo: "até 10 dias",
          tipoPrazo: "legal",
          fonte: POSITIVO("art. 5º, III"),
        },
      ],
    },
    {
      id: "cobranca",
      curto: "Cobrança",
      titulo: "Cobrança e muitas dívidas ao mesmo tempo",
      passos: [
        {
          titulo: "Cobrança sem ameaça nem constrangimento",
          texto: "Quem cobra não pode expor você ao ridículo, nem constranger ou ameaçar. Usar ameaça, coação, mentira ou atrapalhar seu trabalho, descanso ou lazer pra cobrar uma dívida é crime.",
          tipoPrazo: "sem_prazo",
          fonte: CDC("arts. 42 e 71"),
        },
        {
          titulo: "A cobrança tem que dizer quem cobra",
          texto: "Todo documento de cobrança precisa trazer o nome, o endereço e o CPF ou CNPJ de quem forneceu o produto ou serviço.",
          tipoPrazo: "sem_prazo",
          fonte: CDC("art. 42-A"),
        },
        {
          titulo: "Pagou um valor cobrado a mais: devolução em dobro",
          texto: "Quem é cobrado por um valor indevido e paga tem direito a receber de volta o dobro do que pagou a mais, com correção monetária e juros. A exceção é o engano justificável de quem cobrou.",
          tipoPrazo: "sem_prazo",
          fonte: CDC("art. 42, parágrafo único"),
        },
        {
          titulo: "Muitas dívidas: o pedido de repactuação",
          texto: "Quando a pessoa, de boa-fé, não consegue pagar todas as dívidas de consumo sem comprometer o mínimo pra viver, a lei chama isso de superendividamento. Ela pode pedir ao juiz uma audiência com todos os credores e propor um plano de pagamento de até 5 anos. Os órgãos públicos de defesa do consumidor também podem fazer essa fase de conciliação.",
          prazo: "plano de até 5 anos",
          tipoPrazo: "legal",
          fonte: { ...CDC("art. 54-A, § 1º"), nome: "CDC (Lei 8.078/1990), arts. 54-A, § 1º, 104-A e 104-C, incluídos pela Lei 14.181/2021" },
        },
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
  ],
  ajuda: "Procure o Procon quando o nome continuar no cadastro depois de 5 dias úteis do pagamento, quando a anotação estiver errada ou quando a cobrança tiver ameaça ou constrangimento. Com muitas dívidas ao mesmo tempo, a Defensoria Pública ou um órgão de defesa do consumidor podem explicar como pedir a repactuação. Pra levar o caso à Justiça, procure a Defensoria, se não puder pagar advogado, ou um advogado. Este guia organiza as regras e aponta a fonte. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o comprovante de pagamento, a carta de aviso e o contrato da dívida, e avisa o que vence, como a validade de um documento.",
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
  relacionados: ["como-cancelar-plano-ou-assinatura", "golpe-do-pix-o-que-fazer", "mudei-de-endereco"],
};
