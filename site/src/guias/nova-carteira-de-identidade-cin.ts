// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/carteiraIdentidadeCin.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de
// docs/pesquisa/guia-carteira-identidade-cin.md (lidos na fonte oficial em 29/11/2026: Decreto 10.977/2022
// compilado, Decreto 11.797/2023, Lei 7.116/1983 e Lei 14.534/2023 no Planalto; páginas do Governo Digital e
// do Ministério da Gestão no gov.br; página de agendamento da Polícia Civil do Pará; Poupatempo de São Paulo).
// O decreto é norma regulamentar, por isso as regras dele aparecem como regra do órgão.
// Taxa de 2ª via e de cartão muda por estado e não entra com número, de propósito.
import type { GuiaSite } from "../data/tipos";
import { guiaCarteiraIdentidadeCin as app } from "../../../app/src/data/guias/carteiraIdentidadeCin";

const ONDE_URL = "https://www.gov.br/governodigital/pt-br/identidade/cin/duvidas-frequentes-sobre-a-cin-campanha";
const PA_URL = "https://www.pc.pa.gov.br/servico/agendamento-para-emissao-da-carteira-de-identidade";
const LISTA = { nome: "Lista de agendamento de cada estado (gov.br)", url: ONDE_URL };
const ORGAO = { nome: "Órgão de identificação do seu estado" };
const APP_GOV = { nome: "Aplicativo gov.br, em Carteira de documentos" };

export const guia: GuiaSite = {
  slug: "nova-carteira-de-identidade-cin",
  ordem: 40,
  categoria: "documentos-e-golpe",
  app,
  pergunta: "Nova carteira de identidade (CIN): como tirar, agendar e ter a digital",
  tituloSeo: "Nova carteira de identidade (CIN): como tirar e agendar",
  descricao: "A CIN usa o CPF como número, a 1ª via em papel é grátis e o RG antigo vale até 2032. Ponha a data de expedição e veja quando vence, pela sua idade.",
  resumo: "A Carteira de Identidade Nacional, a CIN, é a carteira de identidade no padrão novo, com o CPF como número. Quem emite é o órgão de identificação do seu estado. A primeira via em papel é gratuita, e depois dela você baixa a versão digital no app gov.br.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "cartao",
  tema: "documentos",
  linha: {
    titulo: "Validade da CIN, contada da data em que ela foi expedida",
    resumo: "Quando a carteira vence, pela idade",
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
      resumo: "Uma carteira só, com o número do CPF",
      titulo: "O que é a CIN e qual é o número",
      passos: [
        { de: "Uma carteira só, pro Brasil inteiro" },
        { de: "O número é o seu CPF" },
        { de: "Padrão novo obrigatório desde 11/01/2024", prazo: "desde 11/01/2024" },
      ],
    },
    {
      id: "como-tirar",
      curto: "Como tirar",
      nome: "Quero tirar a minha",
      resumo: "Onde agendar e o que levar",
      titulo: "Como tirar e como agendar",
      intro: "Cada estado organiza o próprio atendimento. O governo federal reúne numa página o link de agendamento de cada um.",
      passos: [
        { de: "Quem emite é o órgão de identificação do estado", onde: ORGAO },
        { de: "Agendar pelo site do seu estado", onde: LISTA },
        { de: "Levar a certidão de nascimento ou de casamento" },
        { de: "A carteira sai com a conferência da sua biometria", onde: ORGAO },
        { de: "No Pará, o agendamento é na Polícia Civil", onde: { nome: "Polícia Civil do Pará, agendamento on-line", url: PA_URL } },
      ],
    },
    {
      id: "custo",
      curto: "Quanto custa",
      resumo: "O que é de graça e o que é pago",
      titulo: "O que é de graça e o que é pago",
      intro: "A gratuidade está na lei. O que é pago é cobrado por cada estado, com valor próprio, e não entra aqui com número.",
      passos: [
        { de: "A primeira via é gratuita" },
        { de: "Renovar por vencimento também é gratuito" },
        { de: "Segunda via e cartão de plástico: taxa do estado", onde: ORGAO },
        { de: "A segunda via pode ser pedida em qualquer estado" },
      ],
    },
    {
      id: "validade",
      curto: "Validade",
      resumo: "5 anos, 10 anos ou sem prazo",
      titulo: "Validade da CIN",
      passos: [
        { de: "5 anos, 10 anos ou sem prazo, pela idade", prazo: "5 ou 10 anos" },
        { de: "Quando a carteira pode ser recusada" },
        { de: "Papel até 2032, ou cartão", prazo: "até 1º/03/2032" },
      ],
    },
    {
      id: "rg-antigo",
      curto: "RG antigo",
      nome: "Meu RG antigo ainda vale?",
      resumo: "Até 2032",
      titulo: "O RG antigo ainda vale?",
      passos: [
        { de: "O RG antigo vale até 2032", prazo: "até 2032" },
        { de: "Quem já tinha 60 anos em 1º/03/2022" },
      ],
    },
    {
      id: "digital",
      curto: "Digital",
      nome: "A CIN no celular",
      resumo: "No app gov.br",
      titulo: "A CIN no celular",
      intro: "A versão digital não é pedida à parte. Ela sai do mesmo processo da carteira física.",
      passos: [
        { de: "A digital vem depois da física" },
        { de: "Baixar no app gov.br", onde: APP_GOV },
        { de: "Só a última carteira vale no QR Code" },
        { de: "Outros números e dados de saúde, se você pedir" },
      ],
    },
    {
      id: "menor",
      curto: "Criança",
      nome: "Criança e adolescente",
      resumo: "Menor de 18 anos pode ter",
      titulo: "Criança e adolescente",
      passos: [
        { de: "Menor de 18 anos pode ter CIN" },
        { de: "Exemplo de um estado: São Paulo", onde: ORGAO },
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
    { titulo: "Os outros documentos continuam valendo", texto: "O governo federal diz que, enquanto os dados não estiverem todos integrados, você precisa manter os demais documentos. Fora dos países com acordo de viagem, como os do Mercosul, a CIN não substitui o [passaporte](/guias/como-tirar-passaporte)." },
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
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a foto da sua carteira de identidade e dos outros documentos. O app avisa o que vence, como a validade de um documento.",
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
