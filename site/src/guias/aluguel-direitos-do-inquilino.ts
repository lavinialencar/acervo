// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/aluguel.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos seguem docs/pesquisa/guia-aluguel.md (consulta de 29/11/2026), só itens marcados [li na fonte]:
// Lei 8.245/1991 (Lei do Inquilinato), arts. 4º a 9º, 17 a 23, 26 a 28, 35 a 39, 42, 43, 46, 47, 59,
// 62, 63 e 65, e Lei 10.192/2001, art. 2º, lidas no Planalto.
// Foco na locação residencial. Sem valor de multa, aluguel ou reajuste calculado. Sem linha do tempo:
// os prazos contam de datas diferentes (aviso, citação, sentença), e os do processo podem contar em dias úteis.
import type { GuiaSite } from "../data/tipos";
import { guiaAluguel as app } from "../../../app/src/data/guias/aluguel";


export const guia: GuiaSite = {
  slug: "aluguel-direitos-do-inquilino",
  ordem: 24,
  categoria: "casa",
  app,
  pergunta: "Aluguel: quais são os direitos do inquilino",
  tituloSeo: "Direitos do inquilino: multa, caução e reajuste",
  descricao: "Uma garantia só, caução de até 3 aluguéis, multa proporcional, aviso de 30 dias pra sair e quem paga o condomínio. Cada regra com o artigo da lei.",
  resumo: "A Lei do Inquilinato diz o que o dono do imóvel pode pedir de garantia, quem paga cada despesa, como sair antes do fim do contrato e quais são os prazos do despejo. Aqui estão as regras que mais aparecem, com o artigo de cada uma.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "casa",
  tema: "moradia",
  pressa: [
    { ancora: "sair", titulo: "Quero sair antes", sub: "a multa e o aviso de 30 dias" },
    { ancora: "despesas", titulo: "Quem paga o quê", sub: "condomínio, IPTU e taxas" },
    { ancora: "garantia", titulo: "Caução e fiador", sub: "só uma garantia" },
    { ancora: "despejo", titulo: "Despejo", sub: "os prazos básicos" },
  ],
  secoes: [
    {
      id: "garantia",
      curto: "Garantia",
      titulo: "Garantia e caução",
      intro: "O dono do imóvel pode pedir uma garantia de que o aluguel vai ser pago. A lei lista quais são e proíbe juntar duas.",
      passos: [
        { de: "Só uma garantia por contrato" },
        { de: "Caução em dinheiro: no máximo 3 aluguéis" },
        { de: "A garantia vale até a entrega do imóvel" },
        { de: "Sem garantia, o aluguel pode ser cobrado adiantado", prazo: "até o 6º dia útil" },
      ],
    },
    {
      id: "sair",
      curto: "Sair",
      titulo: "Sair antes ou no fim do contrato",
      passos: [
        { de: "Devolver antes do fim: multa proporcional" },
        { de: "Transferido pelo emprego: sem multa, com aviso de 30 dias", prazo: "30 dias antes" },
        { de: "Contrato por prazo indeterminado: aviso por escrito de 30 dias", prazo: "30 dias antes" },
        { de: "Contrato de 30 meses ou mais", prazo: "30 dias" },
        { de: "Contrato de menos de 30 meses" },
      ],
    },
    {
      id: "despesas",
      curto: "Despesas",
      titulo: "Quem paga o quê",
      intro: "A lei divide as despesas entre inquilino e dono. Em alguns pontos, como impostos e taxas do imóvel, o contrato pode dizer outra coisa.",
      passos: [
        { de: "Condomínio do dia a dia: o inquilino" },
        { de: "Obras e fundo de reserva: o dono" },
        { de: "Impostos e taxas do imóvel: o dono, se o contrato não mudar" },
        { de: "Taxa da imobiliária e da análise de cadastro: o dono" },
        { de: "Luz, água, gás, telefone e seguro-fiança: o inquilino" },
        { de: "Recibo com cada valor" },
      ],
    },
    {
      id: "reajuste",
      curto: "Reajuste",
      titulo: "Reajuste do aluguel",
      passos: [
        { de: "Reajuste no máximo uma vez por ano", prazo: "a cada 12 meses, no mínimo" },
        { de: "Valor livre, com limites" },
        { de: "Revisão na Justiça depois de 3 anos", prazo: "depois de 3 anos" },
      ],
    },
    {
      id: "devolucao",
      curto: "Vistoria",
      titulo: "Vistoria, reparos e devolução",
      intro: "A gente não achou na lei uma vistoria escrita obrigatória. O que a lei dá é o direito de pedir a descrição do estado do imóvel e a regra de como devolver.",
      passos: [
        { de: "Descrição do estado do imóvel na entrada" },
        { de: "Devolver como recebeu, menos o desgaste normal" },
        { de: "Vistoria do dono: com dia e hora combinados" },
        { de: "Reparo urgente que demora: desconto ou saída", prazo: "10 e 30 dias" },
      ],
    },
    {
      id: "despejo",
      curto: "Despejo",
      titulo: "Despejo: o básico",
      intro: "Os prazos do despejo contam de datas do processo, como a citação e a sentença. Por isso a gente não calcula o dia.",
      passos: [
        { de: "Despejo só pela Justiça" },
        { de: "Falta de pagamento: 15 dias pra pagar tudo e evitar o despejo", prazo: "15 dias da citação" },
        { de: "Contrato sem garantia: ordem de sair em 15 dias", prazo: "15 dias" },
        { de: "Depois da sentença: 30 dias, ou 15, pra sair", prazo: "30 ou 15 dias" },
        { de: "Morte na família adia o despejo por 30 dias", prazo: "30 dias" },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar do aluguel",
    itens: [
      "Contrato de locação assinado",
      "Descrição do estado do imóvel na entrada, com fotos, se houver",
      "Recibos de aluguel com cada valor separado",
      "Boletos e comprovantes do condomínio, com a previsão orçamentária, se pedir",
      "Comprovante da caução depositada na poupança, se houver",
      "Aviso de saída por escrito, com a data de entrega",
      "Documento do empregador sobre a transferência, se for o seu caso",
      "Citação ou intimação da Justiça, se chegar",
    ],
  },
  cuidados: [
    { titulo: "Aviso de saída sempre por escrito", texto: "Na transferência de emprego e no contrato por prazo indeterminado, a lei fala em aviso por escrito, com 30 dias de antecedência. Sem o aviso, no prazo indeterminado, o dono pode cobrar um mês de aluguel e encargos." },
    { titulo: "Sem data no contrato, o aluguel vence no 6º dia útil", texto: "Se o contrato não fixa o dia de pagamento, o aluguel do mês vence até o 6º dia útil do mês seguinte." },
    { titulo: "A lei não dá prazo pra devolver a caução", texto: "A gente não achou na lei um prazo pra devolver a caução no fim do contrato. O que a lei diz é que ela fica na poupança e o rendimento é do inquilino." },
    { titulo: "Imóvel à venda", texto: "O inquilino tem preferência pra comprar, nas mesmas condições oferecidas a outros, e 30 dias pra aceitar a proposta inteira. Se outra pessoa comprar, ela pode encerrar o contrato dando 90 dias pra desocupar, a não ser que o contrato tenha prazo, cláusula de vigência em caso de venda e esteja averbado na matrícula do imóvel." },
    { titulo: "Obras feitas pelo inquilino", texto: "Se o contrato não disser o contrário, obra necessária feita pelo inquilino é indenizada, mesmo sem autorização, e obra útil também, se autorizada. Obra só de enfeite não é indenizada, mas pode ser retirada no fim se não danificar o imóvel." },
  ],
  faq: [
    { p: "Multa rescisória de aluguel: como funciona?", r: "É a multa que está no contrato, proporcional ao tempo de contrato cumprido. Se o contrato não fixa multa, quem decide é o juiz. Quem foi transferido pelo empregador pra outro lugar e avisa por escrito com 30 dias não paga multa. A gente não calcula o valor." },
    { p: "Quem paga o condomínio no aluguel?", r: "O inquilino paga as despesas ordinárias, as do dia a dia do prédio. O dono paga as extraordinárias, como obras na estrutura, pintura da fachada e a formação do fundo de reserva." },
    { p: "Caução de aluguel: como funciona a devolução?", r: "A caução em dinheiro é de no máximo 3 aluguéis e fica depositada em poupança. Quando ela é levantada, o rendimento é do inquilino. A gente não achou na lei um prazo pra devolução." },
    { p: "Aviso prévio de aluguel é de 30 dias?", r: "No contrato por prazo indeterminado, sim: o inquilino avisa por escrito com pelo menos 30 dias de antecedência. Sem o aviso, o dono pode cobrar um mês de aluguel e encargos. Durante o prazo do contrato, sair antes gera a multa proporcional." },
    { p: "Reajuste de aluguel: de quanto em quanto tempo?", r: "No mínimo a cada 12 meses: reajuste com prazo menor que um ano é nulo. O aluguel não pode ser atrelado ao câmbio nem ao salário mínimo. Depois de 3 anos sem acordo, dono ou inquilino podem pedir revisão na Justiça." },
    { p: "Quem paga o IPTU do imóvel alugado?", r: "Pela lei, o dono. O contrato pode passar o IPTU pro inquilino, mas tem que dizer isso de forma expressa." },
    { p: "O dono pode pedir o imóvel antes do fim do contrato?", r: "Durante o prazo combinado, não. A lei permite desfazer a locação antes por acordo, infração do contrato ou da lei, falta de pagamento ou reparo urgente exigido pelo poder público, e o pedido é sempre por ação de despejo." },
    { p: "Inquilino pode pedir usucapião?", r: "A [usucapião](/guias/usucapiao-como-funciona) exige possuir o imóvel como seu, e quem aluga tem a posse de forma temporária, por causa do contrato. O Código Civil diz que a posse mantém o caráter com que começou, salvo prova em contrário. Num caso de 2022, a Terceira Turma do STJ entendeu que a posse mudou de caráter porque os moradores ficaram décadas no imóvel sem contrato de locação regular e sem pagar aluguel: é entendimento do tribunal naquele caso, não regra escrita na lei." },
    { p: "Inquilino abandonou o imóvel: o que fazer?", r: "Pela Lei do Inquilinato, seja qual for o motivo do fim da locação, o dono pede o imóvel de volta por ação de despejo. Se o imóvel é abandonado depois que a ação já começou, o dono pode retomar a posse. Conta de luz, gás, água e esgoto é obrigação do inquilino." },
    { p: "Inquilino é obrigado a pintar o imóvel?", r: "A Lei do Inquilinato não fala em pintar o imóvel alugado na devolução. Ela diz que o inquilino devolve o imóvel no estado em que recebeu, sem contar o desgaste do uso normal. Pra comparar, o inquilino pode pedir ao dono, na entrada, uma descrição detalhada do estado do imóvel, com os defeitos que já existem." },
    { p: "Eu não tenho contrato de aluguel. Quais são meus direitos?", r: "A Lei do Inquilinato vale também pro aluguel combinado de boca: ela fala em locação ajustada verbalmente ou por escrito. No combinado verbal com prazo de menos de 30 meses, quando o prazo acaba a locação continua por prazo indeterminado, e o dono só retoma o imóvel nos casos que a lei lista. O dono tem que dar recibo com cada valor pago, sem recibo genérico." },
  ],
  ajuda: "Se chegar uma citação de despejo, procure logo a Defensoria Pública, se não puder pagar advogado, ou um advogado: os prazos contam a partir dela. Em briga sobre multa, caução ou despesas sem acordo entre as partes, quem resolve é a Justiça, e a Defensoria ou um advogado orientam. Este guia organiza as regras da Lei do Inquilinato e aponta o artigo. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o contrato, a descrição do estado do imóvel, os recibos e os avisos por escrito, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Prazo pra devolver a caução em dinheiro no fim do contrato: não achamos na lei.",
    "Se é obrigatório fazer vistoria escrita na entrada e na saída: não achamos na lei.",
    "Qual índice de reajuste vale quando o contrato não diz.",
    "Se os prazos da ação de despejo, como os 15 dias pra pagar, contam em dias corridos ou em dias úteis.",
    "Os outros casos em que o dono pode retomar o contrato de menos de 30 meses, como uso próprio e obras: lemos só a regra dos 5 anos.",
    "Regras da locação por temporada e da locação comercial: fora deste guia.",
    "Leis estaduais e municipais e decisões de tribunal sobre aluguel: não lemos nenhuma.",
  ],
  relacionados: ["acao-de-despejo-prazos", "mudei-de-endereco", "corte-de-energia-falta-de-pagamento", "nome-sujo-negativacao-e-prazo", "usucapiao-como-funciona"],
};
