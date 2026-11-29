// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de seguro-desemprego, então
// todo passo é inline. Os fatos vêm de docs/pesquisa/guia-seguro-desemprego.md (normas lidas na fonte
// oficial em 29/11/2026: Lei 7.998/1990, LC 150/2015 e CLT no Planalto; Resolução Codefat 957/2022 no
// Portal do FAT; páginas de serviço do gov.br; tese do Tema 1136 na página do STJ).
// O valor da parcela não é calculado aqui, de propósito. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const LEI = (art: string) => ({ nome: `Lei 7.998/1990, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l7998.htm", consultadoEm: D, status: "lido" as const });
const COD = (art: string) => ({ nome: `Resolução Codefat 957/2022, ${art}`, url: "https://portalfat.mte.gov.br/wp-content/uploads/2022/09/Resolucao-no-957-de-21-de-setembro-de-2022.pdf", consultadoEm: D, status: "lido" as const });
const LC150 = (art: string) => ({ nome: `Lei Complementar 150/2015, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm", consultadoEm: D, status: "lido" as const });
const CLT = { nome: "CLT, art. 484-A, § 2º", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm", consultadoEm: D, status: "lido" as const };
const GOV = { nome: "gov.br, Solicitar o Seguro-Desemprego", url: "https://www.gov.br/pt-br/servicos/solicitar-o-seguro-desemprego", consultadoEm: D, status: "lido" as const };
const SOLICITAR = { nome: "gov.br ou app Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/servicos/solicitar-o-seguro-desemprego" };
const DOMESTICO = { nome: "gov.br, seguro-desemprego do empregado doméstico", url: "https://www.gov.br/pt-br/servicos/solicitar-seguro-desemprego-empregado-domestico" };
const RECURSO = { nome: "gov.br, Cadastrar recurso relativo ao seguro-desemprego", url: "https://www.gov.br/pt-br/servicos/cadastrar-recurso-relativo-ao-seguro-desemprego" };

export const guia: GuiaSite = {
  slug: "seguro-desemprego-quem-tem-direito",
  ordem: 15,
  categoria: "trabalho-e-renda",
  pergunta: "Seguro-desemprego: quem tem direito e como pedir",
  tituloSeo: "Seguro-desemprego: quem tem direito, parcelas e prazo",
  descricao: "Tempo de trabalho exigido em cada pedido, de 3 a 5 parcelas e o prazo pra pedir: do 7º ao 120º dia depois da dispensa. Com a lei de cada regra.",
  resumo: "O seguro-desemprego é pra quem foi dispensado sem justa causa e não tem outra renda. O tempo de trabalho exigido muda conforme seja o primeiro, o segundo ou o terceiro pedido, e o prazo pra pedir conta da data da dispensa.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "pasta",
  pressa: [
    { ancora: "direito", titulo: "Tenho direito?", sub: "o tempo de trabalho exigido" },
    { ancora: "pedir", titulo: "Quero pedir agora", sub: "o prazo e onde pedir" },
    { ancora: "parcelas", titulo: "Quantas parcelas", sub: "de 3 a 5, conforme o tempo" },
    { ancora: "linha", titulo: "Linha do tempo", sub: "os prazos desde a dispensa" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir do dia da dispensa",
    rotuloData: "Qual foi o dia da dispensa?",
    nota: "Coloque a data e a gente mostra o último dia pra pedir. Nada sai do seu aparelho.",
    marcos: [
      { quando: "7 dias", titulo: "A partir daqui já dá pra pedir", tipoPrazo: "legal", ancora: "pedir" },
      { quando: "90 dias", dias: 90, titulo: "Último dia: empregado doméstico", tipoPrazo: "legal", ancora: "domestico" },
      { quando: "120 dias", dias: 120, titulo: "Último dia: trabalhador com carteira", tipoPrazo: "regulamento", ancora: "pedir" },
    ],
  },
  secoes: [
    {
      id: "direito",
      curto: "Quem tem direito",
      titulo: "Quem tem direito",
      intro: "A lei olha três coisas: como foi a saída, quanto tempo você recebeu salário antes dela e se você tem outra renda.",
      passos: [
        {
          titulo: "Ter sido dispensado sem justa causa",
          texto: "O seguro é pra quem perdeu o emprego sem justa causa. Vale também a rescisão indireta, quando é o trabalhador que encerra o contrato por uma das faltas do empregador listadas no art. 483 da CLT. Pedido de demissão e justa causa ficam de fora.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("arts. 2º, I, e 3º"),
        },
        {
          titulo: "Acordo e demissão voluntária não dão direito",
          texto: "Quando o contrato termina por acordo entre você e a empresa, a CLT diz que não há seguro-desemprego. A resolução do Codefat diz o mesmo pra quem aderiu a plano de demissão voluntária.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CLT, nome: "CLT, art. 484-A, § 2º, e Resolução Codefat 957/2022, art. 38" },
        },
        {
          titulo: "Tempo de salário exigido em cada pedido",
          texto: "No primeiro pedido, é preciso ter recebido salário em pelo menos 12 dos últimos 18 meses antes da dispensa. No segundo, em 9 dos últimos 12 meses. Do terceiro em diante, em cada um dos 6 meses antes da dispensa.",
          tipoPrazo: "legal",
          fonte: LEI("art. 3º, I"),
        },
        {
          titulo: "Não ter outra renda nem benefício do INSS",
          texto: "Você não pode ter renda própria que dê pra manter você e a família, nem estar recebendo benefício contínuo do INSS, como aposentadoria. A lei abre exceção pro auxílio-acidente, o auxílio suplementar e o abono de permanência. A resolução do Codefat cita também a pensão por morte.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 3º, III a V"), nome: "Lei 7.998/1990, art. 3º, III a V, e Resolução Codefat 957/2022, art. 6º" },
        },
        {
          titulo: "Ter MEI não tira o direito sozinho",
          texto: "Ter registro de MEI não prova, por si só, que você tem renda suficiente. Isso só conta se aparecer na declaração anual do MEI.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 3º, § 4º"),
        },
      ],
    },
    {
      id: "parcelas",
      curto: "Parcelas",
      titulo: "Quantas parcelas",
      intro: "São de 3 a 5 parcelas. O número depende de quantos meses você trabalhou nos 36 meses antes da dispensa e de qual pedido é este. A gente não calcula o valor da parcela.",
      passos: [
        {
          titulo: "Primeiro pedido: 4 ou 5 parcelas",
          texto: "Com 12 a 23 meses de trabalho, são 4 parcelas. Com 24 meses ou mais, são 5.",
          tipoPrazo: "legal",
          fonte: LEI("art. 4º, § 2º, I"),
        },
        {
          titulo: "Segundo pedido em diante: de 3 a 5 parcelas",
          texto: "No segundo pedido, são 3 parcelas com 9 a 11 meses, 4 com 12 a 23 meses e 5 com 24 meses ou mais. Do terceiro em diante, a conta é a mesma, mas as 3 parcelas valem a partir de 6 meses de trabalho. Vínculo já usado num seguro anterior não conta de novo.",
          tipoPrazo: "legal",
          fonte: LEI("art. 4º, § 2º, II e III"),
        },
        {
          titulo: "15 dias de trabalho contam como um mês",
          texto: "Na conta dos meses trabalhados, uma fração de 15 dias ou mais vale como mês inteiro.",
          tipoPrazo: "legal",
          fonte: LEI("art. 4º, § 3º"),
        },
        {
          titulo: "Um novo seguro só depois de 16 meses",
          texto: "As parcelas de um seguro valem dentro de um período de 16 meses, contado da dispensa que deu origem a ele. Um novo seguro só pode ser pedido num novo período.",
          prazo: "16 meses",
          tipoPrazo: "regulamento",
          fonte: COD("art. 36"),
        },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      titulo: "Como e quando pedir",
      intro: "Na dispensa, a empresa manda seus dados pro governo e te entrega o requerimento do seguro-desemprego. Com ele em mãos, o pedido é feito por você.",
      passos: [
        {
          titulo: "Pedir do 7º ao 120º dia depois da dispensa",
          texto: "A lei diz que o pedido pode ser feito a partir do 7º dia depois da rescisão. O último dia é o 120º, contado a partir do dia seguinte à dispensa. Esse limite está na resolução do Codefat, e o STJ decidiu em 2023 que ele é válido (Tema 1136).",
          prazo: "do 7º ao 120º dia",
          tipoPrazo: "regulamento",
          onde: SOLICITAR,
          fonte: { ...COD("art. 41"), nome: "Lei 7.998/1990, art. 6º, e Resolução Codefat 957/2022, art. 41" },
        },
        {
          titulo: "Pedir pelo gov.br ou pelo app",
          texto: "O pedido é feito no serviço \"Solicitar o Seguro-Desemprego\", no portal gov.br ou no app Carteira de Trabalho Digital. Quem não consegue usar o digital pode pedir numa unidade do SINE ou da Superintendência Regional do Trabalho, com documento com foto, CPF e número do NIS. O atendimento presencial pode ser agendado pela Plataforma Facilita, e a central 158 também atende. O serviço é gratuito.",
          tipoPrazo: "sem_prazo",
          onde: SOLICITAR,
          documentos: ["Requerimento do Seguro-Desemprego, entregue pela empresa", "CPF", "No presencial: documento com foto e número do NIS"],
          fonte: { ...COD("art. 5º"), nome: "Resolução Codefat 957/2022, art. 5º, e página do serviço no gov.br" },
        },
        {
          titulo: "A primeira parcela sai 30 dias depois do pedido",
          texto: "A primeira parcela é liberada 30 dias depois do pedido, e cada uma das seguintes, 30 dias depois da anterior. O dinheiro vai pra conta que você informar, que tem de estar no seu nome. Conta salário e conta conjunta não servem.",
          prazo: "30 dias",
          tipoPrazo: "regulamento",
          fonte: { ...COD("art. 12"), nome: "Resolução Codefat 957/2022, art. 12, e página do serviço no gov.br" },
        },
        {
          titulo: "Pedido negado: recurso em até 120 dias",
          texto: "Se o seguro for negado, pago com valor que você contesta, suspenso ou cancelado, dá pra recorrer em até 120 dias contados da notificação. O recurso vai pelo gov.br, pelo app Carteira de Trabalho Digital ou no atendimento presencial.",
          prazo: "120 dias da notificação",
          tipoPrazo: "regulamento",
          onde: RECURSO,
          fonte: COD("art. 27"),
        },
      ],
    },
    {
      id: "domestico",
      curto: "Doméstico",
      titulo: "Empregado doméstico tem regra própria",
      intro: "Quem trabalha em casa de família segue a Lei Complementar 150, com tempo, prazo e número de parcelas diferentes.",
      passos: [
        {
          titulo: "15 meses de trabalho nos últimos 24",
          texto: "O empregado doméstico dispensado sem justa causa precisa ter trabalhado como doméstico por pelo menos 15 meses nos últimos 24. Também declara que não tem outra renda suficiente nem benefício contínuo do INSS, com exceção do auxílio-acidente e da pensão por morte.",
          tipoPrazo: "legal",
          fonte: LC150("art. 28"),
        },
        {
          titulo: "Até 3 parcelas de um salário mínimo",
          texto: "Cada parcela é de um salário mínimo, por no máximo 3 meses.",
          tipoPrazo: "legal",
          fonte: LC150("art. 26"),
        },
        {
          titulo: "Pedir de 7 a 90 dias depois da dispensa",
          texto: "O prazo do doméstico é mais curto: de 7 a 90 dias contados da dispensa. Aqui o prazo final está na própria lei.",
          prazo: "de 7 a 90 dias",
          tipoPrazo: "legal",
          onde: DOMESTICO,
          fonte: LC150("art. 29"),
        },
      ],
    },
    {
      id: "para",
      curto: "Quando para",
      titulo: "Quando o seguro para",
      passos: [
        {
          titulo: "Novo emprego suspende o seguro",
          texto: "O pagamento é suspenso quando você começa num novo emprego, quando passa a receber benefício contínuo do INSS ou quando recusa sem motivo participar de ações de recolocação. Se o novo emprego vier nos primeiros 30 dias depois da dispensa, o que já foi pago tem de ser devolvido.",
          tipoPrazo: "legal",
          fonte: { ...LEI("art. 7º"), nome: "Lei 7.998/1990, art. 7º, e Resolução Codefat 957/2022, art. 22, § 3º" },
        },
        {
          titulo: "Saldo de parcelas pode ser retomado",
          texto: "Se o seguro foi suspenso porque você arrumou emprego e foi dispensado de novo sem justa causa dentro do mesmo período de 16 meses, as parcelas que sobraram podem ser retomadas.",
          tipoPrazo: "regulamento",
          fonte: COD("art. 37"),
        },
        {
          titulo: "Fraude ou recusa de emprego cancelam o seguro",
          texto: "O seguro é cancelado se você recusar emprego compatível com sua qualificação e seu salário anterior, se houver informação falsa ou fraude, ou por morte. Nos três primeiros casos, o direito fica suspenso por 2 anos, e em dobro se acontecer de novo.",
          tipoPrazo: "legal",
          fonte: LEI("art. 8º"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "Requerimento do Seguro-Desemprego, entregue pela empresa na dispensa",
      "CPF",
      "Documento de identificação com foto, no atendimento presencial",
      "Número do NIS (PIS), no atendimento presencial",
      "Dados de uma conta bancária no seu nome, que não seja conta salário nem conjunta",
      "Termo de rescisão do contrato, principalmente se você é empregado doméstico",
      "Notificação do resultado, se for recorrer",
    ],
  },
  cuidados: [
    { titulo: "Doméstico tem prazo menor", texto: "Pro empregado doméstico, o pedido vai de 7 a 90 dias depois da dispensa, não até o 120º dia. Anote a data da dispensa." },
    { titulo: "Acordo não dá seguro", texto: "Se a saída foi por acordo com a empresa, a CLT diz que não há seguro-desemprego. Plano de demissão voluntária também não dá." },
    { titulo: "Emprego novo no primeiro mês", texto: "Arrumar emprego nos primeiros 30 dias depois da dispensa obriga a devolver o que já foi pago do seguro." },
    { titulo: "Parcela parada não fica pra sempre", texto: "Cada parcela fica disponível por 67 dias. Depois volta pro fundo e só sai de novo a pedido, em até 2 anos." },
  ],
  faq: [
    { p: "Seguro-desemprego: quem tem direito?", r: "Quem foi dispensado sem justa causa, ou por rescisão indireta, recebeu salário pelo tempo exigido e não tem outra renda suficiente nem benefício contínuo do INSS. No primeiro pedido, o tempo é de 12 dos últimos 18 meses." },
    { p: "Seguro-desemprego: quantas parcelas?", r: "De 3 a 5. No primeiro pedido, são 4 parcelas com 12 a 23 meses de trabalho e 5 com 24 meses ou mais. Pro empregado doméstico, são até 3 parcelas de um salário mínimo." },
    { p: "Qual o prazo pra dar entrada no seguro-desemprego?", r: "Do 7º ao 120º dia depois da dispensa, pro trabalhador com carteira. Pro empregado doméstico, de 7 a 90 dias." },
    { p: "Como pedir o seguro-desemprego pela internet?", r: "No portal gov.br, no serviço \"Solicitar o Seguro-Desemprego\", ou no app Carteira de Trabalho Digital. Você precisa do requerimento que a empresa entrega na dispensa e do CPF." },
    { p: "Quem pede demissão tem direito ao seguro-desemprego?", r: "Não. O seguro é pra dispensa sem justa causa. A saída por acordo com a empresa também não dá direito, pela CLT." },
    { p: "Perdi o prazo de 120 dias. E agora?", r: "O limite de 120 dias está na resolução do Codefat, e o STJ decidiu em 2023 que ele é válido. Não conferimos exceções a esse prazo. Se a dispensa está sendo discutida na Justiça, procure quem cuida do seu caso." },
    { p: "Quais são as regras do seguro-desemprego?", r: "Dispensa sem justa causa, tempo mínimo de salário antes da dispensa, nenhuma outra renda suficiente e pedido no prazo. O seguro para com emprego novo e é cancelado em caso de fraude ou de recusa de emprego compatível." },
  ],
  ajuda: "Procure o telefone 158, o SINE ou a Superintendência Regional do Trabalho se o pedido travar por dado errado ou se a empresa não entregou o requerimento. Procure a Defensoria Pública se não tem como pagar advogado, e um advogado se a dispensa está sendo discutida na Justiça ou se o recurso foi negado. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o requerimento, o termo de rescisão e os outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se o prazo de 120 dias tem exceção quando a dispensa é discutida na Justiça.",
    "O texto das resoluções do Codefat de 2025 e 2026 que alteraram a Resolução 957/2022. Lemos a 957 no Portal do FAT, e um site de legislação indica que essas mudanças foram em outros artigos, não nos usados aqui.",
    "As regras do seguro-defeso do pescador artesanal e do seguro do trabalhador resgatado, que têm normas próprias.",
    "A bolsa de qualificação, paga quando o contrato fica suspenso pra curso.",
  ],
  relacionados: ["fgts-quando-posso-sacar", "rescisao-o-que-receber-e-prazo", "virei-autonomo-mei-e-carne-leao", "como-dar-entrada-na-aposentadoria", "perdi-meus-documentos"],
};
