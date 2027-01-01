// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, passos inline. Os fatos seguem
// docs/pesquisa/guia-calendario-inss-2027.md (consulta de 21/12/2026): notícia do INSS de 08/12/2026 e a "Tabela de
// pagamento de benefícios 2027" em PDF, as duas no gov.br/inss; Lei 8.213/1991, art. 41-A, no Planalto (citação
// literal conferida com a cópia local); art. 33 da mesma lei, na cópia local. As datas das tabelas são as do PDF, linha por linha; o ano de cada data vem
// da coluna do mês (o benefício de dezembro dos finais 6 a 0 cai em janeiro do ano seguinte). Nenhum valor é calculado.
// Em 31/12/2026 entraram o Decreto 13.219/2026 (salário mínimo) e a notícia da Previdência de 09/01/2026 (portaria de 2026).
import type { GuiaSite } from "../data/tipos";
import { guiaCalendarioInss as app } from "../../../app/src/data/guias/calendarioInss";

const D = "2026-12-21";
const N = "2026-12-31"; // salário mínimo de 2027 e nova busca pela portaria do reajuste
const MEU_INSS = { nome: "Meu INSS, opção Extrato de Pagamento", url: "https://meu.inss.gov.br" };

export const guia: GuiaSite = {
  slug: "calendario-inss-2027-pagamento",
  ordem: 65,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Calendário do INSS 2027: datas de pagamento por final do benefício",
  tituloSeo: "Calendário de pagamento do INSS 2027 por final",
  descricao: "O INSS já publicou as datas de 2027. Até um salário mínimo, o benefício de janeiro começa a cair em 25/01; acima disso, em 01/02. A tabela do seu final.",
  resumo: "O INSS publicou em 08/12/2026 as datas de pagamento de 2027. Até um salário mínimo, o benefício de janeiro cai de 25/01 a 05/02/2027; acima disso, de 01/02 a 05/02. O dia exato sai do último número do benefício antes do traço. Abaixo está a tabela de cada final, do benefício de dezembro de 2026 ao de dezembro de 2027.",
  publicadoEm: D,
  conferidoEm: N,
  desenho: "calendario",
  tema: "inss",
  secoes: [
    {
      id: "como-achar",
      curto: "Meu final",
      nome: "Qual é o meu final",
      resumo: "O número antes do traço",
      titulo: "Como achar o seu dia de pagamento",
      intro: "A tabela do INSS separa quem recebe até um salário mínimo de quem recebe mais. Dentro de cada grupo, a data muda pelo final do número do benefício.",
      passos: [
        { de: "O que vale é o último número antes do traço", onde: MEU_INSS },
        { de: "Até um salário mínimo ou acima" },
        { de: "Janeiro de 2027, final por final" },
        { de: "A tabela mostra o mês do benefício" },
        { de: "Dezembro de 2027 cai em janeiro de 2028" },
        { de: "Onde ver o número e os pagamentos: Meu INSS e 135", onde: MEU_INSS },
      ],
    },
    {
      id: "ate-um-minimo",
      curto: "Até 1 mínimo",
      nome: "Até um salário mínimo",
      resumo: "Uma data por final",
      titulo: "Até um salário mínimo: a data de cada final",
      intro: "Uma tabela por final, do benefício de dezembro de 2026 ao de dezembro de 2027. O dia e o mês são os do PDF do INSS; o PDF não traz o ano, que vem do mês do benefício.",
      passos: [
        { de: "Final 1" },
        { de: "Final 2" },
        { de: "Final 3" },
        { de: "Final 4" },
        { de: "Final 5" },
        { de: "Final 6" },
        { de: "Final 7" },
        { de: "Final 8" },
        { de: "Final 9" },
        { de: "Final 0" },
      ],
    },
    {
      id: "acima-do-minimo",
      curto: "Acima do mínimo",
      nome: "Acima de um salário mínimo",
      resumo: "Dois finais por data",
      titulo: "Acima de um salário mínimo: dois finais por data",
      intro: "Quem recebe mais que um salário mínimo tem 5 datas por mês, cada uma pra dois finais. São as mesmas datas dos finais 6 a 0 da tabela de até um salário mínimo.",
      passos: [
        { de: "Finais 1 e 6" },
        { de: "Finais 2 e 7" },
        { de: "Finais 3 e 8" },
        { de: "Finais 4 e 9" },
        { de: "Finais 5 e 0" },
      ],
    },
    {
      id: "reajuste",
      curto: "Reajuste",
      nome: "Reajuste de 2027",
      resumo: "Salário mínimo de R$ 1.743,00 e o índice",
      titulo: "O reajuste de 2027",
      passos: [
        { de: "Uma vez por ano, junto com o salário mínimo" },
        { de: "Salário mínimo de 2027: R$ 1.743,00", prazo: "1º/01/2027" },
        { de: "Índice de 2027: não achamos até 31/12/2026", onde: MEU_INSS },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter à mão",
    itens: [
      "O número do benefício, com o dígito depois do traço",
      "A conta ou o cartão onde o benefício cai",
      "O acesso ao Meu INSS, pra ver o Extrato de Pagamento",
      "Esta tabela, ou o PDF do INSS, com a linha do seu final",
    ],
  },
  cuidados: [
    { titulo: "O dígito depois do traço não conta", texto: "No benefício 010.123.456-8, o final é 6, e não 8." },
    { titulo: "Dezembro cai em janeiro", texto: "Acima do salário mínimo, e nos finais 6 a 0 de até um salário, o benefício de dezembro de 2027 só cai em janeiro de 2028." },
    { titulo: "A tabela diz o dia, não o valor", texto: "Os pagamentos aparecem no Extrato de Pagamento do Meu INSS. A Central 135 também informa." },
  ],
  faq: [
    { p: "Quando sai o calendário do INSS 2027?", r: "Já saiu. O INSS publicou as datas em 08/12/2026, numa notícia no gov.br com a tabela em PDF. A versão em PDF também aparece no Meu INSS." },
    { p: "Calendário do INSS janeiro 2027: quando cai?", r: "O benefício de janeiro de quem recebe até um salário mínimo cai de 25/01 a 05/02/2027, conforme o final. Acima do salário mínimo, cai de 01/02 a 05/02/2027." },
    { p: "Quando cai o pagamento do INSS 2027 do final 1?", r: "Até um salário mínimo, o final 1 é o primeiro a receber: o benefício de janeiro cai em 25/01/2027. Acima do salário mínimo, o final 1 recebe junto com o 6, e o benefício de janeiro cai em 01/02/2027." },
    { p: "O benefício de dezembro de 2026 cai quando?", r: "Até um salário mínimo, de 22/12/2026 a 08/01/2027, conforme o final. Acima do salário mínimo, de 04/01 a 08/01/2027." },
    { p: "Quando cai o 13º do INSS em 2027?", r: "Pela regra geral, o 13º do INSS sai em duas parcelas, junto com os benefícios de agosto e de novembro (Decreto 3.048/1999, art. 120). Em 2026, um decreto adiantou o pagamento pros benefícios de abril e de maio. Até 31/12/2026, não achamos decreto de antecipação pra 2027. O [guia do 13º](/guias/decimo-terceiro-salario-quando-cai) traz as regras." },
    { p: "O aposentado tem reajuste em 2027?", r: "Sim. Pela Lei 8.213/1991, os benefícios são reajustados uma vez por ano, na mesma data do reajuste do salário mínimo, pelo INPC, e o benefício que substitui o salário não pode ficar abaixo do salário mínimo, que em 2027 é de R$ 1.743,00. O índice de quem recebe mais que isso não achamos publicado até 31/12/2026." },
  ],
  ajuda: "Se o pagamento não caiu na data da tabela, confira o Extrato de Pagamento no Meu INSS ou ligue 135. Se o INSS cortou ou suspendeu o benefício sem você entender o motivo, procure a Defensoria Pública da União ou um advogado. Este guia organiza as datas publicadas pelo INSS. Ele não substitui esse atendimento.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a carta de concessão e os outros documentos. O app avisa o que vence.",
  naoVerificado: [
    "O percentual do reajuste de 2027 de quem recebe acima do salário mínimo: não achamos a portaria publicada até 31/12/2026.",
    "Se o 13º do INSS de 2027 vai ser antecipado: não achamos decreto até 31/12/2026. Sem ele, vale a regra geral, com os benefícios de agosto e de novembro.",
    "Se o BPC e outros benefícios pagos pelo INSS seguem exatamente esta tabela: a notícia do INSS fala em aposentados, pensionistas e beneficiários de auxílios.",
    "O que mudou entre a primeira tabela e a versão \"Corrigido\" do PDF: só lemos a versão que está no ar (a imagem da notícia traz as mesmas datas).",
  ],
  relacionados: ["salario-minimo-2027-valor", "como-dar-entrada-na-aposentadoria", "prova-de-vida-inss", "decimo-terceiro-salario-quando-cai", "revisao-da-aposentadoria-prazo", "pensao-por-morte-quem-tem-direito", "feriados-nacionais-2027"],
};
