// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/perdaDocumentosGolpe.ts
// (reconferido na fonte em 18/11/2026). Os inline seguem docs/pesquisa/guia-perda-documentos-golpe.md,
// seções 1 a 4, itens rotulados (terceiro), por isso entram como orientação.
// Este guia cobre só documento perdido ou roubado. Pix, golpe e cartão ficam em golpe-do-pix-o-que-fazer.
import type { GuiaSite } from "../data/tipos";
import { guiaPerdaDocumentosGolpe as app } from "../../../app/src/data/guias/perdaDocumentosGolpe";

const PESQUISA_0510 = { consultadoEm: "2026-10-05", status: "orientacao" as const };

export const guia: GuiaSite = {
  slug: "perdi-meus-documentos",
  ordem: 4,
  categoria: "documentos-e-golpe",
  app,
  pergunta: "Perdi meus documentos: o que fazer",
  tituloSeo: "Perdi meus documentos: B.O., 2ª via de RG, CNH e CPF",
  descricao: "Bloqueie o que der, faça o B.O. pela internet e peça cada 2ª via no órgão certo: RG, CNH e CPF. A ordem certa e o preço da 2ª via do RG em SP.",
  resumo: "Perder a carteira não tem prazo de lei pra correr atrás. O que existe é uma ordem que ajuda: bloquear o que dá, registrar o B.O. e pedir cada segunda via no órgão certo.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "documento",
  tema: "documentos",
  secoes: [
    {
      id: "primeiro",
      curto: "Primeiro",
      nome: "Acabei de perder",
      resumo: "A ordem e o boletim de ocorrência",
      titulo: "Logo que percebeu a perda",
      intro: "Nenhuma lei fixa essa ordem. É a sequência que as próprias fontes oficiais e de orientação costumam indicar.",
      passos: [
        {
          titulo: "Bloquear o que dá pra bloquear",
          texto: "Se o cartão ou o celular foram junto, bloqueie primeiro: o cartão no app do banco, o celular na operadora. Se houve Pix ou compra que você não fez, veja o guia de golpe do Pix.",
          tipoPrazo: "pratica",
          prazo: "o quanto antes",
          fonte: { nome: "Orientação das fontes consultadas, sem lei que fixe a ordem", ...PESQUISA_0510 },
        },
        {
          de: "Boletim de Ocorrência",
          titulo: "Registrar o Boletim de Ocorrência",
          prazo: "o quanto antes",
          onde: { nome: "Delegacia Eletrônica do seu estado, ou delegacia presencial" },
          texto: "Não existe lei federal com prazo pra registrar o B.O. de perda ou furto. O recomendado é fazer o quanto antes. O B.O. pela internet vale o mesmo que o feito na delegacia.",
        },
      ],
    },
    {
      id: "rg",
      curto: "RG",
      nome: "2ª via do RG",
      resumo: "Taxa, prazo e isenção em SP",
      titulo: "Segunda via do RG",
      intro: "Cada estado tem sua taxa e seu prazo. Conferimos na fonte oficial só a regra de São Paulo.",
      passos: [
        {
          de: "2ª via de RG em São Paulo",
          titulo: "2ª via da identidade em São Paulo",
          prazo: "até 26 dias úteis",
          onde: { nome: "Poupatempo", url: "https://www.poupatempo.sp.gov.br/carta/4FC0FEE9-9E3F-4220-8A73-9C49BFDD7288" },
          texto: "Quem já tem documento emitido no estado de São Paulo pede a 2ª via no Poupatempo, e ela já sai como Carteira de Identidade Nacional (CIN). A taxa é de uma UFESP e meia, a unidade fiscal do estado. Em 2026, isso deu R$ 57,63. Em 2027, cada UFESP vale R$ 40,07; o valor pronto da taxa não achamos até 31/12/2026. A entrega pelos Correios é à parte: R$ 9,09 na página do Poupatempo em 31/12/2026. A carteira fica pronta em até 26 dias úteis. Só fica isento quem se encaixa por idade, desemprego, falta de condição de pagar, erro na emissão ou catástrofe natural. Ter B.O. de furto ou roubo não dá isenção no Poupatempo.",
        },
        {
          de: "Isenção de taxa por desastre natural (RG e CNH)",
          titulo: "Perdeu os documentos em enchente ou desastre",
          prazo: "60 dias",
          texto: "Em São Paulo, quem teve a casa atingida por catástrofe com emergência ou calamidade decretada pode pedir a 2ª via do RG e da CNH sem taxa. O pedido tem que ser feito em até 60 dias depois do fim do estado de calamidade. Perda ou roubo comum não entram.",
        },
      ],
    },
    {
      id: "cnh-cpf",
      curto: "CNH e CPF",
      resumo: "O que cada um pede",
      titulo: "CNH e CPF",
      intro: "Não conseguimos abrir as páginas oficiais dos Detrans de São Paulo e do Pará. O que segue é orientação, não regra conferida.",
      passos: [
        {
          titulo: "2ª via da CNH: o Detran costuma pedir o B.O.",
          texto: "Na prática, os Detrans pedem o Boletim de Ocorrência antes da 2ª via por perda, furto ou roubo. Taxa e prazo de entrega são de cada Detran: confira no site do seu estado.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Detran do seu estado" },
          fonte: { nome: "Exigência administrativa dos Detrans, citada por terceiros", ...PESQUISA_0510 },
        },
        {
          titulo: "2ª via do CPF: o número não muda",
          texto: "O número do CPF é sempre o mesmo, por isso não precisa de B.O. A 2ª via sai de graça pela internet, no app CPF Digital ou no e-CAC.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Receita Federal (app CPF Digital ou e-CAC)" },
          fonte: { nome: "Orientação da Receita, citada por terceiros", ...PESQUISA_0510 },
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Boletim de Ocorrência",
      "Protocolo de cada pedido de 2ª via",
    ],
  },
  cuidados: [
    { titulo: "B.O. não dá isenção da taxa do RG em São Paulo", texto: "Muita página diz que, com B.O. de furto ou roubo, a 2ª via sai de graça. A página oficial do Poupatempo não lista essa isenção." },
    { titulo: "Não existe prazo de lei pro B.O.", texto: "Desconfie de quem diz que o B.O. tem que ser feito em X dias. Não achamos lei federal com esse prazo. O recomendado é o quanto antes." },
    { titulo: "Cada estado tem sua regra", texto: "Taxa, isenção e prazo da 2ª via mudam de estado pra estado. O valor deste guia é o de São Paulo." },
  ],
  faq: [
    { p: "Perdi meus documentos: o que fazer primeiro?", r: "Bloqueie o que dá pra bloquear, como cartão e celular. Depois registre o B.O. e peça a 2ª via de cada documento no órgão que emite. Essa ordem é orientação, não lei." },
    { p: "Como fazer boletim de ocorrência pela internet?", r: "Pela Delegacia Eletrônica do seu estado. O B.O. online tem a mesma validade do presencial. Não existe lei federal com prazo pra registrar." },
    { p: "Quanto custa a segunda via do RG?", r: "Em São Paulo, pra quem já tem documento emitido no estado, uma UFESP e meia, a unidade fiscal estadual. Em 2026, isso deu R$ 57,63. Em 2027, cada UFESP vale R$ 40,07; o valor pronto da taxa não achamos até 31/12/2026. A entrega pelos Correios é à parte, e a carteira fica pronta em até 26 dias úteis. Em outros estados o valor é outro: confira no órgão de identificação do seu estado." },
    { p: "Com B.O. a 2ª via do RG sai de graça?", r: "Em São Paulo, não. As isenções do Poupatempo são por idade, desemprego, falta de condição de pagar, erro na emissão ou catástrofe natural." },
    { p: "Perdi meus documentos com foto: como faço pra votar?", r: "A lei pede, na hora de votar, documento de identificação com foto. O STF entende, desde o julgamento da ADI 4.467 em 2020, que a falta do título, sozinha, não impede o voto. A lista de documentos aceitos e a regra do e-Título a gente não conseguiu ler no TSE: confira no site do TSE ou no cartório eleitoral." },
    { p: "Perdi meu RG: posso viajar de avião ou de ônibus?", r: "Em voo dentro do Brasil, a norma da ANAC manda aceitar o Boletim de Ocorrência de furto, roubo ou extravio do documento, sem fixar prazo. No ônibus interestadual, a ANTT aceita o B.O. ou outro documento da polícia se o fato tiver acontecido há menos de 30 dias da viagem. Essa regra da ANTT não vale pra criança e adolescente, que precisam de autorização judicial." },
    { p: "Perdi meu RG: como saber o número?", r: "Pela lei, documento novo ou reemitido por órgão público usa como número o CPF, e a Carteira de Identidade usa o CPF como registro geral. Onde consultar o número do RG antigo a gente não achou em fonte oficial." },
    { p: "Quem tem direito à 2ª via do RG de graça?", r: "A lei federal garante de graça só a primeira emissão da Carteira de Identidade. A isenção da 2ª via é regra de cada estado: em São Paulo, o Poupatempo isenta por idade, desemprego, declaração de hipossuficiência, erro de emissão e catástrofe natural." },
    { p: "Perdi meus documentos no exterior: o que fazer?", r: "Pra voltar ao Brasil sem [passaporte](/guias/como-tirar-passaporte), as repartições consulares brasileiras expedem a autorização de retorno ao Brasil, documento de viagem pra quem não preenche os requisitos do passaporte. Ela vale só pelo prazo da viagem de volta, e as condições pra concessão são definidas pelo Ministério das Relações Exteriores." },
  ],
  ajuda: "Procure o órgão que emite cada documento pra taxa, isenção e prazo: Poupatempo ou instituto de identificação, Detran, Receita Federal. Se alguém usou seus documentos pra abrir conta ou fazer dívida, procure a delegacia e, se não tiver como pagar advogado, a Defensoria Pública. Este guia organiza os passos e aponta a fonte. Ele não substitui o atendimento do órgão.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular o B.O. e os protocolos de 2ª via, sem conta e sem nuvem.",
  naoVerificado: [
    "Taxa e prazo da 2ª via da CNH no Detran-SP e no Detran-PA (páginas bloqueadas por login ou erro de conexão).",
    "Isenção da taxa do RG com B.O. no Pará (site oficial com erro de DNS).",
    "Documentos aceitos pra votar e pra embarcar em voo sem o RG.",
    "Prazo pra registrar o B.O.: não reconferido em 18/11/2026.",
  ],
  relacionados: ["nova-carteira-de-identidade-cin", "golpe-do-pix-o-que-fazer", "mudei-de-endereco", "diploma-digital-e-consulta-no-emec"],
};
