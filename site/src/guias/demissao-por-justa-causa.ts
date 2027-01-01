// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de justa causa, então todo passo é
// inline. Os fatos vêm de docs/pesquisa/guia-justa-causa.md (consulta de 29/11/2026): Constituição, art. 7º,
// XXIX, Leis 13.467/2017, 10.270/2001, 5.562/1968, 7.998/1990 e 8.036/1990, Decreto 10.854/2021 e LC 150/2015
// lidos no Planalto; texto consolidado da CLT (arts. 158, 165, 474, 477, 482 a 484, 791 e 840) e do ADCT no
// texto atualizado da Câmara dos Deputados, porque a página da CLT no Planalto não chega a esses artigos;
// Portaria Consolidada MTE nº 1/2025 e perguntas frequentes do Ministério do Trabalho no gov.br; Livro de
// Súmulas do TST. Súmula do TST entra como entendimento do tribunal, nunca como prazo da lei. O guia não diz
// se uma conduta concreta é justa causa, e nenhum valor de rescisão, multa ou FGTS é calculado aqui.
import type { GuiaSite } from "../data/tipos";
import { guiaJustaCausa as app } from "../../../app/src/data/guias/justaCausa";

const D = "2026-11-29";
const CAMARA = "https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-5452-1-maio-1943-415500-normaatualizada-pe.html";
const TST = "https://www.tst.jus.br/documents/d/guest/livrointernet-12-pdf";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CLT = (art: string) => P(`CLT, ${art} (texto atualizado da Câmara dos Deputados)`, CAMARA);
const RH = { nome: "Setor de pessoal ou RH da empresa" };
const VARA = { nome: "Vara do Trabalho da sua cidade" };

export const guia: GuiaSite = {
  slug: "demissao-por-justa-causa",
  ordem: 54,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Demissão por justa causa: o que recebe, motivos e prazo",
  tituloSeo: "Demissão por justa causa: o que recebe e os motivos",
  descricao: "Na justa causa você recebe o saldo de salário e as férias vencidas, e a empresa tem 10 dias pra pagar. Ponha o último dia do contrato e veja cada prazo.",
  resumo: "Na justa causa, a empresa encerra o contrato por uma falta do empregado que está na lista da CLT, no art. 482. Pelo Ministério do Trabalho, quem sai assim recebe o saldo de salário e as férias vencidas, e fica sem aviso prévio, 13º e férias proporcionais, saque e multa do FGTS e seguro-desemprego. A empresa tem 10 dias pra pagar. Quem discorda tem até 2 anos pra entrar na Justiça do Trabalho.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "pasta",
  tema: "emprego",
  linha: {
    titulo: "Contado do último dia do contrato",
    resumo: "A partir do último dia do contrato",
    rotuloData: "Qual foi o último dia do contrato?",
    nota: "Os 10 dias e os 2 anos contam do fim do contrato. Os 2 anos são o limite pra entrar com a ação, e a gente não converte esse prazo em dias. Nada sai do seu aparelho.",
    marcos: [
      { quando: "Último dia", titulo: "A empresa encerra o contrato por justa causa", tipoPrazo: "sem_prazo", ancora: "motivos" },
      { quando: "10 dias", dias: 10, titulo: "Prazo pra empresa pagar a rescisão e entregar os documentos", tipoPrazo: "legal", ancora: "prazo" },
      { quando: "2 anos", titulo: "Limite pra entrar com ação na Justiça do Trabalho", tipoPrazo: "legal", ancora: "discordar" },
    ],
  },
  secoes: [
    {
      id: "motivos",
      curto: "Os motivos",
      nome: "Quais os motivos",
      resumo: "A lista do art. 482 da CLT",
      titulo: "Os motivos da justa causa na CLT",
      intro: "A CLT lista, no art. 482, as faltas do empregado que permitem à empresa encerrar o contrato por justa causa. A gente mostra a lista e não diz se um caso concreto se encaixa nela.",
      passos: [
        { de: "Improbidade, mau procedimento e concorrência" },
        { de: "Condenação criminal, desídia e embriaguez" },
        { de: "Segredo da empresa, indisciplina e abandono" },
        { de: "Ofensa ou agressão, jogos de azar e perda da habilitação" },
        { de: "Recusar o equipamento de proteção é ato faltoso" },
        { de: "Abandono de emprego: o que diz o TST" },
        { de: "Suspensão de mais de 30 dias vira dispensa sem justa causa", prazo: "mais de 30 dias" },
        { de: "Empregado doméstico tem lista própria", prazo: "30 dias corridos" },
      ],
    },
    {
      id: "recebe",
      curto: "O que recebo",
      nome: "O que eu recebo",
      resumo: "Saldo de salário e férias vencidas",
      titulo: "O que entra na rescisão e o que fica de fora",
      intro: "O detalhe de cada parcela, em cada tipo de saída, está no guia da rescisão. Aqui fica só o que muda na justa causa.",
      passos: [
        { de: "Entram o saldo de salário e as férias vencidas", onde: RH },
        { de: "Ficam de fora aviso prévio, 13º e férias proporcionais" },
        { de: "FGTS: sem saque nem multa, o saldo fica na conta" },
        { de: "Sem seguro-desemprego" },
      ],
    },
    {
      id: "prazo",
      curto: "Prazo",
      nome: "Prazo pra pagar",
      resumo: "Até 10 dias, e multa se atrasar",
      titulo: "Prazo pra pagar e o termo de rescisão",
      passos: [
        { de: "10 dias pra pagar e entregar os documentos", onde: RH, prazo: "até 10 dias" },
        { de: "Atrasou: multa a seu favor" },
        { de: "Cada parcela separada no termo" },
      ],
    },
    {
      id: "carteira",
      curto: "Carteira",
      nome: "Fica na carteira?",
      resumo: "Anotação desabonadora é proibida",
      titulo: "O que fica na carteira de trabalho",
      passos: [
        { de: "A empresa anota o fim do contrato" },
        { de: "Anotação que fala mal da sua conduta é proibida" },
        { de: "Na Carteira Digital vai a data da saída", prazo: "até o 10º dia" },
      ],
    },
    {
      id: "discordar",
      curto: "Discordo",
      nome: "Discordo da justa causa",
      resumo: "Até 2 anos pra ir à Justiça",
      titulo: "Discordo da justa causa: a Justiça do Trabalho",
      passos: [
        { de: "Até 2 anos depois do fim do contrato", onde: VARA, prazo: "até 2 anos" },
        { de: "Dá pra reclamar sem advogado nas Varas do Trabalho", onde: VARA },
        { de: "A reclamação pode ser escrita ou falada", onde: VARA },
        { de: "Culpa dos dois lados" },
      ],
    },
    {
      id: "estabilidade",
      curto: "Gestante e CIPA",
      resumo: "A proibição é da dispensa sem justa causa",
      titulo: "Gestante e membro eleito da CIPA",
      passos: [
        { de: "A proibição é da dispensa arbitrária ou sem justa causa" },
        { de: "CIPA: na Justiça, a empresa prova o motivo" },
      ],
    },
    {
      id: "indireta",
      curto: "Falta da empresa",
      nome: "A falta é da empresa",
      resumo: "A rescisão indireta, pedida na Justiça",
      titulo: "Quando a falta é da empresa: rescisão indireta",
      intro: "A CLT também lista, no art. 483, faltas da empresa. Nelas, o empregado pode considerar o contrato rescindido e pedir a indenização.",
      passos: [
        { de: "As faltas da empresa no art. 483" },
        { de: "É reconhecida numa ação na Justiça", onde: VARA },
        { de: "Doméstico: violência contra a mulher também é falta do empregador" },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "A comunicação da dispensa, com a data e o motivo informado",
      "O termo de rescisão, com cada parcela e o valor de cada uma",
      "O comprovante do pagamento da rescisão",
      "A data de saída na Carteira de Trabalho Digital",
      "Advertências, suspensões e outros papéis recebidos no contrato, se houver",
      "Holerites e o extrato do FGTS",
      "A data do fim do contrato, de onde contam os 2 anos pra ir à Justiça",
    ],
  },
  cuidados: [
    { titulo: "A lista é da lei, o caso é seu", texto: "O guia não diz se uma conduta concreta é justa causa. Ele mostra a lista da CLT e o prazo pra discordar na Justiça do Trabalho." },
    { titulo: "Súmula não é lei", texto: "A regra dos 30 dias do abandono (Súmula 32) e o alcance da reclamação sem advogado (Súmula 425) são entendimento do TST. Eles não estão escritos na CLT." },
    { titulo: "Férias vencidas entram", texto: "Mesmo na justa causa, as [férias](/guias/ferias-clt-regras-e-prazos) que você já tinha adquirido são pagas, com um terço a mais. As do período incompleto não." },
    { titulo: "Doméstico segue outra lei", texto: "Pro empregado doméstico, a lista de faltas e a rescisão indireta estão na Lei Complementar 150/2015, art. 27." },
  ],
  faq: [
    { p: "Demissão por justa causa: o que recebe?", r: "Pelo Ministério do Trabalho, o saldo de salário e as férias vencidas, com um terço a mais. Ficam de fora aviso prévio, 13º proporcional, férias proporcionais, multa e saque do FGTS e seguro-desemprego." },
    { p: "Demissão por justa causa: quais os motivos?", r: "Os da CLT, art. 482: improbidade, incontinência de conduta ou mau procedimento, negociação habitual que faz concorrência, condenação criminal definitiva, desídia, embriaguez habitual ou em serviço, violação de segredo, indisciplina ou insubordinação, abandono de emprego, ofensa ou agressão, jogos de azar constantes e perda dolosa da habilitação profissional." },
    { p: "Demissão por justa causa fica registrado na carteira?", r: "A CLT proíbe anotação desabonadora da conduta na carteira. Pela portaria do Ministério do Trabalho, na saída a empresa anota a data do desligamento; o motivo vai pro registro de empregados que ela manda ao governo, não pra lista do que se anota na carteira." },
    { p: "Demissão por justa causa recebe seguro-desemprego?", r: "Não. A lei dá o seguro a quem foi dispensado sem justa causa, inclusive na rescisão indireta." },
    { p: "Demissão por justa causa pode sacar FGTS?", r: "Não pela demissão, e não há multa rescisória. O saldo fica na conta e pode ser sacado por outro motivo da lei, como aposentadoria ou 3 anos seguidos fora do regime do FGTS." },
    { p: "Demissão por justa causa: quantos dias para pagar?", r: "Até 10 dias contados do fim do contrato, como em qualquer saída. Se atrasar, a CLT prevê multa a favor do empregado no valor do salário dele." },
    { p: "Como reverter demissão por justa causa?", r: "A gente não diz se dá pra reverter. O caminho é uma reclamação na Justiça do Trabalho, aberta até 2 anos depois do fim do contrato. A CLT deixa reclamar pessoalmente, ou com o sindicato ou um advogado." },
  ],
  ajuda: "Procure o sindicato da sua categoria, a Defensoria Pública, se não tem como pagar advogado, ou um advogado trabalhista se você discorda da justa causa, se a empresa não pagou no prazo ou se pensa em pedir a rescisão indireta. Esses casos vão pra Justiça do Trabalho. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a comunicação da dispensa, o termo de rescisão e outros documentos do trabalho. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se a empresa precisa dar advertência ou suspensão antes da justa causa, e em quanto tempo depois da falta tem de aplicá-la: a CLT não fala disso, e não lemos súmula ou norma sobre isso.",
    "A forma da comunicação da justa causa, como por escrito, com testemunha ou por mensagem de celular: não achamos norma.",
    "Quem tem de provar a falta numa ação: a CLT divide o ônus da prova (art. 818), e não lemos súmula que trate da justa causa.",
    "Exame demissional na justa causa (NR-7).",
    "Se a justa causa impede concurso público ou investigação social: não achamos norma geral.",
    "Justa causa de quem tem garantia por acidente de trabalho, de dirigente sindical e de aprendiz.",
    "O que é devido se a Justiça afastar a justa causa.",
    "Se o motivo da saída aparece em alguma tela do app Carteira de Trabalho Digital: lemos só a portaria.",
    "Se o saque-aniversário do FGTS continua depois da justa causa.",
  ],
  relacionados: ["rescisao-o-que-receber-e-prazo", "fgts-quando-posso-sacar", "seguro-desemprego-quem-tem-direito", "aviso-previo-e-pedido-de-demissao", "carteira-de-trabalho-digital-primeiro-emprego", "direitos-da-gestante-e-pre-natal", "ferias-clt-regras-e-prazos"],
};
