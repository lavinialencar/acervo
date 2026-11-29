// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de compra e venda de veículo, então
// todo passo é inline. Os fatos vêm de docs/pesquisa/guia-transferencia-veiculo.md (lidos na fonte oficial em
// 29/11/2026: CTB arts. 123, 124, 128, 134, 233, 258 e 259 no Planalto; Resoluções Contran 1.027/2026 e
// 1.032/2026 no gov.br; serviço ATPV-e no gov.br; página da Senatran sobre as novas regras do CTB).
// A Resolução Contran 809/2020 foi revogada pela 1.027/2026 e não é citada como regra. Taxa de Detran não entra.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const CTB = (art: string) => ({ nome: `CTB (Lei 9.503/1997), ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm", consultadoEm: D, status: "lido" as const });
const R1027 = (art: string) => ({ nome: `Resolução Contran 1.027/2026, ${art}`, url: "https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/resolucao10272026.pdf", consultadoEm: D, status: "lido" as const });
const R1032 = (art: string) => ({ nome: `Resolução Contran 1.032/2026, ${art}`, url: "https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/resolucao10322026.pdf", consultadoEm: D, status: "lido" as const });
const ATPVE = { nome: "gov.br, serviço Vender veículos digitalmente pela Carteira Digital de Trânsito (atualizado em 15/12/2025)", url: "https://www.gov.br/pt-br/servicos/vender-veiculos-digitalmente-pela-carteira-digital-de-transito-atpv-e", consultadoEm: D, status: "lido" as const };
const DETRAN = { nome: "Detran do estado onde o veículo está registrado" };
const CARTORIO = { nome: "Tabelionato de Notas (cartório de notas)" };
const APP = { nome: "App Carteira Digital de Trânsito, com conta gov.br prata ou ouro" };

export const guia: GuiaSite = {
  slug: "transferencia-de-veiculo-prazo",
  ordem: 43,
  categoria: "carro-e-transito",
  pergunta: "Transferência de veículo: prazo de 30 dias e o que acontece se passar",
  tituloSeo: "Transferência de veículo: prazo de 30 dias e documentos",
  descricao: "Quem compra tem 30 dias pra transferir; depois é infração média. Quem vende tem 60 dias pra comunicar a venda. ATPV-e, cartório, vistoria e débitos.",
  resumo: "Quem compra tem 30 dias pra pedir o documento novo no nome dele. Se não fizer, quem vendeu tem 60 dias pra comunicar a venda ao Detran, senão responde junto pelas multas. Desde agosto de 2026, o passo a passo da transferência está numa resolução nova do Contran.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "carro",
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
        {
          titulo: "30 dias pra pedir o documento novo",
          texto: "Quando o veículo muda de dono, a lei obriga a expedir um novo Certificado de Registro de Veículo. O prazo pro novo dono tomar as providências é de 30 dias.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          onde: DETRAN,
          fonte: CTB("art. 123, I e § 1º"),
        },
        {
          titulo: "Com o CRV de papel, os 30 dias também estão na regra do Contran",
          texto: "Se a venda foi feita no verso do CRV de papel, o novo dono apresenta esse documento, preenchido e assinado, ao Detran em até 30 dias, pro registro da comunicação de venda.",
          prazo: "até 30 dias",
          tipoPrazo: "regulamento",
          onde: DETRAN,
          fonte: R1027("art. 26, § 2º"),
        },
        {
          titulo: "As três etapas da transferência",
          texto: "A transferência passa por três etapas: o registro da intenção de venda, a comunicação de venda e a transferência, com o CRLV-e novo no nome de quem comprou. Só com o CRLV-e novo a transferência está feita. A intenção de venda, sozinha, não muda o dono nem as responsabilidades.",
          tipoPrazo: "regulamento",
          fonte: R1027("arts. 16, 19, § 1º, e 31"),
        },
        {
          titulo: "Quem começa escolhe o caminho",
          texto: "Há três modalidades: convencional, eletrônica e eletrônica custodiada. A escolha é de quem é dono e começa a transferência, e o Detran não pode impedir a transferência eletrônica. Doação e herança passam pelas mesmas etapas.",
          tipoPrazo: "sem_prazo",
          fonte: R1027("arts. 14, 16, § 2º, e 36"),
        },
      ],
    },
    {
      id: "venceu",
      curto: "Passou do prazo",
      titulo: "Passou dos 30 dias: o que acontece",
      passos: [
        {
          titulo: "É infração média, com multa e remoção",
          texto: "Quando o veículo muda de dono, deixar de fazer o registro no prazo de 30 dias é infração média. A penalidade é multa, e a medida administrativa é a remoção do veículo.",
          tipoPrazo: "legal",
          fonte: CTB("art. 233 (redação da Lei 14.071/2020)"),
        },
        {
          titulo: "Multa média: R$ 130,16 e 4 pontos",
          texto: "O CTB fixa a multa da infração média em R$ 130,16, valor vigente em 2026, e conta 4 pontos na habilitação. Pra recorrer, os prazos vêm na notificação.",
          tipoPrazo: "legal",
          fonte: CTB("arts. 258, III (redação da Lei 13.281/2016), e 259, III"),
        },
      ],
    },
    {
      id: "vendedor",
      curto: "Vendi",
      titulo: "Quem vendeu: a comunicação de venda",
      intro: "Comunicar a venda é registrar no Detran o comprovante de que o veículo mudou de dono.",
      passos: [
        {
          titulo: "Comprador não transferiu: 60 dias pra comunicar",
          texto: "Se acabam os 30 dias e o comprador não fez a transferência, quem vendeu envia ao Detran, no prazo de 60 dias, a cópia autenticada do comprovante de transferência, assinado e datado. Antes da Lei 14.071/2020, esse prazo era de 30 dias.",
          prazo: "60 dias",
          tipoPrazo: "legal",
          onde: DETRAN,
          fonte: CTB("art. 134, caput (redação da Lei 14.071/2020)"),
        },
        {
          titulo: "Sem comunicar, quem vendeu responde junto",
          texto: "Sem a comunicação, quem vendeu responde junto com o comprador pelas penalidades e reincidências até a data da comunicação. A comunicação, sozinha, não muda quem responde por imposto e outras obrigações que têm lei própria, como o IPVA, que é do estado.",
          tipoPrazo: "legal",
          fonte: { ...CTB("art. 134"), nome: "CTB, art. 134, e Resolução Contran 1.027/2026, art. 30" },
        },
        {
          titulo: "CRV de papel: a cópia autenticada fica com quem vendeu",
          texto: "Na venda pelo verso do CRV de papel, quem vendeu providencia uma cópia autenticada da ATPV preenchida e assinada. É ela que vai ao Detran se o comprador não transferir.",
          tipoPrazo: "regulamento",
          documentos: ["Cópia autenticada da ATPV (verso do CRV) preenchida e assinada"],
          fonte: R1027("art. 26, §§ 3º e 4º"),
        },
        {
          titulo: "ATPV-e assinada pelos dois: comunicação automática",
          texto: "Na ATPV-e, depois que vendedor e comprador assinam eletronicamente e as assinaturas entram no sistema nacional (Renavam), a comunicação de venda é gerada e registrada sozinha.",
          tipoPrazo: "regulamento",
          fonte: R1027("art. 28, § 4º"),
        },
        {
          titulo: "No cartório, a comunicação pode sair no mesmo dia",
          texto: "O cartório de notas pode registrar a comunicação de venda direto no sistema, por plataforma homologada, na mesma data do reconhecimento de firma. Feito esse registro, vendedor e comprador ficam dispensados de levar a ATPV ao Detran e de mandar a cópia autenticada.",
          tipoPrazo: "regulamento",
          onde: CARTORIO,
          fonte: R1027("art. 26, §§ 5º, 6º e 10"),
        },
      ],
    },
    {
      id: "atpv",
      curto: "ATPV-e e cartório",
      titulo: "O documento da venda: ATPV-e ou o verso do CRV de papel",
      passos: [
        {
          titulo: "Qual papel comprova a venda",
          texto: "Comprova a venda a autorização pra transferência (ATPV) no verso do CRV de papel ou a ATPV-e, a versão digital. Nela vendedor e comprador declaram que concordam com a transferência e respondem pelas informações.",
          tipoPrazo: "sem_prazo",
          fonte: R1027("art. 25"),
        },
        {
          titulo: "CRV de papel: firma dos dois reconhecida em cartório",
          texto: "No verso do CRV de papel, vendedor e comprador assinam à mão, com firma reconhecida por autenticidade em cartório de notas. O CRV de papel continua valendo, mas a ATPV não vale se o CRV já tiver sido desmaterializado, ou seja, trocado pelo digital.",
          tipoPrazo: "regulamento",
          onde: CARTORIO,
          fonte: R1027("arts. 8º, § 5º, 26, caput e § 1º, e 59, § 2º"),
        },
        {
          titulo: "ATPV-e: só assinatura eletrônica",
          texto: "A ATPV-e é gerada só pela Senatran. Vendedor e comprador assinam com assinatura eletrônica avançada ou qualificada, em momentos diferentes se quiserem. Assinatura à mão na ATPV-e não vale. A assinatura eletrônica do governo federal está entre as autorizadas.",
          tipoPrazo: "regulamento",
          fonte: R1027("arts. 27, § 1º, 28, caput, §§ 1º e 2º, e 47, I"),
        },
        {
          titulo: "Dá pra cancelar a ATPV-e antes da comunicação",
          texto: "Quem é dono pode cancelar a ATPV-e enquanto a comunicação de venda não foi registrada. Depois disso, só por decisão judicial, fraude ou erro comprovado, ou desfazimento assinado eletronicamente pelos dois antes da transferência.",
          tipoPrazo: "regulamento",
          fonte: R1027("art. 29"),
        },
        {
          titulo: "Venda pelo celular, nos estados que aderiram",
          texto: "A página do serviço no gov.br, atualizada em 15/12/2025, descreve a venda pelo app Carteira Digital de Trânsito, sem reconhecer firma: o vendedor preenche os dados, os dois assinam com biometria facial e o comprador ainda vai ao Detran pra vistoria e transferência. Vale nos estados que aderiram e pra documento emitido a partir de 4 de janeiro de 2021.",
          tipoPrazo: "sem_prazo",
          onde: APP,
          fonte: ATPVE,
        },
        {
          titulo: "A lei já permite a transferência toda eletrônica",
          texto: "Desde 2025, o CTB permite fazer a transferência inteira por meio eletrônico, pela Senatran ou pelo Detran, com assinaturas eletrônicas avançadas ou qualificadas. A vistoria pode ser eletrônica, se o Detran do estado quiser.",
          tipoPrazo: "legal",
          fonte: CTB("art. 123, § 4º, I e V (incluídos pela Lei 15.153/2025)"),
        },
      ],
    },
    {
      id: "vistoria",
      curto: "Vistoria e débitos",
      titulo: "Vistoria, débitos e taxa",
      passos: [
        {
          titulo: "Vistoria de identificação é obrigatória",
          texto: "Toda transferência exige a vistoria de identificação do veículo, que confere chassi e outros sinais com o registro. Qualquer das partes pode providenciar, em qualquer etapa, em local fixo ou móvel, conforme a oferta.",
          tipoPrazo: "regulamento",
          onde: DETRAN,
          fonte: R1032("arts. 2º, § 1º, I, 36, caput, e 37"),
        },
        {
          titulo: "O laudo da vistoria vale 30 dias",
          texto: "O laudo aprovado vale 30 dias, contados da expedição. Passou desse prazo sem a transferência, é preciso nova vistoria.",
          prazo: "30 dias",
          tipoPrazo: "regulamento",
          fonte: R1032("art. 36, §§ 1º e 4º"),
        },
        {
          titulo: "Débitos e multas quitados antes",
          texto: "O documento novo só sai com impostos, encargos e multas do veículo pagos, não importa quem cometeu a infração. Também não pode haver restrição administrativa, judicial ou de cadastro que impeça.",
          tipoPrazo: "legal",
          fonte: { ...CTB("arts. 124, VIII, e 128"), nome: "CTB, arts. 124, VIII, e 128, e Resolução Contran 1.027/2026, art. 7º" },
        },
        {
          titulo: "Taxa e documentos extras: Detran do estado",
          texto: "A taxa de transferência é de cada Detran e continua devida mesmo na transferência eletrônica. Valor, agendamento e documentos extras mudam de estado pra estado.",
          tipoPrazo: "sem_prazo",
          onde: DETRAN,
          fonte: R1027("art. 38"),
        },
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
  relacionados: ["como-recorrer-de-multa", "mudei-de-endereco", "acidente-de-carro-o-que-fazer", "cnh-vencida-o-que-fazer"],
};
