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

const D = "2026-12-21";
const N = "2026-12-31"; // o que saiu no fim de dezembro: salário mínimo de 2027 e andamento do Orçamento
const URL_LC238 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm";
const URL_LC123 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm";
const URL_LC214 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm";
const URL_8212 = "https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm";
const URL_PERDAO = "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/perdao-das-dividas-do-mei-sera-automatico-nao-e-preciso-fazer-pedido";
const URL_CGSN196 = "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/comite-gestor-do-simples-nacional-publica-novas-regras-para-o-simples-nacional-e-para-a-transicao-da-reforma-tributaria";
const URL_PRAZOS = "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/setembro/simples-nacional-2027-entenda-os-novos-prazos-e-faca-sua-escolha-com-consciencia-e-tranquilidade";
const URL_VOLTA = "https://www8.receita.fazenda.gov.br/SimplesNacional/Noticias/NoticiaCompleta.aspx?id=c89ad002-be81-401e-8b4f-9fdbd0879fd7";
const URL_ROTEIRO = "https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/Roteiro%20da%20op%C3%A7%C3%A3o%20pelo%20Simles%20Nacional%20para%20o%20ano%20de%202027.pdf";
const URL_PERGUNTAS = "https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/PerguntaoMEI.pdf";
const URL_PGMEI = "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/setembro/cartao-de-credito-e-uma-nova-opcao-de-pagamento-do-das-para-o-mei/manual_pgmei_2018.pdf";
const URL_CGSN200 = "https://www.in.gov.br/web/dou/-/resolucao-cgsn-n-200-de-28-de-dezembro-de-2026-753087811";
const URL_MARCO = "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/simples-nacional-mudancas-na-tributacao-decorrentes-da-reforma-tributaria-ficam-para-marco-de-2027";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const URL_SEBRAE = "https://agenciasebrae.com.br/economia-e-politica/contribuicao-previdenciaria-do-mei-sera-de-r-8715-em-2027/";
const G = (nome: string, url: string) => ({ nome, url, consultadoEm: N, status: "lido" as const });
const LC238 = (art: string) => F(`LC 238/2026, ${art}`, URL_LC238);
const LC123 = (art: string) => F(`LC 123/2006, ${art}`, URL_LC123);
const LC214 = (art: string) => F(`LC 214/2025, ${art}`, URL_LC214);
const PERDAO = F("Receita Federal, notícia \"Perdão das dívidas do MEI será automático: não é preciso fazer pedido\" (16/11/2026)", URL_PERDAO);
const CGSN196 = F("Receita Federal, notícia sobre a Resolução CGSN 196 (24/11/2026)", URL_CGSN196);
const PRAZOS = F("Receita Federal, notícia \"Simples Nacional 2027: entenda os novos prazos\" (29/09/2026)", URL_PRAZOS);
const VOLTA = F("Portal do Simples Nacional, notícia \"Orientação para os MEI desenquadrados por excesso de receita bruta em 2026 de até R$ 110 mil\" (18/12/2026)", URL_VOLTA);
const ROTEIRO = F("Comitê Gestor do Simples Nacional, Roteiro da Opção pelo Simples Nacional para o ano de 2027 (versão de 07/10/2026)", URL_ROTEIRO);
const PERGUNTAS = F("Comitê Gestor do Simples Nacional, Perguntas e Respostas MEI e Simei (29/04/2025)", URL_PERGUNTAS);
const PGMEI = F("Receita Federal, Manual do PGMEI (versão de março de 2024)", URL_PGMEI);
const PORTAL = { nome: "Portal do Simples Nacional", url: "https://www8.receita.fazenda.gov.br/SimplesNacional/" };

export const guia: GuiaSite = {
  slug: "mei-e-simples-nacional-2027-o-que-muda",
  ordem: 67,
  categoria: "trabalho-e-renda",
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
        {
          titulo: "R$ 110 mil por ano em 2027",
          texto: "Em 2027, o limite de faturamento do MEI é de R$ 110.000,00 no ano.",
          prazo: "1º/01/2027",
          tipoPrazo: "legal",
          fonte: LC238("art. 2º"),
        },
        {
          titulo: "Até 31/12/2026, vale a regra antiga",
          texto: "Em 2026, o limite do MEI é de R$ 81.000,00 no ano, e ele pode ter 1 empregado.",
          tipoPrazo: "legal",
          fonte: LC123("art. 18-A, § 1º, e art. 18-C, na regra de 2026"),
        },
        {
          titulo: "Quem abre o MEI em 2027: R$ 9.166,67 por mês",
          texto: "Pra quem abre o MEI em 2027, o limite do primeiro ano é de R$ 9.166,67 vezes o número de meses entre a abertura e dezembro. Mês começado conta como mês inteiro.",
          tipoPrazo: "legal",
          fonte: LC238("art. 2º, parágrafo único"),
        },
        {
          titulo: "A lei amarra o aumento ao Orçamento",
          texto: "A mesma lei diz que o aumento do limite depende de a perda de arrecadação constar no Orçamento federal de 2027 a 2029.",
          tipoPrazo: "legal",
          fonte: LC238("art. 3º"),
        },
        {
          titulo: "O Orçamento de 2027 passou no Congresso",
          texto: "O Congresso aprovou o projeto do Orçamento de 2027 em 17/12/2026, e ele foi pra sanção do presidente em 22/12/2026. Não achamos a lei publicada até 31/12/2026.",
          tipoPrazo: "sem_prazo",
          fonte: G("Congresso Nacional, página do Orçamento da União de 2027 (PLN 24/2026)", "https://www.congressonacional.leg.br/web/orcamento/acompanhe/orcamento-anual/-/loa/2027"),
        },
        {
          titulo: "A Receita já usa os R$ 110 mil em janeiro",
          texto: "Em 18/12/2026, o Portal do Simples Nacional publicou que a Receita Federal adaptou os sistemas pra volta ao MEI de quem passou do teto em 2026. A conta usa o limite de R$ 110 mil, com base na lei de outubro, e vale a partir de janeiro de 2027. Os detalhes estão mais abaixo, na parte de voltar ao MEI.",
          tipoPrazo: "regulamento",
          fonte: VOLTA,
        },
        {
          titulo: "Em 2028, R$ 140 mil",
          texto: "A partir de 1º de janeiro de 2028, o limite passa a ser de R$ 140.000,00 por ano. Pra quem abrir o MEI a partir de 2028, são R$ 11.666,67 por mês de atividade no primeiro ano.",
          prazo: "1º/01/2028",
          tipoPrazo: "legal",
          fonte: LC238("arts. 1º e 10"),
        },
        {
          titulo: "MEI caminhoneiro: limite próprio, que não mudou",
          texto: "O MEI transportador autônomo de cargas segue uma regra separada: limite de R$ 251.600,00 por ano, em 2026 e em 2027, e INSS de 12% do salário mínimo. A Lei Complementar 238/2026 não mexeu nesse artigo.",
          tipoPrazo: "legal",
          fonte: LC123("art. 18-F, I e III (a LC 238/2026 não altera o artigo)"),
        },
        {
          titulo: "Até 2 empregados a partir de janeiro",
          texto: "A partir de 1º de janeiro de 2027, o MEI pode ter até 2 empregados, cada um ganhando 1 salário mínimo ou o piso da categoria. Se um empregado se afasta pelos motivos da lei, o MEI pode contratar outro no lugar enquanto durar o afastamento.",
          prazo: "1º/01/2027",
          tipoPrazo: "legal",
          fonte: LC238("art. 1º, que muda o art. 18-C da LC 123/2006"),
        },
      ],
    },
    {
      id: "volta",
      curto: "Voltar ao MEI",
      resumo: "Quem volta sozinho e quem pede em janeiro",
      titulo: "Pedido de MEI em janeiro e volta de quem passou do teto",
      intro: "O pedido pra ser MEI, chamado opção pelo Simei, continua sendo feito em janeiro. Em 2027, também é em janeiro que volta ao MEI quem comunicou em 2026 que passou de R$ 81 mil, se faturou até R$ 110 mil.",
      passos: [
        {
          titulo: "Opção pelo Simei: até 29/01/2027",
          texto: "Quem já tem empresa e quer ser MEI em 2027 faz a opção pelo Simei em janeiro, até 29/01/2027, o último dia útil do mês. Todo MEI faz parte do Simples Nacional: quem ainda não é do Simples pede só o Simei, e o sistema cria o pedido do Simples junto.",
          prazo: "até 29/01/2027",
          tipoPrazo: "regulamento",
          fonte: ROTEIRO,
          onde: PORTAL,
        },
        {
          titulo: "Passou até 20% do teto em 2026: volta sem pedido",
          texto: "Quem comunicou que faturou em 2026 até 20% acima do limite, entre R$ 81 mil e R$ 97.200,00, volta a ser MEI a partir de 1º de janeiro de 2027, sem precisar pedir. Quem faz essa volta é a Receita Federal, e a Receita chama isso de reenquadramento.",
          prazo: "1º/01/2027",
          tipoPrazo: "regulamento",
          fonte: VOLTA,
        },
        {
          titulo: "Passou mais de 20%, mas ficou em até R$ 110 mil: pedido de 4 a 29 de janeiro",
          texto: "Quem passou mais de 20% do limite de 2026, entre R$ 97.200,01 e R$ 110 mil, pode pedir a volta de 4 a 29 de janeiro de 2027, no Portal do Simples Nacional, na opção pelo Simei. Quem abriu a empresa em 2026 segue a mesma conta, proporcional aos meses de atividade.",
          prazo: "4 a 29/01/2027",
          tipoPrazo: "regulamento",
          fonte: VOLTA,
          onde: PORTAL,
        },
        {
          titulo: "Só pra quem avisou a Receita",
          texto: "A volta vale só pra quem foi tirado do MEI (desenquadrado, no termo oficial) porque comunicou o excesso de faturamento, como manda a regra. Quem foi tirado do MEI de ofício, por outro motivo, fica de fora. A situação de cada CNPJ aparece na Consulta Optantes do Portal do Simples Nacional.",
          tipoPrazo: "regulamento",
          fonte: VOLTA,
          onde: PORTAL,
        },
        {
          titulo: "Declaração anual de 2026: até 31/05/2027",
          texto: "A declaração anual do MEI, a DASN-Simei, é entregue até o último dia de maio, com o faturamento do ano anterior. A de 2026 vai até 31/05/2027.",
          prazo: "até 31/05/2027",
          tipoPrazo: "regulamento",
          fonte: PERGUNTAS,
        },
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
        {
          titulo: "A parte do INSS segue o salário mínimo",
          texto: "A contribuição do MEI ao INSS é de 5% sobre o limite mínimo do salário de contribuição, que a lei liga ao salário mínimo.",
          tipoPrazo: "legal",
          fonte: F("Lei 8.212/1991, arts. 21, § 2º, II, \"a\", e 28, § 3º", URL_8212),
        },
        {
          titulo: "Salário mínimo de 2027: R$ 1.743,00",
          texto: "O decreto de 23/12/2026 fixou o salário mínimo em R$ 1.743,00 por mês a partir de 1º de janeiro de 2027.",
          prazo: "1º/01/2027",
          tipoPrazo: "regulamento",
          fonte: G("Decreto 13.219/2026, art. 1º", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13219.htm"),
        },
        {
          titulo: "Valor do DAS de 2027: o que o Sebrae publicou",
          texto: "Até 31/12/2026, não achamos os valores publicados pela Receita; os de 2026 saíram em 2 de janeiro. O Sebrae publicou os da guia de janeiro, que vence em fevereiro, com R$ 87,15 de INSS, ou R$ 209,16 no caso do MEI caminhoneiro. A guia que vence em 20 de janeiro é a de dezembro, ainda com o salário mínimo de 2026.",
          tabela: {
            colunas: ["Atividade", "Guia de janeiro de 2027"],
            linhas: [
              ["Comércio e indústria", "R$ 88,15"],
              ["Serviços", "R$ 92,15"],
              ["Comércio e serviços", "R$ 93,15"],
              ["MEI caminhoneiro", "De R$ 209,16 a R$ 215,16"],
            ],
          },
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Agência Sebrae de Notícias, 24/12/2026 (o Sebrae não é a Receita)", url: URL_SEBRAE, consultadoEm: N, status: "orientacao" as const },
          onde: PORTAL,
        },
        {
          titulo: "CBS e IBS no DAS: os valores da lei",
          texto: "A lei da reforma põe no DAS do MEI valores fixos de ICMS, ISS, CBS e IBS, numa tabela anexa à Lei do Simples. Eles são os mesmos em 2027 e 2028, mudam a cada ano de 2029 a 2032 e, a partir de 2033, ficam só a CBS e o IBS. A lei marca o começo em 1º de janeiro de 2027, mas a cobrança da CBS e do IBS foi adiada, como mostra o passo seguinte. Em 2027 e 2028, são estes:",
          tabela: {
            colunas: ["Parte do DAS", "2027 e 2028"],
            linhas: [
              ["ICMS", "R$ 1,00"],
              ["ISS", "R$ 5,00"],
              ["CBS", "R$ 0,994"],
              ["IBS", "R$ 0,006"],
            ],
          },
          tipoPrazo: "legal",
          fonte: LC214("arts. 517, 520, 542 e 544, e Anexo XXIII (Anexo VII da LC 123/2006)"),
        },
        {
          titulo: "Em janeiro e fevereiro, o DAS segue sem CBS e IBS",
          texto: "O Comitê Gestor do Simples Nacional suspendeu a CBS e o IBS no Simples, com a tabela do MEI, de 1º de janeiro a 28 de fevereiro de 2027. Nesses dois meses, não há CBS nem IBS no DAS. A resolução cumpre o acordo homologado no STF em 21/12/2026, que marca a cobrança pra 1º de março e ainda depende de confirmação do Plenário.",
          prazo: "1º/03/2027",
          tipoPrazo: "regulamento",
          fonte: G("Resolução CGSN 200/2026, art. 1º, § 1º, I e III, no Diário Oficial de 29/12/2026", URL_CGSN200),
        },
        {
          titulo: "Vence todo dia 20, mesmo sem faturamento",
          texto: "O DAS de cada mês é pago até o dia 20 do mês seguinte. Se não houver expediente bancário no dia 20, vale o dia útil seguinte. O MEI paga o DAS todo mês, mesmo sem faturar ou parado. A guia sai no PGMEI, no Portal do Simples Nacional, e no App MEI.",
          prazo: "dia 20",
          tipoPrazo: "regulamento",
          fonte: PGMEI,
          onde: PORTAL,
        },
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
        {
          titulo: "O que a lei perdoa",
          texto: "A lei perdoa as dívidas do MEI com a União, até 13/10/2026, da contribuição ao INSS que vem no DAS, com juros e multas, mesmo parceladas ou em cobrança. O que já foi pago não é devolvido.",
          tipoPrazo: "legal",
          fonte: LC238("art. 5º, caput e §§ 1º e 3º"),
        },
        {
          titulo: "Automático a partir de 1º de janeiro",
          texto: "A Receita diz que o perdão é automático, sem pedido, e passa a valer em 1º de janeiro de 2027. Até 31/12/2026, as dívidas e os parcelamentos continuam valendo.",
          prazo: "1º/01/2027",
          tipoPrazo: "regulamento",
          fonte: PERDAO,
        },
        {
          titulo: "Só a parte do INSS",
          texto: "Segundo a Receita, o perdão alcança a parte do INSS do DAS que venceu até 13/10/2026, em regra os meses até agosto de 2026. O ICMS e o ISS do mesmo DAS não são perdoados e continuam devidos ao estado e ao município.",
          tipoPrazo: "regulamento",
          fonte: PERDAO,
        },
        {
          titulo: "Parcelamentos: encerrados ou recalculados",
          texto: "Parcelamento só com essas dívidas é encerrado automaticamente. Parcelamento que tem também outras dívidas, como ICMS e ISS, é recalculado pela Receita, sem pedido.",
          tipoPrazo: "regulamento",
          fonte: PERDAO,
        },
        {
          titulo: "A condição da lei: INSS em dia por 6 meses",
          texto: "Em troca do perdão, a lei pede a contribuição ao INSS em dia nos 6 meses seguintes à entrada em vigor dela. Quem não pagar perde o perdão.",
          tipoPrazo: "legal",
          fonte: LC238("art. 5º, § 4º"),
        },
        {
          titulo: "Segundo a Receita: DAS de janeiro a junho de 2027 em dia",
          texto: "A Receita diz que quem continuar MEI precisa pagar em dia o DAS de janeiro a junho de 2027. Se não pagar, o perdão é cancelado e as dívidas voltam a ser cobradas. Quem já fechou o MEI ou deixou de ser MEI não precisa cumprir essa condição.",
          tipoPrazo: "regulamento",
          fonte: PERDAO,
        },
        {
          titulo: "Dívida discutida na Justiça",
          texto: "Quem discute essas dívidas na Justiça precisa desistir da ação e pedir o cancelamento da dívida, levando a prova da desistência.",
          tipoPrazo: "legal",
          fonte: LC238("art. 6º"),
        },
        {
          titulo: "A declaração anual continua e o INSS analisa o tempo",
          texto: "A DASN-Simei continua obrigatória, inclusive a de anos anteriores. A Receita manda ao INSS a lista das dívidas perdoadas, e o INSS é que analisa se esses meses contam como tempo de contribuição. A situação aparece no e-CAC; dívida inscrita em dívida ativa é com a PGFN, no Portal Regularize.",
          tipoPrazo: "regulamento",
          fonte: PERDAO,
        },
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
        {
          titulo: "CBS e IBS dentro do DAS",
          texto: "Pela lei da reforma, a CBS e o IBS passam a fazer parte dos tributos pagos no Simples em 2027. Se a empresa não escolher o regime regular, eles são calculados e pagos dentro do DAS, como os outros tributos do Simples.",
          tipoPrazo: "legal",
          fonte: LC214("art. 517, que dá nova redação ao art. 13, IX, X e § 9º, da LC 123/2006 (redação da LC 227/2026), e art. 544, III"),
        },
        {
          titulo: "Janeiro e fevereiro seguem as tabelas de 2026",
          texto: "Segundo a Receita, as empresas do Simples calculam e pagam janeiro e fevereiro de 2027 pelas tabelas de 2026. Entre o que fica pra março estão a CBS, o IBS, o crédito desses tributos e a regra que amplia o que conta como receita bruta (o faturamento). Não foram adiados o fim do regime de caixa (calcular o imposto só sobre o que já foi recebido), a opção pelo Simples feita em 2026 e o limite de R$ 3,6 milhões pra pagar ICMS e ISS no Simples. Quem escolheu em 2026 pagar a CBS e o IBS fora do DAS, no regime regular, não precisa escolher de novo: vale a partir de 1º de março.",
          prazo: "1º/03/2027",
          tipoPrazo: "regulamento",
          fonte: G("Receita Federal, notícia de 30/12/2026 sobre a Resolução CGSN 200/2026", URL_MARCO),
        },
        {
          titulo: "Regime regular da CBS e do IBS: escolha em março e setembro",
          texto: "A empresa do Simples pode pagar a CBS e o IBS fora do DAS, pelo regime regular. A escolha vale por semestre e é feita em março, pro semestre que começa em julho, ou em setembro, pro semestre que começa em janeiro.",
          prazo: "março e setembro",
          tipoPrazo: "legal",
          fonte: LC214("art. 517, que dá nova redação ao art. 13, §§ 9º e 10, da LC 123/2006 (redação da LC 227/2026), e art. 544, III"),
          onde: PORTAL,
        },
        {
          titulo: "A escolha não precisa ser renovada",
          texto: "Segundo o Comitê Gestor, quem escolheu o regime regular continua nele até desistir. A desistência também é feita em março ou setembro.",
          tipoPrazo: "regulamento",
          fonte: ROTEIRO,
        },
        {
          titulo: "Quem compra da empresa do Simples aproveita crédito",
          texto: "A empresa que não é do Simples e compra de uma empresa do Simples tem crédito de CBS e IBS igual ao valor cobrado no DAS.",
          tipoPrazo: "legal",
          fonte: LC214("art. 517, que dá nova redação ao art. 23, § 1º-A, da LC 123/2006 (redação da LC 227/2026), e art. 544, III"),
        },
        {
          titulo: "Teto do Simples: R$ 4,8 milhões por ano",
          texto: "O limite de faturamento da empresa do Simples Nacional continua em R$ 4.800.000,00 por ano, em 2026 e em 2027.",
          tipoPrazo: "legal",
          fonte: LC123("art. 3º, II"),
        },
        {
          titulo: "Acima de R$ 3,6 milhões, ICMS, ISS e IBS fora do Simples",
          texto: "Acima de R$ 3.600.000,00 de faturamento no ano, o ICMS, o ISS e, a partir de março de 2027, o IBS deixam de ser pagos no Simples. A mudança segue as regras de quando a empresa passa do teto do Simples, e o Comitê Gestor regula como ela é feita.",
          tipoPrazo: "legal",
          fonte: LC214("art. 517, que dá nova redação aos arts. 13-A e 31, § 3º, da LC 123/2006, e art. 544, III, com a data de março da Resolução CGSN 200/2026, art. 1º"),
        },
        {
          titulo: "Entrar no Simples: agora é em setembro",
          texto: "A empresa que já existe passa a pedir a entrada no Simples Nacional em setembro, até o último dia útil, e o pedido vale a partir de janeiro do ano seguinte. Pra entrar em 2028, o pedido é em setembro de 2027. A lei deixa de fora dessa regra a empresa que está começando.",
          prazo: "setembro",
          tipoPrazo: "legal",
          fonte: LC214("art. 517, que dá nova redação ao art. 16, § 2º, da LC 123/2006, que ressalva o § 3º, e art. 544, III"),
        },
        {
          titulo: "Os prazos de 2027 já passaram",
          texto: "Pra 2027, o pedido de entrada no Simples foi de 01/09 a 15/10/2026, e a escolha do regime regular da CBS e do IBS, de 01/09 a 30/10/2026. Os dois pedidos podiam ser cancelados até 20/12/2026.",
          tipoPrazo: "regulamento",
          fonte: PRAZOS,
        },
        {
          titulo: "Regime de caixa: o que não foi recebido em 2026 entra em dezembro",
          texto: "A empresa que usou o regime de caixa em 2026 põe na apuração de dezembro de 2026 os valores ainda não recebidos até 31/12/2026, de vendas e serviços feitos até essa data. Quando receber depois, não paga de novo. Em regra, a receita conta na emissão do documento fiscal, como a nota.",
          tipoPrazo: "regulamento",
          fonte: CGSN196,
        },
        {
          titulo: "Defis de 2026: até 31/03/2027",
          texto: "A Defis de 2026, a declaração anual das empresas do Simples, vai até 31/03/2027 e é entregue no PGDAS-D 2018.",
          prazo: "até 31/03/2027",
          tipoPrazo: "regulamento",
          fonte: CGSN196,
          onde: PORTAL,
        },
      ],
    },
    {
      id: "sem-cnpj",
      curto: "Sem CNPJ",
      nome: "Quem não tem CNPJ",
      resumo: "Nanoempreendedor não paga CBS nem IBS",
      titulo: "Quem trabalha por conta própria sem CNPJ",
      passos: [
        {
          titulo: "Nanoempreendedor não paga CBS nem IBS",
          texto: "A lei da reforma chama de nanoempreendedor a pessoa física que não é MEI e fatura menos da metade do limite do MEI. Vale pra quem cumpre as mesmas regras de atividade e de impedimento que a lei põe pro MEI. O nanoempreendedor não paga CBS nem IBS, mas pode escolher pagar pelo regime regular. Pro motorista de transporte privado individual de passageiros e pro entregador, com ou sem aplicativo, conta como faturamento só 25% do valor bruto recebido no mês.",
          tipoPrazo: "legal",
          fonte: LC214("art. 26, IV, § 1º, II, e § 10 (redação da LC 227/2026)"),
        },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os comprovantes do DAS e as declarações do MEI, e avisa o que vence.",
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
