// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia da declaração do MEI, então todo
// passo é inline. Os fatos seguem docs/pesquisa/guia-declaracao-anual-mei.md (consulta de 03/12/2026):
// LC 123/2006, arts. 18-A, 25-B, 36-A e 38, lida no texto vigente (cópia local de normas.leg.br e texto
// atualizado da Câmara, conferidos com o Planalto); página do serviço DASN-Simei no gov.br; notícia da
// Receita de 11/05/2026; Perguntas e Respostas MEI e Simei e Manual da DASN-Simei, da Receita.
// Conferência de 11/12/2026: a Resolução CGSN 140/2018 foi lida no texto compilado do sistema de normas da
// Receita (arts. 109, 117 e 118, com alterações até a CGSN 198/2026), e a LC 214/2025 no Planalto (arts. 517,
// 542 e 544, na redação da LC 227/2026). O prazo de maio, que a lei deixa pro CGSN, entra como "regulamento".
// Nenhum valor de imposto ou de multa é calculado. O teto do MEI fica no guia virei-autonomo-mei-e-carne-leao.
import type { GuiaSite } from "../data/tipos";

const D = "2026-12-03";
const C = "2026-12-11";
const N = "2026-12-31"; // virada do ano: art. 38 da LC 123 com a redação que vale a partir de 01/01/2027
const URL_CGSN = "https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=92278";
const CGSN = (art: string) => ({ nome: `Resolução CGSN 140/2018, ${art}`, url: URL_CGSN, consultadoEm: C, status: "lido" as const });
const URL_LC214 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm";
const URL_LC123 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm";
const MULTA_2027 = (art: string) => ({ nome: `LC 123/2006, art. 38, ${art}, na redação da LC 214/2025, art. 517`, url: URL_LC214, consultadoEm: N, status: "lido" as const });
const LC123 = (art: string) => ({ nome: `LC 123/2006, ${art}`, url: URL_LC123, consultadoEm: D, status: "lido" as const });
const URL_SERVICO = "https://www.gov.br/pt-br/servicos/declarar-receita-bruta-anual-para-o-mei";
const URL_PERGUNTAS = "https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/PerguntaoMEI.pdf";
const URL_NOTICIA = "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/maio/microempreendedor-individual-mei-tem-ate-31-de-maio-para-entregar-declaracao-anual";
const URL_MANUAL = "https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/Manual_DASN-SIMEI.pdf";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const SERVICO = F("gov.br, serviço Declarar receita bruta anual para o MEI (DASN-Simei), que cita a Resolução CGSN 140/2018", URL_SERVICO);
const NOTICIA = F("Receita Federal, notícia de 11/05/2026 sobre a DASN-Simei", URL_NOTICIA);
const ONDE = { nome: "App MEI ou Portal do Simples Nacional", url: URL_SERVICO };

export const guia: GuiaSite = {
  slug: "declaracao-anual-do-mei-dasn-simei",
  ordem: 62,
  categoria: "trabalho-e-renda",
  pergunta: "Declaração anual do MEI (DASN-Simei): prazo, multa e quem entrega",
  tituloSeo: "Declaração anual do MEI (DASN-Simei): prazo e multa",
  descricao: "Todo MEI entrega até o último dia de maio, mesmo sem faturar. Atraso: 2% ao mês, até 20%, com mínimo de R$ 50. E o que muda ao fechar ou sair do MEI.",
  resumo: "A DASN-Simei é a declaração anual do MEI, com o faturamento do ano anterior. Todo MEI entrega até o último dia de maio, mesmo que não tenha faturado nada. Entregar depois gera multa de 2% ao mês sobre os tributos declarados, até 20%, com mínimo de R$ 50. Quem fecha o MEI ou sai dele tem prazos próprios. Aqui está cada regra, com a fonte.",
  publicadoEm: D,
  conferidoEm: N,
  desenho: "calendario",
  tema: "imposto",
  linha: {
    titulo: "Os prazos da declaração do MEI",
    resumo: "A entrega, a saída do MEI e a baixa",
    nota: "A declaração de todo ano tem data fixa. Os outros prazos contam do mês do fato: o faturamento que passou do teto, a mudança que tirou você do MEI ou a baixa do CNPJ. Por isso a gente não calcula datas.",
    marcos: [
      { quando: "Janeiro", titulo: "A declaração do ano anterior fica disponível", tipoPrazo: "sem_prazo", ancora: "prazo" },
      { quando: "Até 31 de maio", titulo: "Entregar a DASN-Simei com os dados do ano anterior", tipoPrazo: "regulamento", ancora: "prazo" },
      { quando: "Mês seguinte", titulo: "Saiu do MEI: comunicar até o último dia útil do mês seguinte ao fato", tipoPrazo: "legal", ancora: "desenquadramento" },
      { quando: "depende da baixa", titulo: "Fechou o MEI: entregar a declaração de extinção", tipoPrazo: "regulamento", ancora: "baixa" },
    ],
  },
  secoes: [
    {
      id: "quem-entrega",
      curto: "Quem entrega",
      resumo: "Todo MEI, mesmo sem faturamento",
      titulo: "Quem entrega e o que a declaração informa",
      intro: "A DASN-Simei é a declaração anual da empresa MEI à Receita Federal. É curta: o faturamento do ano e se houve empregado.",
      passos: [
        {
          titulo: "Todo MEI entrega uma declaração por ano",
          texto: "A lei manda o MEI entregar à Receita Federal, todo ano, uma declaração única e simplificada, no prazo e no modelo aprovados pelo Comitê Gestor do Simples Nacional (CGSN). O que ela informa vale como confissão de dívida: imposto declarado e não pago pode ser cobrado com base nela.",
          tipoPrazo: "sem_prazo",
          fonte: LC123("art. 25-B"),
        },
        {
          titulo: "Mesmo sem faturamento",
          texto: "Segundo a Receita, entregam todos os que foram MEI em qualquer período do ano, mesmo sem ter faturado nada. Ficar parado não dispensa a declaração.",
          tipoPrazo: "sem_prazo",
          fonte: { ...NOTICIA, nome: "Receita Federal, notícia de 11/05/2026 sobre a DASN-Simei, e Perguntas e Respostas MEI e Simei, pergunta 3.6" },
        },
        {
          titulo: "O que a declaração informa",
          texto: "A receita bruta do ano, que é o total faturado, e a contratação de empregado, quando houver.",
          tipoPrazo: "sem_prazo",
          fonte: SERVICO,
        },
        {
          titulo: "Não é a declaração de imposto de renda",
          texto: "A DASN-Simei é da empresa. A declaração de imposto de renda da pessoa física é outra, com regras próprias: ser MEI, sozinho, não obriga nem dispensa de entregá-la.",
          tipoPrazo: "sem_prazo",
          fonte: F("Receita Federal, Perguntas e Respostas MEI e Simei, pergunta 3.6 (atualizado em 29/04/2025)", URL_PERGUNTAS),
        },
      ],
    },
    {
      id: "prazo",
      curto: "Prazo",
      nome: "Até quando",
      resumo: "Último dia de maio",
      titulo: "Até quando entregar",
      intro: "A lei deixa o prazo pro Comitê Gestor do Simples Nacional. A regra dele, na Resolução CGSN 140/2018, é o último dia de maio.",
      passos: [
        {
          titulo: "Até o último dia de maio, com os dados do ano anterior",
          texto: "A DASN-Simei vai até o último dia de maio de cada ano e traz o faturamento do ano anterior. A de 2025, por exemplo, foi até 31/05/2026.",
          prazo: "até 31 de maio",
          tipoPrazo: "regulamento",
          onde: ONDE,
          fonte: CGSN("art. 109, caput (redação da CGSN 183/2025)"),
        },
        {
          titulo: "Fim de semana não muda o prazo",
          texto: "Segundo a Receita, não importa se o dia é útil: se 31 de maio cai num sábado, domingo ou feriado, o prazo acaba nesse dia mesmo, sem ir pra frente nem pra trás.",
          tipoPrazo: "regulamento",
          fonte: F("Receita Federal, Perguntas e Respostas MEI e Simei, pergunta 3.9 (atualizado em 29/04/2025)", URL_PERGUNTAS),
        },
        {
          titulo: "Abre em janeiro do ano seguinte",
          texto: "A declaração de um ano fica disponível a partir de janeiro do ano seguinte. Entregar no mesmo ano só vale quando o MEI é fechado.",
          tipoPrazo: "sem_prazo",
          fonte: F("Receita Federal, Manual da DASN-Simei, item 2 (atualizado em setembro de 2024)", URL_MANUAL),
        },
        {
          titulo: "Onde entregar: App MEI ou Portal do Simples Nacional",
          texto: "A declaração é feita pelo App MEI ou pelo Portal do Simples Nacional, e o serviço é gratuito. Depois de enviar, dá pra acompanhar a entrega no mesmo portal.",
          tipoPrazo: "sem_prazo",
          onde: ONDE,
          fonte: { ...SERVICO, nome: "gov.br, serviço Declarar receita bruta anual para o MEI (DASN-Simei), e notícia da Receita de 11/05/2026" },
        },
      ],
    },
    {
      id: "multa",
      curto: "Multa",
      nome: "Perdi o prazo",
      resumo: "A multa e a redução",
      titulo: "Multa por atraso",
      intro: "A multa está na lei do Simples Nacional. A gente não calcula o valor do seu caso.",
      passos: [
        {
          titulo: "2% por mês de atraso, até 20%, com mínimo de R$ 50",
          texto: "Entregar depois do prazo, ou não entregar, gera multa de 2% por mês ou fração de atraso, sobre os tributos informados na declaração, mesmo que todos os DAS estejam pagos. O limite é 20%, e a multa mínima do MEI é de R$ 50. A conta vai do dia seguinte ao fim do prazo até a entrega.",
          tipoPrazo: "sem_prazo",
          fonte: { ...MULTA_2027(""), nome: "LC 123/2006, art. 38, caput, I, e §§ 1º e 6º, até 31/12/2026, e § 3º, na redação da LC 214/2025, a partir de 1º/01/2027" },
        },
        {
          titulo: "Entregar antes da fiscalização reduz a multa à metade",
          texto: "A multa cai à metade quando a declaração atrasada é entregue antes de qualquer procedimento da fiscalização. Se a Receita intimar e a entrega sair no prazo da intimação, a multa cai pra 75% do valor. Essa redução não vai abaixo da multa mínima.",
          tipoPrazo: "sem_prazo",
          fonte: { ...MULTA_2027(""), nome: "LC 123/2006, art. 38, §§ 2º e 6º, até 31/12/2026, e §§ 2º e 3º, na redação da LC 214/2025, a partir de 1º/01/2027" },
        },
        {
          titulo: "A multa sai na hora da entrega atrasada",
          texto: "Segundo a Receita, a multa é gerada automaticamente quando a declaração atrasada é transmitida, com a notificação e a guia (DARF) pra pagar.",
          tipoPrazo: "sem_prazo",
          fonte: { ...NOTICIA, nome: "Receita Federal, notícia de 11/05/2026 sobre a DASN-Simei, e Manual da DASN-Simei, item 2.2" },
        },
        {
          titulo: "Pagar a multa no prazo dá outra redução",
          texto: "Até o vencimento da notificação, a redução é de 50% pra quem paga à vista e de 40% pra quem pede o parcelamento no mesmo prazo, segundo o manual da declaração.",
          prazo: "até o vencimento",
          tipoPrazo: "regulamento",
          fonte: { nome: "Receita Federal, Manual da DASN-Simei (setembro de 2024), item 4.9", url: "https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/Manual_DASN-SIMEI.pdf", consultadoEm: N, status: "lido" },
        },
        {
          titulo: "Informação errada: a multa de R$ 100 sai da lei em 2027",
          texto: "Até 31/12/2026, a lei prevê multa de R$ 100 pra cada grupo de 10 informações incorretas ou omitidas na declaração. A partir de 1º de janeiro de 2027, essa multa sai da lei. A Resolução CGSN 140/2018, lida em 11/12/2026, ainda traz a multa no art. 118, II.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "LC 123/2006, art. 38, II, e LC 214/2025, arts. 542, XXXVI, h, e 544, III", url: URL_LC214, consultadoEm: N, status: "lido" },
        },
        {
          titulo: "A multa por atraso continua a mesma em 2027",
          texto: "A reforma tributária reescreveu o artigo da multa, que a partir de 1º de janeiro de 2027 trata só da declaração do MEI. Continuam os 2% por mês, o limite de 20%, o mínimo de R$ 50 e a redução à metade ou a 75%.",
          prazo: "1º/01/2027",
          tipoPrazo: "legal",
          fonte: { nome: "LC 214/2025, arts. 517 e 544, III (redação da LC 227/2026)", url: URL_LC214, consultadoEm: N, status: "lido" },
        },
      ],
    },
    {
      id: "desenquadramento",
      curto: "Saí do MEI",
      resumo: "Passou do teto ou mudou",
      titulo: "Saiu do MEI: passou do teto ou mudou a empresa",
      intro: "Sair do MEI sem fechar o CNPJ é o desenquadramento. A empresa continua, mas passa a pagar pela regra geral do Simples Nacional.",
      passos: [
        {
          titulo: "Passou do teto: comunicar até o último dia útil do mês seguinte",
          texto: "Se o faturamento do ano passa do teto do MEI, é preciso comunicar o desenquadramento até o último dia útil do mês seguinte ao do excesso. Passou até 20% do teto: a saída vale a partir de 1º de janeiro do ano seguinte, e a diferença do imposto é paga sem acréscimos junto com a guia de janeiro. Passou mais de 20%: a saída volta a 1º de janeiro do ano do excesso. No ano em que o MEI abre, o teto é proporcional aos meses.",
          prazo: "último dia útil do mês seguinte",
          tipoPrazo: "legal",
          onde: { nome: "Portal do Simples Nacional, comunicação de desenquadramento do Simei" },
          fonte: LC123("art. 18-A, § 7º, III e IV, e § 10"),
        },
        {
          titulo: "Outros motivos: mesmo prazo",
          texto: "Também é preciso comunicar até o último dia útil do mês seguinte quando o MEI passa a ter mais de um estabelecimento, entra como titular, sócio ou administrador de outra empresa ou passa a exercer atividade que não pode ser MEI. A saída vale a partir do mês seguinte. Mudar no CNPJ a natureza jurídica, incluir atividade não permitida ou abrir filial já conta como a comunicação.",
          prazo: "último dia útil do mês seguinte",
          tipoPrazo: "legal",
          fonte: LC123("art. 18-A, §§ 4º, 7º, II, e 17"),
        },
        {
          titulo: "Sem comunicar: desenquadramento de ofício e multa de R$ 50",
          texto: "Se o MEI não comunica no prazo, o desenquadramento é feito de ofício pela fiscalização, e a falta da comunicação dá multa de R$ 50, sem redução.",
          tipoPrazo: "sem_prazo",
          fonte: LC123("art. 18-A, § 8º, e art. 36-A"),
        },
        {
          titulo: "A declaração dos meses como MEI vai até 31 de maio do ano seguinte",
          texto: "Mesmo depois de sair do MEI, você entrega a DASN-Simei dos meses em que ficou nele, até o último dia de maio do ano seguinte. Como a empresa continua, é a declaração normal, sem marcar situação especial, que é só pra quem fechou.",
          prazo: "até 31 de maio",
          tipoPrazo: "regulamento",
          fonte: { ...SERVICO, nome: "gov.br, serviço Declarar receita bruta anual para o MEI (DASN-Simei); Receita Federal, Perguntas e Respostas MEI e Simei, pergunta 3.9, e Manual da DASN-Simei, item 2.1" },
        },
        {
          titulo: "12 meses sem pagar nem declarar: o CNPJ pode ser cancelado",
          texto: "A lei permite cancelar a inscrição do MEI automaticamente depois de 12 meses seguidos sem pagamento ou declarações, sem aviso antes, com a informação publicada no Portal do Empreendedor.",
          prazo: "12 meses",
          tipoPrazo: "legal",
          fonte: LC123("art. 18-A, § 15-B"),
        },
      ],
    },
    {
      id: "baixa",
      curto: "Fechei o MEI",
      resumo: "A declaração de extinção",
      titulo: "Fechou o MEI: a declaração de extinção",
      passos: [
        {
          titulo: "Declaração de extinção: até junho ou até o mês seguinte",
          texto: "Quando o CNPJ do MEI é baixado, entra a declaração de situação especial, de extinção. Se a baixa foi entre janeiro e abril, os 4 primeiros meses do ano, o prazo vai até o último dia de junho. Nos outros casos, vai até o último dia do mês seguinte ao da baixa. A página do serviço no gov.br fala em 3 meses, mas a regra da resolução é o primeiro quadrimestre.",
          prazo: "junho ou o mês seguinte",
          tipoPrazo: "regulamento",
          onde: ONDE,
          fonte: CGSN("art. 109, § 1º (redação da CGSN 183/2025); Receita Federal, Perguntas e Respostas MEI e Simei, pergunta 3.9"),
        },
        {
          titulo: "Fechar não apaga o que ficou devendo",
          texto: "Segundo a Receita, sair do MEI ou dar baixa no CNPJ não cancela os valores mensais do DAS do tempo em que a empresa foi MEI.",
          tipoPrazo: "sem_prazo",
          fonte: F("Receita Federal, Perguntas e Respostas MEI e Simei, pergunta 3.5 (atualizado em 29/04/2025)", URL_PERGUNTAS),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter à mão pra declarar",
    itens: [
      "CNPJ do MEI",
      "Total faturado no ano anterior",
      "Relatório mensal das receitas brutas, que o MEI guarda",
      "Notas fiscais emitidas e recebidas no ano",
      "Dados do empregado, se contratou alguém",
      "Comprovantes dos DAS pagos",
    ],
  },
  cuidados: [
    { titulo: "Sem faturamento também entrega", texto: "Segundo a Receita, a declaração vale pra todo MEI do ano, mesmo quem não faturou nada ou ficou parado." },
    { titulo: "Multa mesmo com o DAS em dia", texto: "A multa por atraso incide sobre os tributos declarados mesmo que todos tenham sido pagos. Ter o DAS em dia não dispensa a declaração." },
    { titulo: "Fim de semana não empurra o prazo", texto: "Segundo a Receita, se o último dia de maio cai num fim de semana ou feriado, o prazo acaba nesse dia mesmo." },
    { titulo: "Não confunda com o imposto de renda", texto: "A DASN-Simei é da empresa. A [declaração de imposto de renda](/guias/imposto-de-renda-quem-precisa-declarar) da pessoa física é outra, e ser MEI não obriga nem dispensa de entregá-la." },
    { titulo: "Passou do teto, avise", texto: "Se faturou acima do [teto do MEI](/guias/virei-autonomo-mei-e-carne-leao), comunique o desenquadramento até o último dia útil do mês seguinte, além de entregar a declaração de maio." },
  ],
  faq: [
    { p: "Qual o prazo da declaração anual do MEI?", r: "Até o último dia de maio de cada ano, com o faturamento do ano anterior. A de 2025 foi até 31/05/2026; pela mesma regra, a de 2026 vai até 31/05/2027. Segundo a Receita, se o dia cai num fim de semana, o prazo não muda." },
    { p: "MEI sem faturamento precisa fazer a declaração anual?", r: "Precisa. Segundo a Receita, entregam todos os que foram MEI em algum período do ano, mesmo sem faturamento. Ficar parado também não dispensa." },
    { p: "Quanto é a multa da declaração do MEI atrasada?", r: "2% por mês ou fração de atraso sobre os tributos informados na declaração, até 20%, com mínimo de R$ 50. Cai à metade quando a entrega é feita antes de qualquer procedimento da fiscalização, sem ficar abaixo do mínimo. A gente não calcula o valor." },
    { p: "Perdi o prazo da DASN-Simei: ainda dá pra entregar?", r: "Dá. Segundo a Receita, a multa é gerada na hora em que a declaração atrasada é transmitida. Pela lei, ela cai à metade quando a entrega vem antes de qualquer procedimento da fiscalização." },
    { p: "O que acontece se o MEI não entregar a declaração?", r: "A Receita pode intimar a entregar, e a multa corre até a entrega. A lei também permite cancelar a inscrição do MEI depois de 12 meses seguidos sem pagamento ou declarações." },
    { p: "Fechei o MEI: ainda preciso declarar?", r: "Precisa. Na baixa entra a declaração de extinção: até o último dia de junho, se a baixa foi entre janeiro e abril, ou até o último dia do mês seguinte à baixa, nos outros casos. A regra é da Resolução CGSN 140/2018, art. 109, § 1º. A página do gov.br que fala em 3 meses está desatualizada." },
    { p: "Passei do limite do MEI: como fica a declaração?", r: "Você comunica o desenquadramento até o último dia útil do mês seguinte ao do excesso e entrega a DASN-Simei dos meses em que foi MEI até o último dia de maio do ano seguinte. Se passou até 20% do teto, a diferença do imposto é paga junto com a guia de janeiro." },
  ],
  ajuda: "Dúvidas sobre a declaração, a multa ou a saída do MEI vão pra Receita Federal, pelo Portal do Simples Nacional. Quando houve faturamento acima do teto, saída do MEI ou débito em aberto, um contador pode olhar o seu caso. Este guia organiza as regras e aponta a fonte. Ele não substitui quem vai cuidar da sua situação.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o certificado do MEI, os comprovantes do DAS e o recibo da declaração, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se a multa de R$ 100 por grupo de 10 informações erradas continua sendo aplicada em 2027, quando sai da lei mas segue escrita na Resolução CGSN 140/2018: a Receita ainda não disse.",
    "Se o CNPJ fica inapto por falta da declaração: não lemos a norma da Receita sobre inaptidão.",
    "O imposto sobre o faturamento acima do teto e o valor da multa de cada caso: a gente não calcula.",
  ],
  relacionados: ["mei-e-simples-nacional-2027-o-que-muda", "virei-autonomo-mei-e-carne-leao", "imposto-de-renda-quem-precisa-declarar", "como-registrar-marca-no-inpi", "juizado-especial-pequenas-causas"],
};
