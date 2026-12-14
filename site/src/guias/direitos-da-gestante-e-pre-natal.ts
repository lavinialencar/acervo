// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/preNatal.ts
// (reconferido na fonte em 18/11/2026). Os inline seguem docs/pesquisa/guia-pre-natal.md:
// CLT art. 392 §§ 2º e 7º e Lei 11.770/2008 art. 4º (lidos em 18/11/2026) e o começo do
// pré-natal na UBS (terceiro, 05/10/2026). Só direitos e prazos: nada de orientação médica.
import type { GuiaSite } from "../data/tipos";
import { guiaPreNatal as app } from "../../../app/src/data/guias/preNatal";

const CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm";
const L11770 = "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11770.htm";

export const guia: GuiaSite = {
  slug: "direitos-da-gestante-e-pre-natal",
  ordem: 12,
  categoria: "familia",
  app,
  pergunta: "Direitos da gestante: pré-natal, estabilidade e licença-maternidade",
  tituloSeo: "Direitos da gestante: estabilidade, licença e pré-natal",
  descricao: "Estabilidade até 5 meses após o parto, licença de 120 dias e folga pras consultas. Ponha a data do parto, ou a provável, e veja o dia de cada direito.",
  resumo: "Na gravidez, alguns direitos têm número e prazo na lei: estabilidade no emprego, licença-maternidade, folga pra consulta e limite de carência no plano. Aqui estão eles, com a fonte de cada um. O cuidado com a saúde fica com a sua equipe.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "berco",
  tema: "bebe",
  pressa: [
    { ancora: "pre-natal", titulo: "Começar o pré-natal", sub: "UBS, caderneta e maternidade" },
    { ancora: "trabalho", titulo: "No trabalho", sub: "estabilidade e folga pra consulta" },
    { ancora: "licenca", titulo: "Licença-maternidade", sub: "120 ou 180 dias" },
    { ancora: "plano", titulo: "Plano de saúde", sub: "a carência do parto" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir da data do parto",
    rotuloData: "Qual é a data do parto, ou a data provável?",
    nota: "O pedido de prorrogação e a estabilidade contam do parto. Os 120 dias da licença contam do dia em que ela começou, por isso o fim dela aparece sem data calculada. Nada sai do seu aparelho.",
    marcos: [
      { quando: "28 dias antes", titulo: "Começar a licença-maternidade, a partir daqui e até o parto", tipoPrazo: "legal", ancora: "licenca" },
      { quando: "1 mês", meses: 1, titulo: "Pedir os 60 dias a mais, se a empresa aderiu ao Empresa Cidadã", tipoPrazo: "regulamento", ancora: "licenca" },
      { quando: "120 dias da licença", titulo: "Fim da licença-maternidade", tipoPrazo: "legal", ancora: "licenca" },
      { quando: "5 meses", meses: 5, titulo: "Fim da estabilidade no emprego", tipoPrazo: "legal", ancora: "trabalho" },
    ],
  },
  secoes: [
    {
      id: "pre-natal",
      curto: "Pré-natal",
      titulo: "Pré-natal pelo SUS",
      intro: "Aqui entram direitos e caminhos. O que fazer em cada consulta é com a equipe de saúde.",
      passos: [
        {
          titulo: "Começar o pré-natal na UBS",
          texto: "O pré-natal faz parte do atendimento à saúde da mulher no SUS. O caminho é procurar a Unidade Básica de Saúde (UBS), o posto ou a Secretaria Municipal de Saúde mais perto. Se ainda não tem Cartão SUS, o cadastro é presencial, com os documentos abaixo.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Unidade Básica de Saúde (UBS) mais perto de casa" },
          documentos: ["RG e CPF", "Certidão de nascimento ou de casamento", "Comprovante de residência atualizado"],
          fonte: { nome: "Lei 9.263/1996 e orientação sobre o Cartão SUS, citadas por terceiros", consultadoEm: "2026-10-05", status: "orientacao" },
        },
        {
          de: "Caderneta da Gestante",
          titulo: "Pedir a Caderneta da Gestante",
          onde: { nome: "gov.br: solicitar a caderneta da gestante", url: "https://www.gov.br/pt-br/servicos/solicitar-a-caderneta-da-gestante" },
          texto: "A caderneta é entregue no pré-natal, e também dá pra pedir: o pedido é formal, digital ou em papel. No digital, ele é feito pelo Meu SUS Digital, com conta gov.br prata ou ouro.",
        },
        {
          de: "Direito a duas maternidades de referência",
          titulo: "Saber antes qual maternidade fará o parto",
          texto: "Quem faz o pré-natal pelo SUS tem direito a saber, ainda na gravidez, qual maternidade vai fazer o parto e qual é a de referência se houver alguma intercorrência.",
        },
        {
          de: "Direito a acompanhante no parto",
          titulo: "Acompanhante no parto, escolhido por você",
          texto: "A gestante tem direito a 1 acompanhante, escolhido por ela, no pré-natal, no trabalho de parto e no pós-parto imediato. Em consulta, exame ou procedimento, em unidade pública ou particular, toda mulher pode levar um acompanhante maior de idade.",
        },
      ],
    },
    {
      id: "trabalho",
      curto: "Trabalho",
      titulo: "No trabalho",
      intro: "Estes direitos vêm da CLT e da Constituição.",
      passos: [
        {
          de: "Estabilidade no emprego",
          titulo: "Estabilidade: da confirmação da gravidez até 5 meses após o parto",
          prazo: "até 5 meses após o parto",
          texto: "Nesse período, a gestante não pode ser demitida sem justa causa. O STF entende que isso vale mesmo que a empresa não soubesse da gravidez (Tema 497).",
        },
        {
          de: "Dispensa pra consulta e exame",
          titulo: "Folga pra consulta, sem perder salário",
          texto: "A gestante pode se ausentar do trabalho, sem desconto no salário, pra fazer no mínimo 6 consultas médicas durante a gravidez.",
        },
      ],
    },
    {
      id: "licenca",
      curto: "Licença",
      titulo: "Licença-maternidade",
      passos: [
        {
          de: "Licença-maternidade",
          titulo: "120 dias de licença",
          prazo: "120 dias",
          texto: "São 120 dias, sem perder o emprego nem o salário. A licença começa entre 28 dias antes do parto e o dia do parto, com atestado médico. Se o parto vier antes da hora, os 120 dias continuam inteiros.",
        },
        {
          titulo: "Quando a licença pode ficar maior",
          texto: "Com atestado médico, o descanso antes e depois do parto pode aumentar 2 semanas cada um. Se a mãe ou o bebê ficar internado mais de 2 semanas por causa do parto, a licença pode se estender por até 120 dias depois da alta.",
          tipoPrazo: "legal",
          fonte: { nome: "CLT, art. 392, §§ 2º e 7º", url: CLT, consultadoEm: "2026-11-18", status: "lido" },
        },
        {
          de: "Prorrogação pra 180 dias",
          titulo: "Mais 60 dias, se a empresa aderiu ao Empresa Cidadã",
          prazo: "pedir até 1 mês após o parto",
          texto: "A licença vai a 180 dias só se a empresa participa do Programa Empresa Cidadã. O pedido tem que ser feito até o fim do primeiro mês depois do parto. Não vale automaticamente em toda empresa.",
        },
        {
          titulo: "Nos 60 dias a mais, sem outro trabalho pago",
          texto: "Durante a prorrogação, a mãe não pode ter atividade remunerada. Se tiver, perde o direito aos 60 dias a mais.",
          tipoPrazo: "regulamento",
          fonte: { nome: "Lei 11.770/2008, art. 4º", url: L11770, consultadoEm: "2026-11-18", status: "lido" },
        },
      ],
    },
    {
      id: "plano",
      curto: "Plano",
      titulo: "Plano de saúde",
      passos: [
        {
          de: "Carência do plano de saúde pra parto",
          titulo: "Carência pra parto: no máximo 300 dias",
          prazo: "até 300 dias",
          texto: "A lei fixa o máximo de carência que o plano pode cobrar: 300 dias pro parto a termo, 180 dias pros demais casos e 24 horas pra urgência e emergência. O contrato pode ter prazo menor, nunca maior.",
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "Cartão Nacional de Saúde (Cartão SUS)",
      "RG, CPF e comprovante de residência, pra fazer o Cartão SUS",
      "Caderneta da Gestante",
      "Comprovante de inscrição no pré-natal",
      "Atestado médico com a data provável do parto",
      "Carteira do plano de saúde e o contrato, se houver",
      "Pedido de prorrogação da licença, com a data, se a empresa for do Empresa Cidadã",
    ],
  },
  cuidados: [
    { titulo: "A estabilidade não depende de a empresa saber", texto: "Pelo entendimento do STF (Tema 497), basta a gravidez ser anterior à demissão sem justa causa, mesmo que a empresa não soubesse." },
    { titulo: "Parto antes da hora não encurta a licença", texto: "Se o bebê nascer antes do previsto, os 120 dias continuam inteiros." },
    { titulo: "180 dias não é em toda empresa", texto: "Os 60 dias a mais só existem se a empresa aderiu ao Empresa Cidadã, e o pedido tem que ser feito até o fim do primeiro mês depois do parto." },
    { titulo: "300 dias é o teto da carência", texto: "A lei fixa o máximo. O contrato pode ter prazo menor, nunca maior. Confira o que está no seu." },
  ],
  faq: [
    { p: "Como fazer o pré-natal pelo SUS?", r: "Procure a UBS, o posto ou a Secretaria Municipal de Saúde mais perto de casa. Se ainda não tiver Cartão SUS, o cadastro é presencial. No SUS, a gestante tem direito a saber ainda na gravidez qual maternidade vai fazer o parto." },
    { p: "O que levar na primeira consulta do pré-natal?", r: "Pra fazer o Cartão SUS, se ainda não tiver: RG, CPF, certidão de nascimento ou casamento e comprovante de residência. Essa lista vem de orientação de terceiros. O que acontece na consulta é com a equipe de saúde." },
    { p: "Gestante tem estabilidade no emprego?", r: "Tem. Não pode ser demitida sem justa causa desde a confirmação da gravidez até 5 meses depois do parto. O STF entende que isso vale mesmo que a empresa não soubesse da gravidez (Tema 497)." },
    { p: "Licença-maternidade é de quantos dias?", r: "120 dias, sem perder emprego nem salário. Na empresa que aderiu ao Empresa Cidadã, somam-se mais 60, se pedidos até o fim do primeiro mês depois do parto." },
    { p: "Quando começa a licença-maternidade?", r: "Entre 28 dias antes do parto e o dia do parto, com atestado médico. Se o parto vier antes da hora, os 120 dias continuam inteiros." },
    { p: "Qual a carência do plano de saúde pra parto?", r: "No máximo 300 dias pra parto a termo, 180 dias pros demais casos e 24 horas pra urgência e emergência. O contrato pode ter prazo menor, nunca maior." },
    { p: "Posso faltar ao trabalho pra ir à consulta do pré-natal?", r: "Pode. A CLT garante dispensa do trabalho, sem perder salário, pra no mínimo 6 consultas médicas durante a gravidez." },
    { p: "Quem paga a licença-maternidade, a empresa ou o INSS?", r: "Pra empregada de empresa, quem paga o [salário-maternidade](/guias/salario-maternidade-quem-tem-direito) é a empresa, que depois compensa o valor nas contribuições que recolhe. Pras demais seguradas, como doméstica, MEI, autônoma, desempregada e empregada de MEI, quem paga é o INSS, direto. Segundo o INSS, a empregada de empresa pede na empresa, e as outras pedem no INSS." },
    { p: "Gestante desempregada tem direito a salário-maternidade?", r: "Tem, se ainda tiver a qualidade de segurada do INSS. Em regra, quem deixa de trabalhar mantém essa qualidade por até 12 meses depois da última contribuição, e a lei prevê casos em que esse prazo aumenta. Segundo o INSS, a desempregada pede o benefício direto no INSS, a partir do parto." },
    { p: "MEI ou autônoma tem direito a licença-maternidade?", r: "Tem: a [MEI](/guias/virei-autonomo-mei-e-carne-leao) e a autônoma que contribuem pro INSS recebem o salário-maternidade por 120 dias, pago e pedido direto no INSS. O INSS informa que o benefício é isento de carência pra todas as categorias, mas exige a qualidade de segurada. O texto da Lei 8.213 ainda cita 10 contribuições pra essas seguradas, então confira no Meu INSS." },
    { p: "Quanto tempo depois da licença-maternidade posso ser demitida?", r: "A estabilidade conta do parto, não do fim da licença: a Constituição proíbe a dispensa sem justa causa da gestante desde a confirmação da gravidez até 5 meses depois do parto. A CLT garante essa estabilidade também quando a gravidez é confirmada durante o [aviso prévio](/guias/aviso-previo-e-pedido-de-demissao), trabalhado ou indenizado." },
    { p: "Gestante contratada pela prefeitura ou em cargo comissionado tem estabilidade?", r: "Pelo entendimento do STF, tem. No Tema 542, julgado em 2023, o STF fixou que a gestante tem direito à licença-maternidade e à estabilidade provisória em qualquer regime, contratual ou administrativo, mesmo em cargo em comissão ou contratada por tempo determinado pela administração pública." },
  ],
  ajuda: "Se for demitida na gravidez ou a empresa negar a licença, procure o sindicato da categoria, a Defensoria Pública, se não tiver como pagar advogado, ou um advogado trabalhista. Se o plano negar a cobertura do parto, procure a ANS ou o Procon. Se o SUS não informar a maternidade de referência, procure a Secretaria Municipal de Saúde. Este guia organiza os direitos e aponta a lei. Ele não substitui quem vai cuidar do seu caso nem a sua equipe de saúde.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o Cartão SUS, a Caderneta da Gestante, o atestado e o contrato do plano. Os direitos da gravidez não contam de uma data só, por isso o app não cria pendência sozinho.",
  naoVerificado: [
    "Se a estabilidade vale em contrato por prazo determinado, como o de experiência ou o temporário: não lemos as decisões dos tribunais sobre isso.",
    "O texto literal do art. 10, II, \"b\", do ADCT, que garante a estabilidade: conferimos só pela citação dele na CLT.",
    "Se a Rede Alyne, com 7 consultas, já substituiu em todo o país o padrão de 6 consultas da Rede Cegonha.",
    "Se parto prematuro ou complicação da gravidez conta como urgência no plano, com carência de 24 horas: só achamos isso em terceiros.",
    "Se a carência pra parto muda entre plano coletivo empresarial e plano individual ou familiar.",
    "A licença maior pra mãe de bebê com síndrome ligada ao vírus Zika: apareceu na pesquisa, mas não conferimos pra quais nascimentos vale.",
    "A regra que detalha acomodação e alimentação do acompanhante no parto.",
    "O projeto de lei que estenderia a estabilidade a contrato temporário ou intermitente (PL 3522/2025): não é lei, e não conferimos o andamento.",
    "A lista de documentos pra começar o pré-natal e fazer o Cartão SUS: vem de terceiros.",
  ],
  relacionados: ["contrato-de-experiencia-prazo-e-direitos", "salario-maternidade-quem-tem-direito", "bebe-nasceu-registro-e-documentos", "cartao-do-sus-como-tirar"],
};
