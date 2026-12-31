// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/rescisao.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-rescisao.md (normas lidas na fonte oficial em 29/11/2026:
// CLT, Constituição, Leis 12.506/2011, 8.036/1990, 4.090/1962 e 7.998/1990 e Decretos 99.684/1990 e
// 10.854/2021 no Planalto; Resolução Codefat 957/2022 no Portal do FAT; Tema 236 na ficha oficial do TST;
// perguntas frequentes do Ministério do Trabalho no gov.br).
// Nenhuma verba é calculada aqui, de propósito. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaRescisao as app } from "../../../app/src/data/guias/rescisao";

const SEGURO = { nome: "gov.br ou app Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/servicos/solicitar-o-seguro-desemprego" };
const APP_FGTS = { nome: "App FGTS (gov.br, Sacar o FGTS)", url: "https://www.gov.br/pt-br/servicos/sacar-o-fgts" };

export const guia: GuiaSite = {
  slug: "rescisao-o-que-receber-e-prazo",
  ordem: 21,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Rescisão de contrato CLT: o que eu recebo e qual o prazo",
  tituloSeo: "Rescisão CLT: o que receber em cada saída e o prazo",
  descricao: "O que entra na rescisão em cada tipo de saída e os 10 dias pra empresa pagar. Ponha o último dia do contrato e veja o dia limite do pagamento.",
  resumo: "O que você recebe depende de como o contrato terminou: dispensa sem justa causa, pedido de demissão, justa causa, acordo ou rescisão indireta. Em todos os casos, a empresa tem 10 dias, contados do fim do contrato, pra pagar e entregar os documentos.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "pasta",
  tema: "emprego",
  linha: {
    titulo: "A linha do tempo, a partir do último dia do contrato",
    resumo: "A partir do último dia do contrato",
    rotuloData: "Qual foi o último dia do contrato?",
    nota: "Com aviso prévio trabalhado, o contrato termina no último dia do aviso. Coloque a data e a gente mostra o dia de cada prazo. Nada sai do seu aparelho.",
    marcos: [
      { quando: "7º dia", titulo: "Já dá pra pedir o seguro-desemprego, se você tem direito", tipoPrazo: "legal", ancora: "fgts-seguro" },
      { quando: "10 dias", dias: 10, titulo: "Último dia pra empresa pagar e entregar os documentos", tipoPrazo: "legal", ancora: "prazo" },
      { quando: "120 dias", dias: 120, titulo: "Último dia pra pedir o seguro-desemprego", tipoPrazo: "regulamento", ancora: "fgts-seguro" },
      { quando: "2 anos", titulo: "Limite pra entrar com ação na Justiça do Trabalho", tipoPrazo: "legal", ancora: "prazo" },
    ],
  },
  secoes: [
    {
      id: "tipos",
      curto: "O que recebo",
      nome: "O que eu recebo",
      resumo: "A lista em cada tipo de saída",
      titulo: "O que você recebe em cada tipo de saída",
      intro: "A lista muda conforme o jeito que o contrato terminou. A gente mostra o que entra, sem calcular valor: cada parcela tem de aparecer separada, com o valor, no termo de rescisão.",
      passos: [
        { de: "Saldo de salário entra em qualquer saída" },
        { de: "Dispensa sem justa causa" },
        { de: "Pedido de demissão" },
        { de: "Justa causa" },
        { de: "Acordo entre você e a empresa" },
        { de: "Rescisão indireta: quando a falta é da empresa" },
        { de: "Rescisão indireta é reconhecida na Justiça" },
        { de: "Fim do contrato de experiência ou com data marcada" },
      ],
    },
    {
      id: "prazo",
      curto: "Prazo",
      nome: "A empresa não pagou",
      resumo: "O prazo de 10 dias e a multa",
      titulo: "Prazo e forma de pagamento",
      intro: "O prazo é o mesmo pra qualquer tipo de saída. Ele conta do fim do contrato.",
      passos: [
        { de: "A empresa tem 10 dias pra pagar e entregar os documentos", prazo: "até 10 dias" },
        { de: "Pagou atrasado: multa a seu favor" },
        { de: "Como o pagamento pode ser feito" },
        { de: "Homologação no sindicato não é mais obrigatória" },
        { de: "2 anos pra entrar na Justiça do Trabalho", prazo: "2 anos" },
      ],
    },
    {
      id: "aviso",
      curto: "Aviso prévio",
      resumo: "De 30 a 90 dias",
      titulo: "Aviso prévio",
      intro: "É o tempo de antecedência pra avisar que o contrato vai acabar. Ele pode ser trabalhado ou pago sem trabalhar (indenizado).",
      passos: [
        { de: "De 30 a 90 dias, conforme o tempo de casa", prazo: "30 a 90 dias" },
        { de: "Aviso não dado pela empresa vira pagamento" },
        { de: "Aviso trabalhado: 2 horas a menos por dia ou 7 dias livres" },
        { de: "Quem pede demissão também avisa" },
      ],
    },
    {
      id: "fgts-seguro",
      curto: "FGTS e seguro",
      nome: "FGTS e seguro-desemprego",
      resumo: "A multa de 40% e os prazos",
      titulo: "FGTS e seguro-desemprego na saída",
      passos: [
        { de: "Multa de 40% sobre o FGTS" },
        { de: "Sacar o FGTS", onde: APP_FGTS },
        { de: "Seguro-desemprego: do 7º ao 120º dia", onde: SEGURO, prazo: "do 7º ao 120º dia" },
      ],
    },
    {
      id: "papeis",
      curto: "Papéis",
      nome: "O que a empresa entrega",
      resumo: "Termo, baixa na carteira e requerimento",
      titulo: "O que a empresa tem de entregar",
      passos: [
        { de: "Termo de rescisão com cada parcela separada" },
        { de: "Baixa na carteira e aviso aos órgãos", prazo: "até 10 dias" },
        { de: "Requerimento do seguro-desemprego" },
      ],
    },
  ],
  checklist: {
    titulo: "O que conferir e guardar",
    itens: [
      "Termo de rescisão, com cada parcela e o valor de cada uma",
      "Comprovante do pagamento da rescisão",
      "Carteira de Trabalho com a data de saída anotada",
      "Documentos que provam a comunicação da dispensa aos órgãos",
      "Requerimento do seguro-desemprego, na dispensa sem justa causa",
      "Extrato do FGTS com o depósito do mês da saída e a multa, quando houver",
      "Pedido de demissão, acordo ou carta de dispensa por escrito, com a data",
      "Documento com foto e CPF",
    ],
  },
  cuidados: [
    { titulo: "O prazo de 10 dias vale com aviso indenizado", texto: "O Ministério do Trabalho diz que os 10 dias corridos contam do fim do contrato, seja o [aviso prévio](/guias/aviso-previo-e-pedido-de-demissao) trabalhado ou pago sem trabalhar." },
    { titulo: "Pediu demissão? Sem saque do FGTS", texto: "Quem pede demissão recebe saldo de salário, 13º e [férias](/guias/ferias-clt-regras-e-prazos), mas não saca o FGTS, não tem a multa de 40% nem o [seguro-desemprego](/guias/seguro-desemprego-quem-tem-direito)." },
    { titulo: "Acordo tem metade da multa e nada de seguro", texto: "Na saída por acordo, a multa do [FGTS](/guias/fgts-quando-posso-sacar) e o aviso indenizado vêm pela metade, o saque é de até 80% e não há seguro-desemprego." },
    { titulo: "Saque-aniversário trava o saldo na demissão", texto: "Se você optou pelo saque-aniversário, na dispensa sem justa causa saca só a multa de 40%. O resto do saldo fica na conta." },
    { titulo: "2 anos pra cobrar na Justiça", texto: "Passados 2 anos do fim do contrato, não dá mais pra entrar com ação cobrando verba da rescisão." },
  ],
  faq: [
    { p: "Qual o prazo para pagamento da rescisão?", r: "Até 10 dias contados do fim do contrato, pra qualquer tipo de saída. O Ministério do Trabalho diz que são 10 dias corridos, com aviso trabalhado ou indenizado. Se atrasar, a CLT prevê multa a favor do trabalhador no valor do salário dele." },
    { p: "Rescisão indireta: como funciona?", r: "É quando a empresa comete uma falta grave listada no art. 483 da CLT, como não cumprir o contrato ou tratar o empregado com rigor excessivo. Ela é reconhecida numa ação na Justiça do Trabalho. Se for confirmada, o trabalhador tem os mesmos direitos da dispensa sem justa causa." },
    { p: "Como calcular a rescisão?", r: "A gente não calcula valor. O que entra depende do tipo de saída, e o termo de rescisão tem de trazer cada parcela com o valor separado. Na dúvida sobre os valores, o Ministério do Trabalho indica consultar o sindicato." },
    { p: "Rescisão por acordo: o que eu recebo?", r: "Metade do aviso prévio indenizado e metade da multa do FGTS, e as outras verbas inteiras. Você saca até 80% do FGTS e não tem seguro-desemprego." },
    { p: "Quem pede demissão tem direito a quê?", r: "Saldo de salário, 13º proporcional e férias vencidas e proporcionais com o terço a mais, mesmo com menos de 12 meses de casa. Não há saque do FGTS, multa de 40% nem seguro-desemprego." },
    { p: "A homologação da rescisão no sindicato ainda é obrigatória?", r: "Não. A exigência foi revogada pela reforma trabalhista de 2017, mesmo pra quem tem mais de um ano de casa. Você ainda pode procurar o sindicato se tiver dúvida." },
    { p: "Quanto tempo tenho pra cobrar a rescisão na Justiça?", r: "Até 2 anos depois do fim do contrato. A ação pode cobrar o que é devido dos últimos 5 anos." },
    { p: "Estagiário tem direito a rescisão?", r: "O estágio feito dentro da lei não cria vínculo de emprego, por isso não segue as regras de rescisão da CLT. A lei do estágio garante 30 dias de recesso quando o estágio dura 1 ano ou mais, proporcional quando dura menos e remunerado quando há bolsa. Se o estágio não cumpre a lei, ele passa a valer como vínculo de emprego pra todos os efeitos trabalhistas e previdenciários." },
    { p: "Jovem aprendiz: como funciona a rescisão?", r: "O contrato acaba no fim do prazo ou quando o aprendiz faz 24 anos, limite de idade que não vale pro aprendiz com deficiência. Antes disso, a CLT só permite encerrar por desempenho insuficiente ou inadaptação, falta disciplinar grave, falta sem justificativa à escola que leve à perda do ano letivo ou a pedido do aprendiz, e aí não há a indenização de quando um contrato com data marcada acaba antes. No fim normal do contrato, o manual de aprendizagem do Ministério do Trabalho lista saldo de salário, 13º, férias com o terço a mais e saque do FGTS, sem aviso prévio e sem multa de 40%." },
    { p: "Pedi demissão no contrato de experiência. Tenho que pagar multa?", r: "A CLT diz que, no contrato com data marcada, quem sai antes do fim sem justa causa pode ter de indenizar a empresa pelos prejuízos que a saída causar. Essa indenização não pode passar do que a empresa pagaria se fosse ela a encerrar antes, que é metade do que faltava receber até o fim. Se o contrato tem cláusula que deixa os dois lados encerrarem antes, valem as regras do contrato sem data marcada." },
    { p: "Contrato de experiência pode durar quanto tempo?", r: "No máximo 90 dias, pela CLT. Prorrogado mais de uma vez, ele passa a valer como contrato sem data pra acabar. Os prazos e o que muda na saída estão no [guia do contrato de experiência](/guias/contrato-de-experiencia-prazo-e-direitos)." },
  ],
  ajuda: "Procure o sindicato da sua categoria se tiver dúvida sobre os valores do termo de rescisão. Procure a Defensoria Pública ou um advogado trabalhista se a empresa não pagou no prazo, se você discorda do tipo de saída, como uma justa causa, ou se pensa em pedir a rescisão indireta: esses casos vão pra Justiça do Trabalho. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o termo de rescisão, os comprovantes e os outros documentos da saída. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se o aviso prévio proporcional, de até 90 dias, também vale quando é o trabalhador quem pede demissão.",
    "O prazo atual pra empresa depositar o FGTS da rescisão e a multa no FGTS Digital.",
    "A página do Ministério do Trabalho fala em multa de um salário mínimo pelo atraso, e a CLT fala no valor do salário do empregado. O guia segue a CLT.",
    "Regras da convenção coletiva da sua categoria, que podem dar aviso maior ou pedir homologação.",
    "Culpa recíproca reconhecida pela Justiça: lemos só que a indenização cai pela metade e a multa do FGTS fica em 20%.",
    "Regras próprias do empregado doméstico e do trabalhador rural, e as estabilidades que impedem a dispensa, como a da gestante.",
    "Se há multa do FGTS quando o contrato de primeiro emprego chega ao fim na data: a CLT, art. 441-H, fala em indenização sobre o saldo do FGTS na extinção do contrato, e a notícia da Câmara cita só a demissão sem justa causa. Não achamos explicação oficial até 31/12/2026.",
  ],
  relacionados: ["contrato-de-experiencia-prazo-e-direitos", "aviso-previo-e-pedido-de-demissao", "fim-da-escala-6x1-o-que-muda", "demissao-por-justa-causa", "ferias-clt-regras-e-prazos", "fgts-quando-posso-sacar", "seguro-desemprego-quem-tem-direito", "decimo-terceiro-salario-quando-cai"],
};
