// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, todo passo inline. Os fatos vêm de
// docs/pesquisa/guia-abono-salarial.md (normas lidas na fonte oficial em 29/11/2026: EC 135/2024 e Lei 7.998/1990 no
// Planalto; Constituição, art. 239, no texto atualizado da Câmara; Resolução Codefat/MTE 1.032/2025 no Portal do FAT;
// páginas do Ministério do Trabalho e do gov.br; perguntas e respostas do Ministério da Fazenda de 29/11/2024).
// O valor do abono e o limite de renda de cada ano não são calculados aqui, de propósito.
// O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const CF = (par: string) => ({ nome: `Constituição, art. 239, ${par} (redação da EC 135/2024)`, url: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc135.htm", consultadoEm: D, status: "lido" as const });
const LEI = (art: string) => ({ nome: `Lei 7.998/1990, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l7998.htm", consultadoEm: D, status: "lido" as const });
const RES = (art: string) => ({ nome: `Resolução Codefat/MTE 1.032/2025, ${art}`, url: "https://portalfat.trabalho.gov.br/wp-content/uploads/2026/01/Resolucao-no-1032-de-16.12.2025-AS.docx", consultadoEm: D, status: "lido" as const });
const MTE = { nome: "Ministério do Trabalho e Emprego, página \"Abono Salarial\"", url: "https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/abono-salarial", consultadoEm: D, status: "lido" as const };
const MANUAL = { nome: "Ministério do Trabalho e Emprego, Abono Salarial, Manual de Orientação para o Empregador (maio de 2026)", url: "https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/abono-salarial/manual-de-orientacao-para-o-empregador-atualizado-22-05.pdf", consultadoEm: D, status: "lido" as const };
const GOV = { nome: "gov.br, \"Receber o Abono Salarial\" (Ministério do Trabalho e Emprego)", url: "https://www.gov.br/pt-br/servicos/receber-o-abono-salarial", consultadoEm: D, status: "lido" as const };
const FAZENDA = { nome: "Ministério da Fazenda, perguntas e respostas \"Abono salarial\" sobre a proposta (29/11/2024)", url: "https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/medidas-de-fortalecimento-da-regra-fiscal/faqs-para-download/29-11-2024-faq-abono-salarial-1.pdf", consultadoEm: D, status: "lido" as const };
const CTPS = { nome: "App Carteira de Trabalho Digital ou gov.br", url: "https://www.gov.br/pt-br/servicos/receber-o-abono-salarial" };
const ALO = { nome: "Alô Trabalho, telefone 158, ou Superintendência Regional do Trabalho", url: "https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/abono-salarial" };

export const guia: GuiaSite = {
  slug: "abono-salarial-pis-quem-tem-direito",
  ordem: 37,
  categoria: "trabalho-e-renda",
  pergunta: "Abono salarial (PIS/Pasep): quem tem direito em 2026 e 2027",
  tituloSeo: "Abono salarial PIS: quem tem direito em 2026 e 2027",
  descricao: "Pago de fevereiro a agosto, pelo mês de nascimento. Desde 2026, o limite de renda segue o INPC, com piso de 1,5 salário mínimo. 30 dias e 5 anos de PIS.",
  resumo: "O abono salarial é pago uma vez por ano, até 1 salário mínimo, a quem trabalhou com carteira pelo menos 30 dias no ano-base e está no PIS/Pasep há 5 anos. Desde a Emenda 135, o limite de renda deixou de ser 2 salários mínimos: ele é corrigido pela inflação e nunca fica abaixo de 1,5 salário mínimo. O trabalho de um ano é pago dois anos depois.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "recibo",
  pressa: [
    { ancora: "direito", titulo: "Quem tem direito", sub: "30 dias e 5 anos de PIS" },
    { ancora: "limite", titulo: "Até quanto de salário", sub: "o limite mudou em 2026" },
    { ancora: "calendario", titulo: "Calendário", sub: "pelo mês de nascimento" },
    { ancora: "consultar", titulo: "Como consultar", sub: "Carteira de Trabalho Digital" },
  ],
  linha: {
    titulo: "Do ano trabalhado ao saque (trabalho em 2025, pagamento em 2027)",
    rotuloData: "Quando acabou o calendário de pagamento?",
    nota: "Só o prazo do recurso conta do fim do calendário, que é o último dia útil bancário do ano (em 2026, 30/12). As outras datas são fixas e aparecem sem dia calculado. Nada sai do seu aparelho.",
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
      titulo: "Quem tem direito ao abono salarial",
      intro: "O abono olha um ano inteiro de trabalho, o ano-base, de 1º de janeiro a 31 de dezembro.",
      passos: [
        {
          titulo: "Quatro condições no ano-base",
          texto: "Tem direito quem, no ano-base: trabalhou pra um empregador que contribui pro PIS ou pro Pasep; trabalhou pelo menos 30 dias, seguidos ou não; está cadastrado no PIS/Pasep há pelo menos 5 anos; e recebeu, em média, até o limite de renda daquele ano.",
          prazo: "30 dias no ano",
          tipoPrazo: "regulamento",
          fonte: RES("art. 3º, caput e § 8º"),
        },
        {
          titulo: "O trabalho de um ano é pago dois anos depois",
          texto: "O Ministério do Trabalho dá o exemplo: as informações do ano-base 2025 entram até 31 de agosto de 2026, são processadas até janeiro de 2027 e pagas no calendário que começa em fevereiro de 2027.",
          tipoPrazo: "sem_prazo",
          fonte: MANUAL,
        },
        {
          titulo: "Os 5 anos contam do primeiro emprego em empresa contribuinte",
          texto: "Os 5 anos de cadastro contam dia a dia, a partir da data da primeira admissão num empregador que contribui pro PIS ou pro Pasep. Emprego anterior em quem não contribui não entra na conta.",
          prazo: "5 anos de cadastro",
          tipoPrazo: "regulamento",
          fonte: { ...RES("art. 3º, § 9º"), nome: "Resolução Codefat/MTE 1.032/2025, art. 3º, § 9º, e Manual do Empregador do MTE" },
        },
        {
          titulo: "Doméstico e empregador pessoa física não contribuem",
          texto: "O Ministério do Trabalho cita, como empregadores que não contribuem pro PIS/Pasep, o empregador doméstico, a pessoa física urbana ou rural e o empregador avulso. O abono exige trabalho pra empregador que contribui.",
          tipoPrazo: "sem_prazo",
          fonte: MANUAL,
        },
        {
          titulo: "A empresa precisa ter informado no eSocial",
          texto: "O direito é conferido com os dados que a empresa manda pro eSocial. O ano-base é processado com o que a empresa informou até o último dia de agosto do ano seguinte.",
          prazo: "até 31 de agosto do ano seguinte",
          tipoPrazo: "regulamento",
          fonte: RES("art. 5º, caput e § 1º"),
        },
      ],
    },
    {
      id: "limite",
      curto: "Limite de renda",
      titulo: "Até quanto de salário: o limite mudou",
      intro: "A Emenda Constitucional 135, de dezembro de 2024, mudou o limite de renda do abono. A gente não calcula o limite de cada ano: quem divulga é o Ministério do Trabalho.",
      passos: [
        {
          titulo: "No pagamento de 2025: 2 salários mínimos",
          texto: "A Constituição usa como ponto de partida 2 vezes o salário mínimo do ano-base pago em 2025.",
          tipoPrazo: "legal",
          fonte: CF("§ 3º"),
        },
        {
          titulo: "Desde 2026: corrigido pela inflação, não pelo salário mínimo",
          texto: "A partir de 2026, esse valor é corrigido pelo INPC, o índice de inflação do IBGE, acumulado no segundo ano antes do pagamento. O limite deixa de seguir o salário mínimo.",
          tipoPrazo: "legal",
          fonte: CF("§ 3º"),
        },
        {
          titulo: "Nunca abaixo de 1,5 salário mínimo",
          texto: "O limite não pode ficar abaixo de 1,5 salário mínimo do período trabalhado.",
          tipoPrazo: "legal",
          fonte: CF("§ 3º-A"),
        },
        {
          titulo: "No calendário de 2026: até R$ 2.766,00",
          texto: "O Ministério do Trabalho diz que, no calendário de 2026, tem direito quem recebeu remuneração média de até R$ 2.766,00 no ano-base 2024. O limite do calendário de 2027 (ano-base 2025) a gente não achou publicado até 29/11/2026.",
          tipoPrazo: "sem_prazo",
          fonte: MTE,
        },
        {
          titulo: "A estimativa do governo: 1,5 salário mínimo por volta de 2035",
          texto: "Quando a proposta foi apresentada, em novembro de 2024, o Ministério da Fazenda explicou que o limite cairia aos poucos, a depender do salário mínimo, até chegar a 1,5 salário mínimo por volta de 2035. É uma estimativa do ministério, não uma data escrita na Constituição.",
          tipoPrazo: "sem_prazo",
          fonte: FAZENDA,
        },
        {
          titulo: "A média não conta o 13º nem o terço de férias",
          texto: "O limite é conferido pela média das remunerações dos meses trabalhados no ano-base. O 13º e o terço de férias ficam fora dessa média.",
          tipoPrazo: "sem_prazo",
          fonte: RES("art. 3º, §§ 5º e 6º"),
        },
      ],
    },
    {
      id: "valor",
      curto: "Valor",
      titulo: "Quanto é: a regra, sem conta",
      passos: [
        {
          titulo: "Até 1 salário mínimo, pelos meses trabalhados",
          texto: "O abono é de até 1 salário mínimo, o que estiver valendo no dia do pagamento. Ele é proporcional: 1/12 do salário mínimo por mês trabalhado no ano-base, contando como mês inteiro o de 15 dias ou mais. A página do Ministério do Trabalho mostra a tabela de cada calendário. A gente não calcula.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 9º, caput e §§ 2º e 3º"), nome: "Lei 7.998/1990, art. 9º, caput e §§ 2º e 3º, e Resolução Codefat/MTE 1.032/2025, art. 9º" },
        },
      ],
    },
    {
      id: "calendario",
      curto: "Calendário",
      titulo: "Calendário de pagamento e prazo pra sacar",
      intro: "Desde 2026, as datas são fixas e não têm ano: valem a cada calendário. O pagamento respeita a lei do orçamento do ano.",
      passos: [
        {
          titulo: "Pelo mês de nascimento, a partir do dia 15",
          texto: "Nascidos em janeiro recebem a partir de 15 de fevereiro; fevereiro, a partir de 15 de março; março e abril, 15 de abril; maio e junho, 15 de maio; julho e agosto, 15 de junho; setembro e outubro, 15 de julho; novembro e dezembro, 15 de agosto. Se o dia 15 não for útil, vale o primeiro dia útil depois.",
          prazo: "15 de fevereiro a 15 de agosto",
          tipoPrazo: "regulamento",
          fonte: RES("art. 15"),
        },
        {
          titulo: "O saque vai até o último dia útil bancário do ano",
          texto: "O calendário fecha no último dia útil bancário do ano. No calendário de 2026, o Ministério do Trabalho diz que os valores ficam disponíveis até 30/12/2026.",
          prazo: "até 30/12/2026",
          tipoPrazo: "regulamento",
          fonte: { ...RES("art. 15, parágrafo único"), nome: "Resolução Codefat/MTE 1.032/2025, art. 15, parágrafo único, e página do Ministério do Trabalho" },
        },
        {
          titulo: "Em 2027, vale a mesma regra",
          texto: "O ano-base 2025 é pago no calendário que começa em fevereiro de 2027, com as datas fixas da resolução. A gente não achou, até 29/11/2026, página oficial com o calendário de 2027.",
          tipoPrazo: "sem_prazo",
          fonte: MANUAL,
        },
        {
          titulo: "Quem paga: Caixa (PIS) ou Banco do Brasil (Pasep)",
          texto: "A Caixa paga quem trabalhou pra empresa privada, entidade sem fins lucrativos ou condomínio. O Banco do Brasil paga quem trabalhou pra União, estado, município, autarquia, empresa pública ou sociedade de economia mista, e também quem teve, no mesmo ano, emprego nos dois tipos de empregador.",
          tipoPrazo: "sem_prazo",
          fonte: RES("arts. 11 e 12"),
        },
        {
          titulo: "Como o dinheiro chega",
          texto: "Na Caixa: crédito em conta da Caixa, crédito no Caixa Tem, em conta poupança social digital, ou saque em caixa eletrônico, lotérica e Caixa Aqui com o Cartão Social e a senha, ou na agência. No Banco do Brasil: TED pra quem tem conta em outro banco, Pix ou saque no caixa. O serviço é gratuito.",
          tipoPrazo: "sem_prazo",
          fonte: GOV,
        },
      ],
    },
    {
      id: "consultar",
      curto: "Consultar",
      titulo: "Onde consultar",
      passos: [
        {
          titulo: "Carteira de Trabalho Digital ou gov.br, a partir de 5 de fevereiro",
          texto: "Todo ano, no dia 5 de fevereiro, o resultado e a data de pagamento saem no app Carteira de Trabalho Digital, no gov.br e nas Superintendências Regionais do Trabalho.",
          prazo: "a partir de 5 de fevereiro",
          tipoPrazo: "regulamento",
          onde: CTPS,
          fonte: RES("art. 6º"),
        },
        {
          titulo: "Telefone 158",
          texto: "A central Alô Trabalho atende no 158, de graça, das 7h às 22h, de segunda a sábado, menos feriados nacionais. Também dá pra ir a uma unidade da Superintendência Regional do Trabalho.",
          tipoPrazo: "sem_prazo",
          onde: ALO,
          fonte: MTE,
        },
      ],
    },
    {
      id: "recurso",
      curto: "Recurso",
      titulo: "Não apareceu, ou veio menos",
      passos: [
        {
          titulo: "Recurso em até 120 dias depois do fim do calendário",
          texto: "Dá pra pedir revisão quando o abono não sai, quando sai menor que o devido ou quando é suspenso. O recurso vai da publicação do resultado até 120 dias depois do fim do calendário, em dias corridos, e é feito na Carteira de Trabalho Digital, no gov.br ou na Superintendência Regional do Trabalho.",
          prazo: "até 120 dias após o fim do calendário",
          tipoPrazo: "regulamento",
          onde: CTPS,
          fonte: RES("arts. 21 a 24"),
        },
        {
          titulo: "O recurso só olha as bases do governo",
          texto: "O recurso confere só os requisitos do abono, nas bases de dados do governo. Ele não analisa cláusula de contrato nem situação que não está registrada nessas bases. Se for preciso corrigir os dados, a correção é feita por quem informou, como a empresa.",
          tipoPrazo: "sem_prazo",
          fonte: RES("arts. 25 e 27"),
        },
        {
          titulo: "Pediram documento? 30 dias pra responder",
          texto: "Se o recurso ficar em exigência, você tem 30 dias pra cumprir. Sem resposta no prazo, ele é negado automaticamente.",
          prazo: "30 dias",
          tipoPrazo: "regulamento",
          fonte: RES("art. 30"),
        },
        {
          titulo: "A empresa informou atrasado",
          texto: "Se a empresa mandou os dados depois de agosto, mas até 20 de junho do ano seguinte, o pagamento sai em 15 de outubro. Depois de 20 de junho, fica pro próximo calendário, e aí não cabe recurso.",
          prazo: "pago em 15 de outubro",
          tipoPrazo: "regulamento",
          fonte: RES("art. 5º, §§ 2º e 3º"),
        },
        {
          titulo: "Prazo de 5 anos, e herdeiros",
          texto: "O direito ao abono prescreve em 5 anos, contados do primeiro dia em que ele ficou disponível. Dentro desse prazo, o abono que a pessoa não recebeu em vida fica garantido aos dependentes ou herdeiros.",
          prazo: "5 anos",
          tipoPrazo: "regulamento",
          fonte: RES("arts. 34 e 36"),
        },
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
    { p: "Abono salarial: quem tem direito em 2026?", r: "No calendário de 2026 (ano-base 2024): quem trabalhou pelo menos 30 dias em 2024 pra empregador que contribui pro PIS/Pasep, está cadastrado há 5 anos e recebeu média de até R$ 2.766,00, segundo o Ministério do Trabalho. O saque vai até 30/12/2026." },
    { p: "Abono salarial 2027: quem tem direito?", r: "O calendário de 2027 paga o ano-base 2025, com as mesmas condições: 30 dias de trabalho, 5 anos de cadastro e renda média até o limite. O limite de 2027 a gente não achou publicado até 29/11/2026." },
    { p: "Abono salarial 2027: qual o calendário de pagamento?", r: "A resolução do Codefat fixou datas que valem a cada ano: a partir do dia 15, de fevereiro (nascidos em janeiro) a agosto (nascidos em novembro e dezembro). O resultado sai em 5 de fevereiro." },
    { p: "PIS: quem tem direito, até quantos salários?", r: "Até 2025, eram 2 salários mínimos. Desde 2026, o limite é corrigido pela inflação, e não pelo salário mínimo, e nunca fica abaixo de 1,5 salário mínimo. Em 2026, foi R$ 2.766,00 de média no ano-base 2024." },
    { p: "Como consultar o abono salarial?", r: "No app Carteira de Trabalho Digital ou no gov.br, a partir de 5 de fevereiro de cada ano. Também pelo telefone 158 ou numa Superintendência Regional do Trabalho." },
    { p: "Até quando posso sacar o abono salarial?", r: "Até o último dia útil bancário do ano do calendário. Em 2026, até 30/12/2026. Depois disso, há recurso em até 120 dias, e o direito prescreve em 5 anos." },
    { p: "Empregada doméstica tem direito ao abono salarial?", r: "O abono exige trabalho pra empregador que contribui pro PIS/Pasep, e o Ministério do Trabalho cita o empregador doméstico entre os que não contribuem." },
  ],
  ajuda: "Dúvidas sobre o abono vão pra central Alô Trabalho, no 158, ou pra Superintendência Regional do Trabalho. Se o problema é um vínculo que a empresa não informou, ou um emprego que não está registrado, procure o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a norma. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a carteira de trabalho, os comprovantes e os outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Limite de renda do calendário de 2027 (ano-base 2025): não achamos valor oficial até 29/11/2026.",
    "Página oficial com as datas do calendário de 2027: a resolução diz que o resultado sai em 5 de fevereiro.",
    "Passo a passo pra pedir um abono de ano anterior que não foi sacado.",
    "Páginas da Caixa sobre o abono: não abriram na leitura automatizada.",
    "Valor do salário mínimo de 2027 e o valor do abono de cada pessoa: o guia não calcula.",
  ],
  relacionados: ["carteira-de-trabalho-digital-primeiro-emprego", "decimo-terceiro-salario-quando-cai", "seguro-desemprego-quem-tem-direito", "fgts-quando-posso-sacar", "rescisao-o-que-receber-e-prazo", "o-que-fazer-quando-alguem-morre"],
};
