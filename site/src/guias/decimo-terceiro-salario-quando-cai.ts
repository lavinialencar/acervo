// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/decimoTerceiro.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de
// docs/pesquisa/guia-decimo-terceiro.md (normas lidas na fonte oficial em 29/11/2026: Constituição, Leis 4.090/1962,
// 4.749/1965, 8.134/1990, 15.270/2025, 8.212/1991, 8.036/1990, 8.213/1991, 7.855/1989 e LC 150/2015, Decretos 10.854/2021,
// 12.884/2026, 3.048/1999 (art. 120) e 6.214/2007 no Planalto; Decreto 3.048, art. 214, no texto atualizado da Câmara;
// páginas de serviço do gov.br). O valor do 13º, do imposto e do INSS não é calculado aqui, de propósito.
// O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaDecimoTerceiro as app } from "../../../app/src/data/guias/decimoTerceiro";

const RH = { nome: "Setor de pessoal ou RH da empresa" };
const MEUINSS = { nome: "Meu INSS (app ou site), \"Extrato de pagamento\"", url: "https://www.gov.br/pt-br/servicos/emitir-extrato-de-pagamento-de-beneficio" };
const DENUNCIA_ONDE = { nome: "gov.br, Realizar Denúncia Trabalhista", url: "https://www.gov.br/pt-br/servicos/realizar-denuncia-trabalhista" };

export const guia: GuiaSite = {
  slug: "decimo-terceiro-salario-quando-cai",
  ordem: 36,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "13º salário: quando cai, até quando a empresa paga e quem tem direito",
  tituloSeo: "13º salário: quando cai a 1ª e a 2ª parcela",
  descricao: "A 2ª parcela do décimo terceiro cai até 20 de dezembro, e a 1ª entre fevereiro e novembro. INSS e imposto só na 2ª. Quem tem direito e o proporcional.",
  resumo: "O 13º é pago em duas partes: a primeira entre fevereiro e novembro e o restante até 20 de dezembro. O imposto de renda e o INSS só aparecem na segunda. Tem direito todo empregado com carteira, inclusive o doméstico. Aposentado e pensionista do INSS recebem o abono anual, que em 2026 foi pago em abril e maio.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "moedas",
  tema: "dinheiro",
  linha: {
    titulo: "O 13º ao longo do ano (datas fixas, que se repetem todo ano)",
    resumo: "As datas de todo ano",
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
      resumo: "Todo empregado com carteira, doméstico incluído",
      titulo: "Quem tem direito ao 13º",
      passos: [
        { de: "Todo empregado com carteira" },
        { de: "Empregado doméstico também" },
        { de: "Falta justificada não diminui o 13º" },
      ],
    },
    {
      id: "prazos",
      curto: "Quando cai",
      resumo: "Até novembro e até 20 de dezembro",
      titulo: "Quando cai: as duas parcelas",
      intro: "A lei divide o 13º em um adiantamento e o restante. As datas são as mesmas todo ano.",
      passos: [
        { de: "1ª parcela: entre fevereiro e novembro", onde: RH, prazo: "até novembro" },
        { de: "Quer a 1ª parcela nas férias? Peça em janeiro", onde: RH, prazo: "pedido em janeiro" },
        { de: "2ª parcela: até 20 de dezembro", onde: RH, prazo: "até 20 de dezembro" },
        { de: "Quem ganha comissão ou salário variável", onde: RH, prazo: "até 10 de janeiro" },
      ],
    },
    {
      id: "valor",
      curto: "Proporcional",
      nome: "13º proporcional",
      resumo: "1/12 por mês trabalhado no ano",
      titulo: "13º proporcional: a regra",
      intro: "A gente não calcula o valor. O holerite da empresa mostra a conta.",
      passos: [
        { de: "1/12 por mês trabalhado no ano" },
        { de: "Entrou no meio do ano" },
      ],
    },
    {
      id: "descontos",
      curto: "Descontos",
      nome: "Os descontos",
      resumo: "INSS e imposto na 2ª parcela",
      titulo: "INSS, imposto de renda e FGTS",
      intro: "As normas dizem quando cada desconto acontece. A gente não calcula o desconto de ninguém.",
      passos: [
        { de: "Imposto de renda: nada na 1ª parcela" },
        { de: "INSS: cobrado na última parcela, sobre o total" },
        { de: "Desde 2026, a redução do imposto vale no 13º" },
        { de: "O FGTS também é depositado sobre o 13º", prazo: "até o dia 20 do mês seguinte" },
      ],
    },
    {
      id: "rescisao",
      curto: "Saí da empresa",
      resumo: "O 13º proporcional",
      titulo: "Saí da empresa: o 13º na rescisão",
      intro: "O prazo pra empresa pagar a rescisão está no guia de rescisão. Aqui fica só a regra do 13º.",
      passos: [
        { de: "Dispensa sem justa causa: 13º proporcional" },
        { de: "Pedido de demissão e fim de contrato também" },
        { de: "O adiantamento já pago é descontado" },
      ],
    },
    {
      id: "aposentado",
      curto: "Aposentado",
      nome: "Aposentado do INSS",
      resumo: "O abono anual de 2026",
      titulo: "Aposentado e pensionista do INSS",
      intro: "No INSS, o 13º se chama abono anual.",
      passos: [
        { de: "Quem recebe benefício do INSS tem o abono anual" },
        { de: "A regra: com os benefícios de agosto e de novembro", prazo: "agosto e novembro" },
        { de: "Em 2026, foi antecipado pra abril e maio", prazo: "abril e maio de 2026" },
        { de: "Onde ver o valor: extrato do Meu INSS", onde: MEUINSS },
        { de: "BPC não tem 13º" },
      ],
    },
    {
      id: "atraso",
      curto: "Não pagou",
      nome: "A empresa não pagou",
      resumo: "Multa e denúncia no Ministério do Trabalho",
      titulo: "Se a empresa não pagar",
      passos: [
        { de: "A lei prevê multa por trabalhador" },
        { de: "Denúncia no Ministério do Trabalho", onde: DENUNCIA_ONDE },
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
    { titulo: "Justa causa fica de fora", texto: "O decreto do 13º manda pagar o proporcional em todo fim de contrato, menos na demissão por [justa causa](/guias/demissao-por-justa-causa)." },
    { titulo: "O abono do INSS de 2026 já foi pago", texto: "Em 2026, o abono anual saiu com os benefícios de abril e maio. Pra 2027, a gente não achou decreto de antecipação até 14/12/2026." },
  ],
  faq: [
    { p: "13º salário: quando cai?", r: "A 1ª parcela cai entre fevereiro e novembro, no mês que a empresa escolher. A 2ª, até 20 de dezembro. Quem pede em janeiro recebe a 1ª junto com as [férias](/guias/ferias-clt-regras-e-prazos)." },
    { p: "13º salário: até quando a empresa pode pagar?", r: "A 1ª parcela, até novembro. O restante, até o dia 20 de dezembro. Em 2026, o dia 20 é um domingo, e a gente não achou norma sobre o que muda nesse caso." },
    { p: "13º salário: a segunda parcela tem desconto?", r: "Tem. A 1ª parcela sai sem imposto de renda, e o INSS é devido na última parcela, sobre o valor total. Por isso os dois descontos aparecem na 2ª. Desde 2026, a redução do imposto da Lei 15.270 também vale no 13º." },
    { p: "13º salário: quem tem direito?", r: "Todo empregado com carteira, urbano ou rural, inclusive o doméstico. Quem trabalhou parte do ano recebe 1/12 por mês, contando como mês inteiro o de 15 dias ou mais." },
    { p: "13º salário dos aposentados 2026: quando cai?", r: "Em 2026, o abono anual do INSS foi antecipado: a 1ª parcela saiu com o benefício de abril e a 2ª com o de maio. A regra normal é agosto e novembro. O [BPC](/guias/bpc-loas-quem-tem-direito) não tem 13º." },
    { p: "Tem FGTS sobre o 13º salário?", r: "Tem. A lei inclui o 13º na remuneração sobre a qual a empresa deposita 8% no [FGTS](/guias/fgts-quando-posso-sacar), até o dia 20 do mês seguinte ao pagamento." },
    { p: "Quem pede demissão recebe 13º?", r: "Recebe o proporcional. O decreto do 13º manda pagar em qualquer fim de contrato, menos na demissão por justa causa." },
  ],
  ajuda: "Dúvida sobre a conta do 13º fica com o RH ou o setor de pessoal, que faz o holerite. Se a empresa não pagar, dá pra denunciar ao Ministério do Trabalho pelo gov.br e procurar o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Aposentado tira dúvida do abono anual no Meu INSS ou no 135. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os holerites, a carteira de trabalho e os outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O que muda quando o dia 20 de dezembro cai em fim de semana: não achamos norma nem página oficial.",
    "Se o 13º pode ser pago em parcela única: não achamos norma nem página oficial sobre isso.",
    "Antecipação do abono anual do INSS em 2027: depende de decreto, que não achamos até 14/12/2026.",
    "Regra do servidor público, do trabalhador avulso e do temporário.",
    "Valor da multa em reais: a lei fala em BTN, índice que não existe mais, e não lemos a conversão.",
    "Outros descontos no 13º, como pensão alimentícia e empréstimo consignado.",
  ],
  relacionados: ["rescisao-o-que-receber-e-prazo", "fim-da-escala-6x1-o-que-muda", "fgts-quando-posso-sacar", "calendario-inss-2027-pagamento", "imposto-de-renda-quem-precisa-declarar", "abono-salarial-pis-quem-tem-direito", "falta-justificada-licencas-clt", "bpc-loas-quem-tem-direito", "como-dar-entrada-na-aposentadoria"],
};
