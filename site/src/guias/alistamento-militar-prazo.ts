// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de serviço militar, então todo passo é
// inline. Os fatos vêm de docs/pesquisa/guia-alistamento-militar.md (consulta de 29/11/2026): Lei 4.375/1964,
// Decreto 57.654/1966 e Decreto 12.154/2024 lidos no Planalto (pelo WebFetch, com citação literal, conferida na
// cópia local; o art. 175 do decreto foi lido na redação do Decreto 627/1992); páginas do gov.br, do Ministério da
// Defesa e do site de alistamento do Exército lidas direto. Multa e taxa (reconferência de 03/12/2026): as normas
// escrevem a multa em UFIR; o único valor oficial em reais achado é R$ 6,38, que o Ministério da Defesa dá pro
// 2º trimestre de 2025 (Perguntas frequentes, item 20) e que a carta de serviço do SMO repete pra taxa, sem trimestre.
// Nenhuma página do Exército, do Ministério ou do gov.br mostrava o valor de 2026: o guia dá o número com o
// trimestre e não calcula a correção.
import type { GuiaSite } from "../data/tipos";
import { guiaAlistamentoMilitar as app } from "../../../app/src/data/guias/alistamentoMilitar";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
// Reconferência da multa e da taxa em 03/12/2026.
const SITE = { nome: "Alistamento Militar Online, do Exército (entra com a conta gov.br)", url: "https://alistamento.eb.mil.br/" };
const JSM = { nome: "Junta de Serviço Militar da sua cidade (lista no site do alistamento)", url: "https://alistamento.eb.mil.br/servico/jsm" };
const CONSULADO = { nome: "Repartição consular do Brasil no país onde você mora" };

export const guia: GuiaSite = {
  slug: "alistamento-militar-prazo",
  ordem: 52,
  categoria: "documentos-e-golpe",
  app,
  pergunta: "Alistamento militar: prazo, como fazer online e quem perdeu o prazo",
  tituloSeo: "Alistamento militar: prazo, valor da multa e como fazer",
  descricao: "Quem perdeu o prazo se alista na Junta e paga multa: R$ 6,38 no último valor oficial. O prazo normal vai de 1º de janeiro a 30 de junho do ano dos 18.",
  resumo: "Todo homem se alista no ano em que faz 18 anos, de 1º de janeiro a 30 de junho, pelo site do Exército ou na Junta de Serviço Militar. Quem perde o prazo continua obrigado: se alista na Junta e paga multa. Pra mulher, o alistamento é voluntário.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
  tema: "documentos",
  linha: {
    titulo: "No ano em que você faz 18 anos",
    resumo: "No ano em que você faz 18",
    nota: "Os prazos do alistamento não contam de uma data sua: valem pro ano em que você faz 18 anos, por isso aparecem sem data calculada. O fim da obrigação também conta pelo ano, o dos 45 anos. Nada sai do seu aparelho.",
    marcos: [
      { quando: "1º de janeiro", titulo: "Abre o alistamento do ano em que você faz 18", tipoPrazo: "legal", ancora: "quem" },
      { quando: "30 de junho", titulo: "Fim do prazo do alistamento sem multa", tipoPrazo: "regulamento", ancora: "quem" },
      { quando: "depois de 30/6", titulo: "Alistamento só na Junta, com multa", tipoPrazo: "regulamento", ancora: "perdeu" },
      { quando: "31/12 dos 45 anos", titulo: "Fim da obrigação com o serviço militar", tipoPrazo: "legal", ancora: "perdeu" },
    ],
  },
  secoes: [
    {
      id: "quem",
      curto: "Quem e até quando",
      nome: "Até quando me alistar",
      resumo: "1º de janeiro a 30 de junho",
      titulo: "Quem se alista e até quando",
      intro: "A regra está na Lei do Serviço Militar, de 1964, e no regulamento dela, de 1966. O alistamento é obrigatório pra homem e voluntário pra mulher.",
      passos: [
        { de: "Homem se alista no ano em que faz 18 anos", prazo: "no ano dos 18" },
        { de: "O prazo: de 1º de janeiro a 30 de junho", onde: SITE, prazo: "1º/1 a 30/6" },
        { de: "Dentro do prazo, o alistamento é de graça" },
        { de: "Naturalizado: 30 dias depois do certificado", prazo: "30 dias" },
        { de: "Pessoa com deficiência também se alista", onde: JSM },
      ],
    },
    {
      id: "como",
      curto: "Como fazer",
      nome: "Alistamento online",
      resumo: "Site do Exército ou Junta",
      titulo: "Como fazer o alistamento online ou na Junta",
      passos: [
        { de: "Online, no site do Exército, com a conta gov.br", onde: SITE },
        { de: "Sem CPF, só na Junta", onde: JSM },
        { de: "Na Junta: certidão de nascimento e comprovante de endereço", onde: JSM },
        { de: "Mora fora do Brasil: no consulado", onde: CONSULADO },
        { de: "Depois do alistamento: acompanhar no site", onde: SITE },
        { de: "Faculdade de saúde, arrimo de família e mudança de cidade", onde: JSM },
      ],
    },
    {
      id: "perdeu",
      curto: "Perdi o prazo",
      resumo: "Multa e alistamento na Junta",
      titulo: "Perdi o prazo do alistamento",
      intro: "Perder o prazo não tira a obrigação. O alistamento continua possível, mas só na Junta e com multa.",
      passos: [
        { de: "Depois de 30 de junho, só na Junta e com multa", onde: JSM },
        { de: "Quanto é a multa: R$ 6,38 no último valor oficial", onde: JSM },
        { de: "Quem não pode pagar fica isento" },
        { de: "Recurso contra a multa em 15 dias", prazo: "15 dias" },
        { de: "Dá pra se alistar até o ano dos 45 anos", onde: JSM, prazo: "até os 45 anos" },
        { de: "Faltou à seleção: refratário, com multa" },
        { de: "Chamado pro quartel e não foi: insubmisso" },
      ],
    },
    {
      id: "documento",
      curto: "Certificado",
      nome: "Certificado e 2ª via",
      resumo: "CAM, dispensa e reservista",
      titulo: "O documento militar: alistamento, dispensa e reservista",
      passos: [
        { de: "No alistamento: o Certificado de Alistamento Militar (CAM)" },
        { de: "Dispensado: taxa, juramento à Bandeira e certificado de dispensa", onde: JSM },
        { de: "A taxa da dispensa: R$ 6,38, reajustada a cada trimestre" },
        { de: "Dispensado antes da seleção" },
        { de: "Serviu: Certificado de Reservista" },
        { de: "Segunda via do certificado", onde: SITE },
        { de: "Multa não paga: o certificado fica retido" },
      ],
    },
    {
      id: "exigido",
      curto: "Quando pedem",
      nome: "Quando pedem o documento",
      resumo: "Passaporte, concurso e cargo público",
      titulo: "Quando pedem o documento militar",
      intro: "A exigência vale pro homem de 1º de janeiro do ano em que faz 19 anos até 31 de dezembro do ano em que faz 45.",
      passos: [
        { de: "Sem estar em dia: sem passaporte, concurso nem cargo público", prazo: "dos 19 aos 45 anos" },
        { de: "Os documentos que provam" },
        { de: "Diploma e conselho profissional" },
      ],
    },
    {
      id: "mulheres",
      curto: "Mulheres",
      nome: "Alistamento feminino",
      resumo: "Voluntário, de janeiro a junho",
      titulo: "Alistamento militar feminino",
      intro: "Em tempo de paz, a lei isenta as mulheres do serviço militar obrigatório. Desde o Decreto 12.154/2024, existe o alistamento voluntário.",
      passos: [
        { de: "É voluntário, não obrigatório" },
        { de: "Também de janeiro a junho do ano dos 18", onde: SITE, prazo: "1º/1 a 30/6" },
        { de: "Só em algumas cidades" },
        { de: "Dá pra desistir até a incorporação" },
        { de: "Na Junta, os mesmos documentos", onde: JSM },
      ],
    },
    {
      id: "reservista",
      curto: "Reservista",
      nome: "Depois de servir",
      resumo: "Os deveres do reservista",
      titulo: "Depois de servir: os deveres do reservista",
      passos: [
        { de: "Mudou de casa: avisar em 60 dias", prazo: "60 dias" },
        { de: "Apresentação anual e Dia do Reservista", prazo: "todo ano" },
      ],
    },
  ],
  checklist: {
    titulo: "O que levar pro alistamento e pro certificado",
    itens: [
      "Pelo site: conta gov.br (bronze, prata ou ouro) e o CPF",
      "Na Junta: certidão de nascimento, ou prova de naturalização ou do termo de opção",
      "Na Junta: comprovante de residência, ou declaração assinada",
      "Na Junta: documento oficial com foto, como carteira de identidade ou de trabalho",
      "Arrimo de família: certidão de nascimento dos filhos, certidão de casamento e comprovante de renda",
      "Dispensado, no juramento: carteira de identidade e, se pagou por boleto, o comprovante da taxa",
    ],
  },
  cuidados: [
    { titulo: "Janeiro a junho, ou dias úteis?", texto: "O regulamento fala nos primeiros seis meses do ano, e o gov.br e o Exército, em 1º de janeiro a 30 de junho. A página do Ministério da Defesa fala do primeiro ao último dia útil desses meses." },
    { titulo: "Multa e taxa: o número é de 2025", texto: "O último valor oficial em reais, R$ 6,38, é do 2º trimestre de 2025. A multa e a taxa são corrigidas a cada três meses pelo IPCA-e, e o valor do trimestre é o cobrado na hora de pagar. O guia não calcula a correção." },
    { titulo: "Pela internet, só dentro do prazo", texto: "Depois de 30 de junho, o alistamento é só presencial, na Junta de Serviço Militar." },
    { titulo: "O que é de graça", texto: "O alistamento no prazo, o Certificado de Alistamento, o Certificado de Reservista, o de Isenção e o alistamento feminino são de graça. A taxa militar aparece no certificado de dispensa e no adiamento da incorporação." },
  ],
  faq: [
    { p: "Alistamento militar: até que dia?", r: "Até 30 de junho do ano em que você faz 18 anos. O período começa em 1º de janeiro. Pra quem faz 18 em 2027, vai de 1º de janeiro a 30 de junho de 2027." },
    { p: "Como fazer alistamento militar online?", r: "No site alistamento.eb.mil.br, com a conta gov.br (bronze, prata ou ouro): você preenche o formulário e informa o CPF. Sem CPF, ou depois de 30 de junho, só na Junta de Serviço Militar." },
    { p: "Alistamento militar para quem perdeu o prazo", r: "A pessoa vai à Junta de Serviço Militar mais próxima, paga a multa e se alista. Dá pra se alistar até 31 de dezembro do ano em que faz 45 anos; até lá, fica em débito com o serviço militar." },
    { p: "Quanto é a multa do alistamento militar em 2026?", r: "O último valor publicado pelo Ministério da Defesa é R$ 6,38, do 2º trimestre de 2025. A multa é corrigida a cada três meses pelo IPCA-e, e em 03/12/2026 nenhuma página do Exército, do Ministério ou do gov.br mostrava o valor de 2026: o valor do trimestre é o que a Junta cobra na hora de pagar. Na norma, é a multa mínima, de 1,3 UFIR. Quem prova que não pode pagar fica isento." },
    { p: "Alistamento militar feminino é obrigatório?", r: "Não. Desde 2024 existe o alistamento voluntário pra mulheres, de janeiro a junho do ano em que fazem 18 anos, só em municípios incluídos no programa. Depois da incorporação, o serviço passa a ser obrigatório." },
    { p: "Alistamento militar: como baixar o certificado de dispensa?", r: "No site do alistamento, em Emita seu certificado, você pede o certificado de dispensa e paga a taxa por Pix, cartão ou boleto. Depois do juramento à Bandeira, feito na Junta, o certificado é liberado." },
    { p: "Quanto custa o certificado de reservista ou de dispensa em 2026?", r: "O Certificado de Reservista, de quem serviu, é de graça. O certificado de dispensa sai com a taxa militar, que a carta de serviço do Ministério da Defesa, publicada em 30/06/2026, põe em R$ 6,38, reajustada a cada trimestre. Quem se alistou fora do prazo paga também a multa." },
    { p: "Sem certificado militar dá pra tirar passaporte ou fazer concurso?", r: "Não, pra homem de 1º de janeiro do ano em que faz 19 até 31 de dezembro do ano em que faz 45. Nesse período, a lei exige estar em dia com o serviço militar pra tirar ou renovar passaporte, se inscrever em concurso, exercer cargo público e se matricular em escola, entre outros casos." },
  ],
  ajuda: "Pra dúvida sobre a sua situação, a Junta de Serviço Militar da sua cidade e as ouvidorias da Marinha, do Exército e da Força Aérea, indicadas no gov.br, atendem. Se a multa ou a recusa de um documento não tiver explicação e o recurso à autoridade militar não resolver, dá pra procurar a Defensoria Pública. Este guia organiza as regras e aponta a norma. Ele não substitui o atendimento da Junta.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o certificado militar e os outros documentos. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Valor em reais da multa de alistamento fora do prazo em 2026: o último valor oficial achado é o do 2º trimestre de 2025 (R$ 6,38, Ministério da Defesa). As páginas de pagamento do site do alistamento pedem a conta gov.br, e a tabela de taxa e multa das normas das Juntas, de 2019, vem em imagem, que não lemos.",
    "Trimestre da taxa militar de R$ 6,38: a carta de serviço do Ministério da Defesa (30/06/2026) e o gov.br (15/12/2025) dão esse valor sem dizer de qual trimestre ele é.",
    "Página de certificados da Diretoria de Serviço Militar (dsm.dgp.eb.mil.br): não abriu em 29/11 nem em 03/12/2026 (o certificado de segurança do site não foi aceito).",
    "Se as normas técnicas das Juntas de 2019 (Portaria 326-DGP) ainda são a versão em vigor: lemos a cópia do site da Secretaria-Geral do Exército.",
    "Lista dos municípios do alistamento feminino de 2027: fica no Plano Geral de Convocação, que não lemos.",
    "Serviço alternativo pra quem alega imperativo de consciência: o Exército explica o pedido, mas não lemos a Constituição nem a lei sobre ele.",
    "Se o reservista homem também se apresenta por 5 anos seguidos, como o Exército diz pras mulheres, e como é feita a apresentação.",
    "O que o Código Penal Militar diz sobre a insubmissão: não lemos.",
  ],
  relacionados: ["como-tirar-passaporte", "titulo-de-eleitor-tirar-e-regularizar", "carteira-de-trabalho-digital-primeiro-emprego", "falta-justificada-licencas-clt", "certidao-de-antecedentes-criminais"],
};
