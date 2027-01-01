// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia do salário mínimo, então todo passo é inline.
// Os fatos seguem docs/pesquisa/guia-salario-minimo-2027.md (consulta de 31/12/2026): Decreto 13.219/2026 (valor de
// 2027), Decreto 12.797/2025 (valor de 2026), Decreto 13.173/2026 (divisor da hora), Constituição (arts. 7º e 201),
// CLT (arts. 11, 58-A, 78, 117, 118, 192, 428, 452-A e 459), LC 150/2015 (arts. 3º e 26), Leis 14.438/2022,
// 14.663/2023, 15.077/2024, 15.270/2025, 10.192/2001, 7.998/1990, 8.742/1993, 8.212/1991, 8.213/1991, 8.036/1990,
// 7.418/1985 e 9.099/1995, LC 103/2000 e LC 200/2023, no Planalto; Senado, INSS, STF e TST nas páginas deles. Nenhum valor é calculado:
// o mês, o dia e a hora são os do decreto, e o meio salário mínimo é o que a Rádio Senado publicou.
import type { GuiaSite } from "../data/tipos";
import { guiaSalarioMinimo as app } from "../../../app/src/data/guias/salarioMinimo";

const D = "2026-12-31";
const URL_CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CLT = (art: string) => F(`CLT, ${art}`, URL_CLT);
const RH = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "salario-minimo-2027-valor",
  ordem: 70,
  categoria: "trabalho-e-renda",
  app,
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
        { de: "R$ 1.743,00 por mês, em todo o país", prazo: "a partir de 1º/01/2027" },
        { de: "Por que a hora muda em dezembro", prazo: "16/12/2027" },
        { de: "Quanto aumentou: de R$ 1.621,00 pra R$ 1.743,00" },
      ],
    },
    {
      id: "quando",
      curto: "Quando cai",
      nome: "Quando cai na conta",
      resumo: "Carteira: até o 5º dia útil de fevereiro",
      titulo: "Quando o valor novo começa a ser pago",
      passos: [
        { de: "Carteira assinada: até o 5º dia útil de fevereiro", onde: RH, prazo: "5º dia útil de fevereiro" },
        { de: "Empregado doméstico: até 7 de fevereiro", prazo: "até 7 de fevereiro" },
        { de: "Aposentados e INSS: de 25 de janeiro a 5 de fevereiro", onde: { nome: "Meu INSS (site ou app) ou telefone 135", url: "https://meu.inss.gov.br" }, prazo: "25/01 a 05/02/2027" },
      ],
    },
    {
      id: "quem",
      curto: "Quem recebe",
      nome: "Quem não pode ganhar menos",
      resumo: "Carteira, comissão, doméstico e aprendiz",
      titulo: "Quem não pode receber menos que o mínimo",
      passos: [
        { de: "Recebeu menos que o mínimo: dá pra cobrar a diferença", prazo: "até 2 anos após o fim" },
        { de: "Comissão, tarefa ou peça: o mínimo é garantido" },
        { de: "Contratos com menos horas" },
        { de: "Serviço público: nunca menos que o mínimo" },
        { de: "Quem já ganha mais que R$ 1.743,00" },
        { de: "Piso estadual, onde existe" },
      ],
    },
    {
      id: "sobe-junto",
      curto: "Sobe junto",
      nome: "O que sobe junto",
      resumo: "INSS, BPC, abono e seguro-desemprego",
      titulo: "Benefícios e limites que acompanham o mínimo",
      passos: [
        { de: "Benefício do INSS que substitui o salário" },
        { de: "BPC: um salário mínimo por mês" },
        { de: "Cadastro Único: até meio salário mínimo por pessoa" },
        { de: "Abono salarial e seguro-desemprego" },
        { de: "MEI: a parte do INSS na guia do mês" },
        { de: "Juizado Especial: até 40 salários mínimos" },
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
        { de: "INSS: 7,5%" },
        { de: "Imposto de renda: zero até R$ 5.000,00" },
        { de: "FGTS não sai do salário" },
        { de: "Vale-transporte: até 6% do salário básico" },
      ],
    },
    {
      id: "reajuste",
      curto: "Reajuste",
      nome: "Como o reajuste é definido",
      resumo: "Inflação mais crescimento do PIB",
      titulo: "Como o salário mínimo é reajustado",
      passos: [
        { de: "Inflação de 12 meses mais o PIB de 2 anos antes" },
        { de: "Aumento real de 0,6% a 2,5% por ano, até 2030" },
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
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, os contracheques, a carteira de trabalho e os outros documentos. O app avisa o que vence.",
  naoVerificado: [
    "Os pisos estaduais de 2027: não achamos ato novo até 31/12/2026.",
    "A tabela do INSS de 2027 em reais, o reajuste dos benefícios acima do mínimo e o valor do salário-família: não achamos a portaria até 31/12/2026.",
    "O valor oficial da guia mensal do MEI (DAS) de 2027: não achamos publicado pela Receita até 31/12/2026.",
    "A base do adicional de insalubridade em cada caso, depois da Súmula Vinculante 4 do STF.",
  ],
  relacionados: ["calendario-inss-2027-pagamento", "abono-salarial-pis-quem-tem-direito", "seguro-desemprego-quem-tem-direito", "bpc-loas-quem-tem-direito", "cadastro-unico-como-fazer", "mei-e-simples-nacional-2027-o-que-muda", "fim-da-escala-6x1-o-que-muda"],
};
