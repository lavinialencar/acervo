// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: os passos de despejo do app (app/src/data/guias/aluguel.ts)
// ficam no guia de aluguel; aqui todo passo é inline, com os mesmos prazos e artigos. Os fatos seguem
// docs/pesquisa/guia-acao-de-despejo.md (consulta de 03/12/2026): Lei 8.245/1991 (Lei do Inquilinato),
// arts. 4º, 5º, 8º, 9º, 40, 46, 47, 56 a 66, lida no texto vigente (cópia local de normas.leg.br, conferida
// com a página do Planalto), e Lei 9.099/1995, art. 3º, III. Visão do inquilino e do dono do imóvel.
// Sem valor de aluguel, caução ou honorário calculado. Sem data calculada: os prazos contam do aviso,
// da citação, da intimação ou da notificação do mandado, e a lei não diz aqui se contam em dias úteis.
import type { GuiaSite } from "../data/tipos";

const D = "2026-12-03";
const URL8245 = "https://www.planalto.gov.br/ccivil_03/leis/l8245.htm";
const L = (art: string) => ({ nome: `Lei 8.245/1991 (Lei do Inquilinato), ${art}`, url: URL8245, consultadoEm: D, status: "lido" as const });
const L9099 = { nome: "Lei 9.099/1995, art. 3º, III", url: "https://www.planalto.gov.br/ccivil_03/leis/l9099.htm", consultadoEm: D, status: "lido" as const };
const FORUM = { nome: "Fórum da cidade onde fica o imóvel" };

export const guia: GuiaSite = {
  slug: "acao-de-despejo-prazos",
  ordem: 61,
  categoria: "casa",
  pergunta: "Ação de despejo: quando acontece e quais são os prazos",
  tituloSeo: "Ação de despejo: motivos e prazos da Lei do Inquilinato",
  descricao: "Quem deve tem 15 dias pra pagar e evitar o despejo. Depois da sentença, são 30 dias pra sair, ou 15. Todos os prazos em ordem, com o artigo da lei.",
  resumo: "Seja qual for o motivo, o dono só tira o inquilino do imóvel por ação de despejo na Justiça. A Lei do Inquilinato diz quando o dono pode pedir o imóvel, como o inquilino pode evitar a saída pagando o que deve em 15 dias e quanto tempo há pra sair depois da sentença: 30 dias, ou 15 em alguns casos. Aqui está cada prazo, pros dois lados, com o artigo.",
  publicadoEm: D,
  conferidoEm: D,
  desenho: "balanca",
  tema: "moradia",
  linha: {
    titulo: "As etapas do despejo",
    resumo: "As etapas do despejo",
    nota: "Cada prazo conta de um momento diferente: o aviso do dono, a citação, a intimação ou a notificação do mandado. Por isso a gente não calcula datas. A Lei do Inquilinato não diz se esses prazos contam em dias corridos ou úteis.",
    marcos: [
      { quando: "Aviso de 30 dias", titulo: "Denúncia vazia: o dono encerra o contrato e dá 30 dias pra sair", tipoPrazo: "legal", ancora: "motivos" },
      { quando: "Citação", titulo: "A ação de despejo começa e o inquilino é citado", tipoPrazo: "sem_prazo", ancora: "falta-de-pagamento" },
      { quando: "15 dias", titulo: "Aluguel atrasado: pagar tudo em juízo, contados da citação, e evitar o despejo", tipoPrazo: "legal", ancora: "falta-de-pagamento" },
      { quando: "Sentença", titulo: "O juiz julga e manda expedir o mandado de despejo", tipoPrazo: "sem_prazo", ancora: "sentenca" },
      { quando: "30 ou 15 dias", titulo: "Prazo pra sair por conta própria, contado da notificação", tipoPrazo: "legal", ancora: "sentenca" },
      { quando: "Fim do prazo", titulo: "Despejo forçado, se o imóvel não foi desocupado", tipoPrazo: "sem_prazo", ancora: "sentenca" },
    ],
  },
  secoes: [
    {
      id: "motivos",
      curto: "Motivos",
      nome: "Por que o dono pode pedir",
      resumo: "Os motivos da lei",
      titulo: "Quando o dono pode pedir o imóvel de volta",
      intro: "O motivo muda o caminho e o prazo. A lei separa os motivos que valem em qualquer contrato dos que dependem do prazo do contrato.",
      passos: [
        {
          titulo: "Despejo é sempre por ação na Justiça",
          texto: "Seja qual for o motivo do fim da locação, a ação do dono pra reaver o imóvel é a ação de despejo. Ela corre no fórum da cidade onde fica o imóvel, a não ser que o contrato tenha escolhido outro.",
          tipoPrazo: "sem_prazo",
          onde: FORUM,
          fonte: L("art. 5º e art. 58, II"),
        },
        {
          titulo: "Quatro motivos valem em qualquer contrato",
          texto: "A locação pode ser desfeita a qualquer tempo por acordo entre as partes, por infração da lei ou do contrato, por falta de pagamento do aluguel e dos encargos e pra reparos urgentes exigidos pelo poder público que não dão pra fazer com o inquilino no imóvel, ou que ele não deixa fazer. Durante o prazo do contrato, o dono não pode pedir o imóvel de volta, a não ser nesses casos.",
          tipoPrazo: "sem_prazo",
          fonte: L("arts. 4º e 9º"),
        },
        {
          titulo: "Contrato de 30 meses ou mais: aviso de 30 dias depois que vira prazo indeterminado",
          texto: "O contrato escrito de 30 meses ou mais acaba no fim do prazo, sem precisar de aviso. Se o inquilino fica mais de 30 dias depois disso sem oposição do dono, a locação continua por prazo indeterminado. A partir daí o dono pode encerrar a qualquer tempo, dando 30 dias pra desocupar. É a chamada denúncia vazia: não precisa de motivo.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: L("art. 46, caput e §§ 1º e 2º"),
        },
        {
          titulo: "Contrato de menos de 30 meses, ou de boca: só nos casos da lei",
          texto: "Quando o contrato é verbal ou escrito com menos de 30 meses, no fim do prazo ele continua sozinho por prazo indeterminado. O dono só retoma o imóvel nos quatro motivos de qualquer contrato; no fim do contrato de trabalho, quando a moradia era ligada ao emprego; pra uso próprio, do cônjuge ou companheiro, ou pra moradia de pais, avós, filhos ou netos que não tenham imóvel próprio; pra demolir ou fazer obra aprovada que aumente a área em pelo menos 20%; ou quando a locação passou de 5 anos seguidos.",
          prazo: "mais de 5 anos",
          tipoPrazo: "legal",
          fonte: L("art. 47"),
        },
        {
          titulo: "Imóvel vendido: o comprador pode pedir com 90 dias",
          texto: "Se o imóvel é vendido durante a locação, quem comprou pode encerrar o contrato dando 90 dias pra desocupar. Ele tem de fazer isso nos 90 dias seguintes ao registro da venda; depois, a lei presume que aceitou manter a locação. A exceção é o contrato com prazo determinado, com cláusula de vigência em caso de venda e averbado na matrícula do imóvel.",
          prazo: "90 dias",
          tipoPrazo: "legal",
          fonte: L("art. 8º, caput e § 2º"),
        },
        {
          titulo: "Garantia que acabou: 30 dias pra apresentar outra",
          texto: "Quando a garantia deixa de existir, por exemplo com a morte ou a saída do fiador, o dono pode notificar o inquilino pra apresentar uma garantia nova em 30 dias. Sem ela, a locação pode ser desfeita, e a lei permite a liminar de desocupação.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: L("art. 40, caput e parágrafo único, e art. 59, § 1º, VII"),
        },
        {
          titulo: "Imóvel comercial: também 30 dias no prazo indeterminado",
          texto: "Na locação não residencial, o contrato com prazo acaba no fim do prazo. Se o inquilino fica mais de 30 dias sem oposição, ela continua sem prazo, e o dono pode encerrar por escrito, dando 30 dias pra desocupar. Este guia trata sobretudo da locação de moradia.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: L("arts. 56 e 57"),
        },
      ],
    },
    {
      id: "falta-de-pagamento",
      curto: "Atraso",
      nome: "Aluguel atrasado",
      resumo: "15 dias pra pagar tudo",
      titulo: "Aluguel atrasado: como evitar o despejo",
      intro: "Na ação por falta de pagamento, a lei dá ao inquilino e ao fiador uma saída: pagar tudo em juízo. É o que se chama de purgar a mora.",
      passos: [
        {
          titulo: "Despejo e cobrança podem vir juntos",
          texto: "O dono pode pedir o fim da locação e a cobrança dos aluguéis na mesma ação, com o cálculo da dívida na petição. O inquilino é citado pro pedido de despejo, e o inquilino e os fiadores, pra cobrança.",
          tipoPrazo: "sem_prazo",
          fonte: L("art. 62, I"),
        },
        {
          titulo: "15 dias da citação pra pagar tudo e evitar o despejo",
          texto: "O inquilino ou o fiador evitam o fim da locação depositando em juízo, em 15 dias contados da citação, a dívida atualizada: os aluguéis e encargos que vencerem até o depósito, as multas do contrato, os juros, as custas e os honorários do advogado do dono, de 10% se o contrato não disser outro valor.",
          prazo: "15 dias da citação",
          tipoPrazo: "legal",
          onde: FORUM,
          fonte: L("art. 62, II"),
        },
        {
          titulo: "O dono disse que faltou: 10 dias pra completar",
          texto: "Se o dono alega que o depósito não cobre tudo e mostra a diferença, o inquilino pode completar em 10 dias, contados da intimação. Se não completar, a ação continua pela diferença, e o dono pode levantar o que já foi depositado.",
          prazo: "10 dias da intimação",
          tipoPrazo: "legal",
          fonte: L("art. 62, III e IV"),
        },
        {
          titulo: "Os aluguéis do processo também são depositados",
          texto: "Os aluguéis que vencem até a sentença têm de ser depositados no processo, em cada vencimento. O dono pode levantar os que não estão em discussão.",
          tipoPrazo: "sem_prazo",
          fonte: L("art. 62, V"),
        },
        {
          titulo: "Essa saída vale uma vez a cada 24 meses",
          texto: "O pagamento pra evitar o despejo não é aceito se o inquilino já usou essa saída nos 24 meses antes da ação.",
          prazo: "24 meses",
          tipoPrazo: "legal",
          fonte: L("art. 62, parágrafo único"),
        },
      ],
    },
    {
      id: "liminar",
      curto: "Liminar",
      resumo: "Sair em 15 dias",
      titulo: "Liminar: sair em 15 dias, logo no começo da ação",
      intro: "Em alguns casos o juiz pode mandar desocupar no começo do processo, antes de ouvir o inquilino. A lei lista quais são.",
      passos: [
        {
          titulo: "Liminar de 15 dias, com caução de 3 aluguéis",
          texto: "O juiz concede a ordem de desocupar em 15 dias, sem ouvir antes o inquilino, se o dono depositar caução de 3 meses de aluguel e a ação tiver como único fundamento um dos casos da lista do passo seguinte.",
          prazo: "15 dias",
          tipoPrazo: "legal",
          fonte: L("art. 59, § 1º, caput"),
        },
        {
          titulo: "Os casos em que cabe a liminar",
          texto: "Acordo escrito de saída, assinado pelas partes e por 2 testemunhas, com prazo de pelo menos 6 meses, que não foi cumprido; fim do contrato de trabalho quando a moradia era ligada ao emprego; fim da locação por temporada, com a ação proposta em até 30 dias do fim; morte do inquilino sem quem tenha direito de continuar, com outras pessoas no imóvel; sublocatário que ficou depois do fim da locação; reparos urgentes exigidos pelo poder público; falta de garantia nova depois da notificação de 30 dias; fim do prazo da locação comercial, com a ação proposta em até 30 dias; e aluguel atrasado em contrato sem nenhuma garantia.",
          tipoPrazo: "sem_prazo",
          fonte: L("art. 59, § 1º, I a IX"),
        },
        {
          titulo: "Contrato sem garantia: pagar tudo nos 15 dias derruba a liminar",
          texto: "Quando a liminar é por aluguel atrasado em contrato sem garantia, o inquilino evita o fim da locação e a saída se, dentro dos 15 dias que recebeu pra desocupar, depositar em juízo tudo o que deve, do mesmo jeito do pagamento pra evitar o despejo.",
          prazo: "15 dias",
          tipoPrazo: "legal",
          fonte: L("art. 59, § 3º"),
        },
      ],
    },
    {
      id: "concordar",
      curto: "Concordar",
      nome: "Concordar em sair",
      resumo: "Em certos casos, 6 meses e sem honorários",
      titulo: "Concordar em sair: 6 meses e sem honorários",
      passos: [
        {
          titulo: "Concordou no prazo da defesa: 6 meses pra sair",
          texto: "Na ação de denúncia vazia do contrato de 30 meses ou mais, ou no pedido pra uso próprio ou pra obra, se o inquilino concorda em sair dentro do prazo da contestação, o juiz dá 6 meses pra desocupar, contados da citação. Se ele sai nesse prazo, não paga custas nem os honorários de 20% do valor da causa. Se não sai, é expedido o mandado de despejo.",
          prazo: "6 meses da citação",
          tipoPrazo: "legal",
          fonte: L("art. 61"),
        },
        {
          titulo: "Despejo pra uso próprio pode ir ao Juizado",
          texto: "A lei dos Juizados Especiais inclui a ação de despejo pra uso próprio entre as causas do Juizado Especial Cível.",
          tipoPrazo: "sem_prazo",
          fonte: L9099,
        },
      ],
    },
    {
      id: "sentenca",
      curto: "Sentença",
      nome: "Depois da sentença",
      resumo: "30 ou 15 dias pra sair",
      titulo: "Depois da sentença: o prazo pra sair",
      intro: "Julgada a ação a favor do dono, o juiz manda expedir o mandado de despejo, que diz o prazo pra sair por conta própria.",
      passos: [
        {
          titulo: "30 dias pra sair por conta própria",
          texto: "O mandado de despejo dá 30 dias pra desocupar o imóvel voluntariamente. O prazo conta da notificação.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: L("art. 63, caput, e art. 65, caput"),
        },
        {
          titulo: "O prazo cai pra 15 dias em alguns casos",
          texto: "São 15 dias quando passaram mais de 4 meses entre a citação e a sentença, ou quando o despejo foi por um dos motivos que valem em qualquer contrato (acordo, infração, falta de pagamento, reparos urgentes) ou pela denúncia vazia do contrato de 30 meses ou mais.",
          prazo: "15 dias",
          tipoPrazo: "legal",
          fonte: L("art. 63, § 1º"),
        },
        {
          titulo: "Recorrer não segura o despejo",
          texto: "O recurso contra a sentença de despejo não suspende a ordem. O dono pode executar o despejo antes do fim do processo dando caução de 6 a 12 meses de aluguel. Nos despejos pelos motivos que valem em qualquer contrato, como a falta de pagamento, essa caução não é exigida.",
          tipoPrazo: "sem_prazo",
          fonte: L("art. 58, V, e art. 64"),
        },
        {
          titulo: "Morte na família adia o despejo por 30 dias",
          texto: "O despejo não pode ser executado até o 30º dia depois da morte do cônjuge, de pais ou avós, de filhos ou netos, ou de irmão de qualquer pessoa que mora no imóvel.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: L("art. 65, § 2º"),
        },
        {
          titulo: "Acabou o prazo: despejo forçado",
          texto: "Terminado o prazo do mandado, o despejo é feito, se preciso com uso de força, inclusive arrombamento. Se o inquilino não retira os móveis, eles ficam com um depositário.",
          tipoPrazo: "sem_prazo",
          fonte: L("art. 65, caput e § 1º"),
        },
        {
          titulo: "Imóvel abandonado durante a ação",
          texto: "Se o imóvel é abandonado depois que a ação começou, o dono pode retomar a posse.",
          tipoPrazo: "sem_prazo",
          fonte: L("art. 66"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar, de um lado ou do outro",
    itens: [
      "Contrato de locação, se houver, com o prazo e a garantia",
      "Recibos e comprovantes de cada aluguel pago",
      "Aviso ou notificação por escrito, com a data em que foi entregue",
      "Citação, intimação ou mandado de despejo que chegar, com a data",
      "Comprovante de depósito judicial, se pagar pra evitar o despejo",
      "Documentos da garantia: fiança, caução ou seguro-fiança",
      "Matrícula do imóvel, se o pedido for pra uso próprio, obra ou venda",
    ],
  },
  cuidados: [
    { titulo: "Despejo só pela Justiça", texto: "Seja qual for o motivo, o dono só tira o inquilino do imóvel pela ação de despejo. A desocupação forçada vem depois do prazo dado pelo juiz, na liminar ou no mandado." },
    { titulo: "Os 15 dias contam da citação", texto: "O prazo pra pagar tudo e evitar o despejo conta da citação, não da data em que o aluguel venceu. E essa saída só vale uma vez a cada 24 meses." },
    { titulo: "Os 30 dias da denúncia vazia", texto: "Na moradia, a denúncia vazia vale no contrato de 30 meses ou mais que passou a prazo indeterminado, com 30 dias pra desocupar. No contrato de menos de 30 meses, o dono só retoma nos casos que a lei lista. No imóvel comercial, a lei pede o aviso por escrito." },
    { titulo: "Contrato sem garantia tem liminar", texto: "Se o contrato não tem fiador, caução nem seguro-fiança, o atraso no aluguel permite a ordem de sair em 15 dias logo no começo da ação. A saída, de novo, é depositar tudo nesses 15 dias." },
    { titulo: "Recurso não suspende", texto: "O recurso contra a sentença de despejo não suspende a ordem. Pra executar o despejo antes do fim do processo, o dono dá caução de 6 a 12 aluguéis, a não ser nos despejos por acordo, infração, falta de pagamento ou reparos urgentes, em que a caução não é exigida." },
  ],
  faq: [
    { p: "Quanto tempo o inquilino tem pra sair depois da ordem de despejo?", r: "O mandado dá 30 dias pra sair por conta própria, contados da notificação. São 15 dias quando passaram mais de 4 meses entre a citação e a sentença, ou quando o despejo foi por acordo, infração, falta de pagamento, reparos urgentes ou denúncia vazia do contrato de 30 meses ou mais." },
    { p: "Com quantos meses de aluguel atrasado pode haver despejo?", r: "A Lei do Inquilinato não fixa um número de meses. A falta de pagamento do aluguel e dos encargos já está entre os motivos que permitem desfazer a locação, e a ação de despejo é o caminho. Na ação, o inquilino tem 15 dias da citação pra pagar tudo em juízo e evitar o despejo." },
    { p: "Quanto tempo demora uma ação de despejo?", r: "A lei não fixa a duração do processo. Ela fixa os prazos de cada etapa: 15 dias da citação pra pagar e evitar o despejo, 15 dias na liminar, 6 meses quando o inquilino concorda em sair e 30 ou 15 dias depois da sentença." },
    { p: "O dono pode pedir o imóvel sem motivo?", r: "Pode, na denúncia vazia: no contrato escrito de 30 meses ou mais que passou a prazo indeterminado, com aviso de 30 dias. No contrato de menos de 30 meses, ou verbal, só nos casos da lei, como uso próprio, obra ou locação de mais de 5 anos seguidos. Os direitos do dia a dia do aluguel estão no guia de [direitos do inquilino](/guias/aluguel-direitos-do-inquilino)." },
    { p: "O fiador também é cobrado na ação de despejo?", r: "Na ação por falta de pagamento, o dono pode juntar o pedido de despejo e a cobrança. Os fiadores são citados pra cobrança e também podem pagar tudo em 15 dias pra evitar o fim da locação." },
    { p: "Ação de despejo precisa de advogado?", r: "A Lei do Inquilinato não diz. A ação de despejo pra uso próprio pode ir ao [Juizado Especial Cível](/guias/juizado-especial-pequenas-causas), onde, até 20 salários mínimos, dá pra ir sem advogado. Fora do Juizado, procure a Defensoria Pública ou um advogado." },
    { p: "Vendeu o imóvel alugado: o inquilino tem de sair?", r: "Quem comprou pode encerrar a locação dando 90 dias pra desocupar, se fizer isso nos 90 dias seguintes ao registro da venda. Não pode se o contrato tem prazo determinado, cláusula de vigência em caso de venda e está averbado na matrícula." },
  ],
  ajuda: "Se chegou uma citação de despejo, procure logo a Defensoria Pública, se não tem como pagar advogado, ou um advogado: os prazos de 15 dias contam da citação. Do lado do dono, quem entra com a ação também precisa de quem cuide do processo. Este guia organiza os prazos da Lei do Inquilinato e aponta o artigo. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o contrato, os recibos, os avisos e os papéis da Justiça, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se os prazos da ação de despejo, como os 15 dias pra pagar, contam em dias corridos ou em dias úteis: a Lei do Inquilinato não diz, e não lemos o Código de Processo Civil pra este guia.",
    "Quanto custa a ação: custas e honorários dependem do tribunal e do caso, e a gente não calcula.",
    "Regras da locação por temporada, de escolas, hospitais e entidades religiosas: só citadas, não detalhadas.",
    "Decisões de tribunal sobre despejo, como em caso de pessoa vulnerável: não lemos nenhuma.",
    "Leis estaduais e municipais e o funcionamento de cada fórum: não lemos.",
  ],
  relacionados: ["aluguel-direitos-do-inquilino", "juizado-especial-pequenas-causas", "usucapiao-como-funciona", "mudei-de-endereco"],
};
