// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Este guia ainda não existe no app: todos os passos são inline e
// seguem docs/pesquisa/guia-aluguel.md (consulta de 29/11/2026), só itens marcados [li na fonte]:
// Lei 8.245/1991 (Lei do Inquilinato), arts. 4º a 9º, 17 a 23, 26 a 28, 35 a 39, 42, 43, 46, 47, 59,
// 62, 63 e 65, e Lei 10.192/2001, art. 2º, lidas no Planalto.
// Foco na locação residencial. Sem valor de multa, aluguel ou reajuste calculado. Sem linha do tempo:
// os prazos contam de datas diferentes (aviso, citação, sentença), e os do processo podem contar em dias úteis.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const LIDO = { consultadoEm: D, status: "lido" as const };
const LEI = (art: string) => ({ nome: `Lei 8.245/1991 (Lei do Inquilinato), ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l8245.htm", ...LIDO });
const L10192 = { nome: "Lei 10.192/2001, art. 2º, caput e § 1º", url: "https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10192.htm", ...LIDO };

export const guia: GuiaSite = {
  slug: "aluguel-direitos-do-inquilino",
  ordem: 24,
  categoria: "casa",
  pergunta: "Aluguel: quais são os direitos do inquilino",
  tituloSeo: "Direitos do inquilino: multa, caução, condomínio e reajuste",
  descricao: "Uma garantia só, caução de até 3 aluguéis, multa proporcional, aviso de 30 dias pra sair e quem paga o condomínio. Cada regra com o artigo da lei.",
  resumo: "A Lei do Inquilinato diz o que o dono do imóvel pode pedir de garantia, quem paga cada despesa, como sair antes do fim do contrato e quais são os prazos do despejo. Aqui estão as regras que mais aparecem, com o artigo de cada uma.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "casa",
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
        {
          titulo: "Só uma garantia por contrato",
          texto: "As garantias da lei são caução, fiador, seguro-fiança e cessão de cotas de fundo de investimento. Pedir mais de uma no mesmo contrato é proibido: a exigência é nula, e exigir duas é contravenção penal.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 37"), nome: "Lei 8.245/1991 (Lei do Inquilinato), art. 37 e art. 43, II" },
        },
        {
          titulo: "Caução em dinheiro: no máximo 3 aluguéis",
          texto: "A caução em dinheiro não pode passar do valor de 3 meses de aluguel. Ela fica depositada em caderneta de poupança, e o rendimento é do inquilino quando o dinheiro é levantado.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 38, § 2º"),
        },
        {
          titulo: "A garantia vale até a entrega do imóvel",
          texto: "Se o contrato não disser outra coisa, a garantia continua valendo até o imóvel ser devolvido, mesmo que o contrato passe a ser por prazo indeterminado.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 39"),
        },
        {
          titulo: "Sem garantia, o aluguel pode ser cobrado adiantado",
          texto: "Com garantia, o dono não pode cobrar o aluguel adiantado, e fazer isso é contravenção penal. Sem nenhuma garantia, ele pode exigir o aluguel e os encargos até o 6º dia útil do mês que vai começar. A locação por temporada tem regra própria.",
          prazo: "até o 6º dia útil",
          tipoPrazo: "legal",
          fonte: { ...LEI("art. 42"), nome: "Lei 8.245/1991 (Lei do Inquilinato), arts. 20, 42 e 43, III" },
        },
      ],
    },
    {
      id: "sair",
      curto: "Sair",
      titulo: "Sair antes ou no fim do contrato",
      passos: [
        {
          titulo: "Devolver antes do fim: multa proporcional",
          texto: "Durante o prazo do contrato, o dono não pode pedir o imóvel de volta. O inquilino pode devolver, pagando a multa do contrato, proporcional ao tempo de contrato já cumprido. Se o contrato não fixa multa, quem decide é o juiz. A gente não calcula o valor.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 4º"),
        },
        {
          titulo: "Transferido pelo emprego: sem multa, com aviso de 30 dias",
          texto: "Não há multa quando a devolução é porque o empregador, privado ou público, transferiu você pra trabalhar em outro lugar, diferente daquele onde o contrato começou. Pra isso, avise o dono por escrito com pelo menos 30 dias de antecedência.",
          prazo: "30 dias antes",
          tipoPrazo: "legal",
          fonte: LEI("art. 4º, parágrafo único"),
        },
        {
          titulo: "Contrato por prazo indeterminado: aviso por escrito de 30 dias",
          texto: "Quando o contrato está por prazo indeterminado, o inquilino pode encerrar avisando o dono por escrito com pelo menos 30 dias de antecedência. Sem o aviso, o dono pode cobrar um mês de aluguel e encargos.",
          prazo: "30 dias antes",
          tipoPrazo: "legal",
          fonte: LEI("art. 6º"),
        },
        {
          titulo: "Contrato de 30 meses ou mais",
          texto: "Contrato escrito de 30 meses ou mais termina no fim do prazo, sem precisar de aviso. Se o inquilino continua no imóvel por mais de 30 dias sem o dono se opor, o contrato segue por prazo indeterminado, com as mesmas cláusulas. Aí o dono pode encerrar a qualquer tempo, dando 30 dias pra desocupar.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: LEI("art. 46"),
        },
        {
          titulo: "Contrato de menos de 30 meses",
          texto: "Contrato de menos de 30 meses, escrito ou verbal, se renova sozinho por prazo indeterminado quando o prazo acaba. Depois disso, o dono só pode retomar o imóvel nos casos que a lei lista. Um deles é quando a locação passa de 5 anos seguidos.",
          tipoPrazo: "legal",
          fonte: LEI("art. 47"),
        },
      ],
    },
    {
      id: "despesas",
      curto: "Despesas",
      titulo: "Quem paga o quê",
      intro: "A lei divide as despesas entre inquilino e dono. Em alguns pontos, como impostos e taxas do imóvel, o contrato pode dizer outra coisa.",
      passos: [
        {
          titulo: "Condomínio do dia a dia: o inquilino",
          texto: "O inquilino paga as despesas ordinárias de condomínio, as da administração do prédio: salários dos funcionários, água, luz e limpeza das áreas comuns, manutenção de elevador e pequenos reparos. Ele pode exigir, a qualquer tempo, a prova de que essas despesas foram previstas no orçamento e divididas mês a mês.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 23, XII, §§ 1º e 2º"),
        },
        {
          titulo: "Obras e fundo de reserva: o dono",
          texto: "O dono paga as despesas extraordinárias de condomínio, as que não são da manutenção de rotina: reforma da estrutura do prédio, pintura da fachada, obras pra repor a habitabilidade, instalação de equipamento de segurança, de incêndio, de interfone ou de lazer, decoração e paisagismo das áreas comuns e a formação do fundo de reserva.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 22, X e parágrafo único"),
        },
        {
          titulo: "Impostos e taxas do imóvel: o dono, se o contrato não mudar",
          texto: "Os impostos e taxas do imóvel, como o IPTU, e o seguro complementar contra fogo são do dono, a não ser que o contrato diga expressamente que o inquilino paga.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 22, VIII"),
        },
        {
          titulo: "Taxa da imobiliária e da análise de cadastro: o dono",
          texto: "A taxa de administração da imobiliária e a de intermediação são do dono. A lei inclui aí o custo de checar a ficha de quem quer alugar e do fiador.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 22, VII"),
        },
        {
          titulo: "Luz, água, gás, telefone e seguro-fiança: o inquilino",
          texto: "O inquilino paga o consumo de luz, gás, água e esgoto, o telefone e, se essa for a garantia, o seguro-fiança.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 23, VIII e XI"),
        },
        {
          titulo: "Recibo com cada valor",
          texto: "O dono tem que dar recibo que mostre cada valor pago, sem recibo genérico. E, quando o inquilino pedir, tem que mostrar os comprovantes das despesas que está cobrando.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 22, VI e IX"),
        },
      ],
    },
    {
      id: "reajuste",
      curto: "Reajuste",
      titulo: "Reajuste do aluguel",
      passos: [
        {
          titulo: "Reajuste no máximo uma vez por ano",
          texto: "Cláusula de reajuste com prazo menor que um ano é nula. O reajuste por índice de preços é permitido nos contratos de um ano ou mais.",
          prazo: "a cada 12 meses, no mínimo",
          tipoPrazo: "legal",
          fonte: L10192,
        },
        {
          titulo: "Valor livre, com limites",
          texto: "O valor do aluguel é combinado livremente, mas não pode ser em moeda estrangeira nem atrelado ao câmbio ou ao salário mínimo. Dono e inquilino podem, de comum acordo, mudar o valor ou a cláusula de reajuste.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 17"), nome: "Lei 8.245/1991 (Lei do Inquilinato), arts. 17 e 18" },
        },
        {
          titulo: "Revisão na Justiça depois de 3 anos",
          texto: "Sem acordo, depois de 3 anos de contrato ou do último acordo de valor, dono ou inquilino podem pedir ao juiz a revisão do aluguel, pra ajustar ao preço de mercado.",
          prazo: "depois de 3 anos",
          tipoPrazo: "legal",
          fonte: LEI("art. 19"),
        },
      ],
    },
    {
      id: "devolucao",
      curto: "Vistoria",
      titulo: "Vistoria, reparos e devolução",
      intro: "A gente não achou na lei uma vistoria escrita obrigatória. O que a lei dá é o direito de pedir a descrição do estado do imóvel e a regra de como devolver.",
      passos: [
        {
          titulo: "Descrição do estado do imóvel na entrada",
          texto: "O inquilino pode pedir ao dono, na entrega do imóvel, uma descrição detalhada do estado dele, com os defeitos que já existem.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 22, V"),
        },
        {
          titulo: "Devolver como recebeu, menos o desgaste normal",
          texto: "No fim da locação, o inquilino devolve o imóvel no estado em que recebeu. O desgaste do uso normal não conta.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 23, III"),
        },
        {
          titulo: "Vistoria do dono: com dia e hora combinados",
          texto: "O dono, ou quem ele mandar, pode vistoriar o imóvel, desde que dia e hora sejam combinados antes. Se o imóvel estiver à venda, o inquilino também precisa permitir visitas.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 23, IX"),
        },
        {
          titulo: "Reparo urgente que demora: desconto ou saída",
          texto: "Reparo urgente que cabe ao dono tem que ser aceito pelo inquilino. Se durar mais de 10 dias, o inquilino tem direito a desconto no aluguel, proporcional aos dias a mais. Se passar de 30 dias, ele pode encerrar o contrato.",
          prazo: "10 e 30 dias",
          tipoPrazo: "legal",
          fonte: LEI("art. 26"),
        },
      ],
    },
    {
      id: "despejo",
      curto: "Despejo",
      titulo: "Despejo: o básico",
      intro: "Os prazos do despejo contam de datas do processo, como a citação e a sentença. Por isso a gente não calcula o dia.",
      passos: [
        {
          titulo: "Despejo só pela Justiça",
          texto: "Seja qual for o motivo do fim da locação, o dono pede o imóvel de volta por ação de despejo. A lei permite desfazer a locação por acordo, por infração da lei ou do contrato, por falta de pagamento do aluguel e encargos e pra reparos urgentes exigidos pelo poder público.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 5º"), nome: "Lei 8.245/1991 (Lei do Inquilinato), arts. 5º e 9º" },
        },
        {
          titulo: "Falta de pagamento: 15 dias pra pagar tudo e evitar o despejo",
          texto: "Na ação por falta de pagamento, o inquilino ou o fiador podem evitar o despejo depositando em juízo, em 15 dias contados da citação, tudo o que deve: os aluguéis que vencerem até o depósito, as multas do contrato, os juros, as custas e os honorários do advogado do dono, de 10% se o contrato não disser outro valor. Isso não vale se o inquilino já usou essa saída nos 24 meses antes da ação.",
          prazo: "15 dias da citação",
          tipoPrazo: "legal",
          fonte: LEI("art. 62, II e parágrafo único"),
        },
        {
          titulo: "Contrato sem garantia: ordem de sair em 15 dias",
          texto: "Se o contrato não tem garantia e o aluguel atrasa, o juiz pode mandar desocupar em 15 dias, logo no começo da ação e sem ouvir o inquilino antes, se o dono depositar caução de 3 aluguéis. Dentro desses 15 dias, o inquilino evita a saída depositando em juízo tudo o que deve.",
          prazo: "15 dias",
          tipoPrazo: "legal",
          fonte: LEI("art. 59, § 1º, IX, e § 3º"),
        },
        {
          titulo: "Depois da sentença: 30 dias, ou 15, pra sair",
          texto: "Com a ação julgada a favor do dono, o mandado de despejo dá 30 dias pra sair por conta própria. O prazo cai pra 15 dias quando o despejo é por um dos motivos do art. 9º, como a falta de pagamento, ou quando passaram mais de 4 meses entre a citação e a sentença.",
          prazo: "30 ou 15 dias",
          tipoPrazo: "legal",
          fonte: LEI("art. 63"),
        },
        {
          titulo: "Morte na família adia o despejo por 30 dias",
          texto: "O despejo não pode ser executado até o 30º dia depois da morte do cônjuge, de pais ou avós, de filhos ou netos, ou de irmão de qualquer pessoa que mora no imóvel.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: LEI("art. 65, § 2º"),
        },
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
  relacionados: ["mudei-de-endereco", "nome-sujo-negativacao-e-prazo", "como-cancelar-plano-ou-assinatura"],
};
