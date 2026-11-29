// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, todo passo inline. Os fatos vêm de
// docs/pesquisa/guia-decimo-terceiro.md (normas lidas na fonte oficial em 29/11/2026: Constituição, Leis 4.090/1962,
// 4.749/1965, 8.134/1990, 15.270/2025, 8.212/1991, 8.036/1990, 8.213/1991, 7.855/1989 e LC 150/2015, Decretos 10.854/2021,
// 12.884/2026, 3.048/1999 (art. 120) e 6.214/2007 no Planalto; Decreto 3.048, art. 214, no texto atualizado da Câmara;
// páginas de serviço do gov.br). O valor do 13º, do imposto e do INSS não é calculado aqui, de propósito.
// O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const CF = (art: string) => ({ nome: `Constituição, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm", consultadoEm: D, status: "lido" as const });
const L4090 = (art: string) => ({ nome: `Lei 4.090/1962, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l4090.htm", consultadoEm: D, status: "lido" as const });
const L4749 = (art: string) => ({ nome: `Lei 4.749/1965, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l4749.htm", consultadoEm: D, status: "lido" as const });
const DEC = (art: string) => ({ nome: `Decreto 10.854/2021, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/decreto/d10854.htm", consultadoEm: D, status: "lido" as const });
const L8134 = { nome: "Lei 8.134/1990, art. 16, I a III", url: "https://www.planalto.gov.br/ccivil_03/leis/l8134.htm", consultadoEm: D, status: "lido" as const };
const L15270 = { nome: "Lei 15.270/2025, art. 2º (Lei 9.250/1995, art. 3º-A, § 3º) e art. 8º", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm", consultadoEm: D, status: "lido" as const };
const INSS214 = { nome: "Decreto 3.048/1999, art. 214, §§ 6º e 7º (texto atualizado da Câmara dos Deputados)", url: "https://www2.camara.leg.br/legin/fed/decret/1999/decreto-3048-6-maio-1999-368532-normaatualizada-pe.html", consultadoEm: D, status: "lido" as const };
const FGTS = { nome: "Lei 8.036/1990, art. 15 (redação da Lei 14.438/2022)", url: "https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm", consultadoEm: D, status: "lido" as const };
const LC150 = { nome: "Lei Complementar 150/2015, art. 19, e Constituição, art. 7º, § 1º (redação da EC 141/2026)", url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm", consultadoEm: D, status: "lido" as const };
const L8213 = { nome: "Lei 8.213/1991, art. 40, e Constituição, art. 201, § 6º", url: "https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm", consultadoEm: D, status: "lido" as const };
const D3048 = { nome: "Decreto 3.048/1999, art. 120 (redação do Decreto 10.410/2020)", url: "https://www.planalto.gov.br/ccivil_03/decreto/d3048.htm", consultadoEm: D, status: "lido" as const };
const D12884 = { nome: "Decreto 12.884/2026, arts. 1º e 2º", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D12884.htm", consultadoEm: D, status: "lido" as const };
const BPC = { nome: "Decreto 6.214/2007, Regulamento do BPC, art. 22", url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6214.htm", consultadoEm: D, status: "lido" as const };
const EXTRATO = { nome: "INSS, \"Emitir Extrato de Pagamento de Benefício do INSS\" (gov.br)", url: "https://www.gov.br/pt-br/servicos/emitir-extrato-de-pagamento-de-beneficio", consultadoEm: D, status: "lido" as const };
const L7855 = { nome: "Lei 7.855/1989, art. 3º, I", url: "https://www.planalto.gov.br/ccivil_03/leis/l7855.htm", consultadoEm: D, status: "lido" as const };
const DENUNCIA = { nome: "Ministério do Trabalho e Emprego, \"Realizar Denúncia Trabalhista\" (gov.br)", url: "https://www.gov.br/pt-br/servicos/realizar-denuncia-trabalhista", consultadoEm: D, status: "lido" as const };
const RH = { nome: "Setor de pessoal ou RH da empresa" };
const MEUINSS = { nome: "Meu INSS (app ou site), \"Extrato de pagamento\"", url: "https://www.gov.br/pt-br/servicos/emitir-extrato-de-pagamento-de-beneficio" };
const DENUNCIA_ONDE = { nome: "gov.br, Realizar Denúncia Trabalhista", url: "https://www.gov.br/pt-br/servicos/realizar-denuncia-trabalhista" };

export const guia: GuiaSite = {
  slug: "decimo-terceiro-salario-quando-cai",
  ordem: 36,
  categoria: "trabalho-e-renda",
  pergunta: "13º salário: quando cai, até quando a empresa paga e quem tem direito",
  tituloSeo: "13º salário: quando cai a 1ª e a 2ª parcela",
  descricao: "1ª parcela entre fevereiro e novembro, 2ª até 20 de dezembro. INSS e imposto só na 2ª. Quem tem direito, proporcional, rescisão, doméstico e aposentado.",
  resumo: "O 13º é pago em duas partes: a primeira entre fevereiro e novembro e o restante até 20 de dezembro. O imposto de renda e o INSS só aparecem na segunda. Tem direito todo empregado com carteira, inclusive o doméstico. Aposentado e pensionista do INSS recebem o abono anual, que em 2026 foi pago em abril e maio.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "moedas",
  pressa: [
    { ancora: "prazos", titulo: "Quando cai", sub: "até novembro e até 20/12" },
    { ancora: "descontos", titulo: "Os descontos", sub: "INSS e imposto na 2ª parcela" },
    { ancora: "rescisao", titulo: "Saí da empresa", sub: "o 13º proporcional" },
    { ancora: "aposentado", titulo: "Aposentado do INSS", sub: "o abono anual de 2026" },
  ],
  linha: {
    titulo: "O 13º ao longo do ano (datas fixas, que se repetem todo ano)",
    nota: "As datas do 13º são fixas no calendário, por isso a linha mostra a regra, sem dia calculado. Nada sai do seu aparelho.",
    marcos: [
      { quando: "Em janeiro", titulo: "Pedir que a 1ª parcela venha junto com as férias", tipoPrazo: "legal", ancora: "prazos" },
      { quando: "Fevereiro a novembro", titulo: "A empresa paga a 1ª parcela, de uma vez", tipoPrazo: "legal", ancora: "prazos" },
      { quando: "Até 20 de dezembro", titulo: "A empresa paga o restante, a 2ª parcela", tipoPrazo: "legal", ancora: "prazos" },
      { quando: "Até 10 de janeiro", titulo: "Quem ganha comissão: revisão do valor, no ano seguinte", tipoPrazo: "regulamento", ancora: "prazos" },
    ],
  },
  secoes: [
    {
      id: "direito",
      curto: "Quem tem direito",
      titulo: "Quem tem direito ao 13º",
      passos: [
        {
          titulo: "Todo empregado com carteira",
          texto: "A Constituição garante o 13º salário aos trabalhadores urbanos e rurais, com base na remuneração integral ou no valor da aposentadoria. A lei do 13º diz que ele é pago a todo empregado, pelo empregador, além do salário.",
          tipoPrazo: "sem_prazo",
          fonte: CF("art. 7º, VIII, e Lei 4.090/1962, art. 1º, caput"),
        },
        {
          titulo: "Empregado doméstico também",
          texto: "A Constituição garante o 13º ao trabalhador doméstico. A lei do trabalho doméstico manda aplicar a ele as duas leis do 13º, que trazem as parcelas e os prazos deste guia.",
          tipoPrazo: "sem_prazo",
          fonte: LC150,
        },
        {
          titulo: "Falta justificada não diminui o 13º",
          texto: "As faltas previstas em lei e as faltas justificadas não são descontadas na conta dos meses do 13º.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L4090("art. 2º"), nome: "Lei 4.090/1962, art. 2º, e Decreto 10.854/2021, art. 81" },
        },
      ],
    },
    {
      id: "prazos",
      curto: "Quando cai",
      titulo: "Quando cai: as duas parcelas",
      intro: "A lei divide o 13º em um adiantamento e o restante. As datas são as mesmas todo ano.",
      passos: [
        {
          titulo: "1ª parcela: entre fevereiro e novembro",
          texto: "Entre fevereiro e novembro de cada ano, a empresa paga, de uma vez, metade do salário que você recebeu no mês anterior, como adiantamento do 13º. A empresa escolhe o mês e não precisa pagar todo mundo no mesmo mês.",
          prazo: "até novembro",
          tipoPrazo: "legal",
          onde: RH,
          fonte: L4749("art. 2º, caput e § 1º"),
        },
        {
          titulo: "Quer a 1ª parcela nas férias? Peça em janeiro",
          texto: "O adiantamento é pago junto com as suas férias sempre que você pedir isso no mês de janeiro do mesmo ano.",
          prazo: "pedido em janeiro",
          tipoPrazo: "legal",
          onde: RH,
          fonte: L4749("art. 2º, § 2º"),
        },
        {
          titulo: "2ª parcela: até 20 de dezembro",
          texto: "O 13º é pago até o dia 20 de dezembro de cada ano. Desse valor, a empresa desconta o adiantamento que já pagou.",
          prazo: "até 20 de dezembro",
          tipoPrazo: "legal",
          onde: RH,
          fonte: L4749("art. 1º"),
        },
        {
          titulo: "Quem ganha comissão ou salário variável",
          texto: "Pra quem recebe parte variável, a empresa calcula o 13º com o que foi pago até novembro e revê a conta até 10 de janeiro do ano seguinte, já com dezembro. Se sobrar diferença, ela paga; se pagou a mais, compensa.",
          prazo: "até 10 de janeiro",
          tipoPrazo: "regulamento",
          onde: RH,
          fonte: DEC("art. 77"),
        },
      ],
    },
    {
      id: "valor",
      curto: "Proporcional",
      titulo: "13º proporcional: a regra",
      intro: "A gente não calcula o valor. O holerite da empresa mostra a conta.",
      passos: [
        {
          titulo: "1/12 por mês trabalhado no ano",
          texto: "O 13º corresponde a 1/12 da remuneração de dezembro por mês trabalhado no ano. Se você trabalhou 15 dias ou mais num mês, esse mês conta inteiro.",
          tipoPrazo: "sem_prazo",
          fonte: L4090("art. 1º, §§ 1º e 2º"),
        },
        {
          titulo: "Entrou no meio do ano",
          texto: "Quem foi contratado durante o ano, ou não ficou à disposição da empresa todos os meses, recebe de adiantamento metade de 1/12 da remuneração por mês trabalhado, contando o mês com mais de 15 dias.",
          tipoPrazo: "sem_prazo",
          fonte: DEC("art. 78, § 4º"),
        },
      ],
    },
    {
      id: "descontos",
      curto: "Descontos",
      titulo: "INSS, imposto de renda e FGTS",
      intro: "As normas dizem quando cada desconto acontece. A gente não calcula o desconto de ninguém.",
      passos: [
        {
          titulo: "Imposto de renda: nada na 1ª parcela",
          texto: "Não há retenção de imposto de renda no adiantamento. O imposto é cobrado sobre o valor inteiro do 13º, no mês em que ele é quitado, só na fonte e separado dos outros rendimentos.",
          tipoPrazo: "sem_prazo",
          fonte: L8134,
        },
        {
          titulo: "INSS: cobrado na última parcela, sobre o total",
          texto: "O 13º entra na contribuição ao INSS. Ela é devida quando a última parcela é paga, ou na rescisão, e incide sobre o valor bruto do 13º, sem abater o adiantamento, numa conta separada do salário. Por isso o INSS e o imposto aparecem na 2ª parcela.",
          tipoPrazo: "sem_prazo",
          fonte: INSS214,
        },
        {
          titulo: "Desde 2026, a redução do imposto vale no 13º",
          texto: "A Lei 15.270 criou, a partir de janeiro de 2026, uma redução do imposto de renda mensal e mandou aplicá-la também no imposto do 13º. Na tabela da lei, pra rendimento tributável de até R$ 5.000,00, a redução faz o imposto devido ser zero.",
          tipoPrazo: "legal",
          fonte: L15270,
        },
        {
          titulo: "O FGTS também é depositado sobre o 13º",
          texto: "Até o dia 20 de cada mês, a empresa deposita no FGTS 8% do que pagou ou devia no mês anterior, e a lei inclui o 13º nessa conta.",
          prazo: "até o dia 20 do mês seguinte",
          tipoPrazo: "legal",
          fonte: FGTS,
        },
      ],
    },
    {
      id: "rescisao",
      curto: "Saí da empresa",
      titulo: "Saí da empresa: o 13º na rescisão",
      intro: "O prazo pra empresa pagar a rescisão está no guia de rescisão. Aqui fica só a regra do 13º.",
      passos: [
        {
          titulo: "Dispensa sem justa causa: 13º proporcional",
          texto: "Na dispensa sem justa causa, você recebe o 13º proporcional aos meses trabalhados no ano, calculado sobre a remuneração do mês da rescisão.",
          tipoPrazo: "sem_prazo",
          fonte: L4090("art. 3º"),
        },
        {
          titulo: "Pedido de demissão e fim de contrato também",
          texto: "O decreto que regulamenta o 13º manda pagar o proporcional em qualquer fim de contrato, menos na demissão por justa causa. A lei cita também o fim do contrato com prazo, inclusive o de safra, e a saída por aposentadoria, mesmo antes de dezembro.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("art. 82"), nome: "Decreto 10.854/2021, art. 82, e Lei 4.090/1962, art. 1º, § 3º" },
        },
        {
          titulo: "O adiantamento já pago é descontado",
          texto: "Se o contrato acaba antes de dezembro, a empresa pode descontar o adiantamento do 13º que você vai receber e, se não bastar, de outro valor trabalhista que ela te deve.",
          tipoPrazo: "sem_prazo",
          fonte: L4749("art. 3º"),
        },
      ],
    },
    {
      id: "aposentado",
      curto: "Aposentado",
      titulo: "Aposentado e pensionista do INSS",
      intro: "No INSS, o 13º se chama abono anual.",
      passos: [
        {
          titulo: "Quem recebe benefício do INSS tem o abono anual",
          texto: "Tem abono anual quem recebeu no ano aposentadoria, pensão por morte, auxílio por incapacidade temporária (que a lei chama de auxílio-doença), auxílio-acidente ou auxílio-reclusão. Ele segue a regra do 13º dos trabalhadores e tem como base o benefício de dezembro.",
          tipoPrazo: "sem_prazo",
          fonte: L8213,
        },
        {
          titulo: "A regra: com os benefícios de agosto e de novembro",
          texto: "O regulamento da Previdência manda pagar o abono em duas parcelas: a primeira, de até metade do benefício, junto com o benefício de agosto; a segunda, com a diferença, junto com o de novembro.",
          prazo: "agosto e novembro",
          tipoPrazo: "regulamento",
          fonte: D3048,
        },
        {
          titulo: "Em 2026, foi antecipado pra abril e maio",
          texto: "Um decreto de março de 2026 antecipou o abono deste ano: a primeira parcela, de 50% do benefício de abril, saiu junto com ele, e a segunda, com a diferença, junto com o benefício de maio. Quem tem o benefício com data pra acabar antes de 31/12/2026 recebe o valor proporcional.",
          prazo: "abril e maio de 2026",
          tipoPrazo: "regulamento",
          fonte: D12884,
        },
        {
          titulo: "Onde ver o valor: extrato do Meu INSS",
          texto: "O extrato de pagamento mostra os valores, a data e o banco de cada depósito. No app ou no site Meu INSS, procure \"Extrato de pagamento\" em \"Do que você precisa?\". Precisa de conta gov.br. Se o sistema estiver fora, o telefone é o 135, de segunda a sábado, das 7h às 22h.",
          tipoPrazo: "sem_prazo",
          onde: MEUINSS,
          fonte: EXTRATO,
        },
        {
          titulo: "BPC não tem 13º",
          texto: "O Benefício de Prestação Continuada (BPC/Loas) não dá direito ao abono anual.",
          tipoPrazo: "sem_prazo",
          fonte: BPC,
        },
      ],
    },
    {
      id: "atraso",
      curto: "Não pagou",
      titulo: "Se a empresa não pagar",
      passos: [
        {
          titulo: "A lei prevê multa por trabalhador",
          texto: "Descumprir a lei do 13º gera multa pra empresa, contada por trabalhador prejudicado e dobrada se ela repetir. A gente não dá o valor em reais.",
          tipoPrazo: "sem_prazo",
          fonte: L7855,
        },
        {
          titulo: "Denúncia no Ministério do Trabalho",
          texto: "A denúncia trabalhista é feita pelo gov.br, com login e CPF. Ela é sigilosa: seus dados não são divulgados. Mas não pode ser anônima. Não precisa ir a uma agência, e é gratuita.",
          tipoPrazo: "sem_prazo",
          onde: DENUNCIA_ONDE,
          fonte: DENUNCIA,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Holerite da 1ª parcela, com o adiantamento",
      "Holerite da 2ª parcela, com os descontos de INSS e imposto",
      "Em janeiro, o pedido do adiantamento junto com as férias, se você quiser",
      "Na rescisão, o termo de rescisão com o 13º proporcional",
      "Extrato do FGTS, pra conferir o depósito sobre o 13º",
      "Aposentado ou pensionista: o extrato de pagamento do Meu INSS",
    ],
  },
  cuidados: [
    { titulo: "Em 2026, o dia 20 de dezembro é domingo", texto: "A lei diz só \"até o dia 20 de dezembro\". A gente não achou norma que diga o que muda quando esse dia cai em fim de semana." },
    { titulo: "A lei fala em duas parcelas", texto: "A lei descreve o adiantamento entre fevereiro e novembro e o restante até 20 de dezembro. A gente não achou norma nem página oficial que fale em parcela única." },
    { titulo: "Justa causa fica de fora", texto: "O decreto do 13º manda pagar o proporcional em todo fim de contrato, menos na demissão por justa causa." },
    { titulo: "O abono do INSS de 2026 já foi pago", texto: "Em 2026, o abono anual saiu com os benefícios de abril e maio. Pra 2027, a gente não achou decreto de antecipação até 29/11/2026." },
  ],
  faq: [
    { p: "13º salário: quando cai?", r: "A 1ª parcela cai entre fevereiro e novembro, no mês que a empresa escolher. A 2ª, até 20 de dezembro. Quem pede em janeiro recebe a 1ª junto com as férias." },
    { p: "13º salário: até quando a empresa pode pagar?", r: "A 1ª parcela, até novembro. O restante, até o dia 20 de dezembro. Em 2026, o dia 20 é um domingo, e a gente não achou norma sobre o que muda nesse caso." },
    { p: "13º salário: a segunda parcela tem desconto?", r: "Tem. A 1ª parcela sai sem imposto de renda, e o INSS é devido na última parcela, sobre o valor total. Por isso os dois descontos aparecem na 2ª. Desde 2026, a redução do imposto da Lei 15.270 também vale no 13º." },
    { p: "13º salário: quem tem direito?", r: "Todo empregado com carteira, urbano ou rural, inclusive o doméstico. Quem trabalhou parte do ano recebe 1/12 por mês, contando como mês inteiro o de 15 dias ou mais." },
    { p: "13º salário dos aposentados 2026: quando cai?", r: "Em 2026, o abono anual do INSS foi antecipado: a 1ª parcela saiu com o benefício de abril e a 2ª com o de maio. A regra normal é agosto e novembro. O BPC não tem 13º." },
    { p: "Tem FGTS sobre o 13º salário?", r: "Tem. A lei inclui o 13º na remuneração sobre a qual a empresa deposita 8% no FGTS, até o dia 20 do mês seguinte ao pagamento." },
    { p: "Quem pede demissão recebe 13º?", r: "Recebe o proporcional. O decreto do 13º manda pagar em qualquer fim de contrato, menos na demissão por justa causa." },
  ],
  ajuda: "Dúvida sobre a conta do 13º fica com o RH ou o setor de pessoal, que faz o holerite. Se a empresa não pagar, dá pra denunciar ao Ministério do Trabalho pelo gov.br e procurar o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Aposentado tira dúvida do abono anual no Meu INSS ou no 135. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os holerites, a carteira de trabalho e os outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O que muda quando o dia 20 de dezembro cai em fim de semana: não achamos norma nem página oficial.",
    "Se o 13º pode ser pago em parcela única: não achamos norma nem página oficial sobre isso.",
    "Antecipação do abono anual do INSS em 2027: depende de decreto, que não achamos até 29/11/2026.",
    "Regra do servidor público, do trabalhador avulso e do temporário.",
    "Valor da multa em reais: a lei fala em BTN, índice que não existe mais, e não lemos a conversão.",
    "Outros descontos no 13º, como pensão alimentícia e empréstimo consignado.",
  ],
  relacionados: ["rescisao-o-que-receber-e-prazo", "fgts-quando-posso-sacar", "imposto-de-renda-quem-precisa-declarar", "abono-salarial-pis-quem-tem-direito", "falta-justificada-licencas-clt", "bpc-loas-quem-tem-direito", "como-dar-entrada-na-aposentadoria"],
};
