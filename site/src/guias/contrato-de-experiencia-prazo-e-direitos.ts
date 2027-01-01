// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia do contrato de experiência, então todo
// passo é inline. Os fatos seguem docs/pesquisa/guia-contrato-de-experiencia.md (consulta de 13/12/2026): CLT
// (arts. 147, 391-A, 443, 445, 451, 452, 477, 479, 480, 481 e 482), LC 150/2015 (arts. 4º a 8º), Lei 8.036/1990
// (arts. 18 e 20), Decreto 99.684/1990 (arts. 9º e 14), Lei 4.090/1962 (art. 1º) e Lei 7.998/1990 (art. 3º), todos
// no texto compilado do Planalto; Súmulas 244 e 378 do TST no livro de súmulas do próprio TST (edição de 2016).
// Súmula entra como entendimento do tribunal, nunca como prazo da lei. Nenhum valor nem data é calculado.
import type { GuiaSite } from "../data/tipos";
import { guiaContratoExperiencia as app } from "../../../app/src/data/guias/contratoExperiencia";

const D = "2026-12-13";
const URL_CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm";
const URL_TST = "https://www.tst.jus.br/documents/10157/63003/Livro-Internet.pdf";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CLT = (art: string) => F(`CLT, ${art}`, URL_CLT);
const TST = (sum: string) => F(`TST, ${sum}, no livro de súmulas do tribunal (edição de 2016)`, URL_TST);
const RH = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "contrato-de-experiencia-prazo-e-direitos",
  ordem: 63,
  categoria: "trabalho-e-renda",
  app,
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
        { de: "No máximo 90 dias", prazo: "até 90 dias" },
        { de: "Uma prorrogação só, dentro dos 90 dias" },
        { de: "Passou dos 90 dias: o contrato perde a data", prazo: "90 dias" },
        { de: "O contrato de primeiro emprego tem outra regra", prazo: "de 6 a 24 meses" },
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
        { de: "A empresa dispensa antes, sem justa causa", onde: RH },
        { de: "Você sai antes, sem justa causa" },
        { de: "Contrato com cláusula de saída antecipada" },
        { de: "Justa causa vale também na experiência" },
        { de: "Empregado doméstico: as mesmas regras" },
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
        { de: "Férias proporcionais" },
        { de: "13º proporcional" },
        { de: "FGTS liberado pra saque" },
        { de: "Pagamento e documentos em até 10 dias", onde: RH, prazo: "até 10 dias" },
      ],
    },
    {
      id: "de-novo",
      curto: "De novo",
      nome: "A mesma empresa, de novo",
      resumo: "Em até 6 meses, vale como sem prazo",
      titulo: "Contrato novo com a mesma empresa",
      passos: [
        { de: "Novo contrato com prazo em até 6 meses vale como sem prazo", prazo: "6 meses" },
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
        { de: "Gravidez confirmada durante o contrato" },
        { de: "O TST estende a estabilidade ao contrato com prazo" },
        { de: "Acidente do trabalho também garante o emprego" },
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
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a cópia do contrato e os outros documentos. O app avisa o que vence.",
  naoVerificado: [
    "Se as Súmulas 244 e 378 do TST mudaram depois da edição de 2016 do livro de súmulas: a página de súmulas de hoje no site do TST não abriu.",
    "Decisões do STF sobre gestante em contrato com prazo.",
    "Como atestado médico e afastamento pelo INSS afetam a contagem dos 90 dias.",
    "Se o fim normal do contrato de experiência conta como dispensa pro seguro-desemprego de quem já tem o tempo mínimo somando outros empregos.",
    "Se o contrato de experiência precisa ser escrito pra valer: não lemos norma específica.",
  ],
  relacionados: ["rescisao-o-que-receber-e-prazo", "aviso-previo-e-pedido-de-demissao", "seguro-desemprego-quem-tem-direito", "fgts-quando-posso-sacar", "direitos-da-gestante-e-pre-natal", "carteira-de-trabalho-digital-primeiro-emprego"],
};
