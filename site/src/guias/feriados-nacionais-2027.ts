// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, passos inline. Os fatos seguem
// docs/pesquisa/guia-feriados-2027.md (consulta de 21/12/2026): Lei 662/1949 (arts. 1º a 3º, redação da Lei
// 10.607/2002), Lei 6.802/1980 (art. 1º), Lei 14.759/2023 (art. 1º), Lei 9.093/1995 (arts. 1º e 2º), Lei 605/1949
// (arts. 1º, 6º, 8º e 9º) e Lei 5.010/1966 (art. 62), lidas no Planalto (citação literal conferida com a cópia local);
// Portaria SG 81/2025 do CNJ (datas de 2027 nas unidades do CNJ). Em 31/12/2026 entrou a Portaria MGI 10.334/2026, do
// Diário Oficial de 29/12/2026 (feriados e pontos facultativos dos órgãos federais em 2027), no lugar da notícia sobre a
// de 2026. O dia da semana de cada data é do calendário de 2027. Nenhum valor é calculado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-12-21";
const N = "2026-12-31"; // a portaria federal de 2027
const URL_662 = "https://www.planalto.gov.br/ccivil_03/leis/l0662.htm";
const URL_6802 = "https://www.planalto.gov.br/ccivil_03/leis/l6802.htm";
const URL_14759 = "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14759.htm";
const URL_9093 = "https://www.planalto.gov.br/ccivil_03/leis/l9093.htm";
const URL_605 = "https://www.planalto.gov.br/ccivil_03/leis/l0605.htm";
const URL_5010 = "https://www.planalto.gov.br/ccivil_03/leis/l5010.htm";
const URL_CNJ = "https://atos.cnj.jus.br/files/original171025202512106939a981ed01c.pdf";
const URL_MGI = "https://www.in.gov.br/web/dou/-/portaria-mgi-n-10.334-de-28-de-dezembro-de-2026-753080987";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const MGI = { nome: "Portaria MGI 10.334/2026, art. 1º, no Diário Oficial de 29/12/2026", url: URL_MGI, consultadoEm: N, status: "lido" as const };
const CNJ = F("CNJ, Portaria SG 81/2025, feriados e pontos facultativos de janeiro de 2026 a setembro de 2027", URL_CNJ);

export const guia: GuiaSite = {
  slug: "feriados-nacionais-2027",
  ordem: 64,
  categoria: "trabalho-e-renda",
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
        {
          titulo: "As 9 datas em 2027",
          texto: "A tabela junta as 7 datas da Lei 662/1949 e as 2 dos passos seguintes. Em 2027, 6 caem de segunda a sexta e 3 caem no sábado: 1º de maio, 20 de novembro e 25 de dezembro. Nenhuma cai no domingo. O dia da semana é conta do calendário de 2027.",
          tabela: {
            colunas: ["Data em 2027", "Feriado"],
            linhas: [
              ["1º de janeiro, sexta", "Confraternização Universal"],
              ["21 de abril, quarta", "Tiradentes"],
              ["1º de maio, sábado", "Dia Mundial do Trabalho"],
              ["7 de setembro, terça", "Independência do Brasil"],
              ["12 de outubro, terça", "Nossa Senhora Aparecida"],
              ["2 de novembro, terça", "Finados"],
              ["15 de novembro, segunda", "Proclamação da República"],
              ["20 de novembro, sábado", "Dia Nacional de Zumbi e da Consciência Negra"],
              ["25 de dezembro, sábado", "Natal"],
            ],
          },
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 662/1949, art. 1º (as 7 datas da lei)", URL_662),
        },
        {
          titulo: "12 de outubro: Nossa Senhora Aparecida",
          texto: "A Lei 6.802/1980 declarou feriado nacional o dia 12 de outubro, de Nossa Senhora Aparecida. Em 2027, cai numa terça.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 6.802/1980, art. 1º", URL_6802),
        },
        {
          titulo: "20 de novembro: Dia Nacional de Zumbi e da Consciência Negra",
          texto: "A Lei 14.759/2023 declarou feriado nacional o dia 20 de novembro, Dia Nacional de Zumbi e da Consciência Negra. Em 2027, cai num sábado.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 14.759/2023, art. 1º", URL_14759),
        },
        {
          titulo: "No feriado nacional, só o indispensável é permitido",
          texto: "Nos feriados nacionais, a lei só permite as atividades absolutamente indispensáveis, privadas e administrativas.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 662/1949, art. 2º", URL_662),
        },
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
        {
          titulo: "Sexta-feira da Paixão: 26 de março de 2027",
          texto: "Pela Lei 9.093/1995, a Sexta-feira da Paixão é feriado religioso, declarado em lei municipal. Cada município pode ter até 4 feriados religiosos, contando a Paixão.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 9.093/1995, art. 2º", URL_9093),
        },
        {
          titulo: "Na lista federal, a Paixão é feriado nacional",
          texto: "A portaria do governo federal com o calendário de 2027 traz a Paixão de Cristo, em 26 de março, como feriado nacional. Com ela, a lista federal tem 10 feriados. A lista vale pros órgãos, as autarquias e as fundações do governo federal.",
          tipoPrazo: "sem_prazo",
          fonte: MGI,
        },
        {
          titulo: "Carnaval: 8 e 9 de fevereiro de 2027",
          texto: "O Conselho Nacional de Justiça (CNJ) divulgou 8 e 9 de fevereiro de 2027 como feriado nas unidades dele. Esse feriado vem da lei da Justiça Federal, não da lista dos feriados nacionais. A Quarta-feira de Cinzas (10 de fevereiro) é ponto facultativo até as 14h.",
          tipoPrazo: "sem_prazo",
          fonte: CNJ,
        },
        {
          titulo: "Corpus Christi: 27 de maio de 2027",
          texto: "No mesmo calendário do CNJ, Corpus Christi (27 de maio de 2027, uma quinta-feira) e a sexta seguinte são ponto facultativo, não feriado.",
          tipoPrazo: "sem_prazo",
          fonte: CNJ,
        },
        {
          titulo: "Na Justiça Federal, há feriados próprios",
          texto: "Além dos feriados da lei, são feriados na Justiça Federal: de 20 de dezembro a 6 de janeiro, a Semana Santa (de quarta-feira ao Domingo de Páscoa), a segunda e a terça de Carnaval e os dias 11 de agosto, 1º e 2 de novembro e 8 de dezembro.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 5.010/1966, art. 62", URL_5010),
        },
        {
          titulo: "Pontos facultativos dos órgãos federais em 2027",
          texto: "A lista de 2027 saiu no Diário Oficial de 29/12/2026. Ela vale pros órgãos e entidades da administração pública federal direta, autárquica e fundacional, e os serviços essenciais continuam. Os pontos facultativos são estes:",
          tabela: {
            colunas: ["Data em 2027", "Ponto facultativo"],
            linhas: [
              ["4 de janeiro, segunda", "Preparação da posse presidencial, só na Esplanada dos Ministérios"],
              ["5 de janeiro, terça", "Posse presidencial, só em Brasília"],
              ["8 e 9 de fevereiro, segunda e terça", "Carnaval"],
              ["10 de fevereiro, quarta", "Quarta-feira de Cinzas, até as 14h"],
              ["27 de maio, quinta", "Corpus Christi"],
              ["28 de maio, sexta", "Dia seguinte a Corpus Christi"],
              ["1º de novembro, segunda", "Dia do Servidor Público federal, que é 28 de outubro"],
              ["24 de dezembro, sexta", "Véspera do Natal, depois das 13h"],
              ["31 de dezembro, sexta", "Véspera do Ano-Novo, depois das 13h"],
            ],
          },
          tipoPrazo: "regulamento",
          fonte: MGI,
        },
        {
          titulo: "Ponto facultativo de estado e cidade não suspende aula nem cartório",
          texto: "Os pontos facultativos que estados, Distrito Federal e municípios decretam não suspendem as aulas, nem o trabalho da Justiça, dos tabeliães e dos cartórios de registro.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 662/1949, art. 3º", URL_662),
        },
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
        {
          titulo: "O feriado é descanso pago",
          texto: "É proibido trabalhar nos feriados civis e religiosos, salvo quando a empresa não pode parar por exigência técnica. O dia é pago mesmo sem trabalho. A lei só tira esse pagamento de quem, sem motivo justificado, não trabalhou a semana anterior inteira, no horário completo.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 605/1949, arts. 6º e 8º", URL_605),
        },
        {
          titulo: "Trabalhou no feriado: em dobro ou outra folga",
          texto: "Na atividade que não pode parar, o feriado trabalhado é pago em dobro, a menos que a empresa dê outro dia de folga no lugar.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 605/1949, art. 9º", URL_605),
        },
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
        {
          titulo: "Estado e município: data magna e centenário",
          texto: "Cada estado pode ter um feriado civil próprio, a data magna, que é a data principal do estado, fixada em lei estadual. O município pode ter feriado civil no dia em que começa e no dia em que termina o ano do centenário da sua fundação.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 9.093/1995, art. 1º", URL_9093),
        },
        {
          titulo: "Cidade: até 4 feriados religiosos",
          texto: "Os feriados religiosos são os dias de guarda da tradição local, declarados em lei municipal. São no máximo 4 por município, contando a Sexta-feira da Paixão.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 9.093/1995, art. 2º", URL_9093),
        },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, seus documentos e avisa o que vence.",
  naoVerificado: [
    "Os feriados e os pontos facultativos de cada estado e de cada município: o guia não lista.",
    "Regras de trabalho em feriado no comércio e nas convenções coletivas de cada categoria: não lemos.",
  ],
  relacionados: ["ferias-clt-regras-e-prazos", "fim-da-escala-6x1-o-que-muda", "falta-justificada-licencas-clt", "decimo-terceiro-salario-quando-cai", "calendario-inss-2027-pagamento"],
};
