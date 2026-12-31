// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/financiamentoConsorcioImovel.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-financiamento-consorcio-imovel.md (lidos
// na fonte oficial em 29/11/2026: Leis 9.514/1997, 6.015/1973, 8.036/1990, 8.078/1990 e 11.795/2008,
// Código Civil e Constituição no Planalto; Resolução BCB 285/2023 no Banco Central; Portal do FGTS;
// perguntas frequentes do Minha Casa, Minha Vida no Ministério das Cidades).
// Só documentos e prazos. Não opina sobre financiamento ou consórcio e não calcula parcela,
// juros, ITBI nem restituição. A lista de documentos da Caixa não abriu e ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaFinanciamentoConsorcioImovel as app } from "../../../app/src/data/guias/financiamentoConsorcioImovel";

const URL_MORADIA = "https://www.fgts.gov.br/Paginas/trabalhador/fgts-na-moradia.aspx";
const CARTORIO = { nome: "Cartório de Registro de Imóveis da cidade onde fica o imóvel" };

export const guia: GuiaSite = {
  slug: "financiamento-e-consorcio-de-imovel",
  ordem: 30,
  categoria: "casa",
  app,
  pergunta: "Documentos para financiamento de imóvel e como funciona o consórcio",
  tituloSeo: "Financiamento e consórcio de imóvel: documentos e prazos",
  descricao: "O contrato do banco vale como escritura, mas só o registro no cartório faz a compra valer. O FGTS, a parcela atrasada e o consórcio, com os prazos.",
  resumo: "O contrato do banco vale como escritura, mas a compra só passa a valer com o registro no cartório de imóveis. Aqui estão os prazos desse caminho, o uso do FGTS, o que acontece se a parcela atrasar e como funcionam a contemplação e a desistência no consórcio.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "casa",
  tema: "moradia",
  linha: {
    titulo: "Se a parcela atrasar: a ordem dos prazos, a partir da intimação do cartório",
    resumo: "Se a parcela atrasar",
    rotuloData: "Quando o cartório te intimou?",
    nota: "Só o primeiro prazo conta da intimação. Os outros contam de outras datas, por isso aparecem sem dia calculado. Nada sai do seu aparelho.",
    marcos: [
      { quando: "antes", titulo: "Carência do contrato, ou 15 dias se ele não fixar", tipoPrazo: "legal", ancora: "atraso" },
      { quando: "15 dias", dias: 15, titulo: "Último dia pra pagar no cartório e manter o contrato", tipoPrazo: "legal", ancora: "atraso" },
      { quando: "mais 30 dias", titulo: "Imóvel residencial: ainda dá pra pagar até a consolidação", tipoPrazo: "legal", ancora: "atraso" },
      { quando: "60 dias", titulo: "Primeiro leilão, contado do registro da consolidação", tipoPrazo: "legal", ancora: "atraso" },
      { quando: "15 dias", titulo: "Segundo leilão, se o primeiro não alcançar o valor", tipoPrazo: "legal", ancora: "atraso" },
      { quando: "5 dias", titulo: "O banco devolve o que sobrar da venda", tipoPrazo: "legal", ancora: "atraso" },
    ],
  },
  secoes: [
    {
      id: "registro",
      curto: "Contrato e registro",
      nome: "Assinei o contrato",
      resumo: "O registro em 10 dias",
      titulo: "Contrato, registro e ITBI",
      intro: "No financiamento com alienação fiduciária, a garantia do banco sobre o imóvel nasce com o registro do contrato no cartório de imóveis. Sem registro, a compra também não passa pro seu nome.",
      passos: [
        { de: "O contrato do banco vale como escritura" },
        { de: "Só vira dono depois do registro", onde: CARTORIO },
        { de: "O cartório tem 10 dias pra registrar", onde: CARTORIO, prazo: "10 dias do protocolo" },
        { de: "Exigência do cartório: 20 dias pra resolver", onde: CARTORIO, prazo: "20 dias" },
        { de: "O ITBI é da prefeitura" },
      ],
    },
    {
      id: "lista",
      curto: "Documentos",
      nome: "Banco e Minha Casa, Minha Vida",
      resumo: "O banco, quem pode financiar e a Faixa 1",
      titulo: "Documentos e Minha Casa, Minha Vida",
      intro: "Não existe uma lista única de documentos na lei. Cada banco tem a sua, e é ela que vale na análise de crédito. Tentamos ler a lista da Caixa em 29/11/2026 e o site não abriu pra leitura: confira no site, no app ou numa agência da Caixa.",
      passos: [
        { de: "A análise e o contrato são com o banco" },
        { de: "Quem pode financiar pelo Minha Casa, Minha Vida" },
        { de: "Faixa 1: inscrição e documentos na prefeitura", onde: { nome: "Prefeitura ou secretaria de habitação da sua cidade" } },
      ],
    },
    {
      id: "fgts",
      curto: "FGTS",
      nome: "Usar o FGTS",
      resumo: "3 anos de trabalho com FGTS",
      titulo: "Usar o FGTS",
      intro: "Todo uso do FGTS na moradia passa por um banco ou por uma administradora de consórcio.",
      passos: [
        { de: "FGTS na compra: 3 anos de trabalho com FGTS", onde: { nome: "Portal do FGTS, FGTS na Moradia Própria", url: URL_MORADIA } },
        { de: "Quando não dá pra usar" },
        { de: "FGTS nas parcelas ou pra quitar" },
      ],
    },
    {
      id: "quitar",
      curto: "Pagar antes",
      nome: "Pagar antes ou com atraso",
      resumo: "Antes, menos juros; atrasado, multa de até 2%",
      titulo: "Pagar antes e multa por atraso",
      passos: [
        { de: "Pagar antes reduz os juros" },
        { de: "Multa por atraso: no máximo 2%" },
      ],
    },
    {
      id: "atraso",
      curto: "Parcela atrasada",
      nome: "Atrasei a parcela",
      resumo: "15 dias pra pagar no cartório",
      titulo: "Se a parcela atrasar",
      intro: "No financiamento com alienação fiduciária, o atraso segue um caminho com prazos na lei, e o cartório de imóveis participa dele.",
      passos: [
        { de: "Carência: o prazo do contrato, ou 15 dias", prazo: "15 dias, se o contrato não fixar" },
        { de: "Intimação: 15 dias pra pagar no cartório", onde: CARTORIO, prazo: "15 dias da intimação" },
        { de: "Imóvel residencial: mais 30 dias", prazo: "30 dias depois dos 15" },
        { de: "Leilão em 60 dias e direito de preferência", prazo: "60 dias" },
        { de: "O que sobrar do leilão volta pra você em 5 dias", prazo: "5 dias" },
      ],
    },
    {
      id: "consorcio",
      curto: "Consórcio",
      resumo: "Contemplação e desistência",
      titulo: "Consórcio de imóvel: como funciona",
      intro: "O consórcio é um grupo com prazo e número de cotas definidos, organizado por uma administradora, em que os participantes juntam dinheiro pra comprar o bem. O Banco Central faz as regras e fiscaliza.",
      passos: [
        { de: "Contemplação: por sorteio ou por lance" },
        { de: "A carta de crédito e onde usar" },
        { de: "A garantia, em regra, é o próprio imóvel" },
        { de: "Desistiu ou parou de pagar: a exclusão" },
        { de: "Quem saiu recebe de volta na contemplação" },
        { de: "Fim do grupo: 60 dias pra avisar quem não usou o crédito", prazo: "60 dias" },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Contrato de financiamento assinado",
      "Matrícula do imóvel com o registro do contrato, do cartório de imóveis",
      "Protocolo do cartório e, se houver, a nota com as exigências",
      "Comprovante de pagamento do ITBI, da prefeitura",
      "Comprovante do uso do FGTS, se você usou",
      "Comprovante de pagamento de cada parcela",
      "Intimação do cartório, se houver atraso",
      "Contrato do consórcio e o aviso de contemplação",
      "Comprovante do pedido de saída do consórcio, se você desistiu",
    ],
  },
  cuidados: [
    { titulo: "Sem registro, o imóvel não é seu", texto: "Assinar o contrato não basta. Enquanto ele não é registrado no cartório de imóveis, o vendedor continua sendo tratado como dono." },
    { titulo: "A intimação tem prazo curto", texto: "São 15 dias pra pagar no cartório, contados da intimação. Pagando nesse prazo, o contrato continua. Anote a data." },
    { titulo: "Consórcio não tem os 30 dias a mais", texto: "A regra que dá mais 30 dias no financiamento do imóvel residencial não vale pro consórcio. A própria lei deixa as operações de consórcio de fora." },
    { titulo: "Grupo antigo segue a regra antiga", texto: "Grupo de consórcio formado antes de 1º de julho de 2024 continua com as regras do Banco Central que valiam antes, com algumas exceções." },
  ],
  faq: [
    { p: "Documentos necessários para financiamento de imóvel?", r: "Não há uma lista única na lei: cada banco pede a sua na análise de crédito. Depois de assinado, é o contrato que vai pro registro no cartório de imóveis da cidade do imóvel." },
    { p: "Documentos para financiamento imobiliário Caixa?", r: "A Caixa tem a sua própria lista. Tentamos ler a página e os arquivos da Caixa em 29/11/2026 e o site não abriu pra leitura. Confira no site, no app ou numa agência da Caixa." },
    { p: "Documentos para financiamento Minha Casa Minha Vida?", r: "Na linha financiada não há inscrição: os documentos são os do banco que faz a análise de crédito. Na Faixa 1, a subsidiada, a inscrição e a lista de documentos são da prefeitura ou do estado." },
    { p: "Consórcio de imóvel: como funciona?", r: "É um grupo com prazo e número de cotas definidos, organizado por uma administradora. O crédito sai na contemplação, por sorteio ou por lance, no valor do bem na data da assembleia. O Banco Central regula e fiscaliza." },
    { p: "Consórcio de imóvel contemplado: o que fazer com o crédito?", r: "Dá pra comprar imóvel pronto, na planta ou terreno, ou usar em construção ou reforma, como o contrato prever. Também dá pra quitar um financiamento seu, com a concordância da administradora. A garantia, em regra, é o imóvel comprado." },
    { p: "Desisti do consórcio: recebo o dinheiro de volta?", r: "Recebe o que pagou ao fundo comum, calculado pelo percentual amortizado do valor do bem, mais os rendimentos. A devolução depende de contemplação: quem saiu continua concorrendo." },
    { p: "Atrasei a parcela do financiamento: o que acontece?", r: "Depois da carência, o cartório de imóveis intima você a pagar em 15 dias. Pagando, o contrato continua. Sem pagamento, a propriedade passa pro banco e o imóvel vai a leilão. No imóvel residencial, há mais 30 dias em que ainda dá pra pagar." },
  ],
  ajuda: "Procure o banco ou a administradora pra pedir a lista de documentos, o saldo devedor e o valor pra quitar. Procure o Procon se o banco ou a administradora não responder, e a Defensoria Pública ou um advogado se você recebeu intimação do cartório, se o imóvel foi a leilão ou se a devolução do consórcio está sendo negada. Este guia organiza os prazos e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o contrato, a matrícula, os comprovantes das parcelas e o contrato do consórcio. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "A lista de documentos da Caixa pra financiamento e pro Minha Casa, Minha Vida: o site da Caixa não abriu pra leitura em 29/11/2026.",
    "Alíquota, base de cálculo e momento de pagar o ITBI: são de cada município.",
    "Custas e emolumentos do cartório: variam por estado.",
    "As regras antigas do Banco Central que ainda valem pros grupos de consórcio formados antes de 1º/7/2024.",
    "Se existe prazo de arrependimento na compra de cota de consórcio fora da loja.",
    "As regras do Conselho Curador do FGTS pro uso fora do Sistema Financeiro da Habitação e no consórcio.",
  ],
  relacionados: ["fgts-quando-posso-sacar", "aluguel-direitos-do-inquilino", "mudei-de-endereco", "nome-sujo-negativacao-e-prazo", "imposto-de-renda-quem-precisa-declarar"],
};
