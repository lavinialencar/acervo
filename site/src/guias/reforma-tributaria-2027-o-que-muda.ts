// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, passos inline. Os fatos seguem
// docs/pesquisa/guia-reforma-tributaria-2027.md (consulta de 21/12/2026): ADCT, arts. 125 a 129, e Constituição,
// arts. 153, 156-A e 195 (cópia do Planalto de 20/10/2026); EC 143/2026 (redação nova do art. 126 e art. 126-A do
// ADCT, Planalto); LC 214/2025, arts. 1º, 4º, 6º, 113, 116, 118, 123, 125, 128, 133, 146 e 147 (compilado do Planalto);
// Lei 15.588/2026, art. 40 (Planalto); Ato Conjunto RFB/CGIBS 29/2026 e Resolução do Senado 61/2026 (31/12/2026);
// cartilha da Receita "CBS: o que muda no seu dia a dia a partir de janeiro" (atualizada em 16/12/2026); notícia
// da AGU de 21/12/2026 sobre o acordo homologado no STF; Comunicado Conjunto da Receita e do Comitê Gestor do IBS de
// 24/12/2026, com o que vale em janeiro e fevereiro (lido em 31/12/2026); notícia do Migalhas de 21/12/2026 sobre o pedido de
// destaque (consulta de 22/12/2026). A página do STF não abriu (403). Nenhum valor é calculado pelo Acervo.
import type { GuiaSite } from "../data/tipos";
import { guiaReformaTributaria as app } from "../../../app/src/data/guias/reformaTributaria";

const N = "2026-12-31"; // o ato com as alíquotas de 2027 e nova busca pelo julgamento no STF


export const guia: GuiaSite = {
  slug: "reforma-tributaria-2027-o-que-muda",
  ordem: 68,
  categoria: "consumo",
  app,
  pergunta: "Reforma tributária em 2027: o que muda pra quem compra e trabalha",
  tituloSeo: "Reforma tributária 2027: o que muda pra quem compra",
  descricao: "Acordo no STF adiou a cobrança pra 1º de março de 2027. A CBS substitui PIS e Cofins, e o IPI vai a zero em quase tudo. Veja cesta básica, cashback e Pix.",
  resumo: "A CBS, contribuição federal nova sobre o consumo, entra no lugar do PIS e da Cofins, e o IPI, imposto sobre produtos industrializados, vai a zero na maioria dos produtos. A Constituição marca o começo pra 2027. Em 21/12/2026, um ministro do STF homologou um acordo que leva a cobrança pra 1º de março de 2027; a decisão vale desde já, e a confirmação pelo Plenário do STF ficou pro julgamento presencial, sem data que a gente tenha achado até 31/12/2026. Até 28 de fevereiro, seguem o PIS, a Cofins e o IPI. O valor do tributo vai na nota sempre que possível, a cesta básica fica sem CBS, e a família de baixa renda do Cadastro Único recebe parte de volta, das compras feitas a partir de março.",
  publicadoEm: "2026-12-22",
  conferidoEm: N,
  desenho: "recibo",
  tema: "imposto",
  secoes: [
    {
      id: "quando",
      curto: "Quando começa",
      resumo: "A data e o acordo no STF",
      titulo: "Quando a reforma começa a valer",
      intro: "A Constituição e a lei marcam as datas de 2027, e um acordo homologado no STF em 21/12/2026 mudou o começo da cobrança. Os passos mostram as datas na ordem.",
      passos: [
        { de: "A Constituição: CBS a partir de 2027" },
        { de: "IPI fica nos produtos do Imposto Seletivo até ele começar" },
        { de: "Imposto Seletivo: regras a partir de 2 de fevereiro na lei" },
        { de: "Adiada: o acordo no STF marca 1º de março de 2027" },
        { de: "Em janeiro e fevereiro, CBS na nota é teste", prazo: "1º/03/2027" },
        { de: "A confirmação do acordo foi pro Plenário presencial" },
      ],
    },
    {
      id: "compra",
      curto: "Na compra",
      nome: "O que muda na compra",
      resumo: "CBS, IBS e o tributo na nota",
      titulo: "O que muda na compra",
      intro: "Entram a CBS, federal, e o IBS, de estados e municípios, este ainda com alíquota baixa. O preço continua sendo definido por quem vende.",
      passos: [
        { de: "CBS de 10,4% em 2027" },
        { de: "Preço continua definido por quem vende" },
        { de: "IBS de 0,1% em 2027 e 2028" },
        { de: "O valor do tributo na nota" },
        { de: "Imposto Seletivo: o que paga" },
      ],
    },
    {
      id: "zero",
      curto: "Zero ou desconto",
      nome: "Cesta básica e remédios",
      resumo: "O que paga zero ou menos",
      titulo: "O que paga zero ou menos",
      intro: "A lei zera ou reduz a CBS e o IBS de alguns produtos e serviços. A redução vale sobre o tributo, não sobre o preço.",
      passos: [
        { de: "Cesta Básica Nacional: alíquota zero" },
        { de: "Saúde, educação e remédios: 60% a menos" },
        { de: "Alguns remédios e os absorventes: alíquota zero" },
      ],
    },
    {
      id: "devolucao",
      curto: "Devolução",
      nome: "Cashback",
      resumo: "Quem recebe e como chega",
      titulo: "Devolução da CBS pra família de baixa renda",
      intro: "É o que se chama de cashback: parte da CBS paga nas compras volta pra família de baixa renda inscrita no Cadastro Único.",
      passos: [
        { de: "Quem recebe" },
        { de: "Quanto volta" },
        { de: "Vale pras compras a partir de março de 2027", prazo: "março de 2027" },
        { de: "Como chega: desconto na conta ou depósito" },
        { de: "Prazo do depósito" },
        { de: "Cashback não tem cadastro próprio nem taxa" },
      ],
    },
    {
      id: "trabalho",
      curto: "Salário e Pix",
      resumo: "O que fica de fora",
      titulo: "Salário, Pix e quem trabalha",
      intro: "A CBS é cobrada na venda de bens e serviços. O salário do empregado e a transferência de dinheiro ficam de fora.",
      passos: [
        { de: "Salário não paga CBS" },
        { de: "Transferência por Pix não paga CBS" },
      ],
    },
    {
      id: "calendario",
      curto: "Até 2033",
      nome: "A transição",
      resumo: "Ano a ano, até 2033",
      titulo: "A transição até 2033",
      intro: "A troca dos tributos é aos poucos. A tabela segue o que a Constituição marca para cada ano.",
      passos: [
        { de: "Os anos da transição" },
      ],
    },
  ],
  checklist: {
    titulo: "O que conferir no seu caso",
    itens: [
      "Se a família está no Cadastro Único com renda de até meio salário mínimo por pessoa",
      "Se o CPF do responsável pela família está regular",
      "A nota fiscal das compras, com o CPF de alguém da família",
      "A conta de luz, água ou telefone, onde aparece o desconto da devolução",
    ],
  },
  cuidados: [
    { titulo: "MEI e Simples Nacional", texto: "Este guia não cobre as regras do MEI, do Simples Nacional e do nanoempreendedor. Elas estão no guia do [MEI e do Simples Nacional em 2027](/guias/mei-e-simples-nacional-2027-o-que-muda)." },
    { titulo: "Mensagem falsa sobre o cashback", texto: "A Receita alerta que criminosos mandam mensagens falsas sobre a devolução. Se você pagou alguma coisa por Pix por causa de uma dessas mensagens, o guia do [golpe do Pix](/guias/golpe-do-pix-o-que-fazer) mostra o que fazer. A inscrição que vale pra devolução é a do Cadastro Único, e o [guia do Cadastro Único](/guias/cadastro-unico-como-fazer) mostra onde fazer." },
  ],
  faq: [
    { p: "O que muda com a reforma tributária em 2027?", r: "Com o acordo homologado por um ministro do STF, que vale enquanto o Plenário não julga a confirmação, a cobrança começa em 1º de março de 2027. A CBS entra no lugar do PIS e da Cofins, o IPI vai a zero na maioria dos produtos, o IBS fica em 0,1% e o Imposto Seletivo passa a ser cobrado de produtos como carro, cigarro e bebida alcoólica. O valor do tributo vai na nota sempre que possível." },
    { p: "Tudo vai ficar 10,5% mais caro em 2027?", r: "Os 10,5% não são um aumento de preço: são a alíquota de referência da CBS, fixada pelo Senado. A que se aplica em 2027 é de 10,4%, com cobrança a partir de 1º de março, e o IBS soma mais 0,1%. A CBS entra no lugar do PIS e da Cofins, o IPI vai a zero, com exceções, e muitos produtos e serviços pagam menos ou nada. O preço continua definido por quem vende, e o efeito muda de produto pra produto." },
  ],
  ajuda: "Pra dúvida sobre a devolução, procure os canais da Receita Federal; pra inscrição, o guia do Cadastro Único mostra onde ir. Este guia organiza o que a Constituição, a Lei Complementar 214/2025 e a Receita dizem. Ele não substitui esse atendimento.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, seus documentos. O app avisa o que vence.",
  naoVerificado: [
    "A data em que o Plenário presencial do STF julga a confirmação do acordo de 1º de março de 2027: até 31/12/2026, não achamos data marcada. A página do STF não abriu pra nós; a homologação está na notícia da AGU, e o pedido de destaque, na do Migalhas.",
    "O texto do acordo homologado no STF: não lemos; o que ele muda vem da notícia da AGU e do Comunicado Conjunto da Receita e do Comitê Gestor do IBS.",
    "Os artigos da Lei Complementar 214/2025 depois do art. 255 (Imposto Seletivo, regras de 2026 e 2027, vigência) não abriram inteiros na página do Planalto; nesses pontos seguimos a cartilha da Receita, que cita os artigos.",
    "A lista inteira da Cesta Básica Nacional (Anexo I) e as listas de remédios com alíquota zero: não lemos item por item.",
    "As alíquotas do Imposto Seletivo em 2027, nos anexos da Lei 15.588/2026: não lemos item por item.",
    "O limite de R$ 37 por conta no desconto da fatura, que a cartilha da Receita cita pelas regras provisórias (Decreto 12.955/2026, arts. 494 e 495, e comunicado da Receita de 14/12/2026): não lemos essas normas.",
    "Os prazos de pagamento da CBS pelas empresas: não lemos o ato da Receita e do Comitê Gestor do IBS.",
  ],
  relacionados: ["cadastro-unico-como-fazer", "bolsa-familia-quem-tem-direito", "imposto-de-renda-quem-precisa-declarar", "mei-e-simples-nacional-2027-o-que-muda", "golpe-do-pix-o-que-fazer", "compra-arrependimento-e-produto-com-defeito"],
};
