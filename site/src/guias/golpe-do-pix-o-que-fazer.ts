// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/perdaDocumentosGolpe.ts
// (reconferido na fonte em 18/11/2026). Os inline seguem docs/pesquisa/guia-perda-documentos-golpe.md,
// seções 1, 6, 7 e 8: os marcados (li na fonte) entram como lido, os (terceiro) como orientação.
// Este guia cobre só Pix, golpe e cartão. Documento perdido fica em perdi-meus-documentos.
import type { GuiaSite } from "../data/tipos";
import { guiaPerdaDocumentosGolpe as app } from "../../../app/src/data/guias/perdaDocumentosGolpe";

const MANUAL_RDR = { nome: "Manual de Resolução de Disputas do Pix, item 3.2", url: "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/XI_Manual_de_resolucao_de_disputa.pdf", consultadoEm: "2026-11-18", status: "lido" as const };
const BCB_RECLAMACOES = { nome: "Banco Central, página sobre o uso das reclamações", url: "https://www.bcb.gov.br/nor/relcidfin/cap03.html", consultadoEm: "2026-11-18", status: "lido" as const };
const TERCEIRO = { consultadoEm: "2026-10-05", status: "orientacao" as const };
const BANCO = { nome: "App ou canal oficial do seu banco" };

export const guia: GuiaSite = {
  slug: "golpe-do-pix-o-que-fazer",
  ordem: 5,
  categoria: "documentos-e-golpe",
  app,
  pergunta: "Caí no golpe do Pix: o que fazer",
  tituloSeo: "Golpe do Pix: o que fazer e o MED em 80 dias",
  descricao: "Avise o banco e peça o MED, que vale mesmo se você digitou a senha, pra Pix de até 80 dias. Ponha o dia do Pix e veja o prazo de cada passo.",
  resumo: "Quem caiu num golpe do Pix tem um caminho oficial pra tentar recuperar o dinheiro, o MED, e ele vale mesmo se você digitou a senha. Aqui estão os prazos, em ordem, com a regra do Banco Central.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "celular",
  tema: "golpe",
  pressa: [
    { ancora: "agora", titulo: "Acabou de acontecer", sub: "avisar o banco e pedir o MED" },
    { ancora: "med", titulo: "Como funciona o MED", sub: "o que cobre e os prazos do banco" },
    { ancora: "reclamar", titulo: "O banco não resolveu", sub: "reclamação no Banco Central" },
    { ancora: "linha", titulo: "Prazos", sub: "os prazos a partir do dia do Pix" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir do dia do Pix",
    rotuloData: "Qual foi o dia do Pix?",
    nota: "Coloque a data da transação e a gente mostra o dia de cada prazo. Nada sai do seu aparelho. Se você tentou resolver direto com o banco, a contagem dos 45 dias fica parada até a resposta dele.",
    marcos: [
      { quando: "logo", titulo: "Avisar o banco e pedir o MED", tipoPrazo: "pratica", ancora: "agora" },
      { quando: "45 dias", dias: 45, titulo: "Reclamar no Banco Central (RDR)", tipoPrazo: "regulamento", ancora: "reclamar" },
      { quando: "80 dias", dias: 80, titulo: "Limite pra contestar a transação no MED", tipoPrazo: "regulamento", ancora: "med" },
      { quando: "90 dias", dias: 90, titulo: "Limite pra quem recebeu devolver por vontade própria", tipoPrazo: "regulamento", ancora: "med" },
    ],
  },
  secoes: [
    {
      id: "agora",
      curto: "Agora",
      titulo: "Logo depois do golpe",
      intro: "Nenhuma norma fixa esta ordem. É a sequência que as fontes consultadas recomendam.",
      passos: [
        {
          titulo: "Avisar o banco pelo canal oficial",
          texto: "Fale com o seu banco pelo app ou pelo telefone oficial. Peça o bloqueio do que for preciso e a abertura do MED pra transação do golpe.",
          tipoPrazo: "pratica",
          prazo: "o quanto antes",
          onde: BANCO,
          fonte: { nome: "Orientação das fontes consultadas, sem norma que fixe a ordem", ...TERCEIRO },
        },
        {
          titulo: "Registrar o B.O.",
          texto: "Se foi estelionato ou fraude eletrônica, registre o Boletim de Ocorrência. Dá pra fazer pela Delegacia Eletrônica do seu estado. O guia de documentos perdidos explica o B.O. com mais detalhe.",
          tipoPrazo: "pratica",
          onde: { nome: "Delegacia Eletrônica do seu estado, ou delegacia presencial" },
          fonte: { nome: "Orientação das fontes consultadas", ...TERCEIRO },
        },
        {
          titulo: "Se o celular com o app do banco sumiu",
          texto: "O app Celular Seguro, do Ministério da Justiça, permite pedir de outro aparelho, com login gov.br, o bloqueio da linha e dos apps de banco ao mesmo tempo.",
          tipoPrazo: "pratica",
          prazo: "o quanto antes",
          onde: { nome: "App Celular Seguro" },
          fonte: { nome: "Informação de terceiros sobre o Celular Seguro", ...TERCEIRO },
        },
      ],
    },
    {
      id: "med",
      curto: "MED",
      titulo: "O MED: como pedir o dinheiro de volta",
      intro: "MED é o Mecanismo Especial de Devolução do Pix. Quem pede é o seu banco, ao banco de quem recebeu.",
      passos: [
        {
          de: "MED: recuperar valor de golpe no Pix",
          titulo: "Contestar em até 80 dias",
          prazo: "até 80 dias",
          onde: BANCO,
          texto: "A transação contestada pode ter no máximo 80 dias. O MED cobre fraude e golpe, mesmo que você tenha autorizado o Pix com senha ou biometria. Não cobre arrependimento de compra nem erro de valor.",
        },
        {
          de: "Bloqueio cautelar do valor",
          titulo: "O dinheiro pode ficar bloqueado por até 72 horas",
          prazo: "até 72 horas",
          texto: "O banco de quem recebeu pode segurar o valor suspeito por até 72 horas, pra investigar com mais calma se é fraude.",
        },
        {
          de: "Prazos do banco dentro do MED",
          titulo: "Os prazos do banco depois do pedido",
          prazo: "7 dias",
          texto: "O banco de quem recebeu tem até 7 dias corridos pra analisar o pedido. Se confirmar a fraude, seu banco começa a devolução em até 72 horas, e o banco de quem recebeu devolve em até 6 horas na maioria dos casos.",
        },
        {
          de: "Devolução de Pix, sem precisar provar fraude",
          titulo: "Quem recebeu pode devolver por conta própria",
          prazo: "até 90 dias",
          texto: "Fora do MED, quem recebeu o Pix pode devolver o valor por vontade própria em até 90 dias corridos da transação. Nesse caso ninguém precisa provar fraude.",
        },
      ],
    },
    {
      id: "reclamar",
      curto: "Reclamar",
      titulo: "Se o banco não resolver",
      passos: [
        {
          de: "Reclamação formal no RDR do Banco Central",
          titulo: "Reclamar no Banco Central em até 45 dias",
          prazo: "até 45 dias",
          onde: { nome: "Banco Central, registro de reclamação (RDR)" },
          texto: "Você pode registrar a reclamação no RDR do Banco Central em até 45 dias corridos do fato. A instituição tem até 10 dias úteis pra responder.",
        },
        {
          titulo: "Falar com o banco suspende a contagem",
          texto: "Enquanto você tenta resolver direto com o banco, a contagem dos 45 dias fica parada, até a resposta formal dele nos canais de atendimento.",
          tipoPrazo: "regulamento",
          fonte: MANUAL_RDR,
        },
        {
          titulo: "Não é obrigatório passar pelo SAC antes",
          texto: "O Banco Central descreve um caminho: SAC do banco, depois a ouvidoria, depois o órgão do governo. Mas a página não diz que isso é obrigatório. A ouvidoria do banco tem prazo de 10 dias úteis pra responder.",
          tipoPrazo: "regulamento",
          onde: { nome: "Ouvidoria do seu banco" },
          fonte: BCB_RECLAMACOES,
        },
      ],
    },
    {
      id: "cartao",
      curto: "Cartão e golpes",
      titulo: "Cartão clonado e outros golpes",
      intro: "Esta parte não foi reconferida na fonte. Fica como orientação.",
      passos: [
        {
          titulo: "Banco não liga pedindo senha",
          texto: "A orientação da Febraban é que banco nunca liga pedindo senha, dado pessoal ou que você instale um app. Se o cartão foi clonado, fale com o banco pelos canais oficiais e peça o bloqueio e a contestação das compras.",
          tipoPrazo: "pratica",
          onde: BANCO,
          fonte: { nome: "Orientação da Febraban, citada por terceiros", ...TERCEIRO },
        },
        {
          titulo: "Ver se abriram conta ou chave Pix no seu nome",
          texto: "O Registrato, do Banco Central, mostra de graça as contas, empréstimos, financiamentos e chaves Pix ligados ao seu CPF. Precisa de login gov.br nível prata ou ouro.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Registrato, do Banco Central", url: "https://www.bcb.gov.br/meubc/registrato" },
          fonte: { nome: "Informação de terceiros sobre o Registrato", ...TERCEIRO },
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Comprovante da transação Pix contestada",
      "Protocolo do MED, dado pelo seu banco",
      "Boletim de Ocorrência",
      "Protocolo do atendimento do banco e da ouvidoria",
      "Protocolo da reclamação no RDR",
    ],
  },
  cuidados: [
    { titulo: "Digitou a senha? O MED vale mesmo assim", texto: "O MED cobre golpe e fraude mesmo quando o Pix foi autorizado com senha ou biometria." },
    { titulo: "Pix pra chave errada não entra no MED", texto: "Erro de valor, chave errada e arrependimento de compra ficam fora do MED. O que existe pra esses casos é a devolução por vontade de quem recebeu, em até 90 dias." },
    { titulo: "Os prazos contam do dia da transação", texto: "Os 80 dias do MED contam da transação contestada. Os 45 dias do RDR contam do fato. Os dois correm ao mesmo tempo." },
  ],
  faq: [
    { p: "Caí num golpe do Pix: o que fazer?", r: "Avise o banco pelo canal oficial e peça a abertura do MED. A transação pode ter até 80 dias. Se o banco não resolver, reclame no Banco Central em até 45 dias do fato." },
    { p: "O banco devolve o dinheiro do golpe do Pix?", r: "Pelo MED, o seu banco pede a devolução ao banco de quem recebeu. Esse banco analisa em até 7 dias corridos e, se confirmar a fraude, a devolução começa em até 72 horas." },
    { p: "Dá pra pedir estorno de Pix de golpe?", r: "O caminho oficial é o MED, pedido ao seu banco. Ele cobre golpe e fraude, mesmo que você tenha autorizado o Pix com senha ou biometria." },
    { p: "O banco é responsável pelo golpe do Pix?", r: "Não conferimos na fonte uma regra geral de responsabilidade do banco. O que conferimos são os prazos do MED, que o banco tem que cumprir, e a reclamação no Banco Central se ele não resolver." },
    { p: "Fiz um Pix errado. Consigo de volta?", r: "O MED não cobre chave errada nem erro de valor. Quem recebeu pode devolver por vontade própria em até 90 dias corridos da transação. Fale com o seu banco." },
    { p: "Quanto tempo o banco tem pra responder?", r: "No MED, até 7 dias corridos pra análise. No RDR do Banco Central, a instituição responde em até 10 dias úteis." },
    { p: "Como saber se minha contestação de Pix foi aprovada?", r: "Pelo app do banco, na área do Pix. O Banco Central manda o banco mostrar cada contestação com o protocolo, a situação (em análise, aprovada, rejeitada ou cancelada), o prazo de resposta e o valor devolvido, quando houver. Quando a devolução sai, o seu banco credita o valor na conta e avisa você." },
    { p: "Golpe do Pix: dá pra contestar pelo aplicativo do banco?", r: "Sim. O Banco Central exige que o app tenha, na área do Pix, uma opção pra contestar Pix de golpe, fraude ou crime sem precisar de atendente: você escolhe a transação no extrato e o tipo de golpe, e o pedido é aberto na hora, com protocolo e prazo de resposta. Se a transação tiver mais de 80 dias, o app avisa que o prazo do MED acabou." },
    { p: "Qual a chance de reaver um Pix de golpe?", r: "A regra do MED não promete devolução: o dinheiro só volta se houver saldo nas contas que receberam. O banco de quem recebeu bloqueia o que houver na conta, até o valor pedido, e o pedido pode terminar com devolução total, parcial ou recusada, por exemplo com a conta zerada ou encerrada. O MED também segue o dinheiro nas contas pra onde ele foi passado depois e pede a devolução a elas." },
    { p: "Recebi um Pix por engano: o que fazer?", r: "O Código Civil diz que quem recebeu o que não lhe era devido fica obrigado a devolver. No app do banco, na área do Pix, existe a função de devolução: em até 90 dias da transação, quem recebeu pode devolver o valor todo ou em partes, e o dinheiro volta pra conta de quem pagou." },
    { p: "Golpe do Pix: dá pra entrar na Justiça sem advogado?", r: "No [Juizado Especial](/guias/juizado-especial-pequenas-causas) Cível, sim, nas causas de até 20 salários mínimos; acima disso, o advogado é obrigatório. O Juizado julga causas de até 40 salários mínimos, e pessoa física capaz pode abrir a ação lá." },
  ],
  ajuda: "Procure o seu banco primeiro, depois a ouvidoria dele e o Banco Central. O Procon atende quando o problema é de consumo. Se o valor for alto ou o banco recusar sem explicação, procure um advogado ou, se não tiver como pagar, a Defensoria Pública. Este guia organiza os passos e aponta a regra do Banco Central. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular o comprovante do Pix, o B.O. e os protocolos do MED e do RDR, sem conta e sem nuvem.",
  naoVerificado: [
    "Regra geral de responsabilidade do banco por golpe e cartão clonado (Resolução CMN/BCB 4.753/2019 não foi lida).",
    "Prazo de contestação de compra no cartão (chargeback): números diferentes entre bandeiras e fontes.",
    "Número exato de horas pro bloqueio do IMEI do celular pela Anatel (página bloqueada por verificação antirrobô).",
    "Funcionamento detalhado do Registrato (a página oficial não abriu como texto).",
    "Prazo de resposta do Procon: não achamos prazo nacional, cada Procon tem o seu.",
  ],
  relacionados: ["perdi-meus-documentos", "como-cancelar-plano-ou-assinatura", "compra-arrependimento-e-produto-com-defeito", "reforma-tributaria-2027-o-que-muda"],
};
