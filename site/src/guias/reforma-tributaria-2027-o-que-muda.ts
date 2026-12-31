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

const D = "2026-12-21";
const N = "2026-12-31"; // o ato com as alíquotas de 2027 e nova busca pelo julgamento no STF
const URL_CF = "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm";
const URL_EC132 = "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm";
const URL_EC143 = "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc143.htm";
const URL_LC214 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214compilado.htm";
const URL_15588 = "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15588.htm";
const URL_AGU = "https://www.gov.br/agu/pt-br/comunicacao/noticias/ministro-toffoli-homologa-acordo-e-adia-inicio-da-reforma-tributaria-1";
const URL_MIGALHAS = "https://www.migalhas.com.br/quentes/471038/apos-fachin-convocar-sessao-extraordinaria-dino-pede-destaque-em-julgamento-sobre-reforma-tributaria";
const URL_ATO29 = "https://cgibs.gov.br/upload/arquivos/202612/29230730-ato-conjunto-rfb-cgibs-29-29-12-dou.pdf";
const URL_COMUNICADO = "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-conjunto-receita-federal-do-brasil-2013-rfb-e-comite-gestor-do-ibs-2013-cgibs";
const URL_CARTILHA = "https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/arquivo/cartilha-cbs-perguntas-e-respostas/";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const F22 = (nome: string, url: string) => ({ nome, url, consultadoEm: "2026-12-22", status: "lido" as const });
const CARTILHA = F("Receita Federal, cartilha \"CBS: o que muda no seu dia a dia a partir de janeiro\" (atualizada em 16/12/2026)", URL_CARTILHA);

const COMUNICADO = { nome: "Receita Federal e Comitê Gestor do IBS, Comunicado Conjunto de 24/12/2026", url: URL_COMUNICADO, consultadoEm: N, status: "lido" as const };

export const guia: GuiaSite = {
  slug: "reforma-tributaria-2027-o-que-muda",
  ordem: 68,
  categoria: "consumo",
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
        {
          titulo: "A Constituição: CBS a partir de 2027",
          texto: "Pela Constituição, a partir de 2027 a CBS passa a ser cobrada, e o PIS e a Cofins deixam de existir. No mesmo ano, o IPI vai a zero, menos nos produtos com industrialização incentivada na Zona Franca de Manaus. O passo seguinte mostra a exceção que a Emenda Constitucional 143/2026 abriu depois.",
          tipoPrazo: "legal",
          fonte: F("Emenda Constitucional 132/2023, ADCT, art. 126", URL_EC132),
        },
        {
          titulo: "IPI fica nos produtos do Imposto Seletivo até ele começar",
          texto: "O Imposto Seletivo é o imposto novo sobre bens considerados prejudiciais à saúde ou ao meio ambiente, nos termos da lei. Até as alíquotas dele começarem a valer, o IPI desses bens não vai a zero.",
          tipoPrazo: "legal",
          fonte: F("Emenda Constitucional 143/2026, ADCT, art. 126, III, b, e art. 126-A", URL_EC143),
        },
        {
          titulo: "Imposto Seletivo: regras a partir de 2 de fevereiro na lei",
          texto: "Pela Lei 15.588/2026, as regras de implantação do Imposto Seletivo, com as alíquotas, valem a partir de 2 de fevereiro de 2027. O passo seguinte mostra a data do acordo no STF.",
          tipoPrazo: "legal",
          fonte: F("Lei 15.588/2026, art. 40", URL_15588),
        },
        {
          titulo: "Adiada: o acordo no STF marca 1º de março de 2027",
          texto: "Em 21/12/2026, o ministro Dias Toffoli, do STF, homologou um acordo em duas ações diretas de inconstitucionalidade (ADI 8.053 e ADI 8.071). O acordo, entre a União, o Comitê Gestor do IBS (órgão de estados e municípios que vai administrar o IBS) e confederações de setores econômicos, marca 1º de março de 2027 pro começo da cobrança da CBS, das alíquotas novas do IBS e do Imposto Seletivo. Até lá, segundo a AGU, fica mantido o regime em vigor em 31 de dezembro de 2026. A decisão tem eficácia imediata e alcance nacional e ainda depende de confirmação (referendo) do Plenário do STF. É decisão judicial, de um ministro, e não texto de lei.",
          tipoPrazo: "regulamento",
          fonte: F("AGU, notícia de 21/12/2026 sobre a homologação do acordo", URL_AGU),
        },
        {
          titulo: "Em janeiro e fevereiro, CBS na nota é teste",
          texto: "Até 28 de fevereiro de 2027, seguem cobrados o PIS, a Cofins, o IPI e o IOF dos seguros, pelas regras de 2026. Nesses dois meses, a CBS e o IBS vêm destacados como teste, sem cobrança, nas notas que já entraram no cronograma da Receita. Outras notas só entram em 1º de março, e a empresa do Simples que não escolheu o regime regular também. A Receita e o Comitê Gestor do IBS dizem que o começo em 1º de março é definitivo. O passo seguinte mostra o que ainda falta no STF.",
          prazo: "1º/03/2027",
          tipoPrazo: "regulamento",
          fonte: { ...COMUNICADO, nome: `${COMUNICADO.nome}, e cronograma dos documentos fiscais` },
        },
        {
          titulo: "A confirmação do acordo foi pro Plenário presencial",
          texto: "O referendo começou no plenário virtual do STF em 21/12/2026. No mesmo dia, o ministro Flávio Dino pediu destaque, pedido que tira o caso do plenário virtual e leva o julgamento ao Plenário presencial. Até 31/12/2026, não achamos data marcada. Segundo o Migalhas, o destaque não suspende a decisão de Toffoli, que continua valendo enquanto espera o referendo.",
          tipoPrazo: "sem_prazo",
          fonte: { ...F22("Migalhas, notícia de 21/12/2026 sobre o pedido de destaque", URL_MIGALHAS), consultadoEm: N },
        },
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
        {
          titulo: "CBS de 10,4% em 2027",
          texto: "A alíquota de referência da CBS em 2027 é de 10,5%, fixada pelo Senado na Resolução 61/2026 (alíquota é o percentual do tributo). A que se aplica é 0,1 ponto menor, ou 10,4%, enquanto uma lei específica não fixar outra. Os combustíveis seguem regra própria. Muitos produtos e serviços pagam menos ou nada, como mostra a seção seguinte, e a cobrança só começa em 1º de março.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Ato Conjunto RFB/CGIBS 29/2026, arts. 2º e 3º, que cita a Resolução do Senado 61/2026; os 10,4% por extenso estão no Comunicado Conjunto de 24/12/2026", url: URL_ATO29, consultadoEm: N, status: "lido" },
        },
        {
          titulo: "Preço continua definido por quem vende",
          texto: "Segundo a cartilha da Receita, o preço continua definido por quem vende. O efeito em cada produto depende de quanto PIS, Cofins e IPI ele carregava e de ter alíquota zero ou reduzida.",
          tipoPrazo: "sem_prazo",
          fonte: CARTILHA,
        },
        {
          titulo: "IBS de 0,1% em 2027 e 2028",
          texto: "O IBS é o imposto de estados e municípios que vai substituir o ICMS, dos estados, e o ISS, dos municípios. Pela Constituição, em 2027 e 2028 ele é cobrado a 0,05% pro estado e 0,05% pro município, 0,1% no total.",
          tipoPrazo: "sem_prazo",
          fonte: F("Constituição, ADCT, arts. 127 a 129", URL_CF),
        },
        {
          titulo: "O valor do tributo na nota",
          texto: "A Constituição manda informar o valor do IBS no documento fiscal, sempre que possível, e aplica a mesma regra à CBS.",
          tipoPrazo: "sem_prazo",
          fonte: F("Constituição, art. 156-A, § 1º, XIII, e art. 195, § 16", URL_CF),
        },
        {
          titulo: "Imposto Seletivo: o que paga",
          texto: "O Imposto Seletivo é cobrado sobre bens e serviços que fazem mal à saúde ou ao meio ambiente. Segundo a Receita, pagam os bens e serviços listados na lei nestes grupos: veículos; embarcações e aeronaves; cigarro e outros produtos do fumo; bebidas alcoólicas; bebidas açucaradas; bens minerais, com alíquota zero em 2027; e loterias, apostas e fantasy sport (disputa online com times montados a partir de atletas reais). Ele é cobrado uma vez só.",
          tipoPrazo: "sem_prazo",
          fonte: CARTILHA,
        },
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
        {
          titulo: "Cesta Básica Nacional: alíquota zero",
          texto: "Pela Lei Complementar 214/2025 (art. 125 e Anexo I), os alimentos da Cesta Básica Nacional ficam com CBS e IBS zerados. A Receita cita, entre eles, arroz, feijão, leite, café, carnes, peixes, queijos, pão francês, farinha de mandioca, farinha de trigo, massas, açúcar, manteiga, sal e fórmulas infantis. Frutas, hortaliças e ovos listados na lei também ficam com alíquota zero.",
          tipoPrazo: "sem_prazo",
          fonte: CARTILHA,
        },
        {
          titulo: "Saúde, educação e remédios: 60% a menos",
          texto: "Os serviços de educação e de saúde listados na lei (Anexos II e III) e os demais medicamentos registrados na Anvisa ou feitos em farmácia de manipulação (fora os de alíquota zero do passo seguinte) têm a CBS e o IBS reduzidos em 60%. Na prática, pagam 40% da alíquota cheia. Nos remédios industrializados ou importados, a redução só vale se a empresa assinou compromisso com a União e o Comitê Gestor do IBS ou cumpre a sistemática da Câmara de Regulação do Mercado de Medicamentos (CMED), que regula o preço dos remédios.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei Complementar 214/2025, arts. 128 a 130 e 133, caput e § 2º", URL_LC214),
        },
        {
          titulo: "Alguns remédios e os absorventes: alíquota zero",
          texto: "Ficam com CBS e IBS zerados os remédios registrados na Anvisa e destinados, conforme o registro, a doenças raras e negligenciadas, câncer, diabetes, HIV/aids e outras infecções sexualmente transmissíveis e doenças cardiovasculares, os do Programa Farmácia Popular do Brasil ou equivalente, e também soros e vacinas. Absorventes e coletores menstruais também ficam com alíquota zero, pelo art. 147.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei Complementar 214/2025, arts. 146 (redação da Lei Complementar 227/2026) e 147", URL_LC214),
        },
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
        {
          titulo: "Quem recebe",
          texto: "Recebe o responsável pela família inscrita no Cadastro Único com renda mensal de até meio salário mínimo por pessoa, que more no Brasil e tenha CPF regular. A inclusão é automática, e o responsável pode pedir a exclusão a qualquer momento.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei Complementar 214/2025, art. 113", URL_LC214),
        },
        {
          titulo: "Quanto volta",
          texto: "Volta 100% da CBS no botijão de gás de até 13 kg e nas contas de luz, água, esgoto, gás canalizado e telecomunicações, e 20% da CBS nas demais compras. Pela lei, a devolução da CBS conta o consumo desde janeiro de 2027, e a do IBS, desde janeiro de 2029. O passo seguinte mostra a data da CBS com o acordo no STF.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei Complementar 214/2025, arts. 118 e 123", URL_LC214),
        },
        {
          titulo: "Vale pras compras a partir de março de 2027",
          texto: "Com o acordo no STF, a devolução da CBS vale pras compras e pros serviços feitos a partir de março de 2027, segundo a Receita e o Comitê Gestor do IBS.",
          prazo: "março de 2027",
          tipoPrazo: "regulamento",
          fonte: COMUNICADO,
        },
        {
          titulo: "Como chega: desconto na conta ou depósito",
          texto: "Segundo a Receita, na conta de luz, água, esgoto, gás canalizado e telecomunicações a CBS devolvida vem abatida na própria fatura, pelas regras provisórias da Receita, até sair a norma definitiva. Nas demais compras, inclusive o botijão, o valor é apurado em regra a cada três meses e depositado ao responsável. Se a empresa não consegue dar o desconto na fatura, a família recebe por depósito. Pra compra entrar na conta, a nota fiscal precisa ter o CPF de alguém da família. Produtos do Imposto Seletivo ficam fora.",
          tipoPrazo: "sem_prazo",
          fonte: CARTILHA,
        },
        {
          titulo: "Prazo do depósito",
          texto: "Feito o cálculo, o governo tem até 15 dias pra repassar o dinheiro ao agente financeiro, que tem mais 10 dias pra depositar na conta da família.",
          tipoPrazo: "legal",
          fonte: F("Lei Complementar 214/2025, art. 116, §§ 3º e 4º", URL_LC214),
        },
        {
          titulo: "Cashback não tem cadastro próprio nem taxa",
          texto: "Não existe cadastro próprio nem taxa pra receber a devolução: quem cumpre as condições entra sozinho. A Receita alerta que criminosos mandam mensagens falsas sobre o cashback.",
          tipoPrazo: "sem_prazo",
          fonte: CARTILHA,
        },
      ],
    },
    {
      id: "trabalho",
      curto: "Salário e Pix",
      resumo: "O que fica de fora",
      titulo: "Salário, Pix e quem trabalha",
      intro: "A CBS é cobrada na venda de bens e serviços. O salário do empregado e a transferência de dinheiro ficam de fora.",
      passos: [
        {
          titulo: "Salário não paga CBS",
          texto: "A CBS e o IBS não incidem sobre o serviço de quem trabalha como empregado, na relação de emprego.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei Complementar 214/2025, art. 6º, I, a", URL_LC214),
        },
        {
          titulo: "Transferência por Pix não paga CBS",
          texto: "Segundo a Receita, a CBS incide sobre a venda de bens e serviços, não sobre transferências de dinheiro. A Receita chama de falso o boato de imposto sobre Pix e avisa que ele é usado em golpes.",
          tipoPrazo: "sem_prazo",
          fonte: CARTILHA,
        },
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
        {
          titulo: "Os anos da transição",
          texto: "O ICMS e o ISS só deixam de existir em 2033. Até lá, convivem com o IBS, e as alíquotas deles caem ano a ano de 2029 a 2032. O passo do acordo no STF, mais acima, mostra como ficam as datas de 2027.",
          tabela: {
            colunas: ["Ano", "O que a Constituição marca"],
            linhas: [
              ["2026", "IBS de 0,1% e CBS de 0,9%, descontados do PIS e da Cofins devidos"],
              ["2027", "CBS cobrada, fim do PIS e da Cofins, IPI a zero com exceções"],
              ["2027 e 2028", "IBS de 0,1% (0,05% do estado e 0,05% do município)"],
              ["2029 a 2032", "ICMS e ISS caem para 90%, 80%, 70% e 60% das alíquotas, ano a ano"],
              ["2033", "ICMS e ISS deixam de existir"],
            ],
          },
          tipoPrazo: "legal",
          fonte: F("Constituição, ADCT, arts. 125 a 129", URL_CF),
        },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, seus documentos e avisa o que vence.",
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
