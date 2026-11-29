// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, todo passo inline. Os fatos vêm de
// docs/pesquisa/guia-falta-justificada.md (normas lidas na fonte oficial em 29/11/2026: cada inciso do
// art. 473 da CLT na lei que deu a redação, no Planalto; CLT arts. 130 e 131, Lei 605/1949, Lei 8.213/1991,
// Lei 4.375/1964 e Lei 15.371/2026 no Planalto; CLT art. 320 e art. 473 consolidado no texto atualizado da
// Câmara dos Deputados, porque a página da CLT no Planalto para no art. 313).
// Nenhum valor nem dia de férias é calculado aqui. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const DL229 = (inc: string) => P(`CLT, art. 473, ${inc} (Decreto-Lei 229/1967)`, "https://www.planalto.gov.br/ccivil_03/decreto-lei/del0229.htm");
const L14457 = (inc: string) => P(`CLT, art. 473, ${inc} (Lei 14.457/2022)`, "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14457.htm");
const L13257 = P("CLT, art. 473, XI (Lei 13.257/2016)", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13257.htm");
const L13767 = P("CLT, art. 473, XII (Lei 13.767/2018)", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13767.htm");
const L15156 = P("CLT, art. 473, § 2º (Lei 15.156/2025)", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15156.htm");
const L15377 = P("CLT, art. 473, § 3º (Lei 15.377/2026)", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15377.htm");
const DL757 = P("CLT, art. 473, VI (Decreto-Lei 757/1969), e Lei 4.375/1964, art. 65, c", "https://www.planalto.gov.br/ccivil_03/decreto-lei/Del0757.htm");
const L9471 = P("CLT, art. 473, VII (Lei 9.471/1997)", "https://www.planalto.gov.br/ccivil_03/leis/l9471.htm");
const L9853 = P("CLT, art. 473, VIII (Lei 9.853/1999)", "https://www.planalto.gov.br/ccivil_03/leis/l9853.htm");
const L11304 = P("CLT, art. 473, IX (Lei 11.304/2006)", "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11304.htm");
const L605 = (art: string) => P(`Lei 605/1949, ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/l0605.htm");
const L8213 = P("Lei 8.213/1991, art. 60, §§ 3º e 4º", "https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm");
const CLT = (art: string) => P(`CLT, ${art}`, "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm");
const L15371 = (art: string) => P(`CLT, ${art}, na redação da Lei 15.371/2026 (a partir de 1º/01/2027)`, "https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15371.htm");
const CAMARA320 = P("CLT, art. 320, § 3º (texto atualizado da Câmara dos Deputados)", "https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-5452-1-maio-1943-415500-normaatualizada-pe.html");
const RH = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "falta-justificada-licencas-clt",
  ordem: 38,
  categoria: "trabalho-e-renda",
  pergunta: "Falta justificada na CLT: quantos dias por falecimento, casamento e nascimento",
  tituloSeo: "Falta justificada na CLT: art. 473, dias e atestado",
  descricao: "CLT, art. 473: até 2 dias por falecimento, 3 por casamento, 5 por nascimento, 1 por doação de sangue, sem desconto no salário. Atestado e férias.",
  resumo: "A CLT lista os casos em que o empregado com carteira pode faltar sem perder o salário, como morte na família, casamento e nascimento de filho. A doença se comprova com atestado médico, numa ordem que a lei fixa. Em 2027, a regra do nascimento muda.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "calendario",
  pressa: [
    { ancora: "familia", titulo: "Morte, casamento ou nascimento", sub: "2, 3 e 5 dias" },
    { ancora: "saude", titulo: "Atestado médico", sub: "a ordem dos atestados na lei" },
    { ancora: "desconto", titulo: "Pode descontar?", sub: "salário, descanso e férias" },
    { ancora: "2027", titulo: "O que muda em 2027", sub: "a regra do nascimento" },
  ],
  secoes: [
    {
      id: "familia",
      curto: "Família",
      titulo: "Morte, casamento, nascimento e consultas",
      intro: "A CLT, no art. 473, diz que o empregado pode deixar de ir ao trabalho sem prejuízo do salário nos casos abaixo. Vale pra quem tem carteira assinada.",
      passos: [
        {
          titulo: "Morte na família: até 2 dias seguidos",
          texto: "Na morte do cônjuge, de ascendente (como pai, mãe e avós), de descendente (como filho e neto), de irmão ou de pessoa que vive sob sua dependência econômica e está declarada na sua carteira de trabalho, você pode faltar até 2 dias consecutivos, ou seja, seguidos.",
          prazo: "até 2 dias seguidos",
          tipoPrazo: "legal",
          onde: RH,
          fonte: { ...DL229("I"), nome: "CLT, art. 473, I (Decreto-Lei 229/1967 e Decreto-Lei 926/1969)" },
        },
        {
          titulo: "Casamento: até 3 dias seguidos",
          texto: "Em virtude de casamento, você pode faltar até 3 dias consecutivos.",
          prazo: "até 3 dias seguidos",
          tipoPrazo: "legal",
          onde: RH,
          fonte: DL229("II"),
        },
        {
          titulo: "Nascimento, adoção ou guarda: 5 dias seguidos",
          texto: "No nascimento de filho, na adoção ou na guarda compartilhada, são 5 dias consecutivos, contados da data do nascimento. Essa regra vale até 31/12/2026. O que muda em 2027 está mais abaixo e no guia da licença-paternidade.",
          prazo: "5 dias seguidos",
          tipoPrazo: "legal",
          onde: RH,
          fonte: L14457("III e § 1º"),
        },
        {
          titulo: "Criança com deficiência ligada ao vírus Zika: 20 dias",
          texto: "No nascimento ou na adoção de criança com deficiência permanente causada pela síndrome congênita associada à infecção pelo vírus Zika, os 5 dias passam a 20. A regra é de julho de 2025.",
          prazo: "20 dias",
          tipoPrazo: "legal",
          fonte: L15156,
        },
        {
          titulo: "Consultas da gravidez: até 6 consultas",
          texto: "Pra acompanhar a esposa ou companheira grávida, você pode faltar pelo tempo necessário em até 6 consultas médicas, ou em exames complementares, durante a gravidez.",
          prazo: "até 6 consultas",
          tipoPrazo: "legal",
          fonte: L14457("X"),
        },
        {
          titulo: "Consulta do filho de até 6 anos: 1 dia por ano",
          texto: "Pra acompanhar filho de até 6 anos em consulta médica, você pode faltar 1 dia por ano.",
          prazo: "1 dia por ano",
          tipoPrazo: "legal",
          fonte: L13257,
        },
      ],
    },
    {
      id: "saude",
      curto: "Saúde",
      titulo: "Doação de sangue, exames e atestado médico",
      passos: [
        {
          titulo: "Doação de sangue: 1 dia a cada 12 meses",
          texto: "Na doação voluntária de sangue, devidamente comprovada, você pode faltar 1 dia em cada 12 meses de trabalho.",
          prazo: "1 dia a cada 12 meses",
          tipoPrazo: "legal",
          documentos: ["Comprovante da doação de sangue"],
          fonte: DL229("IV"),
        },
        {
          titulo: "Exames preventivos de câncer: até 3 dias a cada 12 meses",
          texto: "Pra fazer exames preventivos de câncer, devidamente comprovados, você pode faltar até 3 dias em cada 12 meses de trabalho. A lei não diz se esses dias precisam ser seguidos.",
          prazo: "até 3 dias a cada 12 meses",
          tipoPrazo: "legal",
          documentos: ["Comprovante dos exames preventivos"],
          fonte: L13767,
        },
        {
          titulo: "A empresa tem de te informar desse direito",
          texto: "Uma lei de abril de 2026 obriga o empregador a informar o empregado de que ele pode faltar pra fazer os exames preventivos do HPV e de câncer, nos termos da regra dos 3 dias.",
          tipoPrazo: "sem_prazo",
          fonte: L15377,
        },
        {
          titulo: "Atestado médico: a doença comprovada é motivo justificado",
          texto: "A lei do descanso semanal remunerado diz que a doença do empregado, devidamente comprovada, é motivo justificado de falta. Ela fixa a ordem do atestado: primeiro, médico da instituição da previdência social; na falta dele, e nesta sequência, médico do Serviço Social do Comércio ou da Indústria (Sesc ou Sesi), médico da empresa ou indicado por ela, médico de órgão público federal, estadual ou municipal de saúde pública; e, se nenhum desses existir onde você trabalha, médico da sua escolha.",
          tipoPrazo: "sem_prazo",
          documentos: ["Atestado médico"],
          fonte: L605("art. 6º, § 1º, f, e § 2º"),
        },
        {
          titulo: "Os primeiros 15 dias de doença: a empresa paga",
          texto: "Se a doença te afasta do trabalho, nos primeiros 15 dias consecutivos a empresa paga o salário integral. A empresa que tem serviço médico próprio ou conveniado faz o exame e abona essas faltas, e só manda pra perícia do INSS quando a incapacidade passa de 15 dias. O que vem depois está no guia do auxílio por incapacidade.",
          prazo: "15 primeiros dias",
          tipoPrazo: "legal",
          fonte: L8213,
        },
      ],
    },
    {
      id: "deveres",
      curto: "Título, Justiça e estudo",
      titulo: "Título de eleitor, serviço militar, vestibular e Justiça",
      passos: [
        {
          titulo: "Tirar o título de eleitor: até 2 dias",
          texto: "Pra se alistar eleitor, ou seja, tirar o título, você pode faltar até 2 dias, consecutivos ou não, nos termos da lei eleitoral.",
          prazo: "até 2 dias, seguidos ou não",
          tipoPrazo: "legal",
          fonte: DL229("V"),
        },
        {
          titulo: "Reservista: o dia da apresentação",
          texto: "Você pode faltar no período em que tiver de cumprir a exigência do serviço militar que a CLT aponta: a apresentação anual do reservista, no local e na data fixados, pro exercício de apresentação das reservas ou pra cerimônia do Dia do Reservista.",
          tipoPrazo: "sem_prazo",
          fonte: DL757,
        },
        {
          titulo: "Vestibular: nos dias de prova",
          texto: "Nos dias em que estiver, comprovadamente, fazendo provas de vestibular pra entrar no ensino superior.",
          tipoPrazo: "sem_prazo",
          documentos: ["Comprovante de que fez a prova"],
          fonte: L9471,
        },
        {
          titulo: "Ir à Justiça: pelo tempo necessário",
          texto: "Quando você tiver de comparecer a juízo, pelo tempo que for necessário.",
          tipoPrazo: "sem_prazo",
          fonte: L9853,
        },
        {
          titulo: "Representante sindical em reunião internacional",
          texto: "Pelo tempo necessário, quando, como representante de entidade sindical, você participar de reunião oficial de organismo internacional do qual o Brasil faz parte.",
          tipoPrazo: "sem_prazo",
          fonte: L11304,
        },
      ],
    },
    {
      id: "desconto",
      curto: "Desconto e férias",
      titulo: "Desconto no salário, descanso semanal e férias",
      passos: [
        {
          titulo: "Sem desconto no salário",
          texto: "Nos casos do art. 473, a CLT diz que você deixa de ir ao trabalho sem prejuízo do salário.",
          tipoPrazo: "sem_prazo",
          fonte: DL229("caput"),
        },
        {
          titulo: "O descanso semanal também fica",
          texto: "Pela lei do descanso semanal remunerado, quem, sem motivo justificado, não trabalhou a semana anterior inteira, cumprindo o horário, não recebe o descanso. Contam como motivo justificado as faltas do art. 473, o casamento até 3 dias seguidos, a doença comprovada, a falta por acidente do trabalho, a ausência que a empresa aceitar como justificada e os dias em que a empresa parou o serviço.",
          tipoPrazo: "sem_prazo",
          fonte: L605("art. 6º, caput e § 1º"),
        },
        {
          titulo: "Falta justificada não tira dias de férias",
          texto: "Pra contar os dias de férias, a CLT não considera falta a ausência nos casos do art. 473, a que a empresa aceitou sem descontar o salário, a do acidente do trabalho e a da doença atestada pelo INSS, com uma exceção que a CLT prevê no art. 133.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 131"),
        },
        {
          titulo: "As faltas sem justificativa podem diminuir as férias",
          texto: "A CLT tem uma tabela pra cada 12 meses de contrato: até 5 faltas, 30 dias corridos de férias; de 6 a 14 faltas, 24 dias; de 15 a 23, 18 dias; de 24 a 32, 12 dias. A empresa não pode descontar as faltas do período de férias.",
          tipoPrazo: "legal",
          fonte: CLT("art. 130"),
        },
      ],
    },
    {
      id: "2027",
      curto: "2027",
      titulo: "O que muda a partir de 1º/01/2027",
      intro: "A Lei 15.371/2026 começa a valer em 1º de janeiro de 2027 e reescreve a regra do nascimento na CLT.",
      passos: [
        {
          titulo: "No nascimento, vale o período da licença",
          texto: "No lugar dos 5 dias, a CLT passa a dizer que você pode faltar pelo período da licença-paternidade ou da licença-maternidade, pagas pela Previdência Social. O período conta da data do nascimento, da adoção ou da guarda pra adoção, com as ressalvas que a própria CLT prevê. Quantos dias são em cada ano está no guia da licença-paternidade.",
          tipoPrazo: "legal",
          fonte: L15371("art. 473, III e § 1º"),
        },
        {
          titulo: "A licença não conta como falta nas férias",
          texto: "A partir de 2027, a CLT diz que não é falta, pra contar as férias, o afastamento obrigatório por paternidade, maternidade ou perda gestacional pago pela Previdência Social.",
          tipoPrazo: "sem_prazo",
          fonte: L15371("art. 131, II"),
        },
      ],
    },
    {
      id: "professor",
      curto: "Professor",
      titulo: "Professor: 9 dias no casamento e no luto",
      intro: "O professor tem uma regra própria na CLT.",
      passos: [
        {
          titulo: "9 dias sem desconto",
          texto: "As faltas do professor por gala (casamento) ou por luto, na morte do cônjuge, do pai, da mãe ou de filho, não são descontadas durante 9 dias. O mesmo artigo manda descontar, no fim de cada mês, as aulas que o professor faltou.",
          prazo: "9 dias",
          tipoPrazo: "legal",
          fonte: CAMARA320,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Comprovante da doação de sangue (a lei fala em doação devidamente comprovada)",
      "Comprovante dos exames preventivos de câncer",
      "Comprovante de que fez a prova do vestibular",
      "Atestado médico, na ordem que a Lei 605/1949 fixa",
      "Na morte de dependente: a dependência econômica declarada na carteira de trabalho",
      "Na morte e no casamento: a CLT não diz qual documento a empresa pode pedir",
    ],
  },
  cuidados: [
    { titulo: "Consecutivos quer dizer seguidos", texto: "Na morte, no casamento e no nascimento, a CLT fala em dias consecutivos. Ela não fala em dias úteis. Só o alistamento eleitoral diz \"consecutivos ou não\"." },
    { titulo: "Quem conta na morte", texto: "A CLT lista cônjuge, ascendente, descendente, irmão e a pessoa dependente declarada na carteira de trabalho. Sogro, sogra e cunhado não aparecem nessa lista." },
    { titulo: "A ordem dos atestados é antiga", texto: "Ela está numa lei de 1949, com texto de 1956. A gente não conferiu como ela é aplicada hoje, por exemplo com atestado do SUS ou de médico particular." },
    { titulo: "Em 2027 a regra do nascimento muda", texto: "Até 31/12/2026, são 5 dias consecutivos. A partir de 1º/01/2027, vale o período da licença-paternidade ou da licença-maternidade." },
  ],
  faq: [
    { p: "Falta justificada CLT 473: quais são?", r: "Morte na família (até 2 dias seguidos), casamento (até 3), nascimento ou adoção (5), doação de sangue (1 dia a cada 12 meses), alistamento eleitoral (até 2), serviço militar, vestibular, Justiça, reunião sindical internacional, consultas da gravidez (até 6), consulta do filho de até 6 anos (1 dia por ano) e exames preventivos de câncer (até 3 dias a cada 12 meses)." },
    { p: "Falta justificada por falecimento: quantos dias pela CLT?", r: "Até 2 dias consecutivos, na morte do cônjuge, de ascendente, de descendente, de irmão ou de dependente declarado na carteira de trabalho. O professor tem 9 dias na morte do cônjuge, do pai, da mãe ou de filho." },
    { p: "Quantos dias de licença por morte de pai?", r: "Pela CLT, até 2 dias consecutivos, porque o pai é ascendente. Pro professor, 9 dias." },
    { p: "Quantos dias de licença casamento?", r: "Até 3 dias consecutivos pela CLT. Pro professor, 9 dias." },
    { p: "Atestado médico é falta justificada pela CLT?", r: "A lei do descanso semanal diz que a doença devidamente comprovada é motivo justificado e fixa a ordem dos atestados. Nos primeiros 15 dias de afastamento por doença, a empresa paga o salário integral." },
    { p: "Falta justificada pode ter desconto?", r: "Nos casos do art. 473, a CLT diz que a falta é sem prejuízo do salário. Essas faltas também não diminuem as férias, e a lei do descanso semanal as conta como motivo justificado." },
    { p: "Falta justificada: são dias corridos ou úteis?", r: "Na morte, no casamento e no nascimento, a CLT fala em dias consecutivos, ou seja, seguidos. No alistamento eleitoral, consecutivos ou não. A lei não fala em dias úteis nesses casos." },
  ],
  ajuda: "Pergunte no RH da empresa ou no sindicato da sua categoria se tiver dúvida sobre a falta ou o desconto. Se a empresa descontar ou punir uma falta da lista, procure o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, atestados, comprovantes e outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Outras dispensas que não estão no art. 473 da CLT, como a do mesário, do jurado e da testemunha: não conferimos neste guia.",
    "Se a convenção coletiva da sua categoria dá mais dias.",
    "Se a união estável conta como cônjuge na morte e no casamento: a CLT diz cônjuge.",
    "Se as faltas do art. 473 valem igual pro empregado doméstico, e a regra do servidor público, que tem estatuto próprio.",
    "Que documento a empresa pode pedir pra provar a morte ou o casamento.",
    "Se os dias consecutivos excluem fim de semana ou feriado.",
    "Como a ordem dos atestados da Lei 605/1949 é aplicada hoje.",
    "Como ficam, a partir de 2027, os 20 dias do caso do vírus Zika: a lei nova não reescreve essa regra.",
  ],
  relacionados: ["licenca-paternidade-quantos-dias", "auxilio-por-incapacidade-pericia-inss", "direitos-da-gestante-e-pre-natal", "titulo-de-eleitor-tirar-e-regularizar", "o-que-fazer-quando-alguem-morre", "casamento-civil-documentos"],
};
