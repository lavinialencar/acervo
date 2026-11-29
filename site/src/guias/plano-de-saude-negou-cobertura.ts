// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de plano de saúde, então todo
// passo é inline. Os fatos vêm de docs/pesquisa/guia-plano-de-saude-negativa.md (lidos na fonte oficial em
// 29/11/2026: Lei 9.656/1998 no Planalto; RNs ANS 623/2024, 566/2022, 483/2022 e 657/2025 no Saúde Legis
// do Ministério da Saúde; páginas, cartilhas e FAQ da ANS no gov.br; notícia oficial do STF sobre a ADI 7265).
// A RN 395/2016 foi revogada pela RN 623/2024 e não é citada. Nenhum valor é calculado aqui.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const LEI = (art: string) => ({ nome: `Lei 9.656/1998, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l9656.htm", consultadoEm: D, status: "lido" as const });
const RN623 = (art: string) => ({ nome: `RN ANS 623/2024, ${art}`, url: "https://bvsms.saude.gov.br/bvs/saudelegis/ans/2024/res0623_19_12_2024.html", consultadoEm: D, status: "lido" as const });
const RN566 = (art: string) => ({ nome: `RN ANS 566/2022, ${art}`, url: "https://bvsms.saude.gov.br/bvs/saudelegis/ans/2023/res0566_02_01_2023.html", consultadoEm: D, status: "lido" as const });
const PRAZOS = (nome: string) => ({ nome, url: "https://www.gov.br/ans/pt-br/assuntos/consumidor/prazos-maximos-de-atendimento", consultadoEm: D, status: "lido" as const });
const RN483 = (art: string) => ({ nome: `RN ANS 483/2022, ${art}`, url: "https://bvsms.saude.gov.br/bvs/saudelegis/ans/2022/res0483_31_03_2022.html", consultadoEm: D, status: "lido" as const });
const RN657 = (art: string) => ({ nome: `RN ANS 483/2022, ${art}, na redação da RN 657/2025`, url: "https://bvsms.saude.gov.br/bvs/saudelegis/ans/2025/res_0657_31_12_2025.html", consultadoEm: D, status: "lido" as const });
const NIP = (nome: string) => ({ nome, url: "https://www.gov.br/ans/pt-br/assuntos/consumidor/notificacao-de-intermediacao-preliminar-nip", consultadoEm: D, status: "lido" as const });
const CARTILHA_NIP = { nome: "ANS, cartilha Mediação de conflitos (setembro de 2026)", url: "https://www.gov.br/ans/pt-br/arquivos/assuntos/consumidor/caminho-do-consumidor/Cartilha_NIP_2026__mediao_de_conflitos_ALTERADA_web_r04.pdf", consultadoEm: D, status: "lido" as const };
const COBRIR = { nome: "ANS, O que o seu plano de saúde deve cobrir", url: "https://www.gov.br/ans/pt-br/assuntos/consumidor/o-que-o-seu-plano-de-saude-deve-cobrir-1", consultadoEm: D, status: "lido" as const };
const STF = { nome: "STF, julgamento da ADI 7265 (18/09/2025)", url: "https://noticias.stf.jus.br/postsnoticias/stf-fixa-criterios-para-que-planos-de-saude-cubram-tratamentos-fora-da-lista-da-ans/", consultadoEm: D, status: "lido" as const };
const CANAIS_ANS = { nome: "ANS, Canais de Atendimento ao Consumidor", url: "https://www.gov.br/ans/pt-br/canais_atendimento/canais-de-atendimento-ao-consumidor-1" };
const AREA_SOLICITANTE = { nome: "ANS, Área do Solicitante", url: "https://www.ans.gov.br/nip_solicitante/" };
const BUSCADOR_ROL = { nome: "Buscador do rol, no site da ANS", url: "https://www.ans.gov.br/ROL-web/" };

export const guia: GuiaSite = {
  slug: "plano-de-saude-negou-cobertura",
  ordem: 35,
  categoria: "consumo",
  pergunta: "O que fazer quando o plano de saúde não autoriza um procedimento",
  tituloSeo: "Plano de saúde negou: negativa por escrito, prazos e NIP",
  descricao: "Negativa por escrito e com motivo, resposta em até 5 ou 10 dias úteis, cirurgia eletiva em até 21 e reclamação na ANS pela NIP. Com a norma de cada regra.",
  resumo: "Quando o plano nega ou demora, as regras são da ANS e valem pra qualquer operadora: a negativa tem de vir por escrito, com o motivo, e há prazo máximo pra responder e pra atender. Se não resolver com o plano, a reclamação na ANS abre a NIP.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "estetoscopio",
  pressa: [
    { ancora: "negou", titulo: "O plano negou", sub: "a negativa por escrito e a reanálise" },
    { ancora: "prazos", titulo: "Está demorando", sub: "os prazos máximos de atendimento" },
    { ancora: "nip", titulo: "Reclamar na ANS", sub: "como abrir e acompanhar a NIP" },
    { ancora: "urgencia", titulo: "É urgência", sub: "carência de 24 horas" },
  ],
  linha: {
    titulo: "Os prazos do plano, a partir do dia do pedido",
    rotuloData: "Quando você fez o pedido ao plano?",
    nota: "Esses prazos são contados em dias úteis, então a gente não calcula a data. Nada sai do seu aparelho.",
    marcos: [
      { quando: "Na hora", titulo: "Urgência e emergência: resposta e atendimento imediatos", tipoPrazo: "regulamento", ancora: "urgencia" },
      { quando: "5 dias úteis", titulo: "Resposta do plano na maioria dos pedidos", tipoPrazo: "regulamento", ancora: "resposta" },
      { quando: "10 dias úteis", titulo: "Resposta do plano em cirurgia eletiva e alta complexidade", tipoPrazo: "regulamento", ancora: "resposta" },
      { quando: "21 dias úteis", titulo: "Cirurgia eletiva ou alta complexidade realizada", tipoPrazo: "regulamento", ancora: "prazos" },
    ],
  },
  secoes: [
    {
      id: "negou",
      curto: "O plano negou",
      titulo: "O plano negou: o que ele tem de te dar",
      intro: "Desde julho de 2025, essas regras estão na RN 623/2024 da ANS, que substituiu a RN 395/2016. Valem pra qualquer operadora e qualquer tipo de contrato.",
      passos: [
        {
          titulo: "Número de protocolo logo no começo do atendimento",
          texto: "Todo pedido feito ao plano, por telefone, app, site ou balcão, recebe um número de protocolo como primeira ação do atendimento. Também vale quando é o médico ou o hospital que faz o pedido em seu nome. O pedido do procedimento tem de vir de um profissional de saúde habilitado.",
          tipoPrazo: "regulamento",
          documentos: ["Pedido do procedimento, feito pelo profissional de saúde"],
          fonte: RN623("art. 10"),
        },
        {
          titulo: "A negativa vem por escrito, com o motivo",
          texto: "Se o plano negar, ele tem de colocar a negativa por escrito e explicar o motivo em linguagem clara, dizendo qual cláusula do contrato ou qual norma justifica. Isso acontece mesmo que você não peça, dentro do prazo de resposta, num formato que dê pra imprimir ou baixar.",
          tipoPrazo: "regulamento",
          documentos: ["Negativa por escrito, com o motivo e a cláusula ou norma citada"],
          fonte: RN623("art. 14"),
        },
        {
          titulo: "Pedir reanálise na Ouvidoria do plano",
          texto: "Você pode pedir que a Ouvidoria da operadora reveja a negativa. A própria negativa tem de dizer isso e listar os canais da Ouvidoria. A resposta sai em até 7 dias úteis do pedido, e o plano não pode exigir formalidades pra aceitar o pedido.",
          prazo: "até 7 dias úteis",
          tipoPrazo: "regulamento",
          fonte: RN623("art. 16"),
        },
        {
          titulo: "Pedir a gravação e os registros do atendimento",
          texto: "Você tem acesso, sem pagar nada, às gravações e aos registros dos seus atendimentos, em até 72 horas do pedido. O plano guarda a gravação por 90 dias e os demais registros por 2 anos, ou por 5 anos se você reclamar nesse período.",
          prazo: "até 72 horas",
          tipoPrazo: "regulamento",
          fonte: RN623("arts. 10, §§ 5º e 7º, e 19"),
        },
      ],
    },
    {
      id: "resposta",
      curto: "Prazo de resposta",
      titulo: "Quanto tempo o plano tem pra responder",
      intro: "Este é o prazo pra dizer se autoriza ou nega. O prazo pra realizar o atendimento é outro, e vem na seção seguinte.",
      passos: [
        {
          titulo: "Até 5 dias úteis na maioria dos pedidos",
          texto: "Urgência e emergência têm resposta imediata. Nos outros pedidos, se o plano não responder na hora, tem até 5 dias úteis a partir do pedido. Se o prazo pra realizar o atendimento for menor que isso, a resposta tem de sair dentro dele.",
          prazo: "até 5 dias úteis",
          tipoPrazo: "regulamento",
          fonte: RN623("art. 12, I, II, a, e § 1º"),
        },
        {
          titulo: "Até 10 dias úteis em cirurgia eletiva e alta complexidade",
          texto: "Pra procedimento de alta complexidade e internação eletiva, aquela que é marcada com antecedência, o plano tem até 10 dias úteis a partir do pedido pra responder.",
          prazo: "até 10 dias úteis",
          tipoPrazo: "regulamento",
          fonte: RN623("art. 12, II, b"),
        },
        {
          titulo: "\"Em análise\" não vale como resposta",
          texto: "A norma não aceita resposta genérica como \"em análise\", \"em processamento\" ou \"em auditoria\". Se falta algo de logística pra marcar o procedimento, o plano tem de explicar o que é. E você pode consultar o andamento do pedido a qualquer momento, inclusive por um canal virtual.",
          tipoPrazo: "regulamento",
          fonte: RN623("arts. 12, § 5º, e 13"),
        },
        {
          titulo: "Mensalidade, reajuste e contrato: 7 dias úteis",
          texto: "Pedido que não é de cobertura, como dúvida de mensalidade, reajuste ou cláusula do contrato, tem resposta em até 7 dias úteis do registro.",
          prazo: "até 7 dias úteis",
          tipoPrazo: "regulamento",
          fonte: RN623("art. 11"),
        },
      ],
    },
    {
      id: "prazos",
      curto: "Prazos de atendimento",
      titulo: "Prazos máximos pra ser atendido",
      intro: "Os prazos são em dias úteis, contados do pedido até o atendimento acontecer. Valem depois de cumprida a carência e dentro da cobertura do seu tipo de plano.",
      passos: [
        {
          titulo: "Consultas: 7 ou 14 dias úteis",
          texto: "Consulta básica (pediatria, clínica médica, cirurgia geral, ginecologia e obstetrícia): até 7 dias úteis. Consulta nas demais especialidades médicas: até 14 dias úteis. Consulta com dentista: até 7 dias úteis. Sessão com fonoaudiólogo, nutricionista, psicólogo, terapeuta ocupacional, fisioterapeuta ou enfermeiro obstetra: até 10 dias úteis. A consulta de retorno fica a critério do profissional.",
          prazo: "7, 10 ou 14 dias úteis",
          tipoPrazo: "regulamento",
          fonte: PRAZOS("RN ANS 566/2022, art. 3º, e página de prazos da ANS"),
        },
        {
          titulo: "Exames: 3 ou 10 dias úteis",
          texto: "Exame de laboratório de análises clínicas: até 3 dias úteis. Demais exames e terapias sem internação: até 10 dias úteis. Atendimento em hospital-dia: até 10 dias úteis. Tratamento contra o câncer com remédio oral, radioterapia ou hemoterapia: até 10 dias úteis.",
          prazo: "3 ou 10 dias úteis",
          tipoPrazo: "regulamento",
          fonte: PRAZOS("RN ANS 566/2022, art. 3º, e página de prazos da ANS"),
        },
        {
          titulo: "Cirurgia eletiva e alta complexidade: 21 dias úteis",
          texto: "Procedimento de alta complexidade e internação eletiva têm de acontecer em até 21 dias úteis. Urgência e emergência são imediatas.",
          prazo: "até 21 dias úteis",
          tipoPrazo: "regulamento",
          fonte: PRAZOS("RN ANS 566/2022, art. 3º, e página de prazos da ANS"),
        },
        {
          titulo: "O prazo vale pra rede, não pra um médico específico",
          texto: "O plano cumpre o prazo oferecendo qualquer profissional ou estabelecimento da rede habilitado na sua cidade. Se você quer um médico específico, o prazo não vale pra agenda dele.",
          tipoPrazo: "regulamento",
          fonte: RN566("art. 3º, § 2º"),
        },
        {
          titulo: "Não conseguiu marcar: protocolo e data",
          texto: "A orientação da ANS é tentar com a rede e, sem conseguir marcar no prazo, ligar pro plano e pedir uma alternativa, anotando o número de protocolo e a data desse contato. O plano é obrigado a fornecer o protocolo. Se ele não garantir o atendimento, a reclamação na ANS é feita com esse número.",
          tipoPrazo: "regulamento",
          fonte: PRAZOS("RN ANS 566/2022, art. 12, e página de prazos da ANS"),
        },
      ],
    },
    {
      id: "rede",
      curto: "Sem médico na rede",
      titulo: "O plano não tem a especialidade ou o médico disponível",
      passos: [
        {
          titulo: "Sem vaga na rede: atendimento fora da rede ou na cidade vizinha",
          texto: "Se o plano tem prestador na sua cidade, mas ele não está disponível no prazo, o plano tem de garantir o atendimento com um prestador fora da rede na mesma cidade ou com um prestador, da rede ou não, nas cidades vizinhas. Fora da rede, quem paga o prestador é o plano. Vale também pra urgência e emergência, sem autorização prévia.",
          tipoPrazo: "regulamento",
          fonte: RN566("arts. 1º, § 1º, VI, e 4º"),
        },
        {
          titulo: "Não existe o serviço na cidade: vizinhas, região e transporte",
          texto: "Se não existe nenhum prestador do serviço na sua cidade, o plano tem de garantir o atendimento nas cidades vizinhas ou na região de saúde. Em alguns casos, o plano também garante o transporte de ida e volta. Quando o rol garante acompanhante, o transporte se estende a ele, pra menores de 18 anos, maiores de 60 e pessoas com deficiência.",
          tipoPrazo: "regulamento",
          fonte: RN566("arts. 1º, § 1º, VII, 5º e 9º"),
        },
        {
          titulo: "Pagou do bolso: reembolso integral em até 30 dias",
          texto: "Se o plano não garantiu o atendimento dessas formas e você teve de pagar, ele reembolsa o valor integral, inclusive o transporte, em até 30 dias do pedido de reembolso. Em plano com livre escolha de prestadores, o reembolso segue os limites do contrato, e a coparticipação pode ser descontada.",
          prazo: "até 30 dias",
          tipoPrazo: "regulamento",
          documentos: ["Recibos e notas do que você pagou", "Comprovante do transporte, se houve"],
          fonte: RN566("art. 10"),
        },
      ],
    },
    {
      id: "rol",
      curto: "Fora do rol",
      titulo: "O exame ou tratamento não está no rol da ANS",
      intro: "O rol é a lista de consultas, exames, cirurgias e tratamentos que os planos têm de cobrir, conforme o tipo de plano.",
      passos: [
        {
          titulo: "Conferir se o procedimento está no rol",
          texto: "O rol vale pros planos contratados a partir de 1999 e pros antigos que foram adaptados à Lei dos Planos de Saúde. A cobertura muda conforme o plano seja ambulatorial, hospitalar com ou sem obstetrícia, referência ou odontológico. A ANS tem um buscador pra conferir se o procedimento está na lista.",
          tipoPrazo: "sem_prazo",
          onde: BUSCADOR_ROL,
          fonte: { ...LEI("art. 10, § 12"), nome: "Lei 9.656/1998, art. 10, § 12, e página da ANS sobre cobertura" },
        },
        {
          titulo: "Fora do rol: o que diz a lei",
          texto: "Desde 2022, a lei diz que o plano tem de autorizar tratamento prescrito pelo médico ou dentista que não está no rol quando existe comprovação de eficácia baseada em evidências científicas e plano terapêutico, ou quando há recomendação da Conitec ou de um órgão internacional de avaliação de tecnologias em saúde.",
          tipoPrazo: "legal",
          fonte: { ...LEI("art. 10, § 13"), nome: "Lei 9.656/1998, art. 10, § 13 (incluído pela Lei 14.454/2022)" },
        },
        {
          titulo: "Fora do rol: o que o STF decidiu em 2025",
          texto: "Em 18/09/2025, no julgamento da ADI 7265, o STF entendeu que a cobertura fora do rol só é obrigatória quando cinco critérios são cumpridos juntos: prescrição pelo médico ou dentista; o tratamento não ter sido negado expressamente pela ANS nem estar em análise pra entrar no rol; não haver alternativa adequada no rol; comprovação científica de eficácia e segurança; e registro na Anvisa. Isso é entendimento do tribunal, não prazo da lei.",
          tipoPrazo: "sem_prazo",
          fonte: STF,
        },
      ],
    },
    {
      id: "urgencia",
      curto: "Urgência",
      titulo: "Urgência e emergência",
      passos: [
        {
          titulo: "O que a lei chama de urgência e de emergência",
          texto: "Emergência é o caso com risco imediato de vida ou de lesão irreparável, com declaração do médico. Urgência é o caso que vem de acidente pessoal ou de complicação na gravidez. A cobertura dos dois é obrigatória.",
          tipoPrazo: "legal",
          documentos: ["Declaração do médico, no caso de emergência"],
          fonte: LEI("art. 35-C"),
        },
        {
          titulo: "Carência máxima de 24 horas",
          texto: "Pra urgência e emergência, a carência é de no máximo 24 horas depois da contratação. Pra parto a termo, de no máximo 300 dias, e pros demais casos, de no máximo 180 dias. O contrato pode ter prazo menor, nunca maior.",
          prazo: "24 horas",
          tipoPrazo: "legal",
          fonte: { ...LEI("art. 12, V"), nome: "Lei 9.656/1998, art. 12, V, e página da ANS sobre carência" },
        },
        {
          titulo: "Resposta imediata e telefone 24 horas",
          texto: "Pedido de urgência e emergência tem de ser respondido na hora. Toda operadora mantém canal telefônico de orientação 24 horas, todos os dias, pros casos de urgência e emergência.",
          tipoPrazo: "regulamento",
          fonte: RN623("arts. 8º e 12, I"),
        },
        {
          titulo: "Atendido fora da rede na urgência: reembolso",
          texto: "Se na urgência ou emergência não deu pra usar a rede do plano, a lei prevê reembolso das despesas, nos limites do contrato e pela tabela do plano, pago em até 30 dias depois da entrega dos documentos.",
          prazo: "até 30 dias",
          tipoPrazo: "legal",
          documentos: ["Recibos, notas e relatório do atendimento"],
          fonte: LEI("art. 12, VI"),
        },
      ],
    },
    {
      id: "nip",
      curto: "Reclamar na ANS",
      titulo: "Reclamar na ANS: a NIP",
      intro: "A reclamação registrada na ANS vira uma Notificação de Intermediação Preliminar, a NIP, que vai direto pra operadora. A NIP é assistencial quando o problema é de cobertura, e não assistencial nos outros casos.",
      passos: [
        {
          titulo: "Primeiro o plano, depois a ANS",
          texto: "A ANS orienta reclamar antes com a operadora e anotar o número de protocolo. Desde maio de 2026, a norma diz que a ANS estimula a apresentação do protocolo, mas a falta dele não impede o registro da reclamação. Sem protocolo, a ANS pergunta dados como a data e a hora do contato com o plano.",
          tipoPrazo: "sem_prazo",
          fonte: { ...RN657("art. 6º, §§ 3º, 5º e 7º"), nome: "RN ANS 483/2022, art. 6º, na redação da RN 657/2025, e página da NIP da ANS" },
        },
        {
          titulo: "Onde registrar a reclamação",
          texto: "Pelo Disque ANS, 0800 701 9656, de segunda a sexta, exceto feriados nacionais. Pela internet, no Fale Conosco do site da ANS, com login gov.br nível prata ou ouro. Ou nos núcleos da ANS, com agendamento. Pessoas com deficiência auditiva têm o 0800 021 2105. Não é preciso juntar documentos pra abrir: o relato basta.",
          tipoPrazo: "sem_prazo",
          onde: CANAIS_ANS,
          fonte: { ...CARTILHA_NIP, nome: "ANS, página da NIP e cartilha Mediação de conflitos (setembro de 2026)" },
        },
        {
          titulo: "O plano tem 5 dias úteis em problema de cobertura",
          texto: "Depois de notificada, a operadora tem até 5 dias úteis pra resolver na NIP assistencial e até 10 dias úteis na não assistencial, contados a partir do primeiro dia útil seguinte à notificação. Ela também tem 10 dias úteis pra responder à ANS. Esses prazos correm ao mesmo tempo, não se somam.",
          prazo: "5 ou 10 dias úteis",
          tipoPrazo: "regulamento",
          fonte: { ...RN483("arts. 5º, 10 e 11"), nome: "RN ANS 483/2022, arts. 5º, 10 e 11, e página da NIP da ANS" },
        },
        {
          titulo: "Responder à ANS em 10 dias se resolveu ou não",
          texto: "Terminado o prazo da operadora, a ANS manda um formulário por e-mail, e o link fica aberto por 10 dias. Se você não responder, a reclamação é considerada resolvida. A qualquer momento dá pra voltar e dizer que não foi resolvida, e ela é reaberta. Também dá pra responder pelo Disque ANS.",
          prazo: "10 dias",
          tipoPrazo: "regulamento",
          fonte: { ...RN657("art. 12"), nome: "RN ANS 483/2022, art. 12, na redação da RN 657/2025, e página da NIP da ANS" },
        },
        {
          titulo: "Acompanhar a reclamação",
          texto: "Durante a NIP, o andamento aparece na Área do Solicitante, no site da ANS, ou no Disque ANS. Depois que a NIP termina, só dá pra consultar pelo Disque ANS ou nos núcleos da ANS.",
          tipoPrazo: "sem_prazo",
          onde: AREA_SOLICITANTE,
          fonte: NIP("ANS, Acompanhamento de Reclamações e página da NIP"),
        },
        {
          titulo: "Se não resolver na NIP",
          texto: "A reclamação que continua sem solução pode entrar numa amostra que a ANS analisa depois, e a ANS pode aplicar advertência ou multa. A própria ANS avisa que a multa não obriga a operadora a resolver o problema.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CARTILHA_NIP, nome: "RN ANS 483/2022, art. 12, § 5º, na redação da RN 657/2025, e cartilha da ANS" },
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter em mãos",
    itens: [
      "Carteirinha do plano e o contrato",
      "Pedido médico do exame, cirurgia ou tratamento",
      "Número de protocolo e data de cada contato com o plano",
      "Negativa por escrito, com o motivo e a cláusula ou norma citada",
      "Declaração do médico, se for emergência",
      "Recibos e notas, se você pagou e vai pedir reembolso",
      "Login gov.br prata ou ouro, pra reclamar na ANS pela internet",
    ],
  },
  cuidados: [
    { titulo: "Prazo de resposta não é prazo de atendimento", texto: "O plano tem até 5 ou 10 dias úteis pra dizer se autoriza. O atendimento em si segue outra tabela, de 3 a 21 dias úteis conforme o caso." },
    { titulo: "O prazo vale pra rede inteira", texto: "Se você esperar por um médico ou hospital específico, o prazo máximo não vale pra agenda dele. Vale pra qualquer um da rede habilitado na sua cidade." },
    { titulo: "Plano antigo pode ter regra diferente", texto: "O rol vale pros planos de 1999 em diante e pros antigos adaptados à lei. Pros planos mais antigos, as regras de garantia de atendimento valem nos limites da cobertura contratada, salvo se o contrato disser outra coisa." },
    { titulo: "Protocolo, data e recibos", texto: "A ANS pede o número e a data do protocolo do contato com o plano. E o reembolso exige comprovante de que o serviço foi feito e pago." },
    { titulo: "A NIP não obriga o plano", texto: "A ANS pode multar a operadora, mas avisa que a multa não obriga a resolver o seu caso." },
  ],
  faq: [
    { p: "O que fazer quando o plano não cobre um exame?", r: "O plano tem de dar a negativa por escrito, com o motivo e a cláusula ou norma. Dá pra conferir no buscador da ANS se o exame está no rol, pedir reanálise na Ouvidoria do plano, com resposta em até 7 dias úteis, e reclamar na ANS pela NIP." },
    { p: "O que fazer quando o plano de saúde não autoriza cirurgia?", r: "Cirurgia eletiva tem resposta em até 10 dias úteis do pedido e tem de acontecer em até 21 dias úteis. Se for negada, a negativa vem por escrito, com o motivo. Na urgência e na emergência, a resposta é imediata." },
    { p: "O que fazer quando o plano demora para autorizar uma cirurgia?", r: "O plano tem até 10 dias úteis do pedido pra dizer se autoriza a cirurgia eletiva, e resposta como \"em análise\" não conta. A cirurgia tem de acontecer em até 21 dias úteis. Se isso não acontece, a reclamação na ANS dá à operadora até 5 dias úteis pra resolver, por ser problema de cobertura." },
    { p: "O que fazer quando o plano não tem a especialidade?", r: "Se não há médico da rede disponível no prazo, o plano tem de garantir o atendimento fora da rede na mesma cidade ou nas cidades vizinhas, e pagar. Se o serviço não existe na cidade, o atendimento é nas cidades vizinhas ou na região de saúde, em alguns casos com transporte. Se você pagou, o reembolso é integral em até 30 dias." },
    { p: "NIP ANS: como abrir?", r: "Pelo Disque ANS, 0800 701 9656, pelo Fale Conosco no site da ANS com login gov.br prata ou ouro, ou num núcleo da ANS com agendamento. O relato basta. Desde maio de 2026, a falta do protocolo do plano não impede o registro." },
    { p: "Reclamação na ANS: quanto tempo o plano tem pra responder?", r: "Até 5 dias úteis em problema de cobertura e até 10 dias úteis nos outros, contados do primeiro dia útil depois da notificação. Depois, você tem 10 dias pra dizer à ANS se resolveu." },
    { p: "Como acompanhar a reclamação na ANS?", r: "Na Área do Solicitante, no site da ANS, ou pelo Disque ANS durante a NIP. Depois que ela termina, só pelo Disque ANS ou nos núcleos da ANS." },
  ],
  ajuda: "Procure a ANS, pela NIP, quando o plano negar sem motivo por escrito, não responder no prazo ou não garantir o atendimento. O Procon da sua cidade também recebe reclamação de consumidor contra o plano. Procure a Defensoria Pública se não tem como pagar advogado, e um advogado se a negativa continua depois da reclamação na ANS. Este guia organiza as regras e aponta a norma. Ele não substitui quem vai cuidar do seu caso nem a sua equipe de saúde.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o pedido médico, a negativa por escrito, os protocolos e os recibos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O texto consolidado da RN 566/2022 no sistema de legislação da ANS, que só abre com JavaScript. Os números de prazo vêm da página e da cartilha da ANS, porque a cópia da norma no Saúde Legis parece incompleta no art. 3º.",
    "As regras da junta médica (RN 424/2017), que mudam o prazo de informação quando o plano abre uma junta.",
    "As Resoluções Consu 8 e 13/1998, sobre a cobertura de urgência e emergência, inclusive durante a carência.",
    "A RN 465/2021 e as Diretrizes de Utilização, que trazem critérios de cobertura pra alguns itens do rol.",
    "O horário do Disque ANS: a página da ANS diz das 8h às 20h, e a cartilha de setembro de 2026 diz das 9h às 17h.",
    "Se alguma norma da ANS publicada depois de 21/10/2026 mudou os prazos deste guia.",
  ],
  relacionados: ["como-cancelar-plano-ou-assinatura", "direitos-da-gestante-e-pre-natal", "bebe-nasceu-registro-e-documentos"],
};
