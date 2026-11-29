// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de título de eleitor, então todo
// passo é inline. Os fatos vêm de docs/pesquisa/guia-titulo-de-eleitor.md: as leis (Constituição, Código
// Eleitoral, Leis 6.091/1974, 7.444/1985 e 9.504/1997) foram lidas no Planalto em 29/11/2026. O site do TSE
// e os dos TREs recusaram a leitura automatizada (403), por isso canais, datas de 2026 e e-Título vêm de
// notícias da Agência Senado e da Agência Brasil, que citam o TSE, e entram como orientação.
// O valor da multa não aparece, de propósito: não lemos a norma do TSE que fixa o valor.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const CE = (art: string) => ({ nome: `Código Eleitoral (Lei 4.737/1965), ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l4737compilado.htm", consultadoEm: D, status: "lido" as const });
const CF = (art: string) => ({ nome: `Constituição Federal, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm", consultadoEm: D, status: "lido" as const });
const L6091 = { nome: "Lei 6.091/1974, art. 16", url: "https://www.planalto.gov.br/ccivil_03/leis/l6091.htm", consultadoEm: D, status: "lido" as const };
const L9504 = (art: string) => ({ nome: `Lei 9.504/1997, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l9504.htm", consultadoEm: D, status: "lido" as const });
const L7444 = { nome: "Lei 7.444/1985, art. 5º, § 2º", url: "https://www.planalto.gov.br/ccivil_03/leis/1980-1988/l7444.htm", consultadoEm: D, status: "lido" as const };
const PF = { nome: "Polícia Federal, Documentação necessária do passaporte, seção Situação eleitoral", url: "https://www.gov.br/pf/pt-br/assuntos/passaporte/documentacao/lista-brasileiro", consultadoEm: D, status: "lido" as const };
const AB_CADASTRO = { nome: "Agência Brasil, citando a Justiça Eleitoral (03/11/2026)", url: "https://agenciabrasil.ebc.com.br/justica/noticia/2026-11/justica-eleitoral-reabre-cadastro-e-retoma-servicos-ao-eleitor", consultadoEm: D, status: "orientacao" as const };
const SENADO = { nome: "Agência Senado e Agência Brasil, citando o TSE", url: "https://www12.senado.leg.br/noticias/materias/2026/08/31/faltou-a-eleicao-saiba-como-justificar-e-evitar-multas", consultadoEm: D, status: "orientacao" as const };
const AUTOATENDIMENTO = { nome: "TSE, Autoatendimento Eleitoral, ou cartório eleitoral", url: "https://www.tse.jus.br" };

export const guia: GuiaSite = {
  slug: "titulo-de-eleitor-tirar-e-regularizar",
  ordem: 34,
  categoria: "documentos-e-golpe",
  pergunta: "Título de eleitor: como tirar o primeiro e como regularizar",
  tituloSeo: "Título de eleitor: tirar, regularizar e justificar o voto",
  descricao: "Justificativa em até 60 dias depois de cada turno, cancelamento após 3 eleições sem votar nem justificar e o que trava sem quitação. Com a lei.",
  resumo: "O título é pedido à Justiça Eleitoral, pela internet ou no cartório eleitoral. Quem é obrigado a votar e faltou justifica ou paga a multa. Sem isso, fica sem quitação e não consegue, por exemplo, tirar passaporte ou tomar posse em concurso.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "urna",
  pressa: [
    { ancora: "faltei", titulo: "Faltei à eleição", sub: "justificar ou pagar a multa" },
    { ancora: "cancelado", titulo: "Título cancelado", sub: "por que cancela e onde regularizar" },
    { ancora: "primeiro", titulo: "Primeiro título", sub: "idade, documento e onde pedir" },
    { ancora: "linha", titulo: "Linha do tempo", sub: "os prazos depois da eleição" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir do turno em que você faltou",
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
      titulo: "Tirar o primeiro título",
      passos: [
        {
          titulo: "Quem é obrigado e quem pode tirar",
          texto: "Tirar o título e votar são obrigatórios a partir dos 18 anos. São facultativos pra quem tem 16 ou 17 anos, pra quem tem mais de 70 e pra quem não é alfabetizado. Estrangeiros não podem tirar título, nem os conscritos durante o serviço militar obrigatório.",
          tipoPrazo: "sem_prazo",
          fonte: CF("art. 14, §§ 1º e 2º"),
        },
        {
          titulo: "Sem multa se pedir a tempo depois dos 19 anos",
          texto: "Quem nasceu brasileiro e não tira o título até os 19 anos fica sujeito a multa. O naturalizado tem 1 ano depois de receber a nacionalidade. A lei dispensa a multa de quem pede a inscrição até o 101º dia antes da primeira eleição depois de completar 19 anos.",
          prazo: "até o 101º dia antes da eleição",
          tipoPrazo: "legal",
          fonte: CE("art. 8º"),
        },
        {
          titulo: "O documento que a lei pede",
          texto: "A lei de 1985 diz que o pedido de inscrição vai com um destes documentos: carteira de identidade, certificado de quitação do serviço militar, carteira de conselho profissional, certidão do registro civil que mostre a idade, instrumento público que mostre a idade mínima de 18 anos e a qualificação, ou documento que mostre a nacionalidade brasileira. A lista que a Justiça Eleitoral pede hoje está em resolução do TSE, que não conseguimos abrir.",
          tipoPrazo: "sem_prazo",
          fonte: L7444,
        },
        {
          titulo: "O cadastro fecha 150 dias antes da eleição",
          texto: "Nenhum pedido de título novo ou de transferência é recebido nos 150 dias antes de uma eleição.",
          prazo: "150 dias antes da eleição",
          tipoPrazo: "legal",
          fonte: L9504("art. 91"),
        },
        {
          titulo: "Onde pedir: Autoatendimento Eleitoral ou cartório",
          texto: "Segundo a Agência Brasil, o primeiro título é pedido pelo Autoatendimento Eleitoral, no portal do TSE, ou num cartório eleitoral. Pela internet, você escolhe o serviço, preenche o requerimento e anexa os documentos. Em alguns casos, a Justiça Eleitoral pede que a pessoa vá ao cartório. O cadastro ficou fechado desde 7 de maio de 2026, por causa da eleição, e reabriu em 3 de novembro de 2026. Não conseguimos abrir as páginas do TSE pra confirmar.",
          tipoPrazo: "sem_prazo",
          onde: AUTOATENDIMENTO,
          fonte: AB_CADASTRO,
        },
      ],
    },
    {
      id: "faltei",
      curto: "Faltei",
      titulo: "Faltei à eleição: justificar ou pagar a multa",
      intro: "Quem é obrigado a votar e faltou tem dois caminhos: justificar a falta ou pagar a multa.",
      passos: [
        {
          titulo: "60 dias pra justificar",
          texto: "A Lei 6.091/1974 dá 60 dias pra quem faltou por estar fora do seu domicílio eleitoral justificar a falta ao juiz eleitoral da sua zona. O Código Eleitoral, de 1965, fala em 30 dias depois da eleição.",
          prazo: "60 dias",
          tipoPrazo: "legal",
          fonte: { ...L6091, nome: "Lei 6.091/1974, art. 16, e Código Eleitoral, art. 7º" },
        },
        {
          titulo: "Estava no exterior: 30 dias depois de voltar",
          texto: "Quem estava fora do país no dia da eleição tem 30 dias, contados da volta ao Brasil, pra justificar.",
          prazo: "30 dias da volta",
          tipoPrazo: "legal",
          fonte: { ...L6091, nome: "Lei 6.091/1974, art. 16, § 2º" },
        },
        {
          titulo: "Como justificar e pagar a multa",
          texto: "Segundo a Agência Senado e a Agência Brasil, depois da eleição a justificativa é feita pelo app e-Título, pelo Autoatendimento Eleitoral nos sites da Justiça Eleitoral ou no cartório eleitoral, com documento que comprove o motivo da falta, como atestado médico ou comprovante de viagem. Quem decide se aceita é o juiz eleitoral. O prazo divulgado é de 60 dias depois de cada turno, e cada turno tem a sua justificativa. Pra eleição de 2026, as duas agências informam, citando o TSE, os prazos de 3 de dezembro de 2026 pro 1º turno e 8 de janeiro de 2027 pro 2º. A multa pode ser paga pelos mesmos canais.",
          tipoPrazo: "sem_prazo",
          onde: AUTOATENDIMENTO,
          documentos: ["Documento que comprove o motivo da falta", "Documento de identificação"],
          fonte: SENADO,
        },
        {
          titulo: "Não justificou: multa aplicada pelo juiz",
          texto: "Quem não vota e não justifica fica sujeito a multa, aplicada pelo juiz eleitoral. O Código Eleitoral, de 1965, fala em 3% a 10% sobre o salário mínimo da região. Não lemos a norma do TSE que diz o valor cobrado hoje, por isso o guia não traz número.",
          tipoPrazo: "sem_prazo",
          fonte: CE("art. 7º"),
        },
      ],
    },
    {
      id: "quitacao",
      curto: "Sem quitação",
      titulo: "O que trava sem quitação eleitoral",
      passos: [
        {
          titulo: "O que você não consegue fazer",
          texto: "Sem prova de que votou, justificou ou pagou a multa da última eleição, a lei impede: fazer inscrição ou tomar posse em concurso público; receber o salário de cargo ou emprego público referente ao segundo mês depois da eleição; participar de concorrência pública do governo; tirar passaporte ou carteira de identidade; renovar matrícula em escola ou faculdade oficial ou fiscalizada pelo governo; e qualquer ato que exija quitação do serviço militar ou do Imposto de Renda. Quem tem 18 anos ou mais e não tirou o título fica com os mesmos impedimentos.",
          tipoPrazo: "sem_prazo",
          fonte: CE("art. 7º, §§ 1º e 2º"),
        },
        {
          titulo: "Empréstimo em banco público saiu da lista",
          texto: "Até 2023, a lista também impedia pegar empréstimo em banco do governo, como as caixas econômicas, e fazer contrato com essas entidades. Esse item foi revogado pela Lei 14.690/2023.",
          tipoPrazo: "sem_prazo",
          fonte: CE("art. 7º, § 1º, IV"),
        },
        {
          titulo: "No exterior, o passaporte não trava",
          texto: "O impedimento do passaporte não vale pro eleitor no exterior que pede passaporte novo pra se identificar e voltar ao Brasil.",
          tipoPrazo: "sem_prazo",
          fonte: CE("art. 7º, § 4º"),
        },
        {
          titulo: "O que a certidão de quitação mostra",
          texto: "A certidão de quitação eleitoral cobre só isto: estar em pleno gozo dos direitos políticos, ter votado regularmente, ter atendido às convocações da Justiça Eleitoral pra trabalhar na eleição, não ter multa eleitoral definitiva sem pagar e ter apresentado contas de campanha eleitoral.",
          tipoPrazo: "sem_prazo",
          fonte: L9504("art. 11, § 7º"),
        },
        {
          titulo: "Onde tirar a certidão",
          texto: "A Polícia Federal orienta consultar a situação eleitoral no site do TSE e salvar a certidão emitida lá. Ela aceita como prova o comprovante de votação, de justificativa ou de multa paga, e o título ou e-Título emitido depois da última eleição. Sem nada disso, a orientação da PF é procurar um cartório eleitoral. Não encontramos o serviço da certidão no portal gov.br.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "TSE, certidão de quitação eleitoral", url: "https://www.tse.jus.br" },
          fonte: PF,
        },
      ],
    },
    {
      id: "cancelado",
      curto: "Cancelado",
      titulo: "Título cancelado ou suspenso",
      passos: [
        {
          titulo: "3 eleições seguidas sem votar nem justificar",
          texto: "A inscrição é cancelada quando a pessoa não vota em 3 eleições seguidas e não paga a multa nem justifica em até 6 meses, contados da última dessas eleições.",
          prazo: "6 meses da última eleição",
          tipoPrazo: "legal",
          fonte: CE("art. 7º, § 3º, e art. 71, V"),
        },
        {
          titulo: "Não foi à revisão do eleitorado",
          texto: "Quando o Tribunal Regional Eleitoral manda revisar o eleitorado de uma zona ou cidade, o título de quem não se apresenta à revisão é cancelado de ofício, diz o Código Eleitoral. Não conseguimos abrir as páginas do TSE sobre a revisão com biometria pra confirmar como ela é feita hoje.",
          tipoPrazo: "sem_prazo",
          fonte: CE("art. 71, § 4º"),
        },
        {
          titulo: "Outras causas de cancelamento",
          texto: "A lei também cancela o título por suspensão ou perda dos direitos políticos, por inscrição em duplicidade, por morte do eleitor e, desde março de 2026, por prisão provisória, incluída pela Lei 15.358/2026.",
          tipoPrazo: "sem_prazo",
          fonte: CE("art. 71"),
        },
        {
          titulo: "Título suspenso e direitos políticos",
          texto: "A Constituição só admite perder ou ter suspensos os direitos políticos em 5 casos: cancelamento da naturalização por sentença definitiva, incapacidade civil absoluta, condenação criminal definitiva enquanto durarem os efeitos, recusa de cumprir obrigação imposta a todos e improbidade administrativa. Não conseguimos abrir as páginas do TSE que explicam a situação \"suspenso\" no cadastro.",
          tipoPrazo: "sem_prazo",
          fonte: CF("art. 15"),
        },
        {
          titulo: "Onde regularizar",
          texto: "Segundo a Agência Brasil, a regularização da situação eleitoral é pedida pelo Autoatendimento Eleitoral, no portal do TSE, ou nos cartórios eleitorais, e em alguns casos a Justiça Eleitoral pede comparecimento. O serviço voltou em 3 de novembro de 2026, com a reabertura do cadastro. A Agência Senado informa que, na conta das 3 eleições, cada turno vale como uma eleição.",
          tipoPrazo: "sem_prazo",
          onde: AUTOATENDIMENTO,
          fonte: { ...AB_CADASTRO, nome: "Agência Brasil e Agência Senado, citando a Justiça Eleitoral" },
        },
      ],
    },
    {
      id: "segunda-via",
      curto: "2ª via",
      titulo: "Segunda via e e-Título",
      passos: [
        {
          titulo: "Segunda via até 10 dias antes da eleição",
          texto: "Se você perdeu o título, a segunda via é pedida ao juiz eleitoral do seu domicílio até 10 dias antes da eleição.",
          prazo: "até 10 dias antes da eleição",
          tipoPrazo: "legal",
          fonte: CE("art. 52"),
        },
        {
          titulo: "O e-Título no celular",
          texto: "O e-Título é a versão digital do título, num aplicativo da Justiça Eleitoral. A Polícia Federal aceita o e-Título como prova no pedido de passaporte. Segundo a Agência Brasil, o app serve pra consultar a situação eleitoral e, no dia da eleição, pra justificar por geolocalização, só pra títulos em situação regular ou suspensa.",
          tipoPrazo: "sem_prazo",
          fonte: { ...SENADO, nome: "Agência Brasil, citando o TSE, e Polícia Federal", url: "https://agenciabrasil.ebc.com.br/politica/noticia/2026-10/eleicoes-2026-e-titulo-permite-justificar-ausencia-pelo-celular" },
        },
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
    { titulo: "Sem quitação, o passaporte trava", texto: "A Polícia Federal confere a situação eleitoral na base do TSE e avisa a pendência já no agendamento do passaporte." },
    { titulo: "O cadastro fecha antes da eleição", texto: "Nos 150 dias antes de uma eleição, o pedido de título novo ou de transferência não é recebido." },
  ],
  faq: [
    { p: "Como regularizar título de eleitor cancelado?", r: "Segundo a Agência Brasil, pelo Autoatendimento Eleitoral, no portal do TSE, ou num cartório eleitoral. O serviço voltou em 3 de novembro de 2026, com a reabertura do cadastro. Não conseguimos abrir as páginas do TSE pra conferir o passo a passo." },
    { p: "Como regularizar título de eleitor por não votar?", r: "Justificando a falta em até 60 dias depois de cada turno, com documento que comprove o motivo, ou pagando a multa. Pra eleição de 2026, a Agência Senado informa os prazos de 3 de dezembro de 2026 (1º turno) e 8 de janeiro de 2027 (2º turno)." },
    { p: "Título de eleitor cancelado por biometria: o que fazer?", r: "O Código Eleitoral manda cancelar o título de quem não se apresenta à revisão do eleitorado da sua zona. A regularização, segundo a Agência Brasil, é pedida no Autoatendimento Eleitoral ou no cartório. Não conseguimos abrir as páginas do TSE sobre a revisão com biometria." },
    { p: "Título de eleitor suspenso: o que significa?", r: "Não conseguimos abrir a explicação do TSE sobre a situação \"suspenso\". A Constituição diz em que casos os direitos políticos são suspensos ou perdidos, como a condenação criminal definitiva, enquanto durarem os efeitos." },
    { p: "Dá pra tirar título de eleitor online?", r: "Segundo a Agência Brasil, sim: pelo Autoatendimento Eleitoral, no portal do TSE, preenchendo o requerimento e anexando os documentos. Em alguns casos, a Justiça Eleitoral pede que a pessoa vá ao cartório." },
    { p: "Como tirar a segunda via do título de eleitor?", r: "O Código Eleitoral diz que, em caso de perda, a segunda via é pedida ao juiz eleitoral do seu domicílio até 10 dias antes da eleição. O e-Título, no celular, é a versão digital do título." },
    { p: "Como emitir certidão de quitação eleitoral pelo gov?", r: "A certidão é da Justiça Eleitoral: a Polícia Federal orienta tirar no site do TSE. Não encontramos esse serviço no portal gov.br." },
  ],
  ajuda: "Procure o cartório eleitoral da sua zona ou o Tribunal Regional Eleitoral do seu estado se o Autoatendimento não resolver, se a justificativa foi negada ou se você não sabe por que o título foi cancelado. Se o cancelamento ou a suspensão vêm de uma decisão da Justiça e você não tem como pagar advogado, procure a Defensoria Pública. Este guia organiza as regras e aponta a lei. Ele não substitui a Justiça Eleitoral.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o comprovante de votação, a justificativa e a certidão de quitação, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "As páginas do TSE e dos TREs sobre Autoatendimento Eleitoral, justificativa e certidão de quitação, que recusaram a leitura automatizada (erro 403). Canais e datas de 2026 vêm da Agência Senado e da Agência Brasil.",
    "As Resoluções TSE 23.659/2021 (cadastro eleitoral) e 23.759/2026 (justificativas de 2026): não abrimos o texto.",
    "O valor da multa cobrado hoje por turno: não lemos a norma do TSE que fixa o valor.",
    "A lista de documentos que a Justiça Eleitoral pede hoje no primeiro título.",
    "Por que o prazo do 2º turno de 2026 vai até 8 de janeiro de 2027, mais de 60 dias depois da eleição.",
    "Como é feita hoje a revisão do eleitorado com biometria.",
    "O que significa a situação \"suspenso\" no cadastro do TSE.",
  ],
  relacionados: ["como-tirar-passaporte", "mudei-de-endereco", "perdi-meus-documentos", "segunda-via-de-certidao"],
};
