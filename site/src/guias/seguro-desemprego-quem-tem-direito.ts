// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/seguroDesemprego.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-seguro-desemprego.md (normas lidas na fonte
// oficial em 29/11/2026: Lei 7.998/1990, LC 150/2015 e CLT no Planalto; Resolução Codefat 957/2022 no
// Portal do FAT; páginas de serviço do gov.br; tese do Tema 1136 na página do STJ).
// O valor da parcela não é calculado aqui, de propósito. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaSeguroDesemprego as app } from "../../../app/src/data/guias/seguroDesemprego";

const SOLICITAR = { nome: "gov.br ou app Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/servicos/solicitar-o-seguro-desemprego" };
const DOMESTICO = { nome: "gov.br, seguro-desemprego do empregado doméstico", url: "https://www.gov.br/pt-br/servicos/solicitar-seguro-desemprego-empregado-domestico" };
const RECURSO = { nome: "gov.br, Cadastrar recurso relativo ao seguro-desemprego", url: "https://www.gov.br/pt-br/servicos/cadastrar-recurso-relativo-ao-seguro-desemprego" };

export const guia: GuiaSite = {
  slug: "seguro-desemprego-quem-tem-direito",
  ordem: 15,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Seguro-desemprego: quem tem direito e como pedir",
  tituloSeo: "Seguro-desemprego: quem tem direito, parcelas e prazo",
  descricao: "De 3 a 5 parcelas, conforme o tempo de trabalho. O prazo vai do 7º ao 120º dia depois da dispensa: ponha a data e veja até quando pedir.",
  resumo: "O seguro-desemprego é pra quem foi dispensado sem justa causa e não tem outra renda. O tempo de trabalho exigido muda conforme seja o primeiro, o segundo ou o terceiro pedido, e o prazo pra pedir conta da data da dispensa.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "pasta",
  tema: "emprego",
  linha: {
    titulo: "A linha do tempo, a partir do dia da dispensa",
    resumo: "A partir do dia da dispensa",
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
      nome: "Tenho direito?",
      resumo: "O tempo de trabalho exigido",
      titulo: "Quem tem direito",
      intro: "A lei olha três coisas: como foi a saída, quanto tempo você recebeu salário antes dela e se você tem outra renda.",
      passos: [
        { de: "Ter sido dispensado sem justa causa" },
        { de: "Acordo e demissão voluntária não dão direito" },
        { de: "Tempo de salário exigido em cada pedido" },
        { de: "Não ter outra renda nem benefício do INSS" },
        { de: "Ter MEI não tira o direito sozinho" },
      ],
    },
    {
      id: "parcelas",
      curto: "Parcelas",
      nome: "Quantas parcelas",
      resumo: "De 3 a 5, conforme o tempo",
      titulo: "Quantas parcelas",
      intro: "São de 3 a 5 parcelas. O número depende de quantos meses você trabalhou nos 36 meses antes da dispensa e de qual pedido é este. A gente não calcula o valor da parcela.",
      passos: [
        { de: "Primeiro pedido: 4 ou 5 parcelas" },
        { de: "Segundo pedido em diante: de 3 a 5 parcelas" },
        { de: "15 dias de trabalho contam como um mês" },
        { de: "Um novo seguro só depois de 16 meses", prazo: "16 meses" },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      nome: "Quero pedir agora",
      resumo: "O prazo e onde pedir",
      titulo: "Como e quando pedir",
      intro: "Na dispensa, a empresa manda seus dados pro governo e te entrega o requerimento do seguro-desemprego. Com ele em mãos, o pedido é feito por você.",
      passos: [
        { de: "Pedir do 7º ao 120º dia depois da dispensa", onde: SOLICITAR, prazo: "do 7º ao 120º dia" },
        { de: "Pedir pelo gov.br ou pelo app", onde: SOLICITAR },
        { de: "A primeira parcela sai 30 dias depois do pedido", prazo: "30 dias" },
        { de: "Pedido negado: recurso em até 120 dias", onde: RECURSO, prazo: "120 dias da notificação" },
      ],
    },
    {
      id: "domestico",
      curto: "Doméstico",
      nome: "Empregado doméstico",
      resumo: "15 meses de trabalho, até 3 parcelas",
      titulo: "Empregado doméstico tem regra própria",
      intro: "Quem trabalha em casa de família segue a Lei Complementar 150, com tempo, prazo e número de parcelas diferentes.",
      passos: [
        { de: "15 meses de trabalho nos últimos 24" },
        { de: "Até 3 parcelas de um salário mínimo" },
        { de: "Pedir de 7 a 90 dias depois da dispensa", onde: DOMESTICO, prazo: "de 7 a 90 dias" },
      ],
    },
    {
      id: "para",
      curto: "Quando para",
      nome: "Quando o seguro para",
      resumo: "Novo emprego, fraude ou recusa de vaga",
      titulo: "Quando o seguro para",
      passos: [
        { de: "Novo emprego suspende o seguro" },
        { de: "Saldo de parcelas pode ser retomado" },
        { de: "Fraude ou recusa de emprego cancelam o seguro" },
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
    { p: "Seguro-desemprego: quem tem direito?", r: "Quem foi dispensado sem justa causa, ou por [rescisão](/guias/rescisao-o-que-receber-e-prazo) indireta, recebeu salário pelo tempo exigido e não tem outra renda suficiente nem benefício contínuo do INSS. No primeiro pedido, o tempo é de 12 dos últimos 18 meses." },
    { p: "Seguro-desemprego: quantas parcelas?", r: "De 3 a 5. No primeiro pedido, são 4 parcelas com 12 a 23 meses de trabalho e 5 com 24 meses ou mais. Pro empregado doméstico, são até 3 parcelas de um salário mínimo." },
    { p: "Qual o prazo pra dar entrada no seguro-desemprego?", r: "Do 7º ao 120º dia depois da dispensa, pro trabalhador com carteira. Pro empregado doméstico, de 7 a 90 dias." },
    { p: "Como pedir o seguro-desemprego pela internet?", r: "No portal gov.br, no serviço \"Solicitar o Seguro-Desemprego\", ou no app Carteira de Trabalho Digital. Você precisa do requerimento que a empresa entrega na dispensa e do CPF." },
    { p: "Quem pede demissão tem direito ao seguro-desemprego?", r: "Não. O seguro é pra dispensa sem justa causa. A saída por acordo com a empresa também não dá direito, pela CLT." },
    { p: "Perdi o prazo de 120 dias. E agora?", r: "O limite de 120 dias está na resolução do Codefat, e o STJ decidiu em 2023 que ele é válido. Não conferimos exceções a esse prazo. Se a dispensa está sendo discutida na Justiça, procure quem cuida do seu caso." },
    { p: "Quais são as regras do seguro-desemprego?", r: "Dispensa sem justa causa, tempo mínimo de salário antes da dispensa, nenhuma outra renda suficiente e pedido no prazo. O seguro para com emprego novo e é cancelado em caso de fraude ou de recusa de emprego compatível." },
    { p: "Seguro-desemprego cai em qual conta?", r: "Primeiro na conta e no banco que você informar, que têm de estar no seu nome: conta salário e conta conjunta não servem. Sem essa conta, o depósito vai pra poupança no seu nome na Caixa e, depois, pra poupança social digital da Caixa. Também dá pra sacar com o Cartão Cidadão em terminais, lotéricas e casas de conveniência da Caixa, ou na agência, com documento de identificação e CPF." },
    { p: "Seguro-desemprego bloqueado: o que fazer?", r: "A Resolução 957/2022 do Codefat não usa a palavra bloqueado. Ela diz que, quando um dado inconsistente gera impedimento ou notificação e trava a liberação automática, o trabalhador tem direito de pedir revisão por recurso, pra corrigir os dados. O recurso vai pelo gov.br, pelo app Carteira de Trabalho Digital ou no atendimento presencial, em até 120 dias da notificação." },
    { p: "Jovem aprendiz tem direito ao seguro-desemprego?", r: "Segundo o manual de aprendizagem do Ministério do Trabalho, não. O fim do contrato de aprendiz segue a regra dos contratos com data marcada, que não dão direito ao seguro-desemprego." },
  ],
  ajuda: "Procure o telefone 158, o SINE ou a Superintendência Regional do Trabalho se o pedido travar por dado errado ou se a empresa não entregou o requerimento. Procure a Defensoria Pública se não tem como pagar advogado, e um advogado se a dispensa está sendo discutida na Justiça ou se o recurso foi negado. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o requerimento, o termo de rescisão e os outros documentos. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se o prazo de 120 dias tem exceção quando a dispensa é discutida na Justiça.",
    "O texto das resoluções do Codefat de 2025 e 2026 que alteraram a Resolução 957/2022. Lemos a 957 no Portal do FAT, e um site de legislação indica que essas mudanças foram em outros artigos, não nos usados aqui.",
    "As regras do seguro-defeso do pescador artesanal e do seguro do trabalhador resgatado, que têm normas próprias.",
    "A bolsa de qualificação, paga quando o contrato fica suspenso pra curso.",
  ],
  relacionados: ["fgts-quando-posso-sacar", "salario-minimo-2027-valor", "demissao-por-justa-causa", "rescisao-o-que-receber-e-prazo", "aviso-previo-e-pedido-de-demissao", "virei-autonomo-mei-e-carne-leao", "como-dar-entrada-na-aposentadoria"],
};
