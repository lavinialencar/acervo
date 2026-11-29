// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de financiamento nem de consórcio,
// então todo passo é inline. Os fatos vêm de docs/pesquisa/guia-financiamento-consorcio-imovel.md (lidos
// na fonte oficial em 29/11/2026: Leis 9.514/1997, 6.015/1973, 8.036/1990, 8.078/1990 e 11.795/2008,
// Código Civil e Constituição no Planalto; Resolução BCB 285/2023 no Banco Central; Portal do FGTS;
// perguntas frequentes do Minha Casa, Minha Vida no Ministério das Cidades).
// Só documentos e prazos. Não opina sobre financiamento ou consórcio e não calcula parcela,
// juros, ITBI nem restituição. A lista de documentos da Caixa não abriu e ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const L9514 = (art: string) => ({ nome: `Lei 9.514/1997, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l9514.htm", consultadoEm: D, status: "lido" as const });
const L6015 = (art: string) => ({ nome: `Lei 6.015/1973, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm", consultadoEm: D, status: "lido" as const });
const L8036 = (art: string) => ({ nome: `Lei 8.036/1990, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm", consultadoEm: D, status: "lido" as const });
const CDC = (art: string) => ({ nome: `Código de Defesa do Consumidor, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm", consultadoEm: D, status: "lido" as const });
const L11795 = (art: string) => ({ nome: `Lei 11.795/2008, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11795.htm", consultadoEm: D, status: "lido" as const });
const BCB = (art: string) => ({ nome: `Resolução BCB 285/2023, ${art}`, url: "https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20BCB&numero=285", consultadoEm: D, status: "lido" as const });
const MCMV = (p: string) => ({ nome: `Ministério das Cidades, perguntas frequentes do Minha Casa, Minha Vida, ${p}`, url: "https://www.gov.br/cidades/pt-br/composicao/ouvidoria/perguntas-frequentes/perguntas-frequentes", consultadoEm: D, status: "lido" as const });
const URL_MORADIA = "https://www.fgts.gov.br/Paginas/trabalhador/fgts-na-moradia.aspx";
const CARTORIO = { nome: "Cartório de Registro de Imóveis da cidade onde fica o imóvel" };

export const guia: GuiaSite = {
  slug: "financiamento-e-consorcio-de-imovel",
  ordem: 30,
  categoria: "casa",
  pergunta: "Documentos para financiamento de imóvel e como funciona o consórcio",
  tituloSeo: "Financiamento e consórcio de imóvel: documentos e prazos",
  descricao: "Contrato com força de escritura, registro no cartório em 10 dias, FGTS na compra, 15 dias pra pagar parcela atrasada e a contemplação no consórcio.",
  resumo: "O contrato do banco vale como escritura, mas a compra só passa a valer com o registro no cartório de imóveis. Aqui estão os prazos desse caminho, o uso do FGTS, o que acontece se a parcela atrasar e como funcionam a contemplação e a desistência no consórcio.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "casa",
  pressa: [
    { ancora: "registro", titulo: "Assinei o contrato", sub: "o registro em 10 dias" },
    { ancora: "atraso", titulo: "Atrasei a parcela", sub: "15 dias pra pagar no cartório" },
    { ancora: "consorcio", titulo: "Consórcio", sub: "contemplação e desistência" },
    { ancora: "documentos", titulo: "O que guardar", sub: "a lista pra marcar" },
  ],
  linha: {
    titulo: "Se a parcela atrasar: a ordem dos prazos, a partir da intimação do cartório",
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
      titulo: "Contrato, registro e ITBI",
      intro: "No financiamento com alienação fiduciária, a garantia do banco sobre o imóvel nasce com o registro do contrato no cartório de imóveis. Sem registro, a compra também não passa pro seu nome.",
      passos: [
        {
          titulo: "O contrato do banco vale como escritura",
          texto: "Nos contratos da lei da alienação fiduciária, inclusive os que transferem o imóvel, a lei permite usar escritura pública ou contrato particular com efeito de escritura pública.",
          tipoPrazo: "sem_prazo",
          fonte: L9514("art. 38"),
        },
        {
          titulo: "Só vira dono depois do registro",
          texto: "Pela lei, a propriedade só passa pro comprador com o registro no Registro de Imóveis. Enquanto o título não é registrado, o vendedor continua sendo tratado como dono. A garantia do banco também só existe depois do registro do contrato.",
          tipoPrazo: "sem_prazo",
          onde: CARTORIO,
          fonte: { ...L9514("art. 23"), nome: "Código Civil, art. 1.245, e Lei 9.514/1997, art. 23", url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm" },
        },
        {
          titulo: "O cartório tem 10 dias pra registrar",
          texto: "Depois que o título é protocolado, o cartório tem 10 dias pra registrar ou pra devolver com as exigências. Alguns casos têm 5 dias, como a escritura de compra e venda sem cláusulas especiais e o documento eletrônico enviado pelo Serp, quando não há exigência nem custa pendente. O registro é feito no cartório da cidade onde fica o imóvel.",
          prazo: "10 dias do protocolo",
          tipoPrazo: "legal",
          onde: CARTORIO,
          fonte: L6015("arts. 169 e 188"),
        },
        {
          titulo: "Exigência do cartório: 20 dias pra resolver",
          texto: "Se faltar algo, o cartório tem de dizer por escrito, de uma vez só e de forma clara, dentro daquele mesmo prazo. Se a exigência não for atendida em 20 dias do lançamento no protocolo, a prenotação, que é o lançamento no protocolo, perde o efeito.",
          prazo: "20 dias",
          tipoPrazo: "legal",
          onde: CARTORIO,
          fonte: L6015("arts. 198 e 205"),
        },
        {
          titulo: "O ITBI é da prefeitura",
          texto: "O imposto sobre a transmissão do imóvel, o ITBI, é dos municípios, pela Constituição. Alíquota e prazo de pagamento mudam de cidade pra cidade. A gente não calcula: confira na prefeitura da cidade onde fica o imóvel.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Constituição, art. 156, II", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm", consultadoEm: D, status: "lido" },
        },
      ],
    },
    {
      id: "lista",
      curto: "Documentos",
      titulo: "Documentos e Minha Casa, Minha Vida",
      intro: "Não existe uma lista única de documentos na lei. Cada banco tem a sua, e é ela que vale na análise de crédito. Tentamos ler a lista da Caixa em 29/11/2026 e o site não abriu pra leitura: confira no site, no app ou numa agência da Caixa.",
      passos: [
        {
          titulo: "A análise e o contrato são com o banco",
          texto: "No Minha Casa, Minha Vida financiado não há inscrição nem sorteio. A família escolhe um imóvel que atenda às exigências do financiamento e vai a um banco habilitado, que faz a análise de crédito. O contrato é assinado direto entre a família e o banco.",
          tipoPrazo: "sem_prazo",
          fonte: MCMV("pergunta 10"),
        },
        {
          titulo: "Quem pode financiar pelo Minha Casa, Minha Vida",
          texto: "Na área urbana, a linha financiada atende família com renda bruta de até R$ 13 mil por mês, pelas faixas de 2026. Não pode ter outro financiamento ativo do Sistema Financeiro da Habitação nem ser dono de outro imóvel no lugar onde mora ou vai morar. Auxílio-doença, auxílio-acidente, seguro-desemprego, BPC e Bolsa Família não entram na conta da renda.",
          tipoPrazo: "sem_prazo",
          fonte: MCMV("perguntas 7 e 8"),
        },
        {
          titulo: "Faixa 1: inscrição e documentos na prefeitura",
          texto: "A linha subsidiada, pra renda de até R$ 3.200,00 por mês, tem inscrição no cadastro habitacional da prefeitura ou do estado. É lá que se sabe se as inscrições estão abertas e quais documentos são pedidos.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Prefeitura ou secretaria de habitação da sua cidade" },
          fonte: MCMV("perguntas 3 e 4"),
        },
      ],
    },
    {
      id: "fgts",
      curto: "FGTS",
      titulo: "Usar o FGTS",
      intro: "Todo uso do FGTS na moradia passa por um banco ou por uma administradora de consórcio.",
      passos: [
        {
          titulo: "FGTS na compra: 3 anos de trabalho com FGTS",
          texto: "Dá pra usar o FGTS no preço da moradia própria com pelo menos 3 anos de trabalho com FGTS, somando empresas, numa compra que caiba nas condições do Sistema Financeiro da Habitação. O FGTS só pode ser usado pra comprar um único imóvel.",
          tipoPrazo: "legal",
          onde: { nome: "Portal do FGTS, FGTS na Moradia Própria", url: URL_MORADIA },
          fonte: { ...L8036("art. 20, VII e § 3º"), nome: "Lei 8.036/1990, art. 20, VII e § 3º, e Portal do FGTS" },
        },
        {
          titulo: "Quando não dá pra usar",
          texto: "Não dá quando você já é dono ou promitente comprador de imóvel na cidade onde mora, ou já tem financiamento do Sistema Financeiro da Habitação em qualquer lugar do país. A lei também permite o uso fora desse sistema, com os mesmos limites e as regras do Conselho Curador do FGTS.",
          tipoPrazo: "legal",
          fonte: L8036("art. 20, §§ 17 e 23"),
        },
        {
          titulo: "FGTS nas parcelas ou pra quitar",
          texto: "No financiamento do Sistema Financeiro da Habitação, o FGTS pode pagar parte das prestações, com 3 anos de trabalho com FGTS, por no mínimo 12 meses e até 80% de cada prestação. Também pode amortizar ou quitar o saldo devedor, com intervalo mínimo de 2 anos entre um uso e outro.",
          tipoPrazo: "legal",
          fonte: L8036("art. 20, V e VI"),
        },
      ],
    },
    {
      id: "quitar",
      curto: "Pagar antes",
      titulo: "Pagar antes e multa por atraso",
      passos: [
        {
          titulo: "Pagar antes reduz os juros",
          texto: "Você pode antecipar o pagamento da dívida, toda ou em parte, e os juros e demais acréscimos caem na mesma proporção. É um direito do consumidor.",
          tipoPrazo: "sem_prazo",
          fonte: CDC("art. 52, § 2º"),
        },
        {
          titulo: "Multa por atraso: no máximo 2%",
          texto: "No financiamento ao consumidor, a multa por atraso não pode passar de 2% do valor da prestação. A gente não calcula valor.",
          tipoPrazo: "sem_prazo",
          fonte: CDC("art. 52, § 1º"),
        },
      ],
    },
    {
      id: "atraso",
      curto: "Parcela atrasada",
      titulo: "Se a parcela atrasar",
      intro: "No financiamento com alienação fiduciária, o atraso segue um caminho com prazos na lei, e o cartório de imóveis participa dele.",
      passos: [
        {
          titulo: "Carência: o prazo do contrato, ou 15 dias",
          texto: "O contrato pode fixar um prazo de carência depois do vencimento, e só depois dele sai a intimação. Se o contrato não fixar, a carência é de 15 dias.",
          prazo: "15 dias, se o contrato não fixar",
          tipoPrazo: "legal",
          fonte: L9514("art. 26, §§ 2º e 2º-A"),
        },
        {
          titulo: "Intimação: 15 dias pra pagar no cartório",
          texto: "O cartório de imóveis intima você, a pedido do banco, a pagar em 15 dias as parcelas vencidas e as que vencerem até o pagamento, com juros, multa, encargos, tributos, condomínio e despesas da cobrança. Pagando no cartório, o contrato continua.",
          prazo: "15 dias da intimação",
          tipoPrazo: "legal",
          onde: CARTORIO,
          fonte: L9514("art. 26, §§ 1º e 5º"),
        },
        {
          titulo: "Imóvel residencial: mais 30 dias",
          texto: "No financiamento pra comprar ou construir o imóvel residencial do devedor, a consolidação, que passa a propriedade pro banco, só é averbada 30 dias depois do fim do prazo de 15 dias. Até essa averbação, ainda dá pra pagar as parcelas vencidas e as despesas, e o contrato continua.",
          prazo: "30 dias depois dos 15",
          tipoPrazo: "legal",
          fonte: L9514("art. 26-A, §§ 1º e 2º"),
        },
        {
          titulo: "Leilão em 60 dias e direito de preferência",
          texto: "Com a propriedade consolidada, o banco faz o leilão em até 60 dias do registro da consolidação. Se o primeiro leilão não alcançar o valor do imóvel, há um segundo nos 15 dias seguintes. Até o segundo leilão, você tem preferência pra comprar o imóvel pelo valor da dívida, somado a despesas, seguro, encargos, condomínio e tributos.",
          prazo: "60 dias",
          tipoPrazo: "legal",
          fonte: L9514("art. 27, caput e §§ 1º e 2º-B"),
        },
        {
          titulo: "O que sobrar do leilão volta pra você em 5 dias",
          texto: "Se o imóvel for vendido no leilão por mais do que a dívida, as despesas e os encargos, o banco entrega a diferença em até 5 dias depois da venda, com a indenização de benfeitorias.",
          prazo: "5 dias",
          tipoPrazo: "legal",
          fonte: L9514("art. 27, § 4º"),
        },
      ],
    },
    {
      id: "consorcio",
      curto: "Consórcio",
      titulo: "Consórcio de imóvel: como funciona",
      intro: "O consórcio é um grupo com prazo e número de cotas definidos, organizado por uma administradora, em que os participantes juntam dinheiro pra comprar o bem. O Banco Central faz as regras e fiscaliza.",
      passos: [
        {
          titulo: "Contemplação: por sorteio ou por lance",
          texto: "O crédito é liberado na contemplação, por sorteio ou por lance, como o contrato prevê. Só concorre quem está em dia. O lance só é contemplado depois dos sorteios da assembleia e quando a administradora recebe o valor. A norma também permite o lance embutido, que usa parte do próprio crédito.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L11795("art. 22"), nome: "Lei 11.795/2008, art. 22, e Resolução BCB 285/2023, arts. 11 a 13" },
        },
        {
          titulo: "A carta de crédito e onde usar",
          texto: "O crédito do contemplado é o valor do bem previsto no contrato na data da assembleia, mais os rendimentos até o uso. No consórcio de imóvel, dá pra comprar imóvel pronto ou na planta, terreno, ou usar em construção ou reforma, como o contrato prever. Também dá pra quitar um financiamento seu, com a concordância da administradora.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L11795("arts. 22, § 3º, e 24"), nome: "Lei 11.795/2008, arts. 22, § 3º, e 24, e Resolução BCB 285/2023, art. 15" },
        },
        {
          titulo: "A garantia, em regra, é o próprio imóvel",
          texto: "O contrato tem de dizer, de forma clara, que garantias são pedidas pra usar o crédito. As garantias iniciais recaem sobre o bem comprado. No consórcio de imóvel, a administradora pode aceitar outro imóvel de valor suficiente.",
          tipoPrazo: "sem_prazo",
          fonte: L11795("art. 14, caput e §§ 1º e 2º"),
        },
        {
          titulo: "Desistiu ou parou de pagar: a exclusão",
          texto: "É excluído quem avisa, de um jeito que dê pra comprovar, que não quer continuar no grupo, e quem deixa de pagar três vencimentos. Quem já foi contemplado e usou o crédito pra comprar o bem não pode ser excluído. Essas regras valem pros grupos formados a partir de 1º de julho de 2024.",
          tipoPrazo: "regulamento",
          fonte: BCB("arts. 32 e 57"),
        },
        {
          titulo: "Quem saiu recebe de volta na contemplação",
          texto: "Quem saiu sem ter sido contemplado recebe de volta o que pagou ao fundo comum, calculado pelo percentual que já amortizou do valor do bem na data da contemplação, mais os rendimentos. Essa devolução também depende de contemplação: quem saiu continua concorrendo. Nos grupos formados a partir de 1º/7/2024, não se cobra taxa de administração depois da saída, e a multa do contrato, se houver, tem limites e só é cobrada nessa hora.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L11795("arts. 22 e 30"), nome: "Lei 11.795/2008, arts. 22 e 30, e Resolução BCB 285/2023, arts. 21 e 32-A" },
        },
        {
          titulo: "Fim do grupo: 60 dias pra avisar quem não usou o crédito",
          texto: "Em até 60 dias da última assembleia de contemplação, a administradora avisa quem não usou o crédito, e também quem saiu e não recebeu, que o dinheiro está disponível. O grupo é encerrado em até 120 dias da última assembleia, com prestação de contas.",
          prazo: "60 dias",
          tipoPrazo: "legal",
          fonte: { ...L11795("arts. 31 e 32"), nome: "Lei 11.795/2008, arts. 31 e 32, e Resolução BCB 285/2023, art. 38" },
        },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o contrato, a matrícula, os comprovantes das parcelas e o contrato do consórcio, e avisa o que vence, como a validade de um documento.",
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
