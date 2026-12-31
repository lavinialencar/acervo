// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/abonoSalarial.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de
// docs/pesquisa/guia-abono-salarial.md (normas lidas na fonte oficial em 29/11/2026: EC 135/2024 e Lei 7.998/1990 no
// Planalto; Constituição, art. 239, no texto atualizado da Câmara; Resolução Codefat/MTE 1.032/2025 no Portal do FAT;
// páginas do Ministério do Trabalho e do gov.br; perguntas e respostas do Ministério da Fazenda de 29/11/2024).
// O valor do abono e o limite de renda de cada ano não são calculados aqui, de propósito.
// O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaAbonoSalarial as app } from "../../../app/src/data/guias/abonoSalarial";

const CTPS = { nome: "App Carteira de Trabalho Digital ou gov.br", url: "https://www.gov.br/pt-br/servicos/receber-o-abono-salarial" };
const ALO = { nome: "Alô Trabalho, telefone 158, ou Superintendência Regional do Trabalho", url: "https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/abono-salarial" };

export const guia: GuiaSite = {
  slug: "abono-salarial-pis-quem-tem-direito",
  ordem: 37,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Abono salarial (PIS/Pasep): quem tem direito em 2026 e 2027",
  tituloSeo: "Abono salarial PIS: quem tem direito em 2026 e 2027",
  descricao: "O abono de 2027 paga o trabalho de 2025: o ano trabalhado sai dois anos depois. Precisa de 30 dias de trabalho no ano, 5 anos de PIS e renda até o limite.",
  resumo: "O abono salarial é pago uma vez por ano, até 1 salário mínimo, a quem está cadastrado no PIS/Pasep há pelo menos 5 anos e trabalhou pelo menos 30 dias no ano-base pra empregador que contribui pro PIS/Pasep. Desde a Emenda 135, o limite de renda deixou de ser 2 salários mínimos: ele é corrigido pela inflação e nunca fica abaixo de 1,5 salário mínimo. O trabalho de um ano é pago dois anos depois: em 2027, entra quem ganhou em média até R$ 2.874,00 em 2025, e o pagamento começa em 15 de fevereiro.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "recibo",
  tema: "dinheiro",
  linha: {
    titulo: "Do ano trabalhado ao saque (trabalho em 2025, pagamento em 2027)",
    resumo: "Do ano trabalhado ao saque",
    rotuloData: "Quando acabou o calendário de pagamento?",
    nota: "Só o prazo do recurso conta do fim do calendário, que é o último dia útil bancário do ano (30/12, em 2026 e em 2027). As outras datas são fixas e aparecem sem dia calculado. Nada sai do seu aparelho.",
    marcos: [
      { quando: "31 de agosto", titulo: "A empresa informa no eSocial o ano trabalhado, no ano seguinte a ele", tipoPrazo: "regulamento", ancora: "direito" },
      { quando: "5 de fevereiro", titulo: "O resultado sai na Carteira de Trabalho Digital e no gov.br", tipoPrazo: "regulamento", ancora: "consultar" },
      { quando: "15 de fevereiro", titulo: "Começa o pagamento, pelos nascidos em janeiro", tipoPrazo: "regulamento", ancora: "calendario" },
      { quando: "15 de agosto", titulo: "Últimos a receber: nascidos em novembro e dezembro", tipoPrazo: "regulamento", ancora: "calendario" },
      { quando: "Último dia útil", titulo: "Fim do prazo pra sacar no ano", tipoPrazo: "regulamento", ancora: "calendario" },
      { quando: "120 dias", dias: 120, titulo: "Fim do prazo do recurso, contado do fim do calendário", tipoPrazo: "regulamento", ancora: "recurso" },
    ],
  },
  secoes: [
    {
      id: "direito",
      curto: "Quem tem direito",
      resumo: "30 dias e 5 anos de PIS",
      titulo: "Quem tem direito ao abono salarial",
      intro: "O abono olha um ano inteiro de trabalho, o ano-base, de 1º de janeiro a 31 de dezembro.",
      passos: [
        { de: "Quatro condições no ano-base", prazo: "30 dias no ano" },
        { de: "O trabalho de um ano é pago dois anos depois" },
        { de: "Os 5 anos contam do primeiro emprego em empresa contribuinte", prazo: "5 anos de cadastro" },
        { de: "Doméstico e empregador pessoa física não contribuem" },
        { de: "A empresa precisa ter informado no eSocial", prazo: "até 31 de agosto do ano seguinte" },
      ],
    },
    {
      id: "limite",
      curto: "Limite de renda",
      nome: "Até quanto de salário",
      resumo: "O limite mudou em 2026",
      titulo: "Até quanto de salário: o limite mudou",
      intro: "A Emenda Constitucional 135, de dezembro de 2024, mudou o limite de renda do abono. A gente não calcula o limite de cada ano: quem divulga é o Ministério do Trabalho.",
      passos: [
        { de: "No pagamento de 2025: 2 salários mínimos" },
        { de: "Desde 2026: corrigido pela inflação, não pelo salário mínimo" },
        { de: "Nunca abaixo de 1,5 salário mínimo" },
        { de: "No calendário de 2026: até R$ 2.766,00" },
        { de: "No calendário de 2027: até R$ 2.874,00" },
        { de: "A estimativa do governo: 1,5 salário mínimo por volta de 2035" },
        { de: "A média não conta o 13º nem o terço de férias" },
      ],
    },
    {
      id: "valor",
      curto: "Valor",
      nome: "Quanto é",
      resumo: "Até 1 salário mínimo, pelos meses trabalhados",
      titulo: "Quanto é: a regra, sem conta",
      passos: [
        { de: "Até 1 salário mínimo, pelos meses trabalhados" },
      ],
    },
    {
      id: "calendario",
      curto: "Calendário",
      resumo: "Pelo mês de nascimento",
      titulo: "Calendário de pagamento e prazo pra sacar",
      intro: "Desde 2026, as datas são fixas e não têm ano: valem a cada calendário. O pagamento respeita a lei do orçamento do ano.",
      passos: [
        { de: "Pelo mês de nascimento, a partir do dia 15", prazo: "15 de fevereiro a 15 de agosto" },
        { de: "O saque vai até o último dia útil bancário do ano", prazo: "último dia útil bancário" },
        { de: "Calendário de 2027: de 15/02 a 16/08/2027", prazo: "até 30/12/2027" },
        { de: "Quem paga: Caixa (PIS) ou Banco do Brasil (Pasep)" },
        { de: "Como o dinheiro chega" },
      ],
    },
    {
      id: "consultar",
      curto: "Consultar",
      nome: "Como consultar",
      resumo: "Carteira de Trabalho Digital",
      titulo: "Onde consultar",
      passos: [
        { de: "Carteira de Trabalho Digital ou gov.br, a partir de 5 de fevereiro", onde: CTPS, prazo: "a partir de 5 de fevereiro" },
        { de: "Telefone 158", onde: ALO },
      ],
    },
    {
      id: "recurso",
      curto: "Recurso",
      nome: "Não apareceu, ou veio menos",
      resumo: "Recurso até 120 dias do fim do calendário",
      titulo: "Não apareceu, ou veio menos",
      passos: [
        { de: "Recurso em até 120 dias depois do fim do calendário", onde: CTPS, prazo: "até 120 dias após o fim do calendário" },
        { de: "O recurso só olha as bases do governo" },
        { de: "Pediram documento? 30 dias pra responder", prazo: "30 dias" },
        { de: "A empresa informou atrasado", prazo: "pago em 15 de outubro" },
        { de: "Prazo de 5 anos, e herdeiros", prazo: "5 anos" },
      ],
    },
  ],
  checklist: {
    titulo: "O que conferir",
    itens: [
      "Acesso à conta gov.br e ao app Carteira de Trabalho Digital",
      "CPF regular na Receita Federal: CPF com problema suspende o pagamento",
      "Os vínculos do ano-base na Carteira de Trabalho Digital",
      "Na Caixa: o Cartão Social e a senha, pra sacar em lotérica ou caixa eletrônico",
      "No Banco do Brasil: conta em outro banco pra TED, ou uma chave Pix",
      "Se não apareceu: o pedido de recurso, em até 120 dias depois do fim do calendário",
    ],
  },
  cuidados: [
    { titulo: "O ano que conta é o de dois anos antes", texto: "O abono de 2027 olha o trabalho de 2025. O limite de renda e os meses trabalhados são os daquele ano." },
    { titulo: "CPF com problema trava o abono", texto: "CPF divergente, suspenso ou cancelado na Receita Federal está entre os motivos de suspensão do pagamento." },
    { titulo: "Recebeu sem ter direito? Volta pro FAT", texto: "O valor pago fora das regras é devolvido, corrigido pelo INPC. A devolução pode ser descontada do próximo abono ou paga por guia." },
    { titulo: "A lei de 1990 ainda fala em 2 salários", texto: "A Lei 7.998 não foi reescrita e ainda diz 2 salários mínimos. A Constituição, com a Emenda 135, e a resolução do Codefat trazem a regra nova desde o ano-base 2024." },
  ],
  faq: [
    { p: "Abono salarial: quem tem direito em 2026?", r: "No calendário de 2026 (ano-base 2024): quem trabalhou pelo menos 30 dias em 2024 pra empregador que contribui pro PIS/Pasep, está cadastrado há 5 anos e recebeu média de até R$ 2.766,00, segundo o Ministério do Trabalho. Esse calendário fechou em 30/12/2026." },
    { p: "Abono salarial 2027: quem tem direito?", r: "O calendário de 2027 paga o ano-base 2025, com as mesmas condições: 30 dias de trabalho, 5 anos de cadastro e renda média de até R$ 2.874,00 em 2025, segundo o Ministério do Trabalho." },
    { p: "Abono salarial 2027: qual o calendário de pagamento?", r: "O Ministério do Trabalho divulgou as datas em 09/12/2026. Nascidos em janeiro recebem em 15/02/2027; fevereiro, em 15/03; março e abril, em 15/04; maio e junho, em 17/05; julho e agosto, em 15/06; setembro e outubro, em 15/07; novembro e dezembro, em 16/08/2027. A consulta abre em 5 de fevereiro, e o saque vai até 30/12/2027." },
    { p: "PIS: quem tem direito, até quantos salários?", r: "Até 2025, eram 2 salários mínimos. Desde 2026, o limite é corrigido pela inflação, e não pelo salário mínimo, e nunca fica abaixo de 1,5 salário mínimo. Em 2026, foi R$ 2.766,00 de média no ano-base 2024. Em 2027, é R$ 2.874,00 de média no ano-base 2025." },
    { p: "Como consultar o abono salarial?", r: "No app Carteira de Trabalho Digital ou no gov.br, a partir de 5 de fevereiro de cada ano. Também pelo telefone 158 ou numa Superintendência Regional do Trabalho." },
    { p: "Até quando posso sacar o abono salarial?", r: "Até o último dia útil bancário do ano do calendário. O de 2026 fechou em 30/12/2026, e o de 2027 vai até 30/12/2027. O direito prescreve em 5 anos, contados do primeiro dia em que o dinheiro ficou disponível. Dentro desse prazo, quem não sacou pode buscar a regularização, com informações na Superintendência Regional do Trabalho ou no 158, segundo o governo. O passo a passo não achamos até 31/12/2026. O recurso, em até 120 dias depois do fim do calendário, serve pra outra coisa: o abono que não saiu, saiu menor ou foi suspenso." },
    { p: "Empregada doméstica tem direito ao abono salarial?", r: "O abono exige trabalho pra empregador que contribui pro PIS/Pasep, e o Ministério do Trabalho cita o empregador doméstico entre os que não contribuem." },
  ],
  ajuda: "Dúvidas sobre o abono vão pra central Alô Trabalho, no 158, ou pra Superintendência Regional do Trabalho. Se o problema é um vínculo que a empresa não informou, ou um emprego que não está registrado, procure o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a norma. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a carteira de trabalho, os comprovantes e os outros documentos. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Passo a passo pra pedir um abono de ano anterior que não foi sacado.",
    "Páginas da Caixa sobre o abono: não abriram na leitura automatizada.",
    "O valor do abono de cada pessoa: o guia não calcula.",
  ],
  relacionados: ["carteira-de-trabalho-digital-primeiro-emprego", "salario-minimo-2027-valor", "decimo-terceiro-salario-quando-cai", "seguro-desemprego-quem-tem-direito", "fgts-quando-posso-sacar", "rescisao-o-que-receber-e-prazo", "o-que-fazer-quando-alguem-morre"],
};
