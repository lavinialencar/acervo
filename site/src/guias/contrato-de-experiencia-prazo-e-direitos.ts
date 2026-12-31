// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia do contrato de experiência, então todo
// passo é inline. Os fatos seguem docs/pesquisa/guia-contrato-de-experiencia.md (consulta de 13/12/2026): CLT
// (arts. 147, 391-A, 443, 445, 451, 452, 477, 479, 480, 481 e 482), LC 150/2015 (arts. 4º a 8º), Lei 8.036/1990
// (arts. 18 e 20), Decreto 99.684/1990 (arts. 9º e 14), Lei 4.090/1962 (art. 1º) e Lei 7.998/1990 (art. 3º), todos
// no texto compilado do Planalto; Súmulas 244 e 378 do TST no livro de súmulas do próprio TST (edição de 2016).
// Súmula entra como entendimento do tribunal, nunca como prazo da lei. Nenhum valor nem data é calculado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-12-13";
const URL_CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm";
const URL_LC150 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm";
const URL_FGTS = "https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm";
const URL_DEC_FGTS = "https://www.planalto.gov.br/ccivil_03/decreto/d99684.htm";
const URL_13 = "https://www.planalto.gov.br/ccivil_03/leis/l4090.htm";
const URL_SEGURO = "https://www.planalto.gov.br/ccivil_03/leis/l7998.htm";
const URL_TST = "https://www.tst.jus.br/documents/10157/63003/Livro-Internet.pdf";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CLT = (art: string) => F(`CLT, ${art}`, URL_CLT);
const LC150 = (art: string) => F(`LC 150/2015, ${art}`, URL_LC150);
const TST = (sum: string) => F(`TST, ${sum}, no livro de súmulas do tribunal (edição de 2016)`, URL_TST);
const RH = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "contrato-de-experiencia-prazo-e-direitos",
  ordem: 63,
  categoria: "trabalho-e-renda",
  pergunta: "Contrato de experiência: quantos dias dura, prorrogação e o que recebe no fim",
  tituloSeo: "Contrato de experiência: 90 dias, prorrogação e direitos",
  descricao: "Dura no máximo 90 dias e pode ser prorrogado uma vez. Quem sai antes, o que recebe no fim, FGTS, seguro-desemprego e gravidez, com a lei de cada regra.",
  resumo: "O contrato de experiência é um contrato com data pra acabar. Pela CLT, dura no máximo 90 dias e só pode ser prorrogado uma vez, dentro desses 90. Aqui está o que acontece quando ele termina, quando um dos lados sai antes e o que a lei e o TST dizem sobre gravidez e acidente.",
  publicadoEm: "2026-12-14",
  conferidoEm: "2026-12-31",
  desenho: "calendario",
  tema: "emprego",
  linha: {
    titulo: "Os prazos do contrato de experiência",
    resumo: "Duração, prorrogação e pagamento",
    nota: "A lei não fixa como dividir os 90 dias (30 mais 60, 45 mais 45). Ela limita o total e o número de prorrogações. Por isso a gente não calcula datas.",
    marcos: [
      { quando: "Até 90 dias", titulo: "Duração máxima, somando a prorrogação", tipoPrazo: "legal", ancora: "quanto-tempo" },
      { quando: "1 vez", titulo: "Só uma prorrogação; a segunda tira o prazo do contrato", tipoPrazo: "legal", ancora: "quanto-tempo" },
      { quando: "10 dias", titulo: "Do fim do contrato até o pagamento e os documentos", tipoPrazo: "legal", ancora: "no-fim" },
      { quando: "6 meses", titulo: "Contrato novo com prazo, dentro desse tempo, vale como sem prazo", tipoPrazo: "legal", ancora: "de-novo" },
    ],
  },
  secoes: [
    {
      id: "quanto-tempo",
      curto: "Quanto dura",
      nome: "Quantos dias dura",
      resumo: "Até 90, uma prorrogação",
      titulo: "Quantos dias dura e quantas vezes prorroga",
      intro: "O contrato de experiência é um dos casos em que a CLT aceita contrato de trabalho com data pra acabar.",
      passos: [
        {
          titulo: "No máximo 90 dias",
          texto: "A CLT diz que o contrato de experiência não pode passar de 90 dias. Vale pra qualquer divisão: 30 dias, 45, 60 ou 90 direto.",
          prazo: "até 90 dias",
          tipoPrazo: "legal",
          fonte: CLT("art. 445, parágrafo único"),
        },
        {
          titulo: "Uma prorrogação só, dentro dos 90 dias",
          texto: "O contrato de experiência prorrogado mais de uma vez, por escrito ou na prática, passa a valer como contrato sem data pra acabar. Como o limite de 90 dias continua, a soma do primeiro período com a prorrogação também fica em 90.",
          tipoPrazo: "legal",
          fonte: CLT("arts. 445 e 451"),
        },
        {
          titulo: "Passou dos 90 dias: o contrato perde a data",
          texto: "Na lei do trabalho doméstico isso está escrito: se o serviço continua e o contrato não foi prorrogado no fim do prazo, ou se passou de 90 dias, ele vira contrato sem prazo. Na CLT, o limite é o mesmo e a prorrogação a mais tira o prazo do contrato.",
          prazo: "90 dias",
          tipoPrazo: "legal",
          fonte: LC150("art. 5º"),
        },
        {
          titulo: "O contrato de primeiro emprego tem outra regra",
          texto: "Ele é outro tipo de contrato com data, criado pela Lei 15.601, de 28/12/2026. Dura de 6 a 24 meses e pode ser renovado até 3 vezes dentro desse limite. Se acaba antes da data, valem as regras do contrato sem data marcada, e não a indenização da metade.",
          prazo: "de 6 a 24 meses",
          tipoPrazo: "legal",
          fonte: { nome: "Lei 15.601/2026, art. 2º (CLT, arts. 441-D e 441-H), e CLT, art. 481", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15601.htm", consultadoEm: "2026-12-31", status: "lido" },
        },
      ],
    },
    {
      id: "antes-do-fim",
      curto: "Antes do fim",
      nome: "Saída antes do fim",
      resumo: "Quem paga o quê",
      titulo: "Quando um dos lados encerra antes da data",
      intro: "Como o contrato tem data pra acabar, a saída antes dela tem regra própria. Ela muda se o contrato tem a cláusula que deixa os dois lados encerrarem antes.",
      passos: [
        {
          titulo: "A empresa dispensa antes, sem justa causa",
          texto: "A empresa paga, como indenização, metade da remuneração que você receberia até a data marcada pro fim.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 479"),
          onde: RH,
        },
        {
          titulo: "Você sai antes, sem justa causa",
          texto: "Você pode ter de indenizar os prejuízos que a saída causar à empresa. Essa indenização não pode passar do que você receberia se fosse a empresa a encerrar antes.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 480"),
        },
        {
          titulo: "Contrato com cláusula de saída antecipada",
          texto: "Se o contrato traz uma cláusula que dá aos dois lados o direito de encerrar antes, e ela é usada, valem as regras do contrato sem data pra acabar, com aviso prévio.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 481"),
        },
        {
          titulo: "Justa causa vale também na experiência",
          texto: "Os casos de justa causa da CLT, como abandono de emprego ou ato de indisciplina, valem pra qualquer contrato, com ou sem data pra acabar.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 482"),
        },
        {
          titulo: "Empregado doméstico: as mesmas regras",
          texto: "A lei do trabalho doméstico repete a metade da remuneração quando o patrão encerra antes, a indenização com limite quando o empregado sai antes, e diz que não se exige aviso prévio durante o contrato de experiência.",
          tipoPrazo: "sem_prazo",
          fonte: LC150("arts. 6º, 7º e 8º"),
        },
      ],
    },
    {
      id: "no-fim",
      curto: "No fim",
      nome: "O que recebe no fim",
      resumo: "Férias, 13º e FGTS",
      titulo: "O que recebe quando o contrato chega ao fim",
      intro: "Quando o contrato termina na data marcada, não há aviso prévio nem dispensa. Os direitos abaixo valem mesmo assim.",
      passos: [
        {
          titulo: "Férias proporcionais",
          texto: "Quem tem o contrato encerrado no prazo marcado, antes de completar 12 meses, recebe as férias do período incompleto.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 147"),
        },
        {
          titulo: "13º proporcional",
          texto: "A lei do 13º manda pagar a parte proporcional na extinção dos contratos com prazo, mesmo que o contrato acabe antes de dezembro. Cada mês com 15 dias ou mais de trabalho conta como mês inteiro.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 4.090/1962, art. 1º, §§ 2º e 3º", URL_13),
        },
        {
          titulo: "FGTS liberado pra saque",
          texto: "O fim normal do contrato com prazo está entre os casos em que o FGTS pode ser sacado. A multa de 40% é da dispensa sem justa causa; no contrato com prazo, entra quando a empresa encerra antes da data.",
          tipoPrazo: "sem_prazo",
          fonte: F("Lei 8.036/1990, arts. 18 e 20, IX, e Decreto 99.684/1990, art. 14", URL_FGTS),
        },
        {
          titulo: "Pagamento e documentos em até 10 dias",
          texto: "A empresa paga as verbas e entrega os documentos que comprovam o fim do contrato em até 10 dias, contados do término. Atrasou: multa a seu favor, no valor de um salário.",
          prazo: "até 10 dias",
          tipoPrazo: "legal",
          fonte: CLT("art. 477, §§ 6º e 8º"),
          onde: RH,
        },
      ],
    },
    {
      id: "de-novo",
      curto: "De novo",
      nome: "A mesma empresa, de novo",
      resumo: "Em até 6 meses, vale como sem prazo",
      titulo: "Contrato novo com a mesma empresa",
      passos: [
        {
          titulo: "Novo contrato com prazo em até 6 meses vale como sem prazo",
          texto: "Todo contrato que vier, dentro de 6 meses, depois de outro contrato com prazo é considerado sem data pra acabar. A exceção é quando o primeiro terminou pela conclusão de um serviço especializado ou de um acontecimento certo.",
          prazo: "6 meses",
          tipoPrazo: "legal",
          fonte: CLT("art. 452"),
        },
      ],
    },
    {
      id: "gravidez",
      curto: "Gravidez",
      nome: "Gravidez e acidente",
      resumo: "O que diz o TST",
      titulo: "Gravidez e acidente durante a experiência",
      intro: "A lei garante estabilidade à gestante desde a confirmação da gravidez. Pro contrato com prazo, quem fala é o TST, nas súmulas abaixo. Súmula é o entendimento do tribunal, não um prazo da lei.",
      passos: [
        {
          titulo: "Gravidez confirmada durante o contrato",
          texto: "A CLT garante a estabilidade da gestante quando a gravidez é confirmada no curso do contrato, mesmo durante o aviso prévio.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 391-A"),
        },
        {
          titulo: "O TST estende a estabilidade ao contrato com prazo",
          texto: "Pela Súmula 244 do TST, a gestante tem a estabilidade mesmo quando foi admitida em contrato por tempo determinado, como o de experiência. Até 2012, a mesma súmula dizia o contrário pra experiência.",
          tipoPrazo: "sem_prazo",
          fonte: TST("Súmula 244, III"),
        },
        {
          titulo: "Acidente do trabalho também garante o emprego",
          texto: "Pela Súmula 378 do TST, quem tem contrato por tempo determinado também tem a garantia de emprego de quem sofreu acidente do trabalho.",
          tipoPrazo: "sem_prazo",
          fonte: TST("Súmula 378, III"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que separar e guardar",
    itens: [
      "A cópia do contrato de experiência, com a data de início e a de fim",
      "O termo de prorrogação, se houve, com a nova data de fim",
      "A carteira de trabalho digital com o registro do contrato",
      "Os contracheques do período",
      "O termo de rescisão e o comprovante de pagamento, com a data",
      "O extrato do FGTS depois do fim do contrato",
    ],
  },
  cuidados: [
    { titulo: "Confira as duas datas no papel", texto: "A data de fim e a da prorrogação é que mostram se o contrato ficou dentro dos 90 dias e se foi prorrogado uma vez só. Guarde a cópia assinada." },
    { titulo: "Cláusula de saída antecipada muda a conta", texto: "Com ela, quem encerra antes segue as regras do aviso prévio. Sem ela, valem a metade da remuneração ou a indenização com limite. Ela fica escrita no contrato." },
    { titulo: "Seguro-desemprego tem tempo mínimo", texto: "No primeiro pedido, a lei exige salário em pelo menos 12 dos últimos 18 meses. Só os 90 dias da experiência não chegam a esse mínimo." },
    { titulo: "Súmula não é lei", texto: "O que o guia diz sobre gravidez e acidente no contrato com prazo vem de súmula do TST. Tribunal pode mudar entendimento; a fonte de cada passo mostra a data da leitura." },
  ],
  faq: [
    { p: "Quantos dias dura o contrato de experiência?", r: "No máximo 90 dias, pela CLT. A lei não diz como dividir: pode ser 30, 45, 60 ou 90 dias, com uma prorrogação, desde que a soma não passe de 90." },
    { p: "Contrato de experiência pode ser prorrogado duas vezes?", r: "Não sem perder a data. Pela CLT, o contrato de experiência prorrogado mais de uma vez passa a valer como contrato sem data pra acabar." },
    { p: "Contrato de experiência tem aviso prévio?", r: "Quando ele termina na data marcada, não. Se um dos lados encerra antes e o contrato tem cláusula de saída antecipada, valem as regras do aviso prévio. Veja o [guia do aviso prévio](/guias/aviso-previo-e-pedido-de-demissao)." },
    { p: "O contrato de experiência acabou e continuei trabalhando. E agora?", r: "Na lei do trabalho doméstico está escrito que, se o serviço continua e o contrato não foi prorrogado, ele vira contrato sem prazo. Na CLT não achamos a mesma frase; ela limita a experiência a 90 dias e tira o prazo do contrato prorrogado mais de uma vez." },
    { p: "O que recebo no fim do contrato de experiência?", r: "Saldo de salário, férias proporcionais e 13º proporcional, e o FGTS fica liberado pra saque. Não há aviso prévio nem multa de 40% quando o contrato acaba na data. A empresa tem 10 dias pra pagar. Detalhes no [guia da rescisão](/guias/rescisao-o-que-receber-e-prazo)." },
    { p: "A empresa me dispensou antes do fim da experiência. O que recebo a mais?", r: "Metade da remuneração que você receberia até a data marcada, como indenização, e a multa de 40% do FGTS, que o regulamento do FGTS aplica à saída antecipada sem justa causa no contrato com prazo." },
    { p: "Pedi demissão no contrato de experiência. Tenho que pagar multa?", r: "A CLT diz que você pode ter de indenizar os prejuízos que a saída causar, até o limite do que a empresa pagaria se fosse ela a encerrar antes. Com cláusula de saída antecipada no contrato, valem as regras do aviso prévio." },
    { p: "Contrato de experiência dá direito a seguro-desemprego?", r: "A lei dá o seguro a quem foi dispensado sem justa causa e, no primeiro pedido, tem salário em pelo menos 12 dos últimos 18 meses. Só os 90 dias da experiência não chegam a esse mínimo. Veja o [guia do seguro-desemprego](/guias/seguro-desemprego-quem-tem-direito)." },
    { p: "Grávida no contrato de experiência tem estabilidade?", r: "Pela Súmula 244 do TST, sim: a gestante tem a estabilidade mesmo quando foi admitida em contrato por tempo determinado. É entendimento do tribunal, não texto da lei. Mais no [guia da gestante](/guias/direitos-da-gestante-e-pre-natal)." },
    { p: "Posso fazer outro contrato de experiência na mesma empresa?", r: "Se o novo contrato com prazo vier até 6 meses depois do anterior, a CLT o considera sem data pra acabar, salvo exceções de serviço especializado ou acontecimento certo." },
  ],
  ajuda: "Pra conferir datas, cláusulas e valores, procure o setor de pessoal da empresa. Se o pagamento não veio em 10 dias, se você foi dispensada grávida ou se a empresa cobra uma indenização que você não reconhece, procure o sindicato da categoria, a Defensoria Pública ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui esse atendimento.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a cópia do contrato e os outros documentos, e avisa o que vence.",
  naoVerificado: [
    "Se as Súmulas 244 e 378 do TST mudaram depois da edição de 2016 do livro de súmulas: a página de súmulas de hoje no site do TST não abriu.",
    "Decisões do STF sobre gestante em contrato com prazo.",
    "Como atestado médico e afastamento pelo INSS afetam a contagem dos 90 dias.",
    "Se o fim normal do contrato de experiência conta como dispensa pro seguro-desemprego de quem já tem o tempo mínimo somando outros empregos.",
    "Se o contrato de experiência precisa ser escrito pra valer: não lemos norma específica.",
  ],
  relacionados: ["rescisao-o-que-receber-e-prazo", "aviso-previo-e-pedido-de-demissao", "seguro-desemprego-quem-tem-direito", "fgts-quando-posso-sacar", "direitos-da-gestante-e-pre-natal", "carteira-de-trabalho-digital-primeiro-emprego"],
};
