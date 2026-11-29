// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de rescisão, então todo passo
// é inline. Os fatos vêm de docs/pesquisa/guia-rescisao.md (normas lidas na fonte oficial em 29/11/2026:
// CLT, Constituição, Leis 12.506/2011, 8.036/1990, 4.090/1962 e 7.998/1990 e Decretos 99.684/1990 e
// 10.854/2021 no Planalto; Resolução Codefat 957/2022 no Portal do FAT; Tema 236 na ficha oficial do TST;
// perguntas frequentes do Ministério do Trabalho no gov.br).
// Nenhuma verba é calculada aqui, de propósito. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const URL_CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm";
const CLT = (art: string) => ({ nome: `CLT, ${art}`, url: URL_CLT, consultadoEm: D, status: "lido" as const });
const L8036 = (art: string) => ({ nome: `Lei 8.036/1990, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm", consultadoEm: D, status: "lido" as const });
const L12506 = { nome: "Lei 12.506/2011, art. 1º, e Constituição, art. 7º, XXI", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm", consultadoEm: D, status: "lido" as const };
const CF = { nome: "Constituição, art. 7º, XXIX, e CLT, art. 11", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm", consultadoEm: D, status: "lido" as const };
const COD = (art: string) => ({ nome: `Resolução Codefat 957/2022, ${art}`, url: "https://portalfat.mte.gov.br/wp-content/uploads/2024/01/Resolucao-no-957-de-21-de-setembro-de-2022-Revisao-do-SD.pdf", consultadoEm: D, status: "lido" as const });
const MTE = (nome: string) => ({ nome, url: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/acoes-e-programas/programas-projetos-acoes-obras-e-atividades/proteja/duvidas-frequentes", consultadoEm: D, status: "lido" as const });
const SEGURO = { nome: "gov.br ou app Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/servicos/solicitar-o-seguro-desemprego" };
const APP_FGTS = { nome: "App FGTS (gov.br, Sacar o FGTS)", url: "https://www.gov.br/pt-br/servicos/sacar-o-fgts" };

export const guia: GuiaSite = {
  slug: "rescisao-o-que-receber-e-prazo",
  ordem: 21,
  categoria: "trabalho-e-renda",
  pergunta: "Rescisão de contrato CLT: o que eu recebo e qual o prazo",
  tituloSeo: "Rescisão CLT: o que receber em cada saída e o prazo",
  descricao: "O que entra na rescisão em cada tipo de saída, o prazo de 10 dias pra empresa pagar e entregar os documentos e o aviso prévio de 30 a 90 dias.",
  resumo: "O que você recebe depende de como o contrato terminou: dispensa sem justa causa, pedido de demissão, justa causa, acordo ou rescisão indireta. Em todos os casos, a empresa tem 10 dias, contados do fim do contrato, pra pagar e entregar os documentos.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "pasta",
  pressa: [
    { ancora: "tipos", titulo: "O que eu recebo", sub: "a lista em cada tipo de saída" },
    { ancora: "prazo", titulo: "A empresa não pagou", sub: "o prazo de 10 dias e a multa" },
    { ancora: "aviso", titulo: "Aviso prévio", sub: "de 30 a 90 dias" },
    { ancora: "linha", titulo: "Linha do tempo", sub: "os prazos desde o fim do contrato" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir do último dia do contrato",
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
      titulo: "O que você recebe em cada tipo de saída",
      intro: "A lista muda conforme o jeito que o contrato terminou. A gente mostra o que entra, sem calcular valor: cada parcela tem de aparecer separada, com o valor, no termo de rescisão.",
      passos: [
        {
          titulo: "Saldo de salário entra em qualquer saída",
          texto: "É o pagamento dos dias trabalhados no mês da saída que ainda não foram pagos. Segundo o Ministério do Trabalho, ele entra em todos os tipos de saída, até na justa causa.",
          tipoPrazo: "sem_prazo",
          fonte: MTE("Ministério do Trabalho e Emprego, perguntas frequentes (gov.br)"),
        },
        {
          titulo: "Dispensa sem justa causa",
          texto: "É a lista mais completa: saldo de salário, aviso prévio (trabalhado ou pago), 13º proporcional, férias vencidas e proporcionais com o terço a mais e a multa de 40% sobre os depósitos do FGTS. Você também pode sacar o FGTS e, se cumprir as regras, pedir o seguro-desemprego.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CLT("arts. 146, 147 e 487"), nome: "CLT, arts. 146, 147 e 487; Lei 4.090/1962, art. 3º; Lei 8.036/1990, arts. 18 e 20" },
        },
        {
          titulo: "Pedido de demissão",
          texto: "Entram saldo de salário, 13º proporcional e férias vencidas e proporcionais, com o terço a mais. Mesmo quem sai antes de completar 12 meses recebe férias proporcionais: o TST reafirmou isso em 2025, no julgamento do Tema 236. Não há multa do FGTS, saque do FGTS nem seguro-desemprego.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CLT("arts. 146 e 147"), nome: "CLT, arts. 146 e 147; Decreto 10.854/2021, art. 82; TST, Tema 236; Ministério do Trabalho, perguntas frequentes" },
        },
        {
          titulo: "Justa causa",
          texto: "Entram só o saldo de salário e as férias vencidas, com o terço a mais. Ficam de fora aviso prévio, 13º proporcional, férias proporcionais, multa e saque do FGTS e seguro-desemprego. As faltas que permitem a justa causa estão listadas no art. 482 da CLT, como improbidade, desídia, embriaguez habitual ou em serviço, indisciplina e abandono de emprego.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CLT("arts. 146 e 482"), nome: "CLT, arts. 146 e 482; Decreto 10.854/2021, art. 82; Decreto 99.684/1990, art. 15; Ministério do Trabalho, perguntas frequentes" },
        },
        {
          titulo: "Acordo entre você e a empresa",
          texto: "Desde 2017 a CLT permite encerrar o contrato por acordo. O aviso prévio, se for pago sem trabalhar, e a multa do FGTS vêm pela metade. As outras verbas vêm inteiras. Você saca até 80% do FGTS e não tem seguro-desemprego.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 484-A"),
        },
        {
          titulo: "Rescisão indireta: quando a falta é da empresa",
          texto: "Você pode considerar o contrato encerrado quando a empresa comete uma das faltas do art. 483 da CLT: exigir serviço acima das suas forças, proibido por lei ou fora do contrato; tratar você com rigor excessivo; expor você a perigo; não cumprir o contrato; ofender você ou sua família; ou reduzir o trabalho por peça a ponto de baixar o salário. Nesse caso a lei garante aviso prévio, e o FGTS pode ser sacado com a multa de 40%.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CLT("arts. 483 e 487, § 4º"), nome: "CLT, arts. 483 e 487, § 4º; Lei 8.036/1990, art. 20, I; Decreto 99.684/1990, art. 9º, § 1º" },
        },
        {
          titulo: "Rescisão indireta é reconhecida na Justiça",
          texto: "O Ministério do Trabalho explica que a rescisão indireta precisa de uma ação na Justiça do Trabalho. Se a Justiça confirmar, você tem os mesmos direitos da dispensa sem justa causa. Quando a falta é descumprir o contrato ou reduzir o trabalho por peça, a CLT deixa você continuar ou não no emprego até a decisão final.",
          tipoPrazo: "sem_prazo",
          fonte: MTE("Ministério do Trabalho e Emprego, perguntas frequentes (gov.br), e CLT, art. 483, § 3º"),
        },
        {
          titulo: "Fim do contrato de experiência ou com data marcada",
          texto: "Quando o contrato com data para acabar chega ao fim, entram saldo de salário, férias proporcionais e 13º proporcional, e o FGTS pode ser sacado. Não há aviso prévio nem multa de 40%. Se a empresa encerra antes da data, sem justa causa, paga como indenização metade da remuneração que você receberia até o fim do contrato, e também a multa do FGTS.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CLT("arts. 147 e 479"), nome: "CLT, arts. 147 e 479; Lei 8.036/1990, art. 20, IX; Decreto 99.684/1990, art. 14; Ministério do Trabalho, perguntas frequentes" },
        },
      ],
    },
    {
      id: "prazo",
      curto: "Prazo",
      titulo: "Prazo e forma de pagamento",
      intro: "O prazo é o mesmo pra qualquer tipo de saída. Ele conta do fim do contrato.",
      passos: [
        {
          titulo: "A empresa tem 10 dias pra pagar e entregar os documentos",
          texto: "O pagamento das verbas do termo de rescisão e a entrega dos documentos que provam que a empresa comunicou a saída aos órgãos têm de acontecer em até 10 dias contados do fim do contrato. O Ministério do Trabalho diz que são 10 dias corridos, com aviso prévio trabalhado ou indenizado.",
          prazo: "até 10 dias",
          tipoPrazo: "legal",
          fonte: { ...CLT("art. 477, § 6º"), nome: "CLT, art. 477, § 6º, e Ministério do Trabalho, perguntas frequentes" },
        },
        {
          titulo: "Pagou atrasado: multa a seu favor",
          texto: "Se a empresa passa do prazo, a lei prevê uma multa a seu favor no valor do seu salário, além de uma multa administrativa. A multa a seu favor não vale quando foi você quem causou o atraso, e isso precisa ser provado.",
          tipoPrazo: "legal",
          fonte: CLT("art. 477, § 8º"),
        },
        {
          titulo: "Como o pagamento pode ser feito",
          texto: "Em dinheiro, depósito bancário ou cheque visado, como vocês combinarem. Se o trabalhador não sabe ler, só em dinheiro ou depósito. Os descontos na rescisão não podem passar do valor de um mês de remuneração.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 477, §§ 4º e 5º"),
        },
        {
          titulo: "Homologação no sindicato não é mais obrigatória",
          texto: "Até 2017, a rescisão de quem tinha mais de um ano de casa só valia com assistência do sindicato ou do Ministério do Trabalho. A reforma trabalhista revogou essa regra. O Ministério do Trabalho lembra que, na dúvida, você pode consultar o sindicato.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CLT("art. 477, § 1º (revogado)"), nome: "CLT, art. 477, § 1º, revogado pela Lei 13.467/2017, e Ministério do Trabalho, perguntas frequentes" },
        },
        {
          titulo: "2 anos pra entrar na Justiça do Trabalho",
          texto: "Se ficou faltando alguma verba, a ação na Justiça do Trabalho tem de ser aberta em até 2 anos depois do fim do contrato. Ela pode cobrar o que é devido dos últimos 5 anos.",
          prazo: "2 anos",
          tipoPrazo: "legal",
          fonte: CF,
        },
      ],
    },
    {
      id: "aviso",
      curto: "Aviso prévio",
      titulo: "Aviso prévio",
      intro: "É o tempo de antecedência pra avisar que o contrato vai acabar. Ele pode ser trabalhado ou pago sem trabalhar (indenizado).",
      passos: [
        {
          titulo: "De 30 a 90 dias, conforme o tempo de casa",
          texto: "Quem tem até 1 ano na mesma empresa tem 30 dias de aviso. A cada ano a mais, somam-se 3 dias, até 60 dias a mais. O total chega a no máximo 90 dias.",
          prazo: "30 a 90 dias",
          tipoPrazo: "legal",
          fonte: L12506,
        },
        {
          titulo: "Aviso não dado pela empresa vira pagamento",
          texto: "Se a empresa dispensa sem dar o aviso, ela paga os salários do período do aviso, e esse tempo conta como tempo de serviço.",
          tipoPrazo: "legal",
          fonte: CLT("art. 487, § 1º"),
        },
        {
          titulo: "Aviso trabalhado: 2 horas a menos por dia ou 7 dias livres",
          texto: "Quando é a empresa que dispensa, você trabalha 2 horas a menos por dia durante o aviso, sem desconto no salário. Ou, se preferir, trabalha o horário normal e falta 7 dias corridos no aviso de 30 dias.",
          tipoPrazo: "legal",
          fonte: CLT("art. 488"),
        },
        {
          titulo: "Quem pede demissão também avisa",
          texto: "Ao pedir demissão, você avisa a empresa com antecedência: 8 dias, se recebe por semana ou em prazo menor; 30 dias, se recebe por quinzena ou por mês, ou se tem mais de 12 meses na empresa. Se não der o aviso, a empresa pode descontar os dias do aviso na rescisão.",
          tipoPrazo: "legal",
          fonte: CLT("art. 487, I, II e § 2º"),
        },
      ],
    },
    {
      id: "fgts-seguro",
      curto: "FGTS e seguro",
      titulo: "FGTS e seguro-desemprego na saída",
      passos: [
        {
          titulo: "Multa de 40% sobre o FGTS",
          texto: "Na dispensa sem justa causa, inclusive na rescisão indireta, a empresa deposita na sua conta do FGTS 40% de tudo o que foi depositado durante o contrato, com correção e juros. Ela também deposita o FGTS do mês da saída e do mês anterior, se ainda não tiver depositado. No acordo, a multa é pela metade.",
          tipoPrazo: "legal",
          fonte: { ...L8036("art. 18"), nome: "Lei 8.036/1990, art. 18, e CLT, art. 484-A" },
        },
        {
          titulo: "Sacar o FGTS",
          texto: "O saque vale na dispensa sem justa causa, na rescisão indireta, no acordo (até 80%) e no fim do contrato com data marcada. Quem optou pelo saque-aniversário e é dispensado saca só a multa, não o saldo.",
          tipoPrazo: "legal",
          onde: APP_FGTS,
          fonte: L8036("arts. 20, I, I-A e IX, e 20-D, § 7º"),
        },
        {
          titulo: "Seguro-desemprego: do 7º ao 120º dia",
          texto: "O seguro é pra quem foi dispensado sem justa causa, inclusive por rescisão indireta, e cumpre o tempo de trabalho exigido. Pode ser pedido do 7º ao 120º dia depois da dispensa. Acordo e pedido de demissão não dão direito.",
          prazo: "do 7º ao 120º dia",
          tipoPrazo: "regulamento",
          onde: SEGURO,
          fonte: { ...COD("art. 41"), nome: "Lei 7.998/1990, arts. 2º e 6º; Resolução Codefat 957/2022, art. 41; CLT, art. 484-A, § 2º" },
        },
      ],
    },
    {
      id: "papeis",
      curto: "Papéis",
      titulo: "O que a empresa tem de entregar",
      passos: [
        {
          titulo: "Termo de rescisão com cada parcela separada",
          texto: "Qualquer que seja o tipo de saída, o termo de rescisão tem de dizer o que é cada parcela e o valor de cada uma. A quitação que você assina vale só pras parcelas que estão escritas ali.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 477, § 2º"),
        },
        {
          titulo: "Baixa na carteira e aviso aos órgãos",
          texto: "A empresa anota a saída na Carteira de Trabalho e comunica a dispensa aos órgãos do governo. Essa anotação serve pra você pedir o seguro-desemprego e sacar o FGTS, desde que a comunicação tenha sido feita.",
          prazo: "até 10 dias",
          tipoPrazo: "legal",
          fonte: CLT("art. 477, caput e §§ 6º e 10"),
        },
        {
          titulo: "Requerimento do seguro-desemprego",
          texto: "Na dispensa sem justa causa, depois de mandar seus dados pro governo, a empresa tem de entregar o formulário de requerimento do seguro-desemprego.",
          tipoPrazo: "regulamento",
          fonte: COD("art. 40, § 3º"),
        },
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
    { titulo: "O prazo de 10 dias vale com aviso indenizado", texto: "O Ministério do Trabalho diz que os 10 dias corridos contam do fim do contrato, seja o aviso prévio trabalhado ou pago sem trabalhar." },
    { titulo: "Pediu demissão? Sem saque do FGTS", texto: "Quem pede demissão recebe saldo de salário, 13º e férias, mas não saca o FGTS, não tem a multa de 40% nem o seguro-desemprego." },
    { titulo: "Acordo tem metade da multa e nada de seguro", texto: "Na saída por acordo, a multa do FGTS e o aviso indenizado vêm pela metade, o saque é de até 80% e não há seguro-desemprego." },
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
  ],
  ajuda: "Procure o sindicato da sua categoria se tiver dúvida sobre os valores do termo de rescisão. Procure a Defensoria Pública ou um advogado trabalhista se a empresa não pagou no prazo, se você discorda do tipo de saída, como uma justa causa, ou se pensa em pedir a rescisão indireta: esses casos vão pra Justiça do Trabalho. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o termo de rescisão, os comprovantes e os outros documentos da saída, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se o aviso prévio proporcional, de até 90 dias, também vale quando é o trabalhador quem pede demissão.",
    "O prazo atual pra empresa depositar o FGTS da rescisão e a multa no FGTS Digital.",
    "A página do Ministério do Trabalho fala em multa de um salário mínimo pelo atraso, e a CLT fala no valor do salário do empregado. O guia segue a CLT.",
    "Regras da convenção coletiva da sua categoria, que podem dar aviso maior ou pedir homologação.",
    "Culpa recíproca reconhecida pela Justiça: lemos só que a indenização cai pela metade e a multa do FGTS fica em 20%.",
    "Regras próprias do empregado doméstico e do trabalhador rural, e as estabilidades que impedem a dispensa, como a da gestante.",
  ],
  relacionados: ["fgts-quando-posso-sacar", "seguro-desemprego-quem-tem-direito"],
};
