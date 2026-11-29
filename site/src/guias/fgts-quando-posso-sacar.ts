// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de FGTS, então todo passo é inline.
// Os fatos vêm de docs/pesquisa/guia-fgts.md (lidos na fonte oficial em 29/11/2026: Lei 8.036/1990, Decreto
// 99.684/1990 e CLT no Planalto; serviço "Sacar o FGTS" no gov.br; páginas do Portal do FGTS, mantido pela
// Caixa; página do Ministério do Trabalho sobre o saque-aniversário).
// Nenhum valor de saque é calculado aqui, de propósito. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const LEI = (art: string) => ({ nome: `Lei 8.036/1990, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm", consultadoEm: D, status: "lido" as const });
const DEC = (art: string) => ({ nome: `Decreto 99.684/1990, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/decreto/d99684.htm", consultadoEm: D, status: "lido" as const });
const CLT = (art: string) => ({ nome: `CLT, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm", consultadoEm: D, status: "lido" as const });
const GOV = { nome: "gov.br, Sacar o FGTS", url: "https://www.gov.br/pt-br/servicos/sacar-o-fgts", consultadoEm: D, status: "lido" as const };
const PORTAL = (pagina: string, url: string) => ({ nome: `Portal do FGTS, ${pagina}`, url, consultadoEm: D, status: "lido" as const });
const U_DISPENSA = "https://www.fgts.gov.br/Paginas/subpaginas/saque-dispensa.aspx";
const U_ANIV = "https://www.fgts.gov.br/Paginas/trabalhador/saque/saque-aniversario.aspx";
const U_DOENCA = "https://www.fgts.gov.br/Paginas/subpaginas/saque-por-doencas-graves.aspx";
const U_MORADIA = "https://www.fgts.gov.br/Paginas/trabalhador/fgts-na-moradia.aspx";
const APP = { nome: "App FGTS (gov.br, Sacar o FGTS)", url: "https://www.gov.br/pt-br/servicos/sacar-o-fgts" };

export const guia: GuiaSite = {
  slug: "fgts-quando-posso-sacar",
  ordem: 22,
  categoria: "trabalho-e-renda",
  pergunta: "FGTS: quando posso sacar",
  tituloSeo: "FGTS: quando posso sacar, saque-aniversário e prazo",
  descricao: "Os casos em que a lei libera o FGTS, o bloqueio do saque-aniversário na demissão, a volta que leva 25 meses e o prazo de até 5 dias úteis pra cair.",
  resumo: "O FGTS só sai da conta nos casos que a lei lista, como demissão sem justa causa, aposentadoria, casa própria e doença grave. Antes de tudo, veja se você está no saque-rescisão ou no saque-aniversário: isso muda o que você recebe se for demitido.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "calendario",
  pressa: [
    { ancora: "demissao", titulo: "Fui demitido", sub: "o que libera e quando cai" },
    { ancora: "aniversario", titulo: "Saque-aniversário", sub: "como funciona e o bloqueio" },
    { ancora: "doenca", titulo: "Doença grave", sub: "quem pode e o que levar" },
    { ancora: "moradia", titulo: "Casa própria", sub: "as condições da lei" },
  ],
  secoes: [
    {
      id: "consultar",
      curto: "Consultar",
      titulo: "Como ver o saldo e pedir o saque",
      passos: [
        {
          titulo: "Ver o saldo e pedir pelo app FGTS",
          texto: "No app FGTS você vê o saldo, atualiza seus dados e pede o saque sem ir à agência. Basta indicar uma conta no seu nome, da Caixa ou de outro banco, e mandar os documentos pelo próprio app. O serviço é gratuito.",
          tipoPrazo: "sem_prazo",
          onde: APP,
          documentos: ["Documento de identificação com foto", "Carteira de Trabalho", "Número do PIS/PASEP"],
          fonte: GOV,
        },
        {
          titulo: "O dinheiro cai em até 5 dias úteis",
          texto: "Com o saque liberado, a documentação em ordem e uma conta indicada no app, o valor entra na conta em até 5 dias úteis.",
          prazo: "até 5 dias úteis",
          tipoPrazo: "pratica",
          fonte: { ...GOV, nome: "gov.br, Sacar o FGTS, e Portal do FGTS" },
        },
        {
          titulo: "Sem app: agência da Caixa ou lotérica",
          texto: "Se você não indicar uma conta no app, o valor fica livre pra saque numa agência da Caixa ou numa lotérica. Quando a liberação não sai sozinha, o pedido é feito na agência, com os documentos. O atendimento por telefone é o 0800 726 0207.",
          tipoPrazo: "sem_prazo",
          fonte: PORTAL("Saque Dispensa Sem Justa Causa", U_DISPENSA),
        },
      ],
    },
    {
      id: "demissao",
      curto: "Demissão",
      titulo: "Saída do emprego",
      intro: "A saída do emprego libera o FGTS só em alguns casos. E quem está no saque-aniversário recebe só a multa (veja a seção seguinte).",
      passos: [
        {
          titulo: "Demissão sem justa causa, inclusive a indireta",
          texto: "Libera o saldo da conta daquele contrato e a multa de 40% depositada pela empresa. Vale também na rescisão indireta, quando a falta grave é da empresa, e na culpa recíproca ou força maior.",
          tipoPrazo: "legal",
          onde: APP,
          fonte: LEI("art. 20, I"),
        },
        {
          titulo: "Acordo com a empresa: até 80%",
          texto: "Quando o contrato termina por acordo entre você e a empresa, dá pra sacar até 80% dos depósitos.",
          tipoPrazo: "legal",
          fonte: { ...CLT("art. 484-A, § 1º"), nome: "CLT, art. 484-A, § 1º, e Lei 8.036/1990, art. 20, I-A" },
        },
        {
          titulo: "Fim do contrato com data marcada",
          texto: "O fim normal do contrato a prazo, como o de experiência ou o de trabalhador temporário, também libera o saque.",
          tipoPrazo: "legal",
          fonte: LEI("art. 20, IX"),
        },
        {
          titulo: "Empresa fechou ou o patrão morreu",
          texto: "Libera o saque quando a empresa fecha, fecha a filial ou parte das atividades, ou quando morre o empregador individual, se isso encerrar o seu contrato. A empresa comprova por declaração escrita, ou vale decisão da Justiça.",
          tipoPrazo: "legal",
          fonte: LEI("art. 20, II"),
        },
        {
          titulo: "Pedido de demissão e justa causa não liberam",
          texto: "Nesses casos o FGTS fica na conta. Ele só sai por outro motivo da lei, como a aposentadoria ou a compra da casa própria.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("art. 15"), nome: "Decreto 99.684/1990, art. 15, e Lei 8.036/1990, art. 20" },
        },
        {
          titulo: "O saque depende de a empresa informar a saída",
          texto: "A empresa tem até 10 dias, contados do fim do contrato, pra comunicar a saída aos órgãos e pagar a rescisão. A anotação da saída na Carteira de Trabalho serve pra sacar o FGTS depois que essa comunicação é feita.",
          prazo: "até 10 dias",
          tipoPrazo: "legal",
          fonte: CLT("art. 477, §§ 6º e 10"),
        },
      ],
    },
    {
      id: "aniversario",
      curto: "Saque-aniversário",
      titulo: "Saque-rescisão ou saque-aniversário",
      intro: "Todo trabalhador começa no saque-rescisão. O saque-aniversário é opcional e muda o que você recebe se for demitido. As duas regras valem pra todas as suas contas do FGTS ao mesmo tempo.",
      passos: [
        {
          titulo: "Saque-rescisão é o padrão",
          texto: "Nele, quem é demitido sem justa causa saca o saldo inteiro da conta e a multa. Você só sai dele se pedir.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("arts. 20-A e 20-B"), nome: "Lei 8.036/1990, arts. 20-A e 20-B, e Portal do FGTS" },
        },
        {
          titulo: "Saque-aniversário: uma parte do saldo todo ano",
          texto: "Quem opta recebe, todo ano, uma parte do saldo no mês do aniversário. A primeira opção vale na hora. O valor é uma porcentagem do saldo mais uma parcela fixa, por uma tabela da lei que o governo pode mudar até 30 de junho de cada ano. A gente não calcula esse valor. O saque pode ser feito até o último dia útil do segundo mês depois do aniversário.",
          prazo: "até o fim do 2º mês após o aniversário",
          tipoPrazo: "legal",
          fonte: LEI("arts. 20, XX e § 24, 20-C e 20-D"),
        },
        {
          titulo: "Demitido no saque-aniversário: só a multa",
          texto: "Quem está no saque-aniversário e é demitido sem justa causa saca só a multa de 40%. O resto do saldo fica na conta e só sai nos saques-aniversário seguintes ou por outro motivo da lei, como aposentadoria, doença grave ou casa própria.",
          tipoPrazo: "legal",
          fonte: { ...LEI("arts. 20-A, § 2º, II, e 20-D, § 7º"), nome: "Lei 8.036/1990, arts. 20-A, § 2º, II, e 20-D, § 7º, e Portal do FGTS" },
        },
        {
          titulo: "Voltar ao saque-rescisão leva 25 meses",
          texto: "Dá pra pedir a volta pelo app FGTS ou numa agência da Caixa, mas ela só vale no primeiro dia do 25º mês depois do pedido. Até lá, se você for demitido, recebe só a multa. O pedido pode ser cancelado antes de valer.",
          prazo: "25º mês após o pedido",
          tipoPrazo: "legal",
          onde: APP,
          fonte: { ...LEI("art. 20-C, § 1º"), nome: "Lei 8.036/1990, art. 20-C, § 1º, e Portal do FGTS" },
        },
        {
          titulo: "Empréstimo com o saque-aniversário trava o saldo",
          texto: "A lei permite dar os saques-aniversário futuros como garantia de empréstimo num banco. Com o empréstimo, parte do saldo fica bloqueada e não dá pra voltar ao saque-rescisão. Desde novembro de 2025, esse empréstimo só pode ser feito 90 dias depois da opção pelo saque-aniversário.",
          tipoPrazo: "regulamento",
          fonte: PORTAL("Saque-Aniversário, e Lei 8.036/1990, art. 20-D, §§ 3º a 5º", U_ANIV),
        },
      ],
    },
    {
      id: "doenca",
      curto: "Doença",
      titulo: "Doença grave e deficiência",
      intro: "Vale quando a doença é sua ou de um dependente seu.",
      passos: [
        {
          titulo: "Câncer, HIV, estágio terminal e doença rara",
          texto: "A lei libera o saque quando você ou um dependente tem câncer, HIV, está em estágio terminal por doença grave ou tem doença rara reconhecida pelo Ministério da Saúde.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 20, XI, XIII, XIV e XXII"),
        },
        {
          titulo: "A lista do FGTS é maior que a da lei",
          texto: "A página oficial do FGTS aceita outras doenças graves, como cardiopatia grave, cegueira, Parkinson, hanseníase, lúpus, nefropatia grave, tuberculose ativa e paralisia irreversível, além de microcefalia e autismo nível 3 em dependente. Confira a lista completa na página.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Portal do FGTS, Saque por Doenças Graves", url: U_DOENCA },
          fonte: PORTAL("Saque por Doenças Graves", U_DOENCA),
        },
        {
          titulo: "O que levar no pedido por doença",
          texto: "O pedido é feito no app FGTS, em \"Meus Saques\" e \"Outras Situações de Saques\", ou numa agência da Caixa. A doença é confirmada pela Perícia Médica Federal, que analisa o relatório e os exames.",
          tipoPrazo: "sem_prazo",
          documentos: ["Relatório Médico de Doenças Graves do FGTS, assinado pelo médico, com no máximo 1 ano", "Cópia dos exames e laudos citados no relatório", "Documento de identificação", "Carteira de Trabalho ou outro documento do vínculo", "Se for dependente: documento que prova a dependência e a identidade dele"],
          fonte: PORTAL("Saque por Doenças Graves", U_DOENCA),
        },
        {
          titulo: "Órtese ou prótese pra pessoa com deficiência",
          texto: "O trabalhador com deficiência que precisa, com prescrição médica, de órtese ou prótese pode sacar. Vão pedir laudo que ateste a deficiência e a prescrição.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 20, XVIII"), nome: "Lei 8.036/1990, art. 20, XVIII, e Decreto 99.684/1990, art. 36, IX" },
        },
      ],
    },
    {
      id: "moradia",
      curto: "Casa própria",
      titulo: "Casa própria",
      intro: "Todo uso do FGTS na moradia passa por um banco ou por uma administradora de consórcio.",
      passos: [
        {
          titulo: "Comprar a casa própria",
          texto: "Dá pra usar o FGTS no preço da moradia própria se você tem pelo menos 3 anos de trabalho com FGTS, somando empresas, e a compra cabe nas condições do Sistema Financeiro da Habitação. O FGTS só pode ser usado pra comprar um único imóvel.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Portal do FGTS, FGTS na Moradia Própria", url: U_MORADIA },
          fonte: { ...LEI("art. 20, VII e § 3º"), nome: "Lei 8.036/1990, art. 20, VII e § 3º, e Portal do FGTS" },
        },
        {
          titulo: "Pagar parcelas ou quitar o financiamento",
          texto: "No financiamento do Sistema Financeiro da Habitação, o FGTS pode pagar parte das prestações, com 3 anos de trabalho com FGTS, uso por pelo menos 12 meses e até 80% de cada prestação. Também pode amortizar ou quitar o saldo devedor, com intervalo de pelo menos 2 anos entre um uso e outro.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 20, V e VI"),
        },
        {
          titulo: "Quando não dá pra usar na moradia",
          texto: "Não dá quando você já é dono de imóvel na cidade onde mora, ou já tem contrato de promessa de compra de um imóvel lá, ou quando já tem um financiamento do Sistema Financeiro da Habitação em qualquer lugar do país.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 20, § 17"),
        },
      ],
    },
    {
      id: "outros",
      curto: "Outros casos",
      titulo: "Outros casos da lei",
      passos: [
        {
          titulo: "Aposentadoria ou 70 anos",
          texto: "A aposentadoria concedida pelo INSS libera o saque. Também libera quem tem 70 anos ou mais.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 20, III e XV"),
        },
        {
          titulo: "Morte do trabalhador",
          texto: "O saldo é pago aos dependentes habilitados no INSS, pela mesma regra da pensão por morte. Se não houver dependentes, vai pros herdeiros indicados em alvará judicial, sem precisar de inventário.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 20, IV"),
        },
        {
          titulo: "3 anos fora do FGTS ou saldo abaixo de R$ 80",
          texto: "Quem fica 3 anos seguidos fora do regime do FGTS pode sacar. E a conta com saldo abaixo de R$ 80, sem depósito nem saque há pelo menos 1 ano, pode ser sacada a qualquer momento.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 20, VIII e XXI"),
        },
        {
          titulo: "Desastre natural: até 90 dias",
          texto: "Quem mora em área atingida de cidade em situação de emergência ou calamidade pública reconhecida pelo governo federal pode sacar. O pedido vai até 90 dias depois da publicação desse reconhecimento, e o valor máximo é fixado em regulamento.",
          prazo: "até 90 dias do reconhecimento",
          tipoPrazo: "legal",
          fonte: LEI("art. 20, XVI"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "Documento de identificação com foto",
      "CPF ou número do PIS/PASEP/NIS",
      "Carteira de Trabalho",
      "Dados de uma conta bancária no seu nome, de qualquer banco",
      "Termo de rescisão, se a saída foi até 10/11/2017 ou se a empresa não comunicou o desligamento",
      "Para doença grave: o Relatório Médico de Doenças Graves do FGTS, exames e laudos",
      "Para dependente doente: documento que prova a dependência e a identidade dele",
      "Para órtese ou prótese: laudo e prescrição médica",
    ],
  },
  cuidados: [
    { titulo: "Saque-aniversário muda a demissão", texto: "Quem está no saque-aniversário e é demitido sem justa causa saca só a multa de 40%. A volta ao saque-rescisão leva 25 meses pra valer." },
    { titulo: "A liberação de 2025 não vale pra demissões novas", texto: "Uma medida provisória de dezembro de 2025 liberou o saldo retido de quem estava no saque-aniversário e foi demitido até 23/12/2025. Quem é demitido depois dessa data continua com o saldo retido." },
    { titulo: "Empréstimo trava a volta", texto: "Com empréstimo garantido pelo saque-aniversário, parte do saldo fica bloqueada e não dá pra voltar ao saque-rescisão." },
    { titulo: "A conta tem de ser sua", texto: "A conta indicada no app FGTS pra receber o dinheiro tem de estar no seu nome. Pode ser da Caixa ou de outro banco." },
  ],
  faq: [
    { p: "FGTS: quando posso sacar?", r: "Nos casos da lei: demissão sem justa causa (inclusive a indireta), acordo com a empresa (até 80%), fim de contrato a prazo, aposentadoria, 70 anos, casa própria, doença grave sua ou de dependente, morte do trabalhador, desastre natural e outros. Pedido de demissão e justa causa não liberam o saldo." },
    { p: "Saque-aniversário do FGTS: como funciona?", r: "É opcional. Você recebe todo ano uma parte do saldo no mês do aniversário. Em troca, se for demitido sem justa causa, saca só a multa de 40%. A volta ao saque-rescisão só vale no 25º mês depois do pedido." },
    { p: "FGTS na demissão: quanto tempo cai?", r: "Se a empresa já informou a dispensa e você tem conta indicada no app FGTS, o dinheiro entra em até 5 dias úteis. A empresa tem até 10 dias, do fim do contrato, pra comunicar a saída." },
    { p: "Posso sacar o FGTS por doença?", r: "Pode, se você ou um dependente tem uma das doenças aceitas: a lei cita câncer, HIV, estágio terminal e doença rara, e a página do FGTS lista outras. O pedido vai com relatório médico e exames, e a Perícia Médica Federal confirma." },
    { p: "Posso usar o FGTS para comprar imóvel?", r: "Pode, com pelo menos 3 anos de trabalho com FGTS, numa compra nas condições do Sistema Financeiro da Habitação, e se você não tem outro imóvel na cidade onde mora nem outro financiamento desse sistema. O uso passa por um banco." },
    { p: "Quem pede demissão pode sacar o FGTS?", r: "Não pela saída. O saldo fica na conta e só pode ser sacado por outro motivo da lei, como a aposentadoria ou a compra da casa própria." },
    { p: "Como consultar o saldo do FGTS?", r: "Pelo app FGTS, que mostra o saldo e o extrato. Também há atendimento nas agências da Caixa e pelo telefone 0800 726 0207." },
  ],
  ajuda: "Procure a Caixa, numa agência ou pelo 0800 726 0207, se o saque não aparecer liberado no app ou se houver dado seu errado no cadastro. Se a empresa não depositou o FGTS ou não comunicou a sua saída, procure o sindicato, a Defensoria Pública ou um advogado trabalhista. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a carteira de trabalho, o termo de rescisão e os laudos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O texto da resolução de 2025 do Conselho Curador sobre o empréstimo do saque-aniversário. Lemos só o resumo no Portal do FGTS.",
    "O texto da medida provisória de dezembro de 2025 e se ela virou lei.",
    "A norma que amplia a lista de doenças graves aceitas pelo FGTS além das citadas na lei.",
    "As páginas de FGTS no site da Caixa, que não abriram na nossa leitura.",
    "O prazo atual pra empresa depositar o FGTS da rescisão e a multa.",
    "O que acontece com o saque-aniversário que não é retirado no prazo.",
  ],
  relacionados: ["rescisao-o-que-receber-e-prazo", "seguro-desemprego-quem-tem-direito"],
};
