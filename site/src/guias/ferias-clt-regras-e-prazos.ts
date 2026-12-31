// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de férias, então todo passo é inline.
// Os fatos vêm de docs/pesquisa/guia-ferias-clt.md (consulta de 29/11/2026): CLT, arts. 129 a 149, no Planalto,
// com o texto completo conferido no texto atualizado da Câmara dos Deputados (arts. 58-A, 142 e 153 só na
// Câmara); Constituição, art. 7º, Emenda Constitucional 141/2026, Leis 13.467/2017, 15.371/2026, 14.457/2022 e
// 4.749/1965 e LC 150/2015 no Planalto; perguntas frequentes do Ministério do Trabalho no gov.br; Livro de
// Súmulas do TST. Súmula e decisão de tribunal entram como entendimento do tribunal, nunca como prazo da lei.
// Nenhum valor de férias, terço ou abono é calculado aqui, e o guia não conta os dias de férias de ninguém.
// Em 31/12/2026 a Lei 15.371/2026 foi relida inteira: no parto antecipado, os 30 dias de antecedência caem.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const PLANALTO_CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm";
const CAMARA = "https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-5452-1-maio-1943-415500-normaatualizada-pe.html";
const CF = "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm";
const TST = "https://www.tst.jus.br/documents/d/guest/livrointernet-12-pdf";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CLT = (art: string) => P(`CLT, ${art}`, PLANALTO_CLT);
const CLT_CAMARA = (art: string) => P(`CLT, ${art} (texto atualizado da Câmara dos Deputados)`, CAMARA);
const L13467 = (art: string) => P(`CLT, ${art}, na redação da Lei 13.467/2017`, "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13467.htm");
const L15371 = { ...P("Lei 15.371/2026, art. 6º (novos §§ 4º e 5º do art. 134 da CLT) e art. 14", "https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15371.htm"), consultadoEm: "2026-12-31" };
const L14457 = (art: string) => P(`Lei 14.457/2022, ${art}`, "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14457.htm");
const LC150 = (art: string) => P(`Lei Complementar 150/2015, ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm");
const RH = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "ferias-clt-regras-e-prazos",
  ordem: 55,
  categoria: "trabalho-e-renda",
  pergunta: "Férias CLT: regras, prazos e como dividir",
  tituloSeo: "Férias CLT: regras, prazo de pagamento e divisão",
  descricao: "Férias depois de 12 meses, pagas até 2 dias antes, com 1/3 a mais, e divididas em até 3 períodos. Ponha o início do período e veja até quando a empresa dá.",
  resumo: "Pela CLT, a cada 12 meses de contrato você ganha direito a férias, que a empresa tem de dar nos 12 meses seguintes. São até 30 dias corridos, conforme as faltas, avisados 30 dias antes e pagos até 2 dias antes, com um terço a mais pela Constituição. Com a sua concordância, dá pra dividir em até 3 períodos. A gente mostra a regra e não calcula valor.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "calendario",
  tema: "emprego",
  linha: {
    titulo: "Contado do começo do período aquisitivo",
    resumo: "A partir do começo do período aquisitivo",
    rotuloData: "Quando começou o seu período aquisitivo?",
    nota: "No primeiro ano, o período aquisitivo começa na admissão; depois, um começa quando o outro termina. Afastamentos longos podem fazer a contagem recomeçar (CLT, art. 133). O pedido do abono conta do fim do período aquisitivo, e o aviso e o pagamento contam do dia em que as férias começam: por isso aparecem sem data. Nada sai do seu aparelho.",
    marcos: [
      { quando: "15 dias antes", titulo: "Último dia pra pedir o abono (vender 1/3), antes de fechar os 12 meses", tipoPrazo: "legal", ancora: "vender" },
      { quando: "12 meses", meses: 12, titulo: "Fecha o período aquisitivo: nasce o direito às férias", tipoPrazo: "legal", ancora: "direito" },
      { quando: "30 dias antes", titulo: "A empresa avisa por escrito, 30 dias antes do início das férias", tipoPrazo: "legal", ancora: "quando" },
      { quando: "2 dias antes", titulo: "O pagamento sai até 2 dias antes do início das férias", tipoPrazo: "legal", ancora: "pagamento" },
      { quando: "24 meses", meses: 24, titulo: "Fim do prazo pra empresa dar as férias; depois, pagamento em dobro", tipoPrazo: "legal", ancora: "dobro" },
    ],
  },
  secoes: [
    {
      id: "direito",
      curto: "Direito",
      nome: "Quando nasce o direito",
      resumo: "12 meses de contrato, até 30 dias",
      titulo: "Quando nasce o direito e quantos dias",
      intro: "Vale pra quem tem carteira assinada. O empregado doméstico tem regra própria, no fim do guia.",
      passos: [
        {
          titulo: "Férias todo ano, com um terço a mais",
          texto: "Todo empregado tem direito, todo ano, a um período de férias sem prejuízo do salário. A Constituição garante que as férias sejam pagas com pelo menos um terço a mais do que o salário normal.",
          tipoPrazo: "sem_prazo",
          fonte: P("CLT, art. 129, e Constituição, art. 7º, XVII", CF),
        },
        {
          titulo: "O direito nasce depois de 12 meses de contrato",
          texto: "O direito às férias nasce depois de cada período de 12 meses de contrato. Esse é o período aquisitivo.",
          prazo: "12 meses",
          tipoPrazo: "legal",
          fonte: CLT("art. 130, caput"),
        },
        {
          titulo: "Até 30 dias corridos, conforme as faltas",
          texto: "São 30 dias corridos pra quem não faltou mais de 5 vezes no período; 24 dias, de 6 a 14 faltas; 18 dias, de 15 a 23 faltas; e 12 dias, de 24 a 32 faltas. A lei fala em dias corridos. A gente não conta as suas faltas.",
          prazo: "até 30 dias corridos",
          tipoPrazo: "legal",
          fonte: CLT("art. 130, I a IV"),
        },
        {
          titulo: "Falta não pode ser descontada das férias",
          texto: "É proibido descontar do período de férias as faltas ao serviço. E o tempo de férias conta como tempo de serviço pra todos os efeitos.",
          tipoPrazo: "sem_prazo",
          fonte: CLT_CAMARA("art. 130, §§ 1º e 2º"),
        },
        {
          titulo: "Ausência justificada não conta como falta",
          texto: "Pra essa conta, não são faltas: as ausências da lista do art. 473 da CLT, como morte na família, casamento e nascimento de filho; a licença-maternidade e o afastamento por aborto; o afastamento por acidente do trabalho ou doença atestada pelo INSS, nos limites da lei; a falta que a empresa não descontou; a suspensão pra responder a inquérito administrativo e a prisão preventiva, quando a pessoa é absolvida ou impronunciada; e os dias em que não houve serviço. A partir de 1º de janeiro de 2027, o texto cita também a licença-paternidade custeada pela Previdência. Os detalhes estão no guia da falta justificada.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CLT_CAMARA("art. 131"), nome: "CLT, art. 131 (texto atualizado da Câmara dos Deputados), e Lei 15.371/2026, art. 6º (inciso II, a partir de 1º/01/2027)", consultadoEm: "2026-12-31" },
        },
        {
          titulo: "Quando se perde o direito às férias daquele período",
          texto: "Não tem férias daquele período quem, durante ele: saiu do emprego e não foi readmitido em 60 dias; ficou mais de 30 dias de licença recebendo salário; ficou mais de 30 dias sem trabalhar, recebendo salário, por paralisação da empresa; ou recebeu do INSS benefício por acidente de trabalho ou auxílio-doença por mais de 6 meses, mesmo que separados. Na volta ao serviço, começa um novo período aquisitivo.",
          tipoPrazo: "legal",
          fonte: CLT("art. 133, I a IV e § 2º"),
        },
        {
          titulo: "Tempo parcial segue a mesma tabela",
          texto: "Desde a reforma trabalhista de 2017, as férias de quem trabalha em regime de tempo parcial seguem a mesma tabela do art. 130, e quem trabalha assim também pode vender um terço.",
          tipoPrazo: "sem_prazo",
          fonte: CLT_CAMARA("art. 58-A, §§ 6º e 7º, incluídos pela Lei 13.467/2017"),
        },
      ],
    },
    {
      id: "quando",
      curto: "Quando tirar",
      nome: "Quando posso tirar",
      resumo: "Quem marca a data e o aviso",
      titulo: "Quem marca a data e o aviso",
      passos: [
        {
          titulo: "A empresa tem 12 meses pra dar as férias",
          texto: "As férias são dadas por ato da empresa, nos 12 meses seguintes à data em que você ganhou o direito. Esse é o período concessivo.",
          prazo: "12 meses",
          tipoPrazo: "legal",
          onde: RH,
          fonte: CLT("art. 134, caput"),
        },
        {
          titulo: "A data é escolha da empresa",
          texto: "A CLT diz que a época das férias é a que melhor atende aos interesses da empresa.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 136, caput"),
        },
        {
          titulo: "Família na mesma empresa e estudante menor de 18",
          texto: "Pessoas da mesma família que trabalham no mesmo estabelecimento ou empresa podem tirar férias no mesmo período, se quiserem e se isso não prejudicar o serviço. O empregado estudante menor de 18 anos tem direito de fazer as férias coincidirem com as férias da escola.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 136, §§ 1º e 2º"),
        },
        {
          titulo: "Aviso por escrito com 30 dias",
          texto: "A empresa tem de avisar as férias por escrito, com pelo menos 30 dias de antecedência, e você dá recibo desse aviso. Pra quem tem a Carteira de Trabalho Digital, a anotação das férias é feita no sistema.",
          prazo: "30 dias antes",
          tipoPrazo: "legal",
          onde: RH,
          fonte: CLT("art. 135, caput (Lei 7.414/1985) e § 3º (Lei 13.874/2019)"),
        },
        {
          titulo: "Não pode começar nos 2 dias antes de feriado ou folga",
          texto: "É proibido começar as férias nos 2 dias que vêm antes de um feriado ou do dia de repouso semanal remunerado.",
          tipoPrazo: "legal",
          fonte: L13467("art. 134, § 3º"),
        },
        {
          titulo: "Nas férias, não pode trabalhar pra outra empresa",
          texto: "Durante as férias, você não pode prestar serviço a outro empregador, salvo se já tem com ele um contrato de trabalho regular.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 138"),
        },
        {
          titulo: "A partir de 2027: férias logo depois da licença-paternidade",
          texto: "Pela Lei 15.371/2026, que entra em vigor em 1º de janeiro de 2027, o empregado tem direito de tirar as férias logo depois da licença-paternidade, se avisar com pelo menos 30 dias de antecedência da data esperada do parto ou do termo judicial de guarda. Se o parto vier antes, a antecedência de 30 dias é dispensada.",
          prazo: "30 dias antes do parto",
          tipoPrazo: "legal",
          fonte: L15371,
        },
      ],
    },
    {
      id: "dividir",
      curto: "Dividir",
      nome: "Dividir as férias",
      resumo: "Até 3 períodos, um de 14 dias",
      titulo: "Dividir, férias coletivas e antecipação",
      passos: [
        {
          titulo: "Até 3 períodos, se você concordar",
          texto: "Com a sua concordância, as férias podem ser divididas em até 3 períodos. Um deles tem de ter pelo menos 14 dias corridos, e cada um dos outros, pelo menos 5 dias corridos.",
          prazo: "um de 14 dias, os outros de 5",
          tipoPrazo: "legal",
          fonte: L13467("art. 134, § 1º"),
        },
        {
          titulo: "Sem regra especial por idade desde 2017",
          texto: "Antes de 2017, a CLT mandava dar as férias de uma vez só a menores de 18 e maiores de 50 anos. A reforma trabalhista revogou essa regra.",
          tipoPrazo: "sem_prazo",
          fonte: P("Lei 13.467/2017, art. 5º, I, f (revoga o art. 134, § 2º, da CLT)", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13467.htm"),
        },
        {
          titulo: "Férias coletivas: até 2 períodos de 10 dias ou mais",
          texto: "A empresa pode dar férias coletivas a todos ou a setores. Elas podem ser em 2 períodos por ano, cada um com pelo menos 10 dias corridos. A empresa avisa o órgão local do Ministério do Trabalho e o sindicato com pelo menos 15 dias de antecedência e põe aviso no local de trabalho.",
          prazo: "15 dias antes",
          tipoPrazo: "legal",
          fonte: CLT_CAMARA("art. 139, caput e §§ 1º a 3º"),
        },
        {
          titulo: "Coletivas com menos de 12 meses de casa",
          texto: "Quem tem menos de 12 meses de contrato tira, nas férias coletivas, férias proporcionais, e começa ali um novo período aquisitivo.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 140"),
        },
        {
          titulo: "Antecipação pra quem tem filho pequeno",
          texto: "Pela Lei 14.457/2022, quem tem filho, enteado ou criança sob guarda de até 6 anos, ou com deficiência, tem prioridade em medidas como a antecipação de férias individuais, mesmo antes de completar o período aquisitivo. A antecipação vale só até o segundo ano do nascimento, da adoção ou da guarda judicial, é feita por acordo individual ou coletivo, e cada período tem pelo menos 5 dias corridos. Nesse caso, a empresa pode pagar o terço até a data do 13º e o restante até o 5º dia útil do mês seguinte ao começo das férias.",
          prazo: "mínimo de 5 dias",
          tipoPrazo: "sem_prazo",
          fonte: L14457("arts. 8º, IV e §§ 1º e 2º, 10, 11 e 12"),
        },
      ],
    },
    {
      id: "pagamento",
      curto: "Pagamento",
      nome: "Quando cai o pagamento",
      resumo: "Até 2 dias antes, com 1/3",
      titulo: "Pagamento das férias",
      passos: [
        {
          titulo: "Até 2 dias antes do início",
          texto: "O pagamento das férias, e do abono se você vendeu parte delas, sai até 2 dias antes do início do período. Você dá recibo, com a data de início e a de fim das férias.",
          prazo: "até 2 dias antes",
          tipoPrazo: "legal",
          onde: RH,
          fonte: CLT("art. 145"),
        },
        {
          titulo: "O terço a mais vale pras férias inteiras ou proporcionais",
          texto: "A Constituição garante pelo menos um terço a mais do que o salário normal. O TST entende, na Súmula 328, que esse terço vale pras férias integrais ou proporcionais, tiradas ou não.",
          tipoPrazo: "sem_prazo",
          fonte: P("Constituição, art. 7º, XVII, e TST, Súmula 328", TST),
        },
        {
          titulo: "Salário da data das férias, com médias quando varia",
          texto: "Você recebe a remuneração devida na data da concessão das férias. Pra quem ganha por hora com jornada variável, por tarefa, por comissão ou por viagem, a CLT manda usar uma média, e horas extras e adicional noturno, de insalubridade e de periculosidade entram na base. A gente não faz essa conta.",
          tipoPrazo: "sem_prazo",
          fonte: CLT_CAMARA("art. 142, caput e §§ 1º a 3º e 5º"),
        },
        {
          titulo: "Pagamento atrasado: a súmula da dobra caiu",
          texto: "O TST tinha a Súmula 450, que mandava pagar em dobro quando o pagamento saía depois dos 2 dias, mesmo com as férias tiradas na época certa. O STF declarou essa súmula inconstitucional, na ADPF 501, em 2022, e o TST a cancelou em 2025. Na CLT, o pagamento em dobro está ligado às férias dadas depois do prazo de 12 meses.",
          tipoPrazo: "sem_prazo",
          fonte: P("TST, Livro de Súmulas, Súmula 450 (cancelada pela Res. 225/2025, por causa da ADPF 501 do STF), e CLT, art. 137", TST),
        },
        {
          titulo: "Descumprir a regra de férias é infração com multa",
          texto: "A CLT diz que as infrações às regras de férias são punidas com multa por empregado em situação irregular, aplicada pela fiscalização, e em dobro em caso de reincidência ou fraude. A multa da lei está em BTN, um índice antigo, e a gente não converte.",
          tipoPrazo: "sem_prazo",
          fonte: CLT_CAMARA("art. 153"),
        },
        {
          titulo: "A 1ª parcela do 13º junto das férias, se pedir em janeiro",
          texto: "Se você pedir no mês de janeiro, o adiantamento do 13º é pago junto das férias daquele ano. O resto das regras está no guia do 13º.",
          prazo: "pedido em janeiro",
          tipoPrazo: "legal",
          fonte: P("Lei 4.749/1965, art. 2º, § 2º", "https://www.planalto.gov.br/ccivil_03/leis/l4749.htm"),
        },
      ],
    },
    {
      id: "dobro",
      curto: "Em dobro",
      nome: "Férias em dobro",
      resumo: "Quando a empresa passa do prazo",
      titulo: "Férias dadas fora do prazo: pagamento em dobro",
      passos: [
        {
          titulo: "Depois dos 12 meses, a empresa paga em dobro",
          texto: "Sempre que as férias são dadas depois do período concessivo, os 12 meses seguintes ao direito, a empresa paga a remuneração delas em dobro.",
          tipoPrazo: "legal",
          fonte: CLT("art. 137, caput"),
        },
        {
          titulo: "O TST: os dias tirados fora do prazo são em dobro",
          texto: "O TST entende, na Súmula 81, que os dias de férias tirados depois do período legal de concessão são pagos em dobro. É entendimento do tribunal.",
          tipoPrazo: "sem_prazo",
          fonte: P("TST, Súmula 81", TST),
        },
        {
          titulo: "Venceu e não deram: a Justiça pode marcar a data",
          texto: "Vencido o prazo sem as férias, você pode entrar com reclamação pedindo que a Justiça do Trabalho marque a época das férias. A sentença fixa multa diária de 5% do salário mínimo a seu favor até ser cumprida.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 137, §§ 1º e 2º"),
        },
        {
          titulo: "Prazo pra cobrar as férias",
          texto: "O prazo pra reclamar as férias ou o pagamento delas começa a contar do fim do período concessivo ou, se for o caso, do fim do contrato. A Constituição dá 5 anos, até o limite de 2 anos depois do fim do contrato.",
          prazo: "5 anos, até 2 após a saída",
          tipoPrazo: "legal",
          fonte: { ...CLT("art. 149"), nome: "CLT, art. 149, e Constituição, art. 7º, XXIX" },
        },
      ],
    },
    {
      id: "vender",
      curto: "Vender",
      nome: "Vender férias",
      resumo: "Um terço em dinheiro, pedido 15 dias antes",
      titulo: "Vender um terço das férias (abono)",
      passos: [
        {
          titulo: "Um terço pode virar dinheiro, se você quiser",
          texto: "Você pode converter um terço do período de férias a que tem direito em abono, pago no valor da remuneração desses dias. A escolha é sua.",
          tipoPrazo: "sem_prazo",
          onde: RH,
          fonte: CLT("art. 143, caput"),
        },
        {
          titulo: "Pedido até 15 dias antes de fechar os 12 meses",
          texto: "O pedido do abono tem de ser feito até 15 dias antes do fim do período aquisitivo.",
          prazo: "15 dias antes do fim do aquisitivo",
          tipoPrazo: "legal",
          onde: RH,
          fonte: CLT("art. 143, § 1º"),
        },
        {
          titulo: "Nas coletivas, depende de acordo com o sindicato",
          texto: "Nas férias coletivas, a venda de um terço depende de acordo coletivo entre a empresa e o sindicato, e aí não precisa de pedido individual.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 143, § 2º"),
        },
      ],
    },
    {
      id: "saida",
      curto: "Na saída",
      nome: "Na saída da empresa",
      resumo: "As vencidas e as proporcionais",
      titulo: "Férias quando o contrato termina",
      intro: "O que entra em cada tipo de saída está no guia da rescisão. Aqui fica só a regra das férias.",
      passos: [
        {
          titulo: "Férias vencidas são pagas em qualquer saída",
          texto: "Quando o contrato termina, por qualquer motivo, as férias que você já tinha adquirido são pagas, de forma simples ou em dobro, conforme o caso.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 146, caput"),
        },
        {
          titulo: "Proporcionais, salvo na justa causa",
          texto: "Com 12 meses ou mais de contrato, as férias do período incompleto são pagas na saída, na proporção de 1/12 por mês ou fração de mais de 14 dias, salvo pra quem foi demitido por justa causa. Com menos de 12 meses, a CLT garante as proporcionais na dispensa sem justa causa e no fim do contrato com prazo.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("arts. 146, parágrafo único, e 147"),
        },
        {
          titulo: "Pediu demissão antes de 1 ano: o que diz o TST",
          texto: "O TST entende, na Súmula 261, que quem pede demissão antes de completar 12 meses de serviço tem direito a férias proporcionais. É entendimento do tribunal.",
          tipoPrazo: "sem_prazo",
          fonte: P("TST, Súmula 261 (entendimento reafirmado no IRR 236, publicado em 02/09/2025)", TST),
        },
      ],
    },
    {
      id: "domestico",
      curto: "Doméstico",
      nome: "Empregado doméstico",
      resumo: "30 dias com um terço, a cada 12 meses",
      titulo: "Empregado doméstico",
      intro: "O empregado doméstico tem regra própria, na Lei Complementar 150/2015, art. 17.",
      passos: [
        {
          titulo: "30 dias com um terço, a cada 12 meses",
          texto: "O doméstico tem férias de 30 dias, com pelo menos um terço a mais, depois de cada 12 meses de trabalho pra mesma pessoa ou família. O empregador dá as férias nos 12 meses seguintes.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: LC150("art. 17, caput e § 6º"),
        },
        {
          titulo: "Até 2 períodos, a critério do empregador",
          texto: "As férias do doméstico podem ser divididas em até 2 períodos, a critério do empregador, e um deles tem de ter pelo menos 14 dias corridos.",
          prazo: "um de 14 dias",
          tipoPrazo: "legal",
          fonte: LC150("art. 17, § 2º"),
        },
        {
          titulo: "Venda de um terço pedida até 30 dias antes",
          texto: "O doméstico também pode converter um terço das férias em abono, mas o pedido tem de ser feito até 30 dias antes do fim do período aquisitivo.",
          prazo: "30 dias antes do fim do aquisitivo",
          tipoPrazo: "legal",
          fonte: LC150("art. 17, §§ 3º e 4º"),
        },
        {
          titulo: "Quem mora no trabalho pode ficar lá",
          texto: "O doméstico que mora no local de trabalho pode continuar lá durante as férias.",
          tipoPrazo: "sem_prazo",
          fonte: LC150("art. 17, § 5º"),
        },
        {
          titulo: "Proporcionais na saída, salvo justa causa",
          texto: "Quando o contrato termina, o doméstico recebe as férias do período incompleto, na proporção de 1/12 por mês ou fração de mais de 14 dias, salvo se foi demitido por justa causa.",
          tipoPrazo: "sem_prazo",
          fonte: LC150("art. 17, § 1º"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que conferir e guardar",
    itens: [
      "O aviso de férias por escrito, com a data, entregue pelo menos 30 dias antes",
      "O recibo de pagamento das férias, com a data de início e a de fim",
      "Se vendeu um terço: o pedido do abono, feito até 15 dias antes do fim do período aquisitivo",
      "Se dividiu as férias: o que foi combinado sobre cada período",
      "A anotação das férias na Carteira de Trabalho Digital",
      "Os holerites do período aquisitivo, se o salário varia",
      "A data de início do seu período aquisitivo",
    ],
  },
  cuidados: [
    { titulo: "A gente não calcula valor", texto: "O guia mostra a regra do pagamento, do terço e do abono, mas não faz conta. O valor aparece no recibo de férias." },
    { titulo: "Vender 10 dias ou um terço", texto: "A página do Ministério do Trabalho fala em vender 10 dias. A CLT fala em um terço do período a que você tem direito, que pode ser menor que 30 dias se houve faltas. O guia segue a CLT." },
    { titulo: "Súmula não é lei", texto: "As regras do TST neste guia (Súmulas 81, 261 e 328, e a Súmula 450, cancelada) são entendimento do tribunal. Elas não estão escritas na CLT." },
    { titulo: "Repouso de 2 dias e o início das férias", texto: "A Emenda Constitucional 141/2026, publicada em 16/10/2026, passa a prever [2 dias de repouso semanal remunerado](/guias/fim-da-escala-6x1-o-que-muda), valendo 2 meses depois da publicação. A regra da CLT que proíbe começar as férias nos 2 dias antes do repouso não foi reescrita, e não lemos norma que diga como as duas se combinam." },
  ],
  faq: [
    { p: "Férias CLT: são quantos dias?", r: "Até 30 dias corridos, depois de cada 12 meses de contrato. Com mais de 5 faltas no período, cai pra 24, 18 ou 12 dias, pela tabela do art. 130 da CLT. As ausências que a lei justifica, como as do art. 473, não contam como falta." },
    { p: "Férias CLT pode ser dividida?", r: "Pode, em até 3 períodos, se você concordar. Um deles tem de ter pelo menos 14 dias corridos, e cada um dos outros, pelo menos 5." },
    { p: "Férias CLT pode começar na sexta?", r: "Depende do seu dia de repouso. A CLT proíbe começar as férias nos 2 dias que vêm antes de um feriado ou do dia de repouso semanal remunerado." },
    { p: "Prazo para pagamento de férias CLT?", r: "Até 2 dias antes do início das férias, com um terço a mais. A súmula do TST que mandava pagar em dobro pelo atraso foi derrubada pelo STF e cancelada." },
    { p: "Pode vender férias CLT?", r: "Pode vender um terço do período a que você tem direito, se pedir até 15 dias antes do fim do período aquisitivo. A escolha é sua. Pro doméstico, o pedido é até 30 dias antes." },
    { p: "Férias CLT: quem escolhe o período?", r: "A empresa, pela CLT. Há exceções: pessoas da mesma família na mesma empresa podem tirar juntas, se não prejudicar o serviço; o estudante menor de 18 anos pode fazer coincidir com as férias da escola; e, a partir de 2027, quem tira licença-paternidade pode emendar as férias nela, avisando 30 dias antes da data esperada do parto ou do termo de guarda." },
    { p: "Férias em dobro: quando a empresa paga?", r: "Quando as férias são dadas depois do período concessivo, que são os 12 meses seguintes ao direito. Vencido esse prazo, você também pode pedir à Justiça do Trabalho que marque a data." },
  ],
  ajuda: "Pergunte no RH da empresa ou no sindicato da sua categoria, que conhece a convenção coletiva. Se as férias venceram sem ser dadas, se o pagamento não veio ou se você discorda das faltas contadas, procure o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado trabalhista. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o aviso e o recibo de férias e outros documentos do trabalho, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Como a proibição de começar as férias nos 2 dias antes do repouso fica com os 2 dias de repouso semanal da Emenda Constitucional 141/2026.",
    "Férias do aprendiz além da regra do estudante menor de 18 anos.",
    "Férias do professor, do trabalhador rural e do intermitente: não lemos as normas próprias.",
    "Antecipação de férias em estado de calamidade.",
    "Se a empresa pode cancelar ou mudar férias já avisadas: não achamos norma.",
    "Desconto de empréstimo consignado nas férias, e INSS e imposto de renda sobre férias e abono.",
    "Regras da convenção coletiva de cada categoria.",
  ],
  relacionados: ["falta-justificada-licencas-clt", "decimo-terceiro-salario-quando-cai", "feriados-nacionais-2027", "rescisao-o-que-receber-e-prazo", "licenca-paternidade-quantos-dias", "demissao-por-justa-causa", "aviso-previo-e-pedido-de-demissao"],
};
