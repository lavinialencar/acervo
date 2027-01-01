// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, passos inline. Os fatos seguem docs/pesquisa/guia-mei-e-simples-2027.md
// (consulta de 21/12/2026): LC 238/2026 (arts. 1º a 10), LC 123/2006 (arts. 3º, 13, 13-A, 16, 18-A, 18-C, 18-F e 23),
// LC 214/2025 (arts. 26, 41, 517, 520, 542 e 544, e o Anexo XXIII, que vira o Anexo VII da LC 123) e Lei 8.212/1991
// (arts. 21 e 28), todas no texto compilado do Planalto, sem o riscado; notícias da Receita Federal de 29/09, 16/11 e
// 24/11/2026; notícia do Portal do Simples Nacional de 18/12/2026; Roteiro da Opção pelo Simples Nacional para 2027
// e Perguntas e Respostas MEI, do Comitê Gestor; Manual do PGMEI da Receita. Onde a LC 123 compilada ainda mostra a
// regra de 2026, a de 2027 vem da lei que altera. Nenhum valor é calculado: o total do DAS de 2027 é o da
// Agência Sebrae (24/12/2026), dito como dela, porque a Receita ainda não publicou os valores do ano. Em 31/12/2026 entraram o Decreto 13.219/2026 (salário mínimo de
// 2027), a página do Orçamento de 2027 no Congresso, a notícia do Portal do Simples Nacional de 02/01/2026, a Resolução
// CGSN 200/2026 (Diário Oficial de 29/12/2026) e a notícia da Receita de 30/12/2026: CBS e IBS no DAS só em março.
import type { GuiaSite } from "../data/tipos";
import { guiaMeiSimples as app } from "../../../app/src/data/guias/meiSimples";

const D = "2026-12-21";
const N = "2026-12-31"; // o que saiu no fim de dezembro: salário mínimo de 2027 e andamento do Orçamento
const URL_PGMEI = "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/setembro/cartao-de-credito-e-uma-nova-opcao-de-pagamento-do-das-para-o-mei/manual_pgmei_2018.pdf";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const PGMEI = F("Receita Federal, Manual do PGMEI (versão de março de 2024)", URL_PGMEI);
const PORTAL = { nome: "Portal do Simples Nacional", url: "https://www8.receita.fazenda.gov.br/SimplesNacional/" };

export const guia: GuiaSite = {
  slug: "mei-e-simples-nacional-2027-o-que-muda",
  ordem: 67,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "MEI 2027: o que muda no limite, no DAS e no Simples Nacional",
  tituloSeo: "MEI 2027: limite de R$ 110 mil, DAS e o que muda",
  descricao: "O limite do MEI sobe pra R$ 110 mil em 2027 e ele pode ter até 2 empregados. O que entra no DAS, o perdão das dívidas e os prazos do Simples Nacional.",
  resumo: "Em 2027 o limite do MEI sobe de R$ 81 mil pra R$ 110 mil por ano, aumento que a lei condiciona ao Orçamento, e o MEI pode ter até 2 empregados. No DAS, a guia mensal do MEI, a parte do INSS segue o salário mínimo, que em 2027 é de R$ 1.743,00. A CBS e o IBS, os tributos novos da reforma tributária, só entram na guia a partir de 1º de março, no MEI e no Simples Nacional. As dívidas de INSS do MEI vencidas até 13/10/2026 são perdoadas, com uma condição. O teto do Simples Nacional continua em R$ 4,8 milhões por ano.",
  publicadoEm: D,
  conferidoEm: N,
  desenho: "calendario",
  tema: "imposto",
  linha: {
    titulo: "As datas de 2027 pro MEI e pro Simples",
    resumo: "As datas de 2027",
    nota: "As datas são as da lei, do Comitê Gestor do Simples Nacional e da Receita Federal. Quando o dia 20 não tem expediente bancário, o DAS vence no dia útil seguinte.",
    marcos: [
      { quando: "1º de janeiro", titulo: "Limite de R$ 110 mil, até 2 empregados e perdão das dívidas", tipoPrazo: "legal", ancora: "limite" },
      { quando: "Até 29 de janeiro", titulo: "Pedido pra ser MEI (Simei) e, de 4 a 29, pedido de volta de quem passou mais de 20% do teto em 2026", tipoPrazo: "regulamento", ancora: "volta" },
      { quando: "Todo dia 20", titulo: "Vence o DAS do mês anterior", tipoPrazo: "regulamento", ancora: "das" },
      { quando: "1º de março", titulo: "Começa a cobrança da CBS e do IBS no DAS", tipoPrazo: "regulamento", ancora: "das" },
      { quando: "Até 31 de março", titulo: "Defis de 2026, a declaração anual das empresas do Simples", tipoPrazo: "regulamento", ancora: "simples" },
      { quando: "Março", titulo: "Escolha de pagar a CBS e o IBS fora do DAS (regime regular), pro segundo semestre", tipoPrazo: "legal", ancora: "simples" },
      { quando: "Até 31 de maio", titulo: "Declaração anual do MEI, a DASN-Simei de 2026", tipoPrazo: "regulamento", ancora: "volta" },
      { quando: "Janeiro a junho", titulo: "DAS em dia pra manter o perdão das dívidas, segundo a Receita", tipoPrazo: "regulamento", ancora: "perdao" },
      { quando: "Setembro", titulo: "Pedido pra entrar no Simples Nacional em 2028", tipoPrazo: "legal", ancora: "simples" },
      { quando: "Janeiro de 2028", titulo: "Limite do MEI sobe pra R$ 140 mil", tipoPrazo: "legal", ancora: "limite" },
    ],
  },
  secoes: [
    {
      id: "limite",
      curto: "Limite",
      nome: "Limite do MEI em 2027",
      resumo: "R$ 110 mil por ano",
      titulo: "Limite do MEI e empregados em 2027",
      intro: "A Lei Complementar 238/2026 mudou o teto e o número de empregados do MEI. Ela foi publicada em 21/10/2026, e as regras de 2027 começam em 1º de janeiro.",
      passos: [
        { de: "R$ 110 mil por ano em 2027", prazo: "1º/01/2027" },
        { de: "Até 31/12/2026, vale a regra antiga" },
        { de: "Quem abre o MEI em 2027: R$ 9.166,67 por mês" },
        { de: "A lei amarra o aumento ao Orçamento" },
        { de: "O Orçamento de 2027 passou no Congresso" },
        { de: "A Receita já usa os R$ 110 mil em janeiro" },
        { de: "Em 2028, R$ 140 mil", prazo: "1º/01/2028" },
        { de: "MEI caminhoneiro: limite próprio, que não mudou" },
        { de: "Até 2 empregados a partir de janeiro", prazo: "1º/01/2027" },
      ],
    },
    {
      id: "volta",
      curto: "Voltar ao MEI",
      resumo: "Quem volta sozinho e quem pede em janeiro",
      titulo: "Pedido de MEI em janeiro e volta de quem passou do teto",
      intro: "O pedido pra ser MEI, chamado opção pelo Simei, continua sendo feito em janeiro. Em 2027, também é em janeiro que volta ao MEI quem comunicou em 2026 que passou de R$ 81 mil, se faturou até R$ 110 mil.",
      passos: [
        { de: "Opção pelo Simei: até 29/01/2027", onde: PORTAL, prazo: "até 29/01/2027" },
        { de: "Passou até 20% do teto em 2026: volta sem pedido", prazo: "1º/01/2027" },
        { de: "Passou mais de 20%, mas ficou em até R$ 110 mil: pedido de 4 a 29 de janeiro", onde: PORTAL, prazo: "4 a 29/01/2027" },
        { de: "Só pra quem avisou a Receita", onde: PORTAL },
        { de: "Declaração anual de 2026: até 31/05/2027", prazo: "até 31/05/2027" },
      ],
    },
    {
      id: "das",
      curto: "DAS",
      nome: "DAS do MEI em 2027",
      resumo: "INSS, ICMS, ISS, CBS e IBS numa guia só",
      titulo: "O DAS do MEI em 2027",
      intro: "O DAS do MEI é a guia mensal de valor fixo. Ele junta o INSS e, pra quem é contribuinte, o ICMS, imposto do estado, e o ISS, imposto do município. A partir de março de 2027, entram a CBS (Contribuição Social sobre Bens e Serviços) e o IBS (Imposto sobre Bens e Serviços), os tributos da reforma tributária.",
      passos: [
        { de: "A parte do INSS segue o salário mínimo" },
        { de: "Salário mínimo de 2027: R$ 1.743,00", prazo: "1º/01/2027" },
        { de: "Valor do DAS de 2027: o que o Sebrae publicou", onde: PORTAL },
        { de: "CBS e IBS no DAS: os valores da lei" },
        { de: "Em janeiro e fevereiro, o DAS segue sem CBS e IBS", prazo: "1º/03/2027" },
        { de: "Vence todo dia 20, mesmo sem faturamento", onde: PORTAL, prazo: "dia 20" },
      ],
    },
    {
      id: "perdao",
      curto: "Perdão",
      nome: "Perdão das dívidas",
      resumo: "Automático, com DAS em dia até junho",
      titulo: "Perdão das dívidas do MEI",
      intro: "A Lei Complementar 238/2026 perdoou dívidas de INSS do MEI. A Receita Federal explicou como aplica o perdão.",
      passos: [
        { de: "O que a lei perdoa" },
        { de: "Automático a partir de 1º de janeiro", prazo: "1º/01/2027" },
        { de: "Só a parte do INSS" },
        { de: "Parcelamentos: encerrados ou recalculados" },
        { de: "A condição da lei: INSS em dia por 6 meses" },
        { de: "Segundo a Receita: DAS de janeiro a junho de 2027 em dia" },
        { de: "Dívida discutida na Justiça" },
        { de: "A declaração anual continua e o INSS analisa o tempo" },
      ],
    },
    {
      id: "simples",
      curto: "Simples",
      nome: "Simples Nacional em 2027",
      resumo: "Teto de R$ 4,8 milhões, CBS e IBS em março",
      titulo: "Simples Nacional em 2027",
      intro: "As empresas do Simples Nacional continuam pagando os tributos numa guia só, o DAS. A CBS e o IBS entram nessa guia a partir de março de 2027, e algumas datas mudam.",
      passos: [
        { de: "CBS e IBS dentro do DAS" },
        { de: "Janeiro e fevereiro seguem as tabelas de 2026", prazo: "1º/03/2027" },
        { de: "Regime regular da CBS e do IBS: escolha em março e setembro", onde: PORTAL, prazo: "março e setembro" },
        { de: "A escolha não precisa ser renovada" },
        { de: "Quem compra da empresa do Simples aproveita crédito" },
        { de: "Teto do Simples: R$ 4,8 milhões por ano" },
        { de: "Acima de R$ 3,6 milhões, ICMS, ISS e IBS fora do Simples" },
        { de: "Entrar no Simples: agora é em setembro", prazo: "setembro" },
        { de: "Os prazos de 2027 já passaram" },
        { de: "Regime de caixa: o que não foi recebido em 2026 entra em dezembro" },
        { de: "Defis de 2026: até 31/03/2027", onde: PORTAL, prazo: "até 31/03/2027" },
      ],
    },
    {
      id: "sem-cnpj",
      curto: "Sem CNPJ",
      nome: "Quem não tem CNPJ",
      resumo: "Nanoempreendedor não paga CBS nem IBS",
      titulo: "Quem trabalha por conta própria sem CNPJ",
      passos: [
        { de: "Nanoempreendedor não paga CBS nem IBS" },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter à mão",
    itens: [
      "O CNPJ do MEI ou da empresa",
      "O faturamento de 2026, mês a mês",
      "Os DAS de 2026, pagos ou em aberto",
      "Os dados do empregado, se contratou alguém",
    ],
  },
  cuidados: [
    { titulo: "R$ 81 mil vale até 31/12/2026", texto: "O limite de R$ 110 mil é de 2027. Quem passou de R$ 81 mil em 2026 segue as regras de 2026 e a volta ao MEI de janeiro." },
    { titulo: "O perdão tem condição", texto: "A Receita diz que quem continuar MEI precisa pagar em dia o DAS de janeiro a junho de 2027. Sem isso, as dívidas voltam a ser cobradas." },
    { titulo: "ICMS e ISS antigos não foram perdoados", texto: "O perdão é só da parte do INSS. O ICMS e o ISS em aberto continuam devidos ao estado e ao município." },
  ],
  faq: [
    { p: "O limite do MEI 2027 foi aprovado?", r: "Foi. A Lei Complementar 238/2026, publicada em 21/10/2026, põe o limite de 2027 em R$ 110 mil. A lei condiciona o aumento ao Orçamento de 2027 a 2029, e a Receita Federal já adaptou os sistemas ao limite novo pra janeiro de 2027. O Congresso aprovou o Orçamento de 2027 em 17/12/2026, e não achamos a lei publicada até 31/12/2026." },
    { p: "Qual o valor do DAS MEI 2027?", r: "Segundo o Sebrae, a guia de janeiro, que vence em fevereiro, é de R$ 88,15 no comércio e na indústria, R$ 92,15 nos serviços e R$ 93,15 pra quem faz os dois. A do MEI caminhoneiro fica entre R$ 209,16 e R$ 215,16. Não achamos os valores publicados pela Receita até 31/12/2026. A CBS e o IBS só entram na guia de março, que vence em abril." },
    { p: "Qual o limite do MEI 2027 por mês?", r: "O limite é por ano: R$ 110 mil em 2027. A conta por mês, de R$ 9.166,67, vale só pra quem abre o MEI em 2027: multiplica pelos meses entre a abertura e dezembro, e mês começado conta inteiro." },
    { p: "Como funciona o reenquadramento do MEI em 2027?", r: "Quem comunicou em 2026 que passou do teto de R$ 81 mil pode voltar a ser MEI em janeiro, se faturou até R$ 110 mil. Até R$ 97.200,00, a volta é automática em 1º/01/2027. Entre R$ 97.200,01 e R$ 110 mil, o pedido é de 4 a 29/01/2027, no Portal do Simples Nacional." },
    { p: "Qual o limite do MEI caminhoneiro em 2027?", r: "R$ 251.600 por ano. É uma regra própria do MEI transportador autônomo de cargas, e a Lei Complementar 238/2026 não mudou esse limite." },
    { p: "O Simples Nacional vai acabar em 2027?", r: "Não. Pela lei da [reforma tributária](/guias/reforma-tributaria-2027-o-que-muda), quem é do Simples ou MEI segue as regras desses regimes. A partir de março, a CBS e o IBS entram no DAS, ou são pagos fora dele, se a empresa escolher o regime regular." },
    { p: "Até quando entregar a declaração anual do MEI de 2026?", r: "Até 31/05/2027, com o faturamento de 2026. O passo a passo está no [guia da declaração anual do MEI](/guias/declaracao-anual-do-mei-dasn-simei)." },
    { p: "Qual o prazo pra optar pelo Simples Nacional em 2027?", r: "Pra empresa que já existia entrar no Simples em 2027, o pedido foi de 01/09 a 15/10/2026 e já passou. Daqui pra frente, a empresa que já existe pede em setembro, até o último dia útil, pro ano seguinte: pra 2028, em setembro de 2027. Empresa nova pede na abertura do CNPJ. A opção pelo Simei, pra ser MEI em 2027, continua em janeiro, até 29/01/2027." },
    { p: "Qual o teto do Simples Nacional em 2027?", r: "R$ 4,8 milhões por ano, como antes. Acima de R$ 3,6 milhões, o ICMS, o ISS e, a partir de março de 2027, o IBS deixam de ser pagos no Simples, pelas regras de quando a empresa passa do teto." },
  ],
  ajuda: "Pra dúvida sobre a situação da sua empresa, o atendimento é da Receita Federal (e-CAC e unidades de atendimento) e, pra dívida ativa, da PGFN, pelo Portal Regularize. Um contador ajuda a entender o caso de cada empresa. Se houver ação na Justiça sobre as dívidas, um advogado ou a Defensoria Pública da União orientam sobre a desistência. Este guia organiza as regras publicadas. Ele não substitui esse atendimento.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, os comprovantes do DAS e as declarações do MEI. O app avisa o que vence.",
  naoVerificado: [
    "A Lei Orçamentária de 2027 com a perda de arrecadação do novo limite do MEI, condição da LC 238/2026: o Congresso aprovou o projeto em 17/12/2026, e não achamos a lei publicada até 31/12/2026.",
    "O valor oficial do DAS do MEI de 2027: não achamos publicado pela Receita até 31/12/2026. O deste guia é o do Sebrae.",
    "A data em que o Plenário do STF confirma, ou não, o acordo que levou a CBS e o IBS pra 1º de março de 2027: não achamos até 31/12/2026.",
    "Como o Comitê Gestor aplica em 2027 cada parcela fixa de ICMS, ISS, CBS e IBS conforme a atividade do MEI: a Resolução CGSN 190/2026 não abriu.",
    "A Portaria Conjunta RFB/PGFN 740/2026 e as Resoluções CGSN 194, 196 e 198/2026: não lidas no texto; o guia usa o que a Receita e o Portal do Simples Nacional dizem delas.",
    "A Resolução CGSN 140/2018 compilada, que marca o dia 20 do DAS: não abriu em 21/12/2026; o guia usa o Manual do PGMEI.",
  ],
  relacionados: ["declaracao-anual-do-mei-dasn-simei", "salario-minimo-2027-valor", "virei-autonomo-mei-e-carne-leao", "imposto-de-renda-quem-precisa-declarar", "feriados-nacionais-2027", "calendario-inss-2027-pagamento", "reforma-tributaria-2027-o-que-muda"],
};
