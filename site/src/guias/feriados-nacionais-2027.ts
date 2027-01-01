// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, passos inline. Os fatos seguem
// docs/pesquisa/guia-feriados-2027.md (consulta de 21/12/2026): Lei 662/1949 (arts. 1º a 3º, redação da Lei
// 10.607/2002), Lei 6.802/1980 (art. 1º), Lei 14.759/2023 (art. 1º), Lei 9.093/1995 (arts. 1º e 2º), Lei 605/1949
// (arts. 1º, 6º, 8º e 9º) e Lei 5.010/1966 (art. 62), lidas no Planalto (citação literal conferida com a cópia local);
// Portaria SG 81/2025 do CNJ (datas de 2027 nas unidades do CNJ). Em 31/12/2026 entrou a Portaria MGI 10.334/2026, do
// Diário Oficial de 29/12/2026 (feriados e pontos facultativos dos órgãos federais em 2027), no lugar da notícia sobre a
// de 2026. O dia da semana de cada data é do calendário de 2027. Nenhum valor é calculado.
import type { GuiaSite } from "../data/tipos";
import { guiaFeriados as app } from "../../../app/src/data/guias/feriados";

const D = "2026-12-21";
const N = "2026-12-31"; // a portaria federal de 2027

export const guia: GuiaSite = {
  slug: "feriados-nacionais-2027",
  ordem: 64,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Feriados 2027: datas e dias da semana dos feriados nacionais",
  tituloSeo: "Feriados nacionais 2027: datas e dias da semana",
  descricao: "As leis federais marcam 9 feriados nacionais de data fixa, e 3 caem no sábado em 2027. Carnaval e Corpus Christi não estão nessa lista.",
  resumo: "As leis federais marcam 9 feriados nacionais de data fixa. Em 2027, 6 caem de segunda a sexta e 3 no sábado (1º de maio, 20 de novembro e 25 de dezembro). Pela lei, a Sexta-feira da Paixão (26 de março) é feriado religioso, declarado em lei municipal. A lista de 2027 dos órgãos do governo federal trata a data como feriado nacional. Carnaval e Corpus Christi não estão na lista de feriados nacionais da lei: são ponto facultativo nos órgãos do governo federal, e a Justiça Federal tem feriados próprios.",
  publicadoEm: D,
  conferidoEm: N,
  desenho: "calendario",
  tema: "emprego",
  secoes: [
    {
      id: "datas",
      curto: "Datas",
      nome: "Os 9 feriados nacionais",
      resumo: "Data e dia da semana",
      titulo: "Os feriados nacionais de 2027",
      intro: "As datas fixas estão em três leis federais. A Lei 662/1949 traz 7 datas, a Lei 6.802/1980 traz 12 de outubro e a Lei 14.759/2023 traz 20 de novembro.",
      passos: [
        { de: "As 9 datas em 2027" },
        { de: "12 de outubro: Nossa Senhora Aparecida" },
        { de: "20 de novembro: Dia Nacional de Zumbi e da Consciência Negra" },
        { de: "No feriado nacional, só o indispensável é permitido" },
      ],
    },
    {
      id: "religiosos",
      curto: "Paixão e Carnaval",
      nome: "Paixão, Carnaval, Corpus Christi",
      resumo: "A regra de cada um",
      titulo: "Sexta-feira da Paixão, Carnaval e Corpus Christi",
      intro: "Essas três datas mudam de dia a cada ano e não estão na lista de feriados nacionais da lei. Cada uma tem uma regra diferente.",
      passos: [
        { de: "Sexta-feira da Paixão: 26 de março de 2027" },
        { de: "Na lista federal, a Paixão é feriado nacional" },
        { de: "Carnaval: 8 e 9 de fevereiro de 2027" },
        { de: "Corpus Christi: 27 de maio de 2027" },
        { de: "Na Justiça Federal, há feriados próprios" },
        { de: "Pontos facultativos dos órgãos federais em 2027" },
        { de: "Ponto facultativo de estado e cidade não suspende aula nem cartório" },
      ],
    },
    {
      id: "trabalho",
      curto: "Trabalho",
      nome: "Trabalhei no feriado",
      resumo: "Em dobro ou outra folga",
      titulo: "Quem trabalha no feriado",
      intro: "A Lei 605/1949 trata do descanso semanal e dos feriados de quem é empregado.",
      passos: [
        { de: "O feriado é descanso pago" },
        { de: "Trabalhou no feriado: em dobro ou outra folga" },
      ],
    },
    {
      id: "estado-e-cidade",
      curto: "Estado e cidade",
      nome: "Feriado do estado e da cidade",
      resumo: "Quem pode criar",
      titulo: "Feriados do estado e da cidade",
      intro: "Além dos nacionais, a lei deixa estados e municípios criarem alguns feriados. Por isso o calendário muda de um lugar pro outro.",
      passos: [
        { de: "Estado e município: data magna e centenário" },
        { de: "Cidade: até 4 feriados religiosos" },
      ],
    },
  ],
  checklist: {
    titulo: "O que conferir no seu caso",
    itens: [
      "O calendário de feriados da sua cidade, que sai em lei municipal",
      "A data magna do seu estado, na lei estadual",
      "A convenção ou o acordo coletivo da sua categoria, se você trabalha em feriado",
      "O contracheque do mês em que trabalhou no feriado, pra ver se veio em dobro",
      "A escala ou o registro da folga dada no lugar do feriado",
    ],
  },
  cuidados: [
    { titulo: "Ponto facultativo é do governo", texto: "Ponto facultativo não está na lista de feriados da lei: é um dia que o poder público marca pros próprios órgãos. A lista do Ministério da Gestão vale pros órgãos e entidades da administração pública federal direta, autárquica e fundacional." },
    { titulo: "Três feriados caem no sábado", texto: "Em 2027, 1º de maio, 20 de novembro e 25 de dezembro caem no sábado. Nas leis que lemos, nada passa o feriado pra outro dia." },
    { titulo: "Sua cidade pode ter mais feriados", texto: "Até 4 religiosos, contando a Paixão, a data magna do estado e o primeiro e o último dia do ano do centenário da cidade. Confira a lei do seu município e do seu estado." },
  ],
  faq: [
    { p: "Quantos feriados nacionais tem em 2027?", r: "As leis federais marcam 9 feriados nacionais de data fixa. A lista de 2027 dos órgãos do governo federal tem 10, porque inclui a Sexta-feira da Paixão, em 26 de março." },
    { p: "Carnaval 2027 é feriado?", r: "Não é feriado nacional na lei. Em 2027, o Carnaval cai em 8 e 9 de fevereiro. Na Justiça Federal é feriado por lei; nos órgãos do governo federal é ponto facultativo, pela portaria publicada em 29/12/2026." },
    { p: "4 e 5 de janeiro de 2027 são feriado?", r: "Não são feriado nacional. No governo federal, são ponto facultativo por causa da posse presidencial, e só em Brasília: no dia 4, nos órgãos da Esplanada dos Ministérios; no dia 5, nos órgãos federais de Brasília. Na Justiça Federal, os dois dias são feriado: a lei dela marca feriado de 20 de dezembro a 6 de janeiro." },
    { p: "Quais feriados de 2027 caem no fim de semana?", r: "Três caem no sábado: 1º de maio, 20 de novembro e 25 de dezembro. Nenhum feriado nacional cai no domingo em 2027." },
    { p: "Em que dia da semana cai cada feriado de 2027?", r: "1º de janeiro cai numa sexta; 21 de abril, numa quarta; 1º de maio, num sábado; 7 de setembro, 12 de outubro e 2 de novembro, numa terça; 15 de novembro, numa segunda; 20 de novembro e 25 de dezembro, num sábado." },
    { p: "Sexta-feira Santa 2027 é feriado?", r: "Em 2027, a Sexta-feira da Paixão cai em 26 de março. Pela Lei 9.093/1995, ela é feriado religioso, declarado em lei municipal. Nos órgãos do governo federal, a lista de 2027 trata a data como feriado nacional." },
    { p: "Corpus Christi 2027 é feriado?", r: "Não está na lista de feriados nacionais da lei. Em 2027, Corpus Christi cai em 27 de maio, uma quinta-feira. Nos órgãos do governo federal e no Conselho Nacional de Justiça, os dias 27 e 28 de maio são ponto facultativo." },
    { p: "Trabalhar no feriado paga em dobro?", r: "Pela Lei 605/1949, quem trabalha no feriado porque a atividade não pode parar recebe o dia em dobro, a menos que a empresa dê outro dia de folga no lugar." },
    { p: "20 de novembro é feriado nacional?", r: "Sim. A Lei 14.759/2023 declarou feriado nacional o Dia Nacional de Zumbi e da Consciência Negra. Em 2027, ele cai num sábado." },
  ],
  ajuda: "Se a empresa não pagou o feriado trabalhado em dobro e não deu outra folga, procure o sindicato da sua categoria, a Defensoria Pública ou um advogado. Pra saber os feriados do seu estado e da sua cidade, procure a lei estadual e a municipal. Este guia organiza as regras federais e aponta a lei. Ele não substitui esse atendimento.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, seus documentos. O app avisa o que vence.",
  naoVerificado: [
    "Os feriados e os pontos facultativos de cada estado e de cada município: o guia não lista.",
    "Regras de trabalho em feriado no comércio e nas convenções coletivas de cada categoria: não lemos.",
  ],
  relacionados: ["ferias-clt-regras-e-prazos", "fim-da-escala-6x1-o-que-muda", "falta-justificada-licencas-clt", "decimo-terceiro-salario-quando-cai", "calendario-inss-2027-pagamento"],
};
