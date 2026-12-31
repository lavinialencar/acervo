// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/faltaJustificada.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de
// docs/pesquisa/guia-falta-justificada.md (normas lidas na fonte oficial em 29/11/2026: cada inciso do
// art. 473 da CLT na lei que deu a redação, no Planalto; CLT arts. 130 e 131, Lei 605/1949, Lei 8.213/1991,
// Lei 4.375/1964 e Lei 15.371/2026 no Planalto; CLT art. 320 e art. 473 consolidado no texto atualizado da
// Câmara dos Deputados, porque a página da CLT no Planalto para no art. 313).
// Nenhum valor nem dia de férias é calculado aqui. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaFaltaJustificada as app } from "../../../app/src/data/guias/faltaJustificada";

const RH = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "falta-justificada-licencas-clt",
  ordem: 38,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Falta justificada na CLT: quantos dias por falecimento, casamento e nascimento",
  tituloSeo: "Falta justificada na CLT: art. 473, dias e atestado",
  descricao: "Pelo art. 473 da CLT: até 2 dias por falecimento, 3 por casamento e 10 por nascimento em 2027, sem desconto. O atestado de doença e a regra até 2026.",
  resumo: "A CLT lista os casos em que o empregado com carteira pode faltar sem perder o salário, como morte na família, casamento e nascimento de filho. A doença se comprova com atestado médico, numa ordem que a lei fixa. No nascimento, são 5 dias até 31/12/2026 e, a partir de 1º/01/2027, o período da licença-paternidade, que é de 10 dias em 2027.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "calendario",
  tema: "emprego",
  secoes: [
    {
      id: "familia",
      curto: "Família",
      nome: "Morte, casamento ou nascimento",
      resumo: "Quantos dias em cada caso",
      titulo: "Morte, casamento, nascimento e consultas",
      intro: "A CLT, no art. 473, diz que o empregado pode deixar de ir ao trabalho sem prejuízo do salário nos casos abaixo. Vale pra quem tem carteira assinada.",
      passos: [
        { de: "Morte na família: até 2 dias seguidos", onde: RH, prazo: "até 2 dias seguidos" },
        { de: "Casamento: até 3 dias seguidos", onde: RH, prazo: "até 3 dias seguidos" },
        { de: "Nascimento ou adoção, a partir de 2027: o período da licença", onde: RH, prazo: "10 dias em 2027" },
        { de: "Nascimento ou adoção, até 31/12/2026: 5 dias seguidos", onde: RH, prazo: "5 dias seguidos" },
        { de: "Criança com deficiência ligada ao vírus Zika: 20 dias", prazo: "20 dias" },
        { de: "Consultas da gravidez: até 6 consultas", prazo: "até 6 consultas" },
        { de: "Consulta do filho de até 6 anos: 1 dia por ano", prazo: "1 dia por ano" },
      ],
    },
    {
      id: "saude",
      curto: "Saúde",
      nome: "Atestado médico",
      resumo: "A ordem dos atestados na lei",
      titulo: "Doação de sangue, exames e atestado médico",
      passos: [
        { de: "Doação de sangue: 1 dia a cada 12 meses", prazo: "1 dia a cada 12 meses" },
        { de: "Exames preventivos de câncer: até 3 dias a cada 12 meses", prazo: "até 3 dias a cada 12 meses" },
        { de: "A empresa tem de te informar desse direito" },
        { de: "Atestado médico: a doença comprovada é motivo justificado" },
        { de: "Os primeiros 15 dias de doença: a empresa paga", prazo: "15 primeiros dias" },
      ],
    },
    {
      id: "deveres",
      curto: "Título, Justiça e estudo",
      resumo: "Tirar o título, vestibular e ida à Justiça",
      titulo: "Título de eleitor, serviço militar, vestibular e Justiça",
      passos: [
        { de: "Tirar o título de eleitor: até 2 dias", prazo: "até 2 dias, seguidos ou não" },
        { de: "Reservista: o dia da apresentação" },
        { de: "Vestibular: nos dias de prova" },
        { de: "Ir à Justiça: pelo tempo necessário" },
        { de: "Representante sindical em reunião internacional" },
      ],
    },
    {
      id: "desconto",
      curto: "Desconto e férias",
      nome: "Pode descontar?",
      resumo: "Salário, descanso e férias",
      titulo: "Desconto no salário, descanso semanal e férias",
      passos: [
        { de: "Sem desconto no salário" },
        { de: "O descanso semanal também fica" },
        { de: "Falta justificada não tira dias de férias" },
        { de: "As faltas sem justificativa podem diminuir as férias" },
        { de: "A licença não conta como falta nas férias" },
      ],
    },
    {
      id: "professor",
      curto: "Professor",
      resumo: "9 dias no casamento e no luto",
      titulo: "Professor: 9 dias no casamento e no luto",
      intro: "O professor tem uma regra própria na CLT.",
      passos: [
        { de: "9 dias sem desconto", prazo: "9 dias" },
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
    { titulo: "Consecutivos quer dizer seguidos", texto: "Na morte e no casamento, a CLT fala em dias consecutivos. No nascimento também, até 31/12/2026. Em nenhum desses casos ela fala em dias úteis. Só o alistamento eleitoral diz \"consecutivos ou não\"." },
    { titulo: "Quem conta na morte", texto: "A CLT lista cônjuge, ascendente, descendente, irmão e a pessoa dependente declarada na carteira de trabalho. Sogro, sogra e cunhado não aparecem nessa lista." },
    { titulo: "A ordem dos atestados é antiga", texto: "Ela está numa lei de 1949, com texto de 1956. A gente não conferiu como ela é aplicada hoje, por exemplo com atestado do SUS ou de médico particular." },
    { titulo: "Em 2027 a regra do nascimento muda", texto: "Até 31/12/2026, são 5 dias consecutivos. A partir de 1º/01/2027, vale o período da [licença-paternidade](/guias/licenca-paternidade-quantos-dias) ou da licença-maternidade." },
  ],
  faq: [
    { p: "Falta justificada CLT 473: quais são?", r: "Morte na família (até 2 dias seguidos), casamento (até 3), nascimento ou [adoção](/guias/adocao-como-adotar) (5 até 31/12/2026; a partir de 2027, o período da licença-paternidade), doação de sangue (1 dia a cada 12 meses), alistamento eleitoral (até 2), serviço militar, vestibular, Justiça, reunião sindical internacional, consultas da gravidez (até 6), consulta do filho de até 6 anos (1 dia por ano) e exames preventivos de câncer (até 3 dias a cada 12 meses)." },
    { p: "Falta justificada por falecimento: quantos dias pela CLT?", r: "Até 2 dias consecutivos, na morte do cônjuge, de ascendente, de descendente, de irmão ou de dependente declarado na carteira de trabalho. O professor tem 9 dias na morte do cônjuge, do pai, da mãe ou de filho." },
    { p: "Quantos dias de licença por morte de pai?", r: "Pela CLT, até 2 dias consecutivos, porque o pai é ascendente. Pro professor, 9 dias." },
    { p: "Quantos dias de licença por nascimento de filho em 2027?", r: "De licença-paternidade, 10 dias pra quem tem carteira, a partir de 1º/01/2027. Até 31/12/2026, são 5 dias seguidos. A licença-maternidade é de 120 dias. A regra de cada ano está no [guia da licença-paternidade](/guias/licenca-paternidade-quantos-dias)." },
    { p: "Quantos dias de licença casamento?", r: "Até 3 dias consecutivos pela CLT. Pro professor, 9 dias." },
    { p: "Atestado médico é falta justificada pela CLT?", r: "A lei do descanso semanal diz que a doença devidamente comprovada é motivo justificado e fixa a ordem dos atestados. Nos primeiros 15 dias de afastamento por doença, a empresa paga o salário integral." },
    { p: "Falta justificada pode ter desconto?", r: "Nos casos do art. 473, a CLT diz que a falta é sem prejuízo do salário. Essas faltas também não diminuem as [férias](/guias/ferias-clt-regras-e-prazos), e a lei do descanso semanal as conta como motivo justificado." },
    { p: "Falta justificada: são dias corridos ou úteis?", r: "Na morte e no casamento, a CLT fala em dias consecutivos, ou seja, seguidos. No nascimento também, até 31/12/2026. No alistamento eleitoral, consecutivos ou não. A lei não fala em dias úteis nesses casos." },
  ],
  ajuda: "Pergunte no RH da empresa ou no sindicato da sua categoria se tiver dúvida sobre a falta ou o desconto. Se a empresa descontar ou punir uma falta da lista, procure o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, atestados, comprovantes e outros documentos. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Outras dispensas que não estão no art. 473 da CLT, como a do mesário, do jurado e da testemunha: não conferimos neste guia.",
    "Se a convenção coletiva da sua categoria dá mais dias.",
    "Se a união estável conta como cônjuge na morte e no casamento: a CLT diz cônjuge.",
    "Se as faltas do art. 473 valem igual pro empregado doméstico, e a regra do servidor público, que tem estatuto próprio.",
    "Que documento a empresa pode pedir pra provar a morte ou o casamento.",
    "Se os dias consecutivos excluem fim de semana ou feriado.",
    "Como a ordem dos atestados da Lei 605/1949 é aplicada hoje.",
    "Se os 20 dias do caso do vírus Zika somam com o aumento de 1/3 da lei nova: nenhuma das duas leis diz.",
  ],
  relacionados: ["licenca-paternidade-quantos-dias", "fim-da-escala-6x1-o-que-muda", "feriados-nacionais-2027", "auxilio-por-incapacidade-pericia-inss", "direitos-da-gestante-e-pre-natal", "titulo-de-eleitor-tirar-e-regularizar", "o-que-fazer-quando-alguem-morre", "casamento-civil-documentos"],
};
