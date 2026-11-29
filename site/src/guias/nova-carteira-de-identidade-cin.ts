// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, todo passo inline. Os fatos vêm de
// docs/pesquisa/guia-carteira-identidade-cin.md (lidos na fonte oficial em 29/11/2026: Decreto 10.977/2022
// compilado, Decreto 11.797/2023, Lei 7.116/1983 e Lei 14.534/2023 no Planalto; páginas do Governo Digital e
// do Ministério da Gestão no gov.br; página de agendamento da Polícia Civil do Pará; Poupatempo de São Paulo).
// O decreto é norma regulamentar, por isso as regras dele aparecem como regra do órgão.
// Taxa de 2ª via e de cartão muda por estado e não entra com número, de propósito.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const DEC = (art: string) => ({ nome: `Decreto 10.977/2022, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/decreto/d10977.htm", consultadoEm: D, status: "lido" as const });
const L7116 = (art: string) => ({ nome: `Lei 7.116/1983, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/1980-1988/l7116.htm", consultadoEm: D, status: "lido" as const });
const L14534 = (art: string) => ({ nome: `Lei 14.534/2023, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14534.htm", consultadoEm: D, status: "lido" as const });
const FAQ = { nome: "Governo Digital, Dúvidas Frequentes sobre a CIN (gov.br)", url: "https://www.gov.br/governodigital/pt-br/identidade/cin/perguntas-frequentes-sobre-a-cin", consultadoEm: D, status: "lido" as const };
const ONDE_URL = "https://www.gov.br/governodigital/pt-br/identidade/cin/duvidas-frequentes-sobre-a-cin-campanha";
const ONDE = { nome: "Governo Digital, Onde emitir a sua nova Carteira de Identidade? (gov.br)", url: ONDE_URL, consultadoEm: D, status: "lido" as const };
const MGI = { nome: "Ministério da Gestão, Perguntas e Respostas sobre a nova Carteira de Identidade Nacional", url: "https://www.gov.br/gestao/pt-br/identidade-nacional", consultadoEm: D, status: "lido" as const };
const MGI_APP = { nome: "Ministério da Gestão, notícia de 16/01/2026 sobre a CIN, e Governo Digital, Carteira de documentos digitais", url: "https://www.gov.br/gestao/pt-br/assuntos/noticias/2026/janeiro/cin-facilita-vida-de-pais-que-desejam-abrir-conta-bancaria-para-filhos-menores-de-idade", consultadoEm: D, status: "lido" as const };
const PA_URL = "https://www.pc.pa.gov.br/servico/agendamento-para-emissao-da-carteira-de-identidade";
const PA = { nome: "Polícia Civil do Pará, Agendamento para emissão da Carteira de Identidade", url: PA_URL, consultadoEm: D, status: "lido" as const };
const SP = { nome: "Poupatempo (São Paulo), Obter Carteira de Identidade Nacional", url: "https://www.poupatempo.sp.gov.br/carta/D97C3844-A2D9-4C9E-B364-CB4FEB26A1FB", consultadoEm: D, status: "lido" as const };
const LISTA = { nome: "Lista de agendamento de cada estado (gov.br)", url: ONDE_URL };
const ORGAO = { nome: "Órgão de identificação do seu estado" };
const APP_GOV = { nome: "Aplicativo gov.br, em Carteira de documentos" };

export const guia: GuiaSite = {
  slug: "nova-carteira-de-identidade-cin",
  ordem: 40,
  categoria: "documentos-e-golpe",
  pergunta: "Nova carteira de identidade (CIN): como tirar, agendar e ter a digital",
  tituloSeo: "Nova carteira de identidade (CIN): como tirar e agendar",
  descricao: "A CIN usa o CPF como número, a 1ª via em papel é gratuita e o RG antigo vale até 2032. Validade de 5 ou 10 anos, ou sem prazo a partir dos 60.",
  resumo: "A Carteira de Identidade Nacional, a CIN, é a carteira de identidade no padrão novo, com o CPF como número. Quem emite é o órgão de identificação do seu estado. A primeira via em papel é gratuita, e depois dela você baixa a versão digital no app gov.br.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "cartao",
  pressa: [
    { ancora: "como-tirar", titulo: "Quero tirar a minha", sub: "onde agendar e o que levar" },
    { ancora: "rg-antigo", titulo: "Meu RG antigo ainda vale?", sub: "até 2032" },
    { ancora: "digital", titulo: "A CIN no celular", sub: "no app gov.br" },
    { ancora: "custo", titulo: "Quanto custa", sub: "o que é de graça e o que é pago" },
  ],
  linha: {
    titulo: "Validade da CIN, contada da data em que ela foi expedida",
    rotuloData: "Quando a sua CIN foi expedida?",
    nota: "A validade depende da idade que a pessoa tinha no dia da expedição. Confira a data de validade impressa na sua carteira. Nada sai do seu aparelho.",
    marcos: [
      { quando: "5 anos", meses: 60, titulo: "Vence, se você tinha de zero a onze anos na expedição", tipoPrazo: "regulamento", ancora: "validade" },
      { quando: "10 anos", meses: 120, titulo: "Vence, se você tinha de doze a cinquenta e nove anos", tipoPrazo: "regulamento", ancora: "validade" },
      { quando: "sem vencimento", titulo: "A partir de sessenta anos, a validade é indeterminada", tipoPrazo: "regulamento", ancora: "validade" },
    ],
  },
  secoes: [
    {
      id: "o-que-e",
      curto: "O que é",
      titulo: "O que é a CIN e qual é o número",
      passos: [
        {
          titulo: "Uma carteira só, pro Brasil inteiro",
          texto: "A carteira de identidade tem fé pública e vale em todo o país, pra todos os fins legais. Ela é única: se você tirar outra em um estado diferente do da primeira, ela conta como segunda via. Antes, dava pra ter uma carteira em cada estado.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("art. 2º"), nome: "Decreto 10.977/2022, art. 2º, e Governo Digital, Dúvidas Frequentes sobre a CIN" },
        },
        {
          titulo: "O número é o seu CPF",
          texto: "A lei manda usar o número do CPF como número da carteira de identidade nos documentos novos. Se você ainda não tem CPF, o próprio órgão de identificação faz a inscrição.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L7116("art. 3º, §§ 1º e 3º (redação da Lei 14.534/2023)"), nome: "Lei 7.116/1983, art. 3º, §§ 1º e 3º (redação da Lei 14.534/2023), e Decreto 10.977/2022, art. 3º" },
        },
        {
          titulo: "Padrão novo obrigatório desde 11/01/2024",
          texto: "A partir de 11 de janeiro de 2024, os órgãos que emitem a carteira ficaram obrigados a seguir o padrão do decreto. Essa data foi adiada três vezes antes de ficar nela.",
          prazo: "desde 11/01/2024",
          tipoPrazo: "regulamento",
          fonte: DEC("art. 24 (redação do Decreto 11.797/2023)"),
        },
      ],
    },
    {
      id: "como-tirar",
      curto: "Como tirar",
      titulo: "Como tirar e como agendar",
      intro: "Cada estado organiza o próprio atendimento. O governo federal reúne numa página o link de agendamento de cada um.",
      passos: [
        {
          titulo: "Quem emite é o órgão de identificação do estado",
          texto: "A CIN é emitida pelos órgãos de identificação civil dos estados e do Distrito Federal, como os institutos de identificação. Cada estado cuida de como fazer a emissão no seu território.",
          tipoPrazo: "sem_prazo",
          onde: ORGAO,
          fonte: { ...FAQ, nome: "Governo Digital, Dúvidas Frequentes sobre a CIN, e Decreto 10.977/2022, art. 19" },
        },
        {
          titulo: "Agendar pelo site do seu estado",
          texto: "O agendamento é feito no instituto de identificação do seu estado. A página do governo federal tem uma lista com o link de agendamento de cada estado e do Distrito Federal. Os institutos também fazem mutirões de emissão de tempos em tempos.",
          tipoPrazo: "sem_prazo",
          onde: LISTA,
          fonte: ONDE,
        },
        {
          titulo: "Levar a certidão de nascimento ou de casamento",
          texto: "É o único documento que podem exigir, em papel ou digital. O decreto proíbe pedir o que ele não prevê. Se houver dúvida fundamentada sobre a certidão, o órgão pode pedir uma certidão dos últimos seis meses ou outro documento de identificação. Quem mudou de nome leva a certidão que mostra a mudança. O naturalizado leva o certificado de naturalização.",
          tipoPrazo: "sem_prazo",
          documentos: ["Certidão de nascimento ou de casamento, em papel ou digital", "Se mudou de nome: a certidão que comprova a mudança", "Naturalizado: certificado de naturalização"],
          fonte: { ...DEC("art. 4º, caput e §§ 1º, 2º, 3º e 8º"), nome: "Lei 7.116/1983, art. 2º, e Decreto 10.977/2022, art. 4º" },
        },
        {
          titulo: "A carteira sai com a conferência da sua biometria",
          texto: "A carteira é expedida com o seu pedido e com a atualização e a conferência dos seus dados biométricos. Na expedição, o órgão consulta a biometria no sistema nacional de identificação.",
          tipoPrazo: "sem_prazo",
          onde: ORGAO,
          fonte: DEC("art. 4º, § 5º, e art. 12"),
        },
        {
          titulo: "No Pará, o agendamento é na Polícia Civil",
          texto: "No Pará, o agendamento on-line é pela Polícia Civil do Pará. A página lista os postos de identificação que atendem por agendamento, em Belém, Ananindeua, Marituba, Castanhal, Marabá, Santarém, Parauapebas e Altamira. A página não informa taxa nem prazo de entrega.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Polícia Civil do Pará, agendamento on-line", url: PA_URL },
          fonte: PA,
        },
      ],
    },
    {
      id: "custo",
      curto: "Quanto custa",
      titulo: "O que é de graça e o que é pago",
      intro: "A gratuidade está na lei. O que é pago é cobrado por cada estado, com valor próprio, e não entra aqui com número.",
      passos: [
        {
          titulo: "A primeira via é gratuita",
          texto: "A lei diz que a primeira emissão da carteira de identidade é gratuita. O decreto diz que a CIN tirada por quem já tem o RG antigo conta como primeira emissão. O governo federal diz que a gratuidade é da primeira via em papel.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L7116("art. 2º, § 3º"), nome: "Lei 7.116/1983, art. 2º, § 3º, Decreto 10.977/2022, art. 26, § 4º, e Governo Digital, Dúvidas Frequentes sobre a CIN" },
        },
        {
          titulo: "Renovar por vencimento também é gratuito",
          texto: "A renovação porque a carteira venceu conta como continuação da primeira expedição. O Ministério da Gestão diz que a troca pela CIN e as renovações são gratuitas.",
          tipoPrazo: "sem_prazo",
          fonte: { ...MGI, nome: "Decreto 10.977/2022, art. 9º, e Ministério da Gestão, Perguntas e Respostas sobre a CIN" },
        },
        {
          titulo: "Segunda via e cartão de plástico: taxa do estado",
          texto: "A segunda via é cobrada pelo estado, que tem a sua própria tabela. Conta como segunda via a carteira pedida pra mudar ou incluir dados, e a tirada em outro estado. O cartão de policarbonato, de plástico, é opcional e também tem custo, cobrado pelo estado que emite.",
          tipoPrazo: "sem_prazo",
          onde: ORGAO,
          fonte: { ...MGI, nome: "Ministério da Gestão, Perguntas e Respostas sobre a CIN, e Decreto 10.977/2022, arts. 2º e 9º" },
        },
        {
          titulo: "A segunda via pode ser pedida em qualquer estado",
          texto: "A segunda via pode ser emitida pelo órgão de identificação de qualquer estado. Não precisa ser no estado onde você nasceu ou mora. Pra pedir, a lei proíbe exigir outro documento além da certidão.",
          tipoPrazo: "sem_prazo",
          fonte: { ...FAQ, nome: "Governo Digital, Onde posso requerer a segunda via da CIN?, e Lei 7.116/1983, art. 7º", url: "https://www.gov.br/governodigital/pt-br/identidade/cin/perguntas-frequentes-sobre-a-cin/onde-posso-requerer-a-segunda-via" },
        },
      ],
    },
    {
      id: "validade",
      curto: "Validade",
      titulo: "Validade da CIN",
      passos: [
        {
          titulo: "5 anos, 10 anos ou sem prazo, pela idade",
          texto: "A validade depende da idade no dia em que a carteira é expedida: 5 anos de zero a onze anos, 10 anos de doze a cinquenta e nove anos, e indeterminada a partir de sessenta anos.",
          prazo: "5 ou 10 anos",
          tipoPrazo: "regulamento",
          fonte: DEC("art. 15"),
        },
        {
          titulo: "Quando a carteira pode ser recusada",
          texto: "A carteira pode ter a validade negada se um dado mudou, só quanto àquele ponto, se estiver danificada a ponto de não dar pra conferir, se a aparência da pessoa mudou a ponto de gerar dúvida fundada, ou se a assinatura mudou muito. Esses dois últimos motivos não valem pra pessoa doente nem pra quem tem sessenta anos ou mais.",
          tipoPrazo: "sem_prazo",
          fonte: DEC("art. 16"),
        },
        {
          titulo: "Papel até 2032, ou cartão",
          texto: "A carteira em papel de segurança pode ser emitida até 1º de março de 2032. Até lá, você escolhe papel ou cartão de policarbonato, conforme o que o seu estado oferece. O estado pode parar de emitir em papel antes dessa data.",
          prazo: "até 1º/03/2032",
          tipoPrazo: "regulamento",
          fonte: DEC("arts. 5º e 26"),
        },
      ],
    },
    {
      id: "rg-antigo",
      curto: "RG antigo",
      titulo: "O RG antigo ainda vale?",
      passos: [
        {
          titulo: "O RG antigo vale até 2032",
          texto: "O decreto diz que a carteira no modelo antigo vale por dez anos, contados de 1º de março de 2022, quando ele entrou em vigor. O Ministério da Gestão escreve que os modelos antigos valem até 28 de fevereiro de 2032. Você pode pedir a CIN antes, quando quiser.",
          prazo: "até 2032",
          tipoPrazo: "regulamento",
          fonte: { ...DEC("arts. 25 e 28"), nome: "Decreto 10.977/2022, arts. 25 e 28, Ministério da Gestão e Governo Digital (gov.br)" },
        },
        {
          titulo: "Quem já tinha 60 anos em 1º/03/2022",
          texto: "Se você já tinha sessenta anos ou mais em 1º de março de 2022, o seu RG antigo tem validade indeterminada.",
          tipoPrazo: "regulamento",
          fonte: DEC("art. 25, parágrafo único"),
        },
      ],
    },
    {
      id: "digital",
      curto: "Digital",
      titulo: "A CIN no celular",
      intro: "A versão digital não é pedida à parte. Ela sai do mesmo processo da carteira física.",
      passos: [
        {
          titulo: "A digital vem depois da física",
          texto: "A carteira digital é gerada depois da entrega da carteira física, no mesmo processo de identificação. O estado também pode oferecer uma versão digital própria, em paralelo.",
          tipoPrazo: "sem_prazo",
          fonte: DEC("art. 5º, parágrafo único, e art. 10"),
        },
        {
          titulo: "Baixar no app gov.br",
          texto: "Com a carteira impressa em mãos, entre no app gov.br. Na tela inicial, toque em \"Carteira de documentos\", no botão \"+\", escolha \"Carteira de Identidade\" e toque em \"Adicionar Documento\". A carteira de documentos pede conta gov.br nível prata ou ouro.",
          tipoPrazo: "sem_prazo",
          onde: APP_GOV,
          fonte: MGI_APP,
        },
        {
          titulo: "Só a última carteira vale no QR Code",
          texto: "Papel e cartão têm versão digital no app gov.br. Não dá pra ter os dois modelos ao mesmo tempo: só a última CIN emitida fica com o QR Code válido.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ,
        },
        {
          titulo: "Outros números e dados de saúde, se você pedir",
          texto: "A pedido, a versão digital pode trazer números de outros documentos, como título de eleitor, CNH, carteira de trabalho, PIS/Pasep e certificado militar. Pra isso, leve esses documentos no dia do pedido. Também dá pra pedir tipo sanguíneo e fator RH, a disposição de doar órgãos e condições de saúde que possam salvar a sua vida.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("art. 14"), nome: "Decreto 10.977/2022, art. 14, e Governo Digital, Dúvidas Frequentes sobre a CIN" },
        },
      ],
    },
    {
      id: "menor",
      curto: "Criança",
      titulo: "Criança e adolescente",
      passos: [
        {
          titulo: "Menor de 18 anos pode ter CIN",
          texto: "Quem tem menos de 18 anos pode ter a CIN. Basta ter CPF. Se a certidão de nascimento não tiver o CPF, a criança, junto com o responsável, pode tirar o CPF no próprio órgão de identificação. Até onze anos, a validade é de 5 anos.",
          tipoPrazo: "sem_prazo",
          fonte: { ...FAQ, nome: "Governo Digital, Dúvidas Frequentes sobre a CIN, e Decreto 10.977/2022, art. 15" },
        },
        {
          titulo: "Exemplo de um estado: São Paulo",
          texto: "Em São Paulo, o Poupatempo pede que o menor de 16 anos vá com o responsável legal, com documento de identificação e CPF. Se o responsável não puder ir, vale uma autorização assinada por ele. Em outros estados a regra pode ser outra: confira no órgão de identificação do seu.",
          tipoPrazo: "sem_prazo",
          onde: ORGAO,
          documentos: ["Documento de identificação e CPF do responsável legal (original e cópia)", "Se o responsável não for: autorização assinada por ele"],
          fonte: SP,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que levar no atendimento",
    itens: [
      "Certidão de nascimento ou de casamento, em papel ou digital",
      "Se mudou de nome: a certidão que comprova a mudança",
      "Naturalizado: certificado de naturalização",
      "Os documentos cujos números você quer na versão digital (título, CNH, carteira de trabalho, certificado militar)",
      "Criança ou adolescente: o responsável e o documento dele, conforme a regra do seu estado",
      "Depois: conta gov.br nível prata ou ouro, pra baixar a versão digital",
    ],
  },
  cuidados: [
    { titulo: "O RG antigo não perdeu a validade", texto: "Pelo decreto, o modelo antigo vale até 2032. Ninguém é obrigado a trocar agora, mas pode trocar quando quiser." },
    { titulo: "Só a última CIN vale no QR Code", texto: "Se você tirar uma carteira nova, a anterior deixa de ter o QR Code válido. Não dá pra ter papel e cartão ao mesmo tempo." },
    { titulo: "Cartão de plástico é pago", texto: "A gratuidade é da primeira via em papel. O cartão de policarbonato e a segunda via têm taxa, que é de cada estado." },
    { titulo: "Os outros documentos continuam valendo", texto: "O governo federal diz que, enquanto os dados não estiverem todos integrados, você precisa manter os demais documentos. Fora dos países com acordo de viagem, como os do Mercosul, a CIN não substitui o passaporte." },
  ],
  faq: [
    { p: "Nova carteira de identidade: como tirar?", r: "Agende no órgão de identificação do seu estado e leve a certidão de nascimento ou de casamento. A carteira sai com a conferência da sua biometria. A primeira via em papel é gratuita." },
    { p: "Nova carteira de identidade: como agendar?", r: "No site do instituto de identificação do seu estado. O governo federal tem uma página com o link de agendamento de cada estado e do Distrito Federal." },
    { p: "Nova carteira de identidade: dá pra solicitar pelo celular?", r: "Pelo celular, você agenda no site do seu estado e, depois que a carteira física fica pronta, baixa a versão digital no app gov.br. A carteira em si só é expedida com a conferência dos seus dados biométricos pelo órgão de identificação." },
    { p: "Carteira de Identidade Nacional digital: como baixar?", r: "Com a CIN impressa em mãos, abra o app gov.br, toque em Carteira de documentos, no botão +, escolha Carteira de Identidade e toque em Adicionar Documento. Precisa de conta gov.br nível prata ou ouro." },
    { p: "A nova carteira de identidade é de graça?", r: "A primeira emissão é gratuita por lei, inclusive pra quem troca o RG antigo pela CIN. O governo federal diz que a gratuidade é da via em papel. A segunda via e o cartão de plástico são cobrados pelo estado, com valor próprio." },
    { p: "Até quando o RG antigo vale?", r: "O decreto diz que vale por dez anos contados de 1º/03/2022. O Ministério da Gestão escreve até 28/02/2032. Quem já tinha sessenta anos nessa data tem o RG antigo com validade indeterminada." },
    { p: "Nova carteira de identidade no Pará: onde agendar?", r: "No agendamento on-line da Polícia Civil do Pará, que atende em postos de identificação de Belém, Ananindeua, Marituba, Castanhal, Marabá, Santarém, Parauapebas e Altamira." },
  ],
  ajuda: "Pra agendamento, taxa e prazo de entrega, procure o órgão de identificação do seu estado. Pra problema com a conta gov.br ou com a versão digital, o atendimento do gov.br. Se o órgão exigir um documento que a lei não pede, ou negar a gratuidade da primeira via, você pode reclamar na ouvidoria do órgão do seu estado ou procurar a Defensoria Pública, se não tem como pagar advogado. Este guia organiza as regras e aponta a fonte. Ele não substitui o atendimento do órgão.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a foto da sua carteira de identidade e dos outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Taxa da segunda via e do cartão de policarbonato em cada estado: cada estado tem a sua tabela.",
    "Prazo de entrega da carteira em cada estado. A página do Pará não informa.",
    "Regras de cada estado pra criança e adolescente, fora o exemplo de São Paulo.",
    "Se todos os estados já emitem a CIN: a página federal tem link de agendamento pra todos, mas não conferimos estado por estado.",
    "O que cada estado pede pra incluir tipo sanguíneo, doação de órgãos e condição de saúde.",
    "Se existe multa por usar a CIN vencida: não achamos norma sobre isso.",
  ],
  relacionados: ["perdi-meus-documentos", "segunda-via-de-certidao", "como-tirar-passaporte", "bebe-nasceu-registro-e-documentos", "cartao-do-sus-como-tirar", "titulo-de-eleitor-tirar-e-regularizar"],
};
