// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/transferenciaVeiculo.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-transferencia-veiculo.md (lidos na fonte oficial em
// 29/11/2026: CTB arts. 123, 124, 128, 134, 233, 258 e 259 no Planalto; Resoluções Contran 1.027/2026 e
// 1.032/2026 no gov.br; serviço ATPV-e no gov.br; página da Senatran sobre as novas regras do CTB).
// A Resolução Contran 809/2020 foi revogada pela 1.027/2026 e não é citada como regra. Taxa de Detran não entra.
import type { GuiaSite } from "../data/tipos";
import { guiaTransferenciaVeiculo as app } from "../../../app/src/data/guias/transferenciaVeiculo";

const DETRAN = { nome: "Detran do estado onde o veículo está registrado" };
const CARTORIO = { nome: "Tabelionato de Notas (cartório de notas)" };
const APP = { nome: "App Carteira Digital de Trânsito, com conta gov.br prata ou ouro" };

export const guia: GuiaSite = {
  slug: "transferencia-de-veiculo-prazo",
  ordem: 43,
  categoria: "carro-e-transito",
  app,
  pergunta: "Transferência de veículo: prazo de 30 dias e o que acontece se passar",
  tituloSeo: "Transferência de veículo: prazo de 30 dias e documentos",
  descricao: "Quem compra tem 30 dias pra transferir, e quem vende, 60 pra comunicar a venda, senão responde pelas multas. O passo a passo da regra nova do Contran.",
  resumo: "Quem compra tem 30 dias pra pedir o documento novo no nome dele. Se não fizer, quem vendeu tem 60 dias pra comunicar a venda ao Detran, senão responde junto pelas multas. Desde agosto de 2026, o passo a passo da transferência está numa resolução nova do Contran.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "carro",
  tema: "dirigir",
  pressa: [
    { ancora: "comprador", titulo: "Comprei", sub: "30 dias pra transferir" },
    { ancora: "vendedor", titulo: "Vendi", sub: "a comunicação de venda" },
    { ancora: "venceu", titulo: "Passou do prazo", sub: "infração média" },
    { ancora: "documentos", titulo: "Documentos", sub: "o que vão te pedir" },
  ],
  linha: {
    titulo: "Depois da venda",
    rotuloData: "Quando foi a venda?",
    nota: "O CTB não diz de que data contam os 30 e os 60 dias, por isso os marcos aparecem sem data calculada. Em Minas Gerais, por exemplo, a página do governo do estado conta os 30 dias da data da venda no documento. Nada sai do seu aparelho.",
    marcos: [
      { quando: "na assinatura", titulo: "ATPV-e assinada pelos dois: a comunicação de venda sai sozinha", tipoPrazo: "regulamento", ancora: "vendedor" },
      { quando: "30 dias", titulo: "Prazo de quem comprou pra pedir o documento novo", tipoPrazo: "legal", ancora: "comprador" },
      { quando: "60 dias", titulo: "Comprador não transferiu: prazo de quem vendeu pra comunicar a venda", tipoPrazo: "legal", ancora: "vendedor" },
    ],
  },
  secoes: [
    {
      id: "comprador",
      curto: "Comprei",
      titulo: "Quem comprou: 30 dias pra transferir",
      passos: [
        { de: "30 dias pra pedir o documento novo", onde: DETRAN, prazo: "30 dias" },
        { de: "Com o CRV de papel, os 30 dias também estão na regra do Contran", onde: DETRAN, prazo: "até 30 dias" },
        { de: "As três etapas da transferência" },
        { de: "Quem começa escolhe o caminho" },
      ],
    },
    {
      id: "venceu",
      curto: "Passou do prazo",
      titulo: "Passou dos 30 dias: o que acontece",
      passos: [
        { de: "É infração média, com multa e remoção" },
        { de: "Multa média: R$ 130,16 e 4 pontos" },
      ],
    },
    {
      id: "vendedor",
      curto: "Vendi",
      titulo: "Quem vendeu: a comunicação de venda",
      intro: "Comunicar a venda é registrar no Detran o comprovante de que o veículo mudou de dono.",
      passos: [
        { de: "Comprador não transferiu: 60 dias pra comunicar", onde: DETRAN, prazo: "60 dias" },
        { de: "Sem comunicar, quem vendeu responde junto" },
        { de: "CRV de papel: a cópia autenticada fica com quem vendeu" },
        { de: "ATPV-e assinada pelos dois: comunicação automática" },
        { de: "No cartório, a comunicação pode sair no mesmo dia", onde: CARTORIO },
      ],
    },
    {
      id: "atpv",
      curto: "ATPV-e e cartório",
      titulo: "O documento da venda: ATPV-e ou o verso do CRV de papel",
      passos: [
        { de: "Qual papel comprova a venda" },
        { de: "CRV de papel: firma dos dois reconhecida em cartório", onde: CARTORIO },
        { de: "ATPV-e: só assinatura eletrônica" },
        { de: "Dá pra cancelar a ATPV-e antes da comunicação" },
        { de: "Venda pelo celular, nos estados que aderiram", onde: APP },
        { de: "A lei já permite a transferência toda eletrônica" },
      ],
    },
    {
      id: "vistoria",
      curto: "Vistoria e débitos",
      titulo: "Vistoria, débitos e taxa",
      passos: [
        { de: "Vistoria de identificação é obrigatória", onde: DETRAN },
        { de: "O laudo da vistoria vale 30 dias", prazo: "30 dias" },
        { de: "Débitos e multas quitados antes" },
        { de: "Taxa e documentos extras: Detran do estado", onde: DETRAN },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "CRV de papel com o verso (ATPV) preenchido e as firmas dos dois reconhecidas, ou a ATPV-e assinada eletronicamente pelos dois",
      "Certificado de Licenciamento Anual (CRLV) do veículo",
      "Laudo de vistoria de identificação aprovado, dentro dos 30 dias",
      "Impostos, encargos e multas do veículo quitados",
      "Na venda pelo app: conta gov.br prata ou ouro, CPF e CEP do comprador, quilometragem, valor e data da venda",
      "Os documentos e a taxa que o Detran do seu estado pede",
    ],
  },
  cuidados: [
    { titulo: "As multas podem cair em quem vendeu", texto: "Se o comprador não transfere e a venda não é comunicada, a lei põe quem vendeu como responsável junto pelas multas, até a data da comunicação." },
    { titulo: "ATPV-e não aceita assinatura à mão", texto: "Desde agosto de 2026, a resolução do Contran só aceita assinatura eletrônica avançada ou qualificada na ATPV-e." },
    { titulo: "CRV desmaterializado não serve pra vender", texto: "Firma reconhecida no verso de um CRV de papel que já foi trocado pelo digital não produz efeito na transferência." },
    { titulo: "Regras novas desde agosto de 2026", texto: "A Resolução Contran 1.027/2026 revogou a 809/2020. Página ou cartilha que ainda cite a 809 pode estar desatualizada." },
  ],
  faq: [
    { p: "Transferência de veículo: o prazo de 30 dias conta de quando?", r: "O CTB dá 30 dias a quem comprou, mas não diz de que data contam. Alguns estados, como Minas Gerais, contam da data da venda no documento. O Detran do seu estado informa a regra dele." },
    { p: "Transferência de veículo com prazo vencido: o que acontece?", r: "É infração média: multa de R$ 130,16, 4 pontos e remoção do veículo como medida administrativa. Se a venda não foi comunicada, quem vendeu responde junto pelas multas." },
    { p: "Quais os documentos necessários pra transferência de veículo?", r: "O comprovante da venda (ATPV no verso do CRV de papel com firmas reconhecidas, ou ATPV-e assinada eletronicamente), o licenciamento, o laudo de vistoria e os débitos quitados. Cada Detran pode pedir mais documentos e cobra a sua taxa." },
    { p: "O que é a comunicação de venda?", r: "É o registro no Detran do comprovante de que o veículo mudou de dono. Se o comprador não transfere em 30 dias, quem vendeu tem 60 dias pra comunicar. Na ATPV-e assinada pelos dois, ela sai sozinha." },
    { p: "Transferência de veículo no cartório: o que é preciso?", r: "No CRV de papel, vendedor e comprador reconhecem firma por autenticidade no cartório de notas. O cartório pode registrar a comunicação de venda no mesmo dia, por plataforma homologada. Os documentos que o cartório pede a gente não conferiu." },
    { p: "Dá pra transferir veículo pelo celular?", r: "A lei permite desde 2025. Hoje a página do gov.br descreve a venda pelo app Carteira Digital de Trânsito, nos estados que aderiram, e o comprador ainda vai ao Detran pra vistoria e transferência." },
  ],
  ajuda: "Pra taxa, documentos e agendamento, procure o Detran do estado onde o veículo está registrado. A multa por atraso tem recurso, com os prazos que vêm na notificação. Se o comprador sumiu e as multas chegam no seu nome, ou se houve fraude na venda, procure a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a norma. Ele não substitui o Detran.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o CRLV, a ATPV e o comprovante da comunicação de venda, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "De que data contam os 30 dias de quem compra e os 60 dias de quem vende: o CTB e a resolução do Contran não dizem.",
    "Efeito da ADI 2998 sobre a exigência de quitar débitos (CTB, arts. 124, VIII, e 128): o Planalto marca o artigo, mas não lemos a decisão.",
    "Se a Senatran prorrogou o prazo de 90 dias de adaptação da Resolução Contran 1.027/2026.",
    "Se a transferência toda pelo celular já funciona e em qual app: notícia oficial de agosto de 2026 fala no app CNH do Brasil, sem data.",
    "Taxa, agendamento e documentos extras de cada Detran, e o que o cartório pede pra reconhecer firma.",
    "IPVA do ano da venda: é lei de cada estado.",
  ],
  relacionados: ["como-recorrer-de-multa", "mudei-de-endereco", "acidente-de-carro-o-que-fazer", "cnh-vencida-o-que-fazer", "ipva-2027-calendario-por-estado"],
};
