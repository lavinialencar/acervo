// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/filho.ts
// (pesquisa de 05/10/2026). O único passo inline (CPF na certidão) segue a Lei 14.534/2023, lida no
// Planalto em 29/11/2026 (docs/pesquisa/guia-cartao-sus.md); antes vinha de terceiros.
import type { GuiaSite } from "../data/tipos";
import { guiaFilho as app } from "../../../app/src/data/guias/filho";

const CARTORIO = { nome: "Cartório de Registro Civil" };
const MEU_INSS = { nome: "Meu INSS (site ou app) ou telefone 135", url: "https://meu.inss.gov.br" };

export const guia: GuiaSite = {
  slug: "bebe-nasceu-registro-e-documentos",
  ordem: 3,
  categoria: "familia",
  app,
  pergunta: "Bebê nasceu: como fazer o registro de nascimento e os documentos",
  tituloSeo: "Registro de nascimento: prazo, custo e documentos",
  descricao: "Registro grátis em até 15 dias, ou 3 meses longe do cartório, e o bebê no plano de saúde em 30. Ponha a data do nascimento e veja o dia de cada prazo.",
  resumo: "Nas primeiras semanas do bebê, poucos prazos têm data na lei: o registro no cartório e a inclusão no plano de saúde. Aqui estão eles, com o que é só recomendação e o que é benefício.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "berco",
  tema: "bebe",
  linha: {
    titulo: "A linha do tempo, a partir do dia do nascimento",
    resumo: "Do 5º dia aos 3 meses, com calculadora",
    rotuloData: "Qual foi o dia do nascimento?",
    nota: "Coloque a data e a gente mostra o dia de cada prazo. Nada sai do seu aparelho.",
    marcos: [
      { quando: "5º dia", dias: 5, titulo: "Fazer o teste do pezinho (a partir de 48 horas de vida)", tipoPrazo: "pratica", ancora: "saude" },
      { quando: "15 dias", dias: 15, titulo: "Registrar o bebê no cartório", tipoPrazo: "legal", ancora: "registro" },
      { quando: "30 dias", dias: 30, titulo: "Incluir o bebê no plano de saúde", tipoPrazo: "legal", ancora: "saude" },
      { quando: "3 meses", meses: 3, titulo: "Registrar, se a família mora a mais de 30 km do cartório", tipoPrazo: "legal", ancora: "registro" },
    ],
  },
  secoes: [
    {
      id: "registro",
      curto: "Registro",
      nome: "Registro no cartório",
      resumo: "Prazo, custo e quem declara",
      titulo: "Registro de nascimento",
      intro: "É o primeiro documento do bebê, e os outros dependem dele. O hospital entrega a Declaração de Nascido Vivo, e com ela a família vai ao cartório.",
      passos: [
        {
          de: "Registro de nascimento (DNV e certidão)",
          titulo: "Registrar em até 15 dias, de graça",
          prazo: "até 15 dias",
          onde: CARTORIO,
          texto: "O prazo é de 15 dias depois do nascimento. Se a família mora a mais de 30 km do cartório, sobe pra até 3 meses. O registro e a primeira via da certidão são gratuitos. Quem declara é o pai ou a mãe. Se um deles não puder, o outro tem mais 45 dias.",
        },
        {
          titulo: "O CPF já sai junto com a certidão",
          texto: "A lei manda o número do CPF constar da certidão de nascimento. Esse número é o que se usa depois no plano de saúde, no Cartão do SUS e no Imposto de Renda.",
          tipoPrazo: "sem_prazo",
          onde: CARTORIO,
          fonte: { nome: "Lei 14.534/2023, art. 1º, § 1º, I", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14534.htm", consultadoEm: "2026-11-29", status: "lido" },
        },
      ],
    },
    {
      id: "saude",
      curto: "Saúde",
      nome: "Plano e teste do pezinho",
      resumo: "O que tem data no primeiro mês",
      titulo: "Saúde no primeiro mês",
      passos: [
        {
          de: "Teste do pezinho",
          titulo: "Teste do pezinho: entre 48 horas e o 5º dia",
          prazo: "até o 5º dia",
          onde: { nome: "Unidade de saúde do SUS" },
          texto: "O recomendado é fazer a partir da 48ª hora de vida e até o 5º dia. Passou disso, a orientação é fazer o quanto antes. É gratuito no SUS.",
        },
        {
          de: "Incluir no plano de saúde",
          titulo: "Incluir no plano de saúde em até 30 dias",
          prazo: "até 30 dias",
          texto: "Incluindo o bebê em até 30 dias do nascimento, ele entra sem cumprir carência de novo e sem que o plano alegue doença preexistente. Isso só vale se o plano já tiver cobertura de parto (obstétrica).",
        },
        {
          de: "Vacinas do calendário nacional (primeiro ano)",
          titulo: "Vacinas do primeiro ano",
          texto: "Aos 2 meses: penta, VIP, rotavírus e pneumocócica. Aos 3 meses: meningocócica C. Aos 6 meses: gripe (influenza) e covid. Aos 9 meses: febre amarela. Aos 12 meses: tríplice viral. A rotavírus tem idade limite: a 1ª dose até 11 meses e 29 dias, a 2ª até 23 meses e 29 dias. Vacinar é obrigatório nos casos que o calendário recomenda. Os meses exatos são recomendação, não lei.",
        },
      ],
    },
    {
      id: "licencas",
      curto: "Licenças",
      nome: "Licenças e benefícios",
      resumo: "Maternidade, paternidade, salário-família",
      titulo: "Licenças e benefícios",
      intro: "A licença-paternidade sobe a partir de 2027, e uma página do gov.br sobre o salário-maternidade está desatualizada.",
      passos: [
        {
          de: "Licença e salário-maternidade",
          titulo: "Licença-maternidade de 120 dias",
          onde: MEU_INSS,
          texto: "São 120 dias. Na empresa que aderiu ao programa Empresa Cidadã, somam-se mais 60, se pedidos até o fim do primeiro mês. O salário-maternidade não exige carência de nenhuma segurada desde 5/4/2024, depois de o STF derrubar a exigência; continua exigida a qualidade de segurada. A página de serviço do gov.br ainda fala em 10 meses e está desatualizada.",
        },
        {
          de: "Licença-paternidade",
          titulo: "Licença-paternidade: 10 dias a partir de 2027",
          texto: "Pra quem tem carteira, são 10 dias a partir de 1º/01/2027 (Lei 15.371/2026), 15 em 2028 e 20 em 2029 (os 20 dependem de meta fiscal). Até 31/12/2026, são 5 dias seguidos. Na empresa que aderiu ao Empresa Cidadã, somam-se 15 dias pra quem pede em até 2 dias úteis depois do parto e comprova orientação sobre paternidade responsável. A partir de 2027, doméstico, autônomo e MEI recebem o salário-paternidade direto do INSS. O guia da licença-paternidade tem o resto da lei nova.",
        },
        {
          de: "Salário-família",
          texto: "Em 2026, são R$ 67,54 por filho de até 14 anos, pra quem recebe até R$ 1.980,38 por mês.",
        },
        {
          de: "Dependente no Imposto de Renda",
          titulo: "Colocar o bebê como dependente no IR",
          texto: "O filho precisa ter CPF pra entrar como dependente. A tabela de 2026 deduz R$ 2.275,08 por ano por dependente. Vale até os 21 anos, ou 24 se estiver na faculdade.",
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "Declaração de Nascido Vivo (via amarela), pro cartório",
      "Documento e CPF dos pais",
      "Certidão de casamento ou escritura de união estável, se houver",
      "Certidão de nascimento do bebê, com o CPF",
      "Cartão do plano de saúde e contrato, pra incluir o bebê",
      "Cartão de vacinação ou Caderneta da Criança",
      "Resultados dos testes do recém-nascido",
      "Carteira de trabalho ou comprovantes de contribuição, pro salário-maternidade",
    ],
  },
  cuidados: [
    { titulo: "O plano só aceita sem carência se tiver obstetrícia", texto: "A regra dos 30 dias vale pra plano que já tem cobertura de parto. Confira o contrato antes de contar com ela." },
    { titulo: "Licença-paternidade muda em 2027", texto: "Pra quem tem carteira, são 5 dias até 31/12/2026 e 10 a partir de 1º/01/2027. Pela regra geral, a empresa paga esses dias. O doméstico, o intermitente, o empregado de MEI, quem tem jornada parcial e ganha abaixo do limite mínimo de contribuição e os outros segurados pedem o salário-paternidade no Meu INSS ou no telefone 135." },
    { titulo: "Carência do salário-maternidade: a página do gov.br está atrasada", texto: "Desde 5/4/2024 o INSS não exige carência de nenhuma segurada, depois da decisão do STF. A página de serviço do gov.br ainda cita 10 meses pra algumas." },
    { titulo: "Registro e primeira via não se pagam", texto: "A lei garante a gratuidade do registro de nascimento e da primeira via da certidão." },
  ],
  faq: [
    { p: "Registro de nascimento tem prazo?", r: "Tem. São 15 dias depois do nascimento, ou até 3 meses se a família mora a mais de 30 km do cartório. Se o pai ou a mãe não puder declarar, o outro tem mais 45 dias." },
    { p: "Registro de nascimento é gratuito?", r: "Sim. O registro e a primeira via da certidão são gratuitos por lei." },
    { p: "Como tirar CPF de recém-nascido?", r: "Pela Lei 14.534/2023, o CPF tem de constar da certidão de nascimento, feita no cartório. Se não vier na sua, pergunte no cartório." },
    { p: "Registro de nascimento após o prazo legal: e agora?", r: "Os prazos da lei são 15 dias ou 3 meses. Como fica o registro feito depois disso e o que o cartório pede a gente não conferiu. Pergunte no Cartório de Registro Civil." },
    { p: "Dá pra fazer o registro de nascimento online?", r: "Não conferimos essa possibilidade na fonte. O que a lei fixa é o prazo e a gratuidade. Pergunte no cartório da sua cidade." },
    { p: "Quanto tempo tenho pra colocar o bebê no plano de saúde?", r: "Até 30 dias do nascimento, sem carência e sem alegação de doença preexistente, desde que o plano tenha cobertura obstétrica." },
    { p: "Quando fazer o teste do pezinho?", r: "Entre a 48ª hora de vida e o 5º dia. Depois disso, o quanto antes. É gratuito no SUS." },
    { p: "Registro de nascimento pode ser feito em qualquer cartório?", r: "Não em qualquer um. Dentro do prazo, a lei manda registrar no lugar onde foi o parto ou no lugar onde os pais moram. Depois do prazo, o registro é feito no lugar onde mora quem vai ser registrado." },
    { p: "Um pai pode registrar o filho sozinho?", r: "Pode: a lei diz que o pai ou a mãe faz a declaração de nascimento, sozinho ou junto. Quando os pais não são casados, o Código Civil diz que o reconhecimento do filho pode ser feito no próprio registro de nascimento; o que o cartório pede nesse caso a gente não conferiu, então pergunte no Cartório de Registro Civil." },
    { p: "Como corrigir erro no registro de nascimento?", r: "Erro que dá pra ver na hora, sem precisar de investigação, o próprio cartório corrige, por conta própria ou a pedido do interessado, sem autorização do juiz nem manifestação do Ministério Público. O pedido é uma petição assinada pelo interessado, pelo representante legal ou por procurador." },
    { p: "Dá pra mudar o nome do bebê depois do registro?", r: "Em até 15 dias depois do registro, o pai ou a mãe pode apresentar, no cartório onde o bebê foi registrado, uma oposição fundamentada ao nome escolhido. Se os dois concordarem, a correção é feita no cartório, por retificação administrativa; se não houver acordo, a oposição vai pro juiz." },
    { p: "No registro de nascimento, qual sobrenome vem primeiro?", r: "A lei não fixa uma ordem: os sobrenomes do pai, da mãe ou de outros ascendentes, como avós, são acrescentados ao prenome em qualquer ordem. Se for usar o sobrenome de um ascendente que não aparece nas certidões apresentadas, o cartório pede as certidões que comprovem essa linha." },
  ],
  ajuda: "Procure o Cartório de Registro Civil pra dúvidas do registro, o INSS pros benefícios e a ANS ou o Procon se o plano recusar a inclusão do bebê. Em registro sem um dos pais ou com dúvida de paternidade, procure a Defensoria Pública, se não tiver como pagar advogado, ou um advogado. Este guia organiza os prazos e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, você marca a data do nascimento e o app cria as pendências com o dia de cada prazo: teste do pezinho até o 5º dia, registro em 15 dias e plano de saúde em 30. A certidão e os outros documentos ficam guardados no seu celular, sem conta e sem nuvem.",
  naoVerificado: [
    "Registro de nascimento depois do prazo legal: como funciona e o que o cartório pede.",
    "Registro de nascimento pela internet.",
    "Lista de documentos de cada cartório e estado (não lemos o Provimento CNJ 149/2023).",
    "Desde quando os cartórios põem o CPF na certidão: terceiros falam em 2018, e a lei lida é de 2023.",
    "Procedimento de reconhecimento tardio de paternidade.",
  ],
  relacionados: ["salario-maternidade-quem-tem-direito", "adocao-como-adotar", "licenca-paternidade-quantos-dias", "cartao-do-sus-como-tirar", "bolsa-familia-quem-tem-direito", "perdi-meus-documentos", "o-que-fazer-quando-alguem-morre"],
};
