// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/tituloEleitor.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-titulo-de-eleitor.md: as leis (Constituição, Código
// Eleitoral, Leis 6.091/1974, 7.444/1985 e 9.504/1997) foram lidas no Planalto em 29/11/2026. O site do TSE
// e os dos TREs recusaram a leitura automatizada (403), por isso canais, datas de 2026 e e-Título vêm de
// notícias da Agência Senado e da Agência Brasil, que citam o TSE, e entram como orientação.
// O valor da multa não aparece, de propósito: não lemos a norma do TSE que fixa o valor.
import type { GuiaSite } from "../data/tipos";
import { guiaTituloEleitor as app } from "../../../app/src/data/guias/tituloEleitor";

const AUTOATENDIMENTO = { nome: "TSE, Autoatendimento Eleitoral, ou cartório eleitoral", url: "https://www.tse.jus.br" };

export const guia: GuiaSite = {
  slug: "titulo-de-eleitor-tirar-e-regularizar",
  ordem: 34,
  categoria: "documentos-e-golpe",
  app,
  pergunta: "Título de eleitor: como tirar o primeiro e como regularizar",
  tituloSeo: "Título de eleitor: tirar, regularizar e justificar",
  descricao: "Faltou na eleição? A justificativa vai até 60 dias depois do turno. Ponha a data e veja o prazo, como tirar o título e o que trava sem quitação.",
  resumo: "O título é pedido à Justiça Eleitoral, pela internet ou no cartório eleitoral. Quem é obrigado a votar e faltou justifica ou paga a multa. Sem isso, fica sem quitação e não consegue, por exemplo, tirar passaporte ou tomar posse em concurso.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "urna",
  tema: "documentos",
  linha: {
    titulo: "A linha do tempo, a partir do turno em que você faltou",
    resumo: "A partir da eleição em que você faltou",
    rotuloData: "Qual foi o dia do turno em que você faltou?",
    nota: "Cada turno conta separado. A data calculada é só a dos 6 meses do cancelamento, que a lei conta da última eleição. O prazo de 60 dias não é calculado aqui, porque a Justiça Eleitoral divulga a data final de cada turno. Nada sai do seu aparelho.",
    marcos: [
      { quando: "no dia da eleição", titulo: "Fora do seu município: justificar pelo e-Título", tipoPrazo: "sem_prazo", ancora: "faltei" },
      { quando: "60 dias", titulo: "Último prazo pra justificar a falta", tipoPrazo: "legal", ancora: "faltei" },
      { quando: "6 meses", meses: 6, titulo: "Se foi a 3ª falta seguida, sem justificar nem pagar: o título é cancelado", tipoPrazo: "legal", ancora: "cancelado" },
    ],
  },
  secoes: [
    {
      id: "primeiro",
      curto: "Primeiro título",
      resumo: "Idade, documento e onde pedir",
      titulo: "Tirar o primeiro título",
      passos: [
        { de: "Quem é obrigado e quem pode tirar" },
        { de: "Sem multa se pedir a tempo depois dos 19 anos", prazo: "até o 101º dia antes da eleição" },
        { de: "O documento que a lei pede" },
        { de: "O cadastro fecha 150 dias antes da eleição", prazo: "150 dias antes da eleição" },
        { de: "Onde pedir: Autoatendimento Eleitoral ou cartório", onde: AUTOATENDIMENTO },
      ],
    },
    {
      id: "faltei",
      curto: "Faltei",
      nome: "Faltei à eleição",
      resumo: "Justificar ou pagar a multa",
      titulo: "Faltei à eleição: justificar ou pagar a multa",
      intro: "Quem é obrigado a votar e faltou tem dois caminhos: justificar a falta ou pagar a multa.",
      passos: [
        { de: "60 dias pra justificar", prazo: "60 dias" },
        { de: "Estava no exterior: 30 dias depois de voltar", prazo: "30 dias da volta" },
        { de: "Como justificar e pagar a multa", onde: AUTOATENDIMENTO },
        { de: "Não justificou: multa aplicada pelo juiz" },
      ],
    },
    {
      id: "quitacao",
      curto: "Sem quitação",
      nome: "Sem quitação eleitoral",
      resumo: "O que trava e como tirar a certidão",
      titulo: "O que trava sem quitação eleitoral",
      passos: [
        { de: "O que você não consegue fazer" },
        { de: "Empréstimo em banco público saiu da lista" },
        { de: "No exterior, o passaporte não trava" },
        { de: "O que a certidão de quitação mostra" },
        { de: "Onde tirar a certidão", onde: { nome: "TSE, certidão de quitação eleitoral", url: "https://www.tse.jus.br" } },
      ],
    },
    {
      id: "cancelado",
      curto: "Cancelado",
      nome: "Título cancelado",
      resumo: "Por que cancela e onde regularizar",
      titulo: "Título cancelado ou suspenso",
      passos: [
        { de: "3 eleições seguidas sem votar nem justificar", prazo: "6 meses da última eleição" },
        { de: "Não foi à revisão do eleitorado" },
        { de: "Outras causas de cancelamento" },
        { de: "Título suspenso e direitos políticos" },
        { de: "Onde regularizar", onde: AUTOATENDIMENTO },
      ],
    },
    {
      id: "segunda-via",
      curto: "2ª via",
      nome: "2ª via e e-Título",
      resumo: "Segunda via até 10 dias antes da eleição",
      titulo: "Segunda via e e-Título",
      passos: [
        { de: "Segunda via até 10 dias antes da eleição", prazo: "até 10 dias antes da eleição" },
        { de: "O e-Título no celular" },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter à mão",
    itens: [
      "Documento de identidade (a lei aceita também certidão do registro civil ou certificado militar no primeiro título)",
      "Número do título ou o e-Título no celular",
      "Comprovante de votação ou de justificativa de cada turno",
      "Documento que comprove o motivo da falta, como atestado médico ou comprovante de viagem",
      "Comprovante de pagamento da multa, se pagou",
      "Certidão de quitação eleitoral, quando pedirem",
    ],
  },
  cuidados: [
    { titulo: "Cada turno conta separado", texto: "Segundo a Agência Senado e a Agência Brasil, citando o TSE, quem faltou aos dois turnos faz duas justificativas. E na conta das 3 eleições que cancelam o título, cada turno vale como uma eleição." },
    { titulo: "30 ou 60 dias", texto: "O Código Eleitoral fala em 30 dias pra justificar, e a Lei 6.091/1974, em 60 dias pra quem estava fora do domicílio. Segundo a Agência Senado, o TSE divulga 60 dias depois de cada turno." },
    { titulo: "Sem quitação, o passaporte trava", texto: "A Polícia Federal confere a situação eleitoral na base do TSE e avisa a pendência já no agendamento do [passaporte](/guias/como-tirar-passaporte)." },
    { titulo: "O cadastro fecha antes da eleição", texto: "Nos 150 dias antes de uma eleição, o pedido de título novo ou de transferência não é recebido." },
  ],
  faq: [
    { p: "Como regularizar título de eleitor cancelado?", r: "Segundo a Agência Brasil, pelo Autoatendimento Eleitoral, no portal do TSE, ou num cartório eleitoral. O serviço voltou em 3 de novembro de 2026, com a reabertura do cadastro. Não conseguimos abrir as páginas do TSE pra conferir o passo a passo." },
    { p: "Como regularizar título de eleitor por não votar?", r: "Justificando a falta em até 60 dias depois de cada turno, com documento que comprove o motivo, ou pagando a multa. Pra eleição de 2026, o prazo pra justificar o 1º turno acabou em 3 de dezembro de 2026: quem faltou e não justificou regulariza pagando a multa. O do 2º turno vai até 8 de janeiro de 2027, segundo a Agência Senado." },
    { p: "Título de eleitor cancelado por biometria: o que fazer?", r: "O Código Eleitoral manda cancelar o título de quem não se apresenta à revisão do eleitorado da sua zona. A regularização, segundo a Agência Brasil, é pedida no Autoatendimento Eleitoral ou no cartório. Não conseguimos abrir as páginas do TSE sobre a revisão com biometria." },
    { p: "Título de eleitor suspenso: o que significa?", r: "Não conseguimos abrir a explicação do TSE sobre a situação \"suspenso\". A Constituição diz em que casos os direitos políticos são suspensos ou perdidos, como a condenação criminal definitiva, enquanto durarem os efeitos." },
    { p: "Dá pra tirar título de eleitor online?", r: "Segundo a Agência Brasil, sim: pelo Autoatendimento Eleitoral, no portal do TSE, preenchendo o requerimento e anexando os documentos. Em alguns casos, a Justiça Eleitoral pede que a pessoa vá ao cartório." },
    { p: "Como tirar a segunda via do título de eleitor?", r: "O Código Eleitoral diz que, em caso de perda, a segunda via é pedida ao juiz eleitoral do seu domicílio até 10 dias antes da eleição. O e-Título, no celular, é a versão digital do título." },
    { p: "Como emitir certidão de quitação eleitoral pelo gov?", r: "A certidão é da Justiça Eleitoral: a Polícia Federal orienta tirar no site do TSE. Não encontramos esse serviço no portal gov.br." },
  ],
  ajuda: "Procure o cartório eleitoral da sua zona ou o Tribunal Regional Eleitoral do seu estado se o Autoatendimento não resolver, se a justificativa foi negada ou se você não sabe por que o título foi cancelado. Se o cancelamento ou a suspensão vêm de uma decisão da Justiça e você não tem como pagar advogado, procure a Defensoria Pública. Este guia organiza as regras e aponta a lei. Ele não substitui a Justiça Eleitoral.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o comprovante de votação, a justificativa e a certidão de quitação. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "As páginas do TSE e dos TREs sobre Autoatendimento Eleitoral, justificativa e certidão de quitação, que recusaram a leitura automatizada (erro 403). Canais e datas de 2026 vêm da Agência Senado e da Agência Brasil.",
    "As Resoluções TSE 23.659/2021 (cadastro eleitoral) e 23.759/2026 (justificativas de 2026): não abrimos o texto.",
    "O valor da multa cobrado hoje por turno: não lemos a norma do TSE que fixa o valor.",
    "A lista de documentos que a Justiça Eleitoral pede hoje no primeiro título.",
    "Por que o prazo do 2º turno de 2026 vai até 8 de janeiro de 2027, mais de 60 dias depois da eleição.",
    "Como é feita hoje a revisão do eleitorado com biometria.",
    "O que significa a situação \"suspenso\" no cadastro do TSE.",
  ],
  relacionados: ["como-tirar-passaporte", "alistamento-militar-prazo", "mudei-de-endereco", "perdi-meus-documentos", "segunda-via-de-certidao"],
};
