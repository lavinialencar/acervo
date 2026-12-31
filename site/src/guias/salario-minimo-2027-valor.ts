// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia do salário mínimo, então todo passo é inline.
// Os fatos seguem docs/pesquisa/guia-salario-minimo-2027.md (consulta de 31/12/2026): Decreto 13.219/2026 (valor de
// 2027), Decreto 12.797/2025 (valor de 2026), Decreto 13.173/2026 (divisor da hora), Constituição (arts. 7º e 201),
// CLT (arts. 11, 58-A, 78, 117, 118, 192, 428, 452-A e 459), LC 150/2015 (arts. 3º e 26), Leis 14.438/2022,
// 14.663/2023, 15.077/2024, 15.270/2025, 10.192/2001, 7.998/1990, 8.742/1993, 8.212/1991, 8.213/1991, 8.036/1990,
// 7.418/1985 e 9.099/1995, LC 103/2000 e LC 200/2023, no Planalto; Senado, INSS, STF e TST nas páginas deles. Nenhum valor é calculado:
// o mês, o dia e a hora são os do decreto, e o meio salário mínimo é o que a Rádio Senado publicou.
import type { GuiaSite } from "../data/tipos";

const D = "2026-12-31";
const URL_D13219 = "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13219.htm";
const URL_D13173 = "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13173.htm";
const URL_D12797 = "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12797.htm";
const URL_D11016 = "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/decreto/d11016.htm";
const URL_CF = "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm";
const URL_EC103 = "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm";
const URL_CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm";
const URL_L14438 = "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/L14438.htm";
const URL_L14663 = "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14663.htm";
const URL_L15077 = "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L15077.htm";
const URL_L15270 = "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm";
const URL_L10192 = "https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10192.htm";
const URL_L7998 = "https://www.planalto.gov.br/ccivil_03/leis/l7998compilado.htm";
const URL_L8742 = "https://www.planalto.gov.br/ccivil_03/leis/l8742compilado.htm";
const URL_L8212 = "https://www.planalto.gov.br/ccivil_03/leis/l8212compilado.htm";
const URL_L8036 = "https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm";
const URL_L7418 = "https://www.planalto.gov.br/ccivil_03/leis/l7418.htm";
const URL_L9099 = "https://www.planalto.gov.br/ccivil_03/leis/l9099.htm";
const URL_LC103 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp103.htm";
const URL_STF900 = "https://www.stf.jus.br/arquivo/informativo/documento/informativo1062.htm";
const URL_INSS = "https://www.gov.br/inss/pt-br/calendario-de-pagamentos-do-inss-de-2027-esta-disponivel";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CLT = (art: string) => F(`CLT, ${art}`, URL_CLT);
const RH = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "salario-minimo-2027-valor",
  ordem: 70,
  categoria: "trabalho-e-renda",
  pergunta: "Salário mínimo 2027: qual o valor, quando começa a valer e o que muda",
  tituloSeo: "Salário mínimo 2027: valor, hora e quando entra em vigor",
  descricao: "Salário mínimo de 2027: R$ 1.743,00 a partir de 1º de janeiro. Quando cai na conta, o valor do dia e da hora, os descontos e o que sobe junto.",
  resumo: "O salário mínimo de 2027 é de R$ 1.743,00 por mês, a partir de 1º de janeiro, em todo o país. São R$ 58,10 por dia e R$ 8,30 por hora, e a hora passa a R$ 8,72 em 16 de dezembro de 2027. O salário de janeiro de quem tem carteira cai até o 5º dia útil de fevereiro, o do empregado doméstico, até 7 de fevereiro, e o INSS de até 1 salário mínimo, de 25/01 a 05/02.",
  publicadoEm: D,
  conferidoEm: D,
  desenho: "moedas",
  tema: "dinheiro",
  linha: {
    titulo: "As datas do salário mínimo de 2027",
    resumo: "Quando vale, quando cai e quando a hora muda",
    nota: "As datas são as do decreto, da CLT e do calendário do INSS. A gente não calcula valor nenhum.",
    marcos: [
      { quando: "1º/01/2027", titulo: "Começa a valer o mínimo de R$ 1.743,00", tipoPrazo: "regulamento", ancora: "valor" },
      { quando: "25/01 a 05/02", titulo: "O INSS paga o benefício de janeiro de até 1 salário mínimo", tipoPrazo: "regulamento", ancora: "quando" },
      { quando: "Fevereiro", titulo: "Até o 5º dia útil, cai o salário de janeiro de quem tem carteira em empresa; o do empregado doméstico, até o dia 7", tipoPrazo: "legal", ancora: "quando" },
      { quando: "16/12/2027", titulo: "A hora do mínimo passa de R$ 8,30 pra R$ 8,72", tipoPrazo: "regulamento", ancora: "valor" },
    ],
  },
  secoes: [
    {
      id: "valor",
      curto: "Valor",
      nome: "Valor do mês, do dia e da hora",
      resumo: "R$ 1.743,00 por mês",
      titulo: "Quanto é o salário mínimo em 2027",
      passos: [
        {
          titulo: "R$ 1.743,00 por mês, em todo o país",
          texto: "Um decreto de 23/12/2026 fixa o valor do mês, do dia e da hora. A Constituição diz que o salário mínimo é o mesmo no país inteiro.",
          tabela: {
            colunas: ["Salário mínimo de 2027", "Valor"],
            linhas: [
              ["Por mês", "R$ 1.743,00"],
              ["Por dia", "R$ 58,10"],
              ["Por hora, a partir de 1º/01/2027", "R$ 8,30"],
              ["Por hora, a partir de 16/12/2027", "R$ 8,72"],
            ],
          },
          prazo: "a partir de 1º/01/2027",
          tipoPrazo: "regulamento",
          fonte: F("Decreto 13.219/2026, art. 1º, e Constituição, art. 7º, IV", URL_D13219),
        },
        {
          titulo: "Por que a hora muda em dezembro",
          texto: "A hora é o salário do mês dividido por um número fixo de horas. Com a semana de 42 horas, o número é 210. Com a de 40 horas, que começa em 16/12/2027, é 200. Se a lei, a convenção, o acordo ou o contrato já usa um número menor, vale o mais favorável ao empregado.",
          prazo: "16/12/2027",
          tipoPrazo: "regulamento",
          fonte: F("Decreto 13.173/2026, art. 5º, e Decreto 13.219/2026, art. 1º, § 2º", URL_D13173),
        },
        {
          titulo: "Quanto aumentou: de R$ 1.621,00 pra R$ 1.743,00",
          texto: "Em 2026, o mínimo foi de R$ 1.621,00 por mês, R$ 54,04 por dia e R$ 7,37 por hora, na conta de 220 horas por mês. Desde 16/12/2026, com a semana de 42 horas, a conta em geral é de 210, e a hora fica maior. O valor do mês de 2027 é 7,53% maior, segundo o Senado.",
          tipoPrazo: "sem_prazo",
          fonte: F("Decreto 12.797/2025, art. 1º, Decreto 13.173/2026, art. 5º, e Senado Notícias, 28/12/2026", URL_D12797),
        },
      ],
    },
    {
      id: "quando",
      curto: "Quando cai",
      nome: "Quando cai na conta",
      resumo: "Carteira: até o 5º dia útil de fevereiro",
      titulo: "Quando o valor novo começa a ser pago",
      passos: [
        {
          titulo: "Carteira assinada: até o 5º dia útil de fevereiro",
          texto: "O valor novo vale pro trabalho feito a partir de 1º de janeiro, e a CLT manda pagar quem recebe por mês até o 5º dia útil do mês seguinte. O que cai no começo de janeiro é o trabalho de dezembro, ainda com o valor de 2026.",
          prazo: "5º dia útil de fevereiro",
          tipoPrazo: "legal",
          onde: RH,
          fonte: CLT("art. 459, § 1º, e Decreto 13.219/2026, art. 1º"),
        },
        {
          titulo: "Empregado doméstico: até 7 de fevereiro",
          texto: "Quem contrata empregado doméstico paga o salário até o dia 7 do mês seguinte ao trabalhado. O de janeiro é pago até 7 de fevereiro.",
          prazo: "até 7 de fevereiro",
          tipoPrazo: "legal",
          fonte: F("Lei 14.438/2022, art. 10, I", URL_L14438),
        },
        {
          titulo: "Aposentados e INSS: de 25 de janeiro a 5 de fevereiro",
          texto: "Aposentado, pensionista e quem mais recebe do INSS até 1 salário mínimo tem o benefício de janeiro pago entre 25/01 e 05/02/2027. Quem recebe mais que o mínimo, entre 1º e 05/02. O dia depende do último número do benefício antes do traço. O que vem depois do traço não conta.",
          prazo: "25/01 a 05/02/2027",
          tipoPrazo: "regulamento",
          onde: { nome: "Meu INSS (site ou app) ou telefone 135", url: "https://meu.inss.gov.br" },
          fonte: F("INSS, notícia de 08/12/2026 com o calendário de pagamentos de 2027", URL_INSS),
        },
      ],
    },
    {
      id: "quem",
      curto: "Quem recebe",
      nome: "Quem não pode ganhar menos",
      resumo: "Carteira, comissão, doméstico e aprendiz",
      titulo: "Quem não pode receber menos que o mínimo",
      passos: [
        {
          titulo: "Recebeu menos que o mínimo: dá pra cobrar a diferença",
          texto: "Combinar salário abaixo do mínimo não vale. Quem recebeu menos tem direito de cobrar a diferença da empresa, mesmo que o contrato diga outra coisa. Na Justiça do Trabalho, dá pra entrar sem advogado e cobrar os últimos 5 anos, até 2 anos depois do fim do contrato. O valor cheio é o da jornada inteira: contrato com menos horas tem regra própria.",
          prazo: "até 2 anos após o fim",
          tipoPrazo: "legal",
          fonte: CLT("arts. 11, 117, 118 e 791, e Constituição, art. 7º, XXIX"),
        },
        {
          titulo: "Comissão, tarefa ou peça: o mínimo é garantido",
          texto: "Quem recebe uma parte fixa e uma parte variável, como comissão, tem sempre o mínimo garantido, e a empresa não pode descontar a diferença no mês seguinte. Quem recebe só comissão também não fica abaixo do mínimo, pela Constituição. Por tarefa, peça ou empreitada, o ganho do dia não fica abaixo do mínimo por dia.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 78, e Constituição, art. 7º, VII"),
        },
        {
          titulo: "Contratos com menos horas",
          texto: "Fora do serviço público, quem tem carteira assinada pra menos horas que a jornada inteira pode receber menos que R$ 1.743,00 no mês. O que a lei garante é isto:",
          tabela: {
            colunas: ["Contrato", "O que a lei garante"],
            linhas: [
              ["Tempo parcial, inclusive doméstico", "Salário proporcional ao de quem faz a mesma função em tempo integral"],
              ["Intermitente", "Hora nunca abaixo da hora do mínimo nem da de quem faz a mesma função na empresa"],
              ["Jovem aprendiz", "A hora do salário mínimo, salvo condição mais favorável"],
            ],
          },
          tipoPrazo: "sem_prazo",
          fonte: CLT("arts. 58-A, § 1º, 428, § 2º, e 452-A, e LC 150/2015, art. 3º"),
        },
        {
          titulo: "Serviço público: nunca menos que o mínimo",
          texto: "O servidor público não pode receber menos que um salário mínimo, somando tudo o que o cargo paga no mês, mesmo com jornada reduzida. O STF decidiu assim em agosto de 2022. O TST diz o mesmo sobre o empregado com carteira assinada por prefeitura, estado, União, autarquia ou fundação pública. O servidor estatutário, sem carteira assinada, cobra na Justiça comum, e não na do Trabalho.",
          tipoPrazo: "sem_prazo",
          fonte: F("STF, Tema 900 (Informativo 1062/2022), Súmula Vinculante 16 e ADI 3395, e TST, OJ 358 da SDI-1, II", URL_STF900),
        },
        {
          titulo: "Quem já ganha mais que R$ 1.743,00",
          texto: "O decreto não dá reajuste a quem já ganha mais que o mínimo novo. Pra essas pessoas, a lei diz que o salário é revisto uma vez por ano, por negociação coletiva, no mês de reajuste da categoria (a data-base).",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 10.192/2001, art. 10", URL_L10192),
        },
        {
          titulo: "Piso estadual, onde existe",
          texto: "Um estado pode criar, por lei, um piso pra quem não tem piso em lei federal, convenção ou acordo coletivo, e estender ao empregado doméstico. A lei não deixa criar esse piso no segundo semestre de ano de eleição pra governador, como 2026.",
          tipoPrazo: "sem_prazo",
          fonte: F("LC 103/2000, art. 1º", URL_LC103),
        },
      ],
    },
    {
      id: "sobe-junto",
      curto: "Sobe junto",
      nome: "O que sobe junto",
      resumo: "INSS, BPC, abono e seguro-desemprego",
      titulo: "Benefícios e limites que acompanham o mínimo",
      passos: [
        {
          titulo: "Benefício do INSS que substitui o salário",
          texto: "Aposentadoria e outros benefícios que substituem o salário não ficam abaixo do mínimo. Quem recebe mais que o mínimo tem o reajuste só pela inflação, o INPC, e quem começou a receber em 2026 tem reajuste proporcional. Até 31/12/2026, não achamos o índice de 2027.",
          tipoPrazo: "sem_prazo",
          fonte: F("Constituição, art. 201, § 2º, e Lei 8.213/1991, art. 41-A", URL_CF),
        },
        {
          titulo: "BPC: um salário mínimo por mês",
          texto: "O BPC (Benefício de Prestação Continuada) é de um salário mínimo por mês. O limite de renda acompanha: até 1/4 do salário mínimo por pessoa da família, além das outras condições da lei.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 8.742/1993, art. 20, caput e § 3º", URL_L8742),
        },
        {
          titulo: "Cadastro Único: até meio salário mínimo por pessoa",
          texto: "Pro Cadastro Único, família de baixa renda é a que tem até meio salário mínimo por pessoa, por mês. Família com renda maior só entra em alguns casos.",
          tipoPrazo: "sem_prazo",
          fonte: F("Decreto 11.016/2022, art. 5º, II e parágrafo único", URL_D11016),
        },
        {
          titulo: "Abono salarial e seguro-desemprego",
          texto: "O abono vai até 1 salário mínimo, pelo valor da data do pagamento; o limite de renda dele é outro, corrigido pela inflação. A parcela do seguro-desemprego não fica abaixo do mínimo. A liberada até o dia 10 usa o mínimo do mês anterior: até 10 de janeiro de 2027, vale o de 2026. A parcela do empregado doméstico é de 1 salário mínimo, por até 3 meses.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 7.998/1990, arts. 5º, §§ 2º e 3º, e 9º, LC 150/2015, art. 26, e Constituição, art. 239, § 3º", URL_L7998),
        },
        {
          titulo: "MEI: a parte do INSS na guia do mês",
          texto: "A contribuição do MEI pro INSS é de 5% do salário mínimo, ou 12% no MEI caminhoneiro, e vai na guia mensal, o DAS. A guia que vence em 20 de janeiro é a de dezembro, ainda com o mínimo de 2026. Até 31/12/2026, a Receita não tinha publicado os valores de 2027; os que o Sebrae publicou estão no guia do MEI.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 8.212/1991, art. 21, § 2º, II, a, LC 123/2006, art. 18-F, III, e Agência Sebrae, 24/12/2026", URL_L8212),
        },
        {
          titulo: "Juizado Especial: até 40 salários mínimos",
          texto: "O Juizado Especial Cível aceita causas cíveis mais simples, de até 40 salários mínimos. Até 20, dá pra entrar sem advogado. Cobrança de salário não vai pra lá: é na Justiça do Trabalho.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 9.099/1995, arts. 3º, I, e 9º, e Constituição, art. 114, I", URL_L9099),
        },
      ],
    },
    {
      id: "descontos",
      curto: "Descontos",
      nome: "Descontos no contracheque",
      resumo: "INSS de 7,5%; o FGTS não sai do salário",
      titulo: "Com desconto: o que sai do salário de quem ganha o mínimo",
      intro: "A gente não calcula o valor líquido. Além dos descontos daqui, podem sair do salário os adiantamentos e o que a lei, a convenção ou o acordo coletivo permite.",
      passos: [
        {
          titulo: "INSS: 7,5%",
          texto: "Até 1 salário mínimo, a contribuição do empregado é de 7,5%. Vale também pro empregado doméstico.",
          tipoPrazo: "sem_prazo",
          fonte: F("EC 103/2019, art. 28, I", URL_EC103),
        },
        {
          titulo: "Imposto de renda: zero até R$ 5.000,00",
          texto: "Quem recebe até R$ 5.000,00 por mês, contando o que entra na conta do imposto, tem o imposto de renda do mês zerado. A regra vale desde janeiro de 2026.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 15.270/2025, art. 2º", URL_L15270),
        },
        {
          titulo: "FGTS não sai do salário",
          texto: "Quem paga o FGTS é o empregador: em regra, 8% do salário, depositados numa conta no nome do trabalhador. No contrato de aprendiz, são 2%. No contrato de primeiro emprego, um tipo próprio criado por lei em 28/12/2026 pra quem tem de 18 a 29 anos, são de 2% a 6%, conforme a empresa. Primeiro emprego com contrato comum fica nos 8%.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 8.036/1990, art. 15, caput e § 7º, e CLT, art. 441-F (Lei 15.601/2026)", URL_L8036),
        },
        {
          titulo: "Vale-transporte: até 6% do salário básico",
          texto: "Quem usa o vale-transporte paga até 6% do salário básico. O que passar disso fica com o empregador.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 7.418/1985, art. 4º, parágrafo único", URL_L7418),
        },
      ],
    },
    {
      id: "reajuste",
      curto: "Reajuste",
      nome: "Como o reajuste é definido",
      resumo: "Inflação mais crescimento do PIB",
      titulo: "Como o salário mínimo é reajustado",
      passos: [
        {
          titulo: "Inflação de 12 meses mais o PIB de 2 anos antes",
          texto: "O reajuste soma a inflação medida pelo INPC nos 12 meses até novembro com o crescimento do PIB, a soma do que o país produz, de 2 anos antes. Se o PIB encolhe, entra só a inflação.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 14.663/2023, art. 3º, §§ 1º, 4º e 5º", URL_L14663),
        },
        {
          titulo: "Aumento real de 0,6% a 2,5% por ano, até 2030",
          texto: "Aumento real é o que passa da inflação. De 2025 a 2030, ele não fica abaixo de 0,6% nem acima de um teto de no máximo 2,5%, ligado ao limite de gastos do governo. O de 2027 é de 2,5%, segundo a Rádio Senado.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 15.077/2024, art. 4º, LC 200/2023, art. 5º, § 1º, e Rádio Senado, notícia de 29/12/2026", URL_L15077),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que conferir no contracheque",
    itens: [
      "O salário-base de janeiro de 2027: na jornada inteira, a partir de R$ 1.743,00",
      "As horas do mês e o valor da hora, se o pagamento é por hora",
      "O desconto do INSS e a porcentagem usada",
      "O FGTS: se aparecer no contracheque, é informação, não desconto",
      "O desconto do vale-transporte, pra quem usa",
      "O piso da categoria, na convenção ou no acordo coletivo",
    ],
  },
  cuidados: [
    { titulo: "Tabela de salário líquido é estimativa", texto: "Ela não conhece o vale-transporte nem os outros descontos de cada pessoa. A conta de cada mês é a do contracheque." },
    { titulo: "A categoria pode ter piso maior", texto: "Convenção, acordo coletivo ou lei estadual pode fixar um piso acima do salário mínimo." },
    { titulo: "Bolsa Família não acompanha o mínimo", texto: "Pra entrar no [Bolsa Família](/guias/bolsa-familia-quem-tem-direito), a renda é de até R$ 218,00 por pessoa da família, por mês. Esse valor não acompanha o salário mínimo: só muda se o governo federal alterar. Quem já recebe e passa disso ainda pode ficar por um tempo, até outro limite de renda." },
  ],
  faq: [
    { p: "O salário mínimo de 2027 já foi aprovado?", r: "Já. O Decreto 13.219 saiu em 23/12/2026, em edição extra do Diário Oficial da União. Pela Lei 14.663, quem fixa o valor é o governo federal, por decreto." },
    { p: "Como é paga a hora extra de quem ganha o salário mínimo?", r: "Com pelo menos 50% a mais que a hora normal, pela Constituição. A hora normal do mínimo é de R$ 8,30 e passa a R$ 8,72 em 16/12/2027." },
    { p: "Qual o salário mínimo de 2027 em São Paulo, no Paraná, em Santa Catarina e no Rio Grande do Sul?", r: "O salário mínimo nacional é o mesmo em todos os estados. São Paulo, Santa Catarina e Rio Grande do Sul têm também um piso próprio, em lei estadual: os valores de 2026, maiores que o mínimo nacional de 2027, seguem até sair lei nova. No Paraná, os de 2026 foram fixados pra valer até 31/12/2026. Até essa data, não achamos os de 2027 em nenhum dos quatro." },
    { p: "Qual o salário mínimo da empregada doméstica em 2027?", r: "O mesmo valor nacional, R$ 1.743,00 por mês na jornada inteira. Se o estado tem um piso próprio maior, que inclui o doméstico, vale o piso." },
    { p: "O adicional de insalubridade é sobre o salário mínimo?", r: "Em geral, sim. A CLT fala em 40%, 20% ou 10% do salário mínimo, conforme o grau, e, até sair lei ou convenção coletiva com outra base, a conta continua sobre ele, segundo notícia do TST de 2018. A dúvida vem da Súmula Vinculante 4 do STF: ela diz que o mínimo não pode ser base de cálculo de vantagem do empregado, fora dos casos da Constituição, mas também que o juiz não pode trocar essa base por outra. Como isso fica em cada caso, este guia não conferiu." },
  ],
  ajuda: "Pra conferir o salário e os descontos, procure o setor de pessoal da empresa. Se o pagamento veio abaixo do mínimo, dá pra procurar o sindicato ou denunciar ao Ministério do Trabalho pelo gov.br: você se identifica, mas seus dados ficam em sigilo e não são divulgados na fiscalização. Quem quer um advogado e não pode pagar pode procurar a Defensoria Pública da União (DPU); pergunte antes se ela atende causa trabalhista na sua cidade. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os contracheques, a carteira de trabalho e os outros documentos, e avisa o que vence.",
  naoVerificado: [
    "Os pisos estaduais de 2027: não achamos ato novo até 31/12/2026.",
    "A tabela do INSS de 2027 em reais, o reajuste dos benefícios acima do mínimo e o valor do salário-família: não achamos a portaria até 31/12/2026.",
    "O valor oficial da guia mensal do MEI (DAS) de 2027: não achamos publicado pela Receita até 31/12/2026.",
    "A base do adicional de insalubridade em cada caso, depois da Súmula Vinculante 4 do STF.",
  ],
  relacionados: ["calendario-inss-2027-pagamento", "abono-salarial-pis-quem-tem-direito", "seguro-desemprego-quem-tem-direito", "bpc-loas-quem-tem-direito", "cadastro-unico-como-fazer", "mei-e-simples-nacional-2027-o-que-muda", "fim-da-escala-6x1-o-que-muda"],
};
