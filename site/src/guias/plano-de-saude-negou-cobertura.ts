// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/planoSaudeNegativa.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-plano-de-saude-negativa.md (lidos na fonte oficial em
// 29/11/2026: Lei 9.656/1998 no Planalto; RNs ANS 623/2024, 566/2022, 483/2022 e 657/2025 no Saúde Legis
// do Ministério da Saúde; páginas, cartilhas e FAQ da ANS no gov.br; notícia oficial do STF sobre a ADI 7265).
// A RN 395/2016 foi revogada pela RN 623/2024 e não é citada. Nenhum valor é calculado aqui.
import type { GuiaSite } from "../data/tipos";
import { guiaPlanoSaudeNegativa as app } from "../../../app/src/data/guias/planoSaudeNegativa";

const CANAIS_ANS = { nome: "ANS, Canais de Atendimento ao Consumidor", url: "https://www.gov.br/ans/pt-br/canais_atendimento/canais-de-atendimento-ao-consumidor-1" };
const AREA_SOLICITANTE = { nome: "ANS, Área do Solicitante", url: "https://www.ans.gov.br/nip_solicitante/" };
const BUSCADOR_ROL = { nome: "Buscador do rol, no site da ANS", url: "https://www.ans.gov.br/ROL-web/" };

export const guia: GuiaSite = {
  slug: "plano-de-saude-negou-cobertura",
  ordem: 35,
  categoria: "consumo",
  app,
  pergunta: "O que fazer quando o plano de saúde não autoriza um procedimento",
  tituloSeo: "Plano de saúde negou: negativa por escrito, prazos e NIP",
  descricao: "A negativa do plano tem de vir por escrito, com o motivo. Resposta em até 5 ou 10 dias úteis, cirurgia eletiva em até 21 e como reclamar na ANS pela NIP.",
  resumo: "Quando o plano nega ou demora, as regras são da ANS e valem pra qualquer operadora: a negativa tem de vir por escrito, com o motivo, e há prazo máximo pra responder e pra atender. Se não resolver com o plano, a reclamação na ANS abre a NIP.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "estetoscopio",
  tema: "saude",
  linha: {
    titulo: "Os prazos do plano, a partir do dia do pedido",
    resumo: "A partir do dia do pedido",
    rotuloData: "Quando você fez o pedido ao plano?",
    nota: "Esses prazos são contados em dias úteis, então a gente não calcula a data. Nada sai do seu aparelho.",
    marcos: [
      { quando: "Na hora", titulo: "Urgência e emergência: resposta e atendimento imediatos", tipoPrazo: "regulamento", ancora: "urgencia" },
      { quando: "5 dias úteis", titulo: "Resposta do plano na maioria dos pedidos", tipoPrazo: "regulamento", ancora: "resposta" },
      { quando: "10 dias úteis", titulo: "Resposta do plano em cirurgia eletiva e alta complexidade", tipoPrazo: "regulamento", ancora: "resposta" },
      { quando: "21 dias úteis", titulo: "Cirurgia eletiva ou alta complexidade realizada", tipoPrazo: "regulamento", ancora: "prazos" },
    ],
  },
  secoes: [
    {
      id: "negou",
      curto: "O plano negou",
      resumo: "A negativa por escrito e a reanálise",
      titulo: "O plano negou: o que ele tem de te dar",
      intro: "Desde julho de 2025, essas regras estão na RN 623/2024 da ANS, que substituiu a RN 395/2016. Valem pra qualquer operadora e qualquer tipo de contrato.",
      passos: [
        { de: "Número de protocolo logo no começo do atendimento" },
        { de: "A negativa vem por escrito, com o motivo" },
        { de: "Pedir reanálise na Ouvidoria do plano", prazo: "até 7 dias úteis" },
        { de: "Pedir a gravação e os registros do atendimento", prazo: "até 72 horas" },
      ],
    },
    {
      id: "resposta",
      curto: "Prazo de resposta",
      resumo: "5, 7 ou 10 dias úteis, conforme o pedido",
      titulo: "Quanto tempo o plano tem pra responder",
      intro: "Este é o prazo pra dizer se autoriza ou nega. O prazo pra realizar o atendimento é outro, e vem na seção seguinte.",
      passos: [
        { de: "Até 5 dias úteis na maioria dos pedidos", prazo: "até 5 dias úteis" },
        { de: "Até 10 dias úteis em cirurgia eletiva e alta complexidade", prazo: "até 10 dias úteis" },
        { de: "\"Em análise\" não vale como resposta" },
        { de: "Mensalidade, reajuste e contrato: 7 dias úteis", prazo: "até 7 dias úteis" },
      ],
    },
    {
      id: "prazos",
      curto: "Prazos de atendimento",
      nome: "Está demorando",
      resumo: "Os prazos máximos de atendimento",
      titulo: "Prazos máximos pra ser atendido",
      intro: "Os prazos são em dias úteis, contados do pedido até o atendimento acontecer. Valem depois de cumprida a carência e dentro da cobertura do seu tipo de plano.",
      passos: [
        { de: "Consultas: 7 ou 14 dias úteis", prazo: "7, 10 ou 14 dias úteis" },
        { de: "Exames: 3 ou 10 dias úteis", prazo: "3 ou 10 dias úteis" },
        { de: "Cirurgia eletiva e alta complexidade: 21 dias úteis", prazo: "até 21 dias úteis" },
        { de: "O prazo vale pra rede, não pra um médico específico" },
        { de: "Não conseguiu marcar: protocolo e data" },
      ],
    },
    {
      id: "rede",
      curto: "Sem médico na rede",
      resumo: "Atendimento fora dela e reembolso",
      titulo: "O plano não tem a especialidade ou o médico disponível",
      passos: [
        { de: "Sem vaga na rede: atendimento fora da rede ou na cidade vizinha" },
        { de: "Não existe o serviço na cidade: vizinhas, região e transporte" },
        { de: "Pagou do bolso: reembolso integral em até 30 dias", prazo: "até 30 dias" },
      ],
    },
    {
      id: "rol",
      curto: "Fora do rol",
      nome: "Fora do rol da ANS",
      resumo: "O que dizem a lei e o STF",
      titulo: "O exame ou tratamento não está no rol da ANS",
      intro: "O rol é a lista de consultas, exames, cirurgias e tratamentos que os planos têm de cobrir, conforme o tipo de plano.",
      passos: [
        { de: "Conferir se o procedimento está no rol", onde: BUSCADOR_ROL },
        { de: "Fora do rol: o que diz a lei" },
        { de: "Fora do rol: o que o STF decidiu em 2025" },
      ],
    },
    {
      id: "urgencia",
      curto: "Urgência",
      nome: "É urgência",
      resumo: "Carência de 24 horas",
      titulo: "Urgência e emergência",
      passos: [
        { de: "O que a lei chama de urgência e de emergência" },
        { de: "Carência máxima de 24 horas", prazo: "24 horas" },
        { de: "Resposta imediata e telefone 24 horas" },
        { de: "Atendido fora da rede na urgência: reembolso", prazo: "até 30 dias" },
      ],
    },
    {
      id: "nip",
      curto: "Reclamar na ANS",
      resumo: "Como abrir e acompanhar a NIP",
      titulo: "Reclamar na ANS: a NIP",
      intro: "A reclamação registrada na ANS vira uma Notificação de Intermediação Preliminar, a NIP, que vai direto pra operadora. A NIP é assistencial quando o problema é de cobertura, e não assistencial nos outros casos.",
      passos: [
        { de: "Primeiro o plano, depois a ANS" },
        { de: "Onde registrar a reclamação", onde: CANAIS_ANS },
        { de: "O plano tem 5 dias úteis em problema de cobertura", prazo: "5 ou 10 dias úteis" },
        { de: "Responder à ANS em 10 dias se resolveu ou não", prazo: "10 dias" },
        { de: "Acompanhar a reclamação", onde: AREA_SOLICITANTE },
        { de: "Se não resolver na NIP" },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter em mãos",
    itens: [
      "Carteirinha do plano e o contrato",
      "Pedido médico do exame, cirurgia ou tratamento",
      "Número de protocolo e data de cada contato com o plano",
      "Negativa por escrito, com o motivo e a cláusula ou norma citada",
      "Declaração do médico, se for emergência",
      "Recibos e notas, se você pagou e vai pedir reembolso",
      "Login gov.br prata ou ouro, pra reclamar na ANS pela internet",
    ],
  },
  cuidados: [
    { titulo: "Prazo de resposta não é prazo de atendimento", texto: "O plano tem até 5 ou 10 dias úteis pra dizer se autoriza. O atendimento em si segue outra tabela, de 3 a 21 dias úteis conforme o caso." },
    { titulo: "O prazo vale pra rede inteira", texto: "Se você esperar por um médico ou hospital específico, o prazo máximo não vale pra agenda dele. Vale pra qualquer um da rede habilitado na sua cidade." },
    { titulo: "Plano antigo pode ter regra diferente", texto: "O rol vale pros planos de 1999 em diante e pros antigos adaptados à lei. Pros planos mais antigos, as regras de garantia de atendimento valem nos limites da cobertura contratada, salvo se o contrato disser outra coisa." },
    { titulo: "Protocolo, data e recibos", texto: "A ANS pede o número e a data do protocolo do contato com o plano. E o reembolso exige comprovante de que o serviço foi feito e pago." },
    { titulo: "A NIP não obriga o plano", texto: "A ANS pode multar a operadora, mas avisa que a multa não obriga a resolver o seu caso." },
  ],
  faq: [
    { p: "O que fazer quando o plano não cobre um exame?", r: "O plano tem de dar a negativa por escrito, com o motivo e a cláusula ou norma. Dá pra conferir no buscador da ANS se o exame está no rol, pedir reanálise na Ouvidoria do plano, com resposta em até 7 dias úteis, e reclamar na ANS pela NIP." },
    { p: "O que fazer quando o plano de saúde não autoriza cirurgia?", r: "Cirurgia eletiva tem resposta em até 10 dias úteis do pedido e tem de acontecer em até 21 dias úteis. Se for negada, a negativa vem por escrito, com o motivo. Na urgência e na emergência, a resposta é imediata." },
    { p: "O que fazer quando o plano demora para autorizar uma cirurgia?", r: "O plano tem até 10 dias úteis do pedido pra dizer se autoriza a cirurgia eletiva, e resposta como \"em análise\" não conta. A cirurgia tem de acontecer em até 21 dias úteis. Se isso não acontece, a reclamação na ANS dá à operadora até 5 dias úteis pra resolver, por ser problema de cobertura." },
    { p: "O que fazer quando o plano não tem a especialidade?", r: "Se não há médico da rede disponível no prazo, o plano tem de garantir o atendimento fora da rede na mesma cidade ou nas cidades vizinhas, e pagar. Se o serviço não existe na cidade, o atendimento é nas cidades vizinhas ou na região de saúde, em alguns casos com transporte. Se você pagou, o reembolso é integral em até 30 dias." },
    { p: "NIP ANS: como abrir?", r: "Pelo Disque ANS, 0800 701 9656, pelo Fale Conosco no site da ANS com login gov.br prata ou ouro, ou num núcleo da ANS com agendamento. O relato basta. Desde maio de 2026, a falta do protocolo do plano não impede o registro." },
    { p: "Reclamação na ANS: quanto tempo o plano tem pra responder?", r: "Até 5 dias úteis em problema de cobertura e até 10 dias úteis nos outros, contados do primeiro dia útil depois da notificação. Depois, você tem 10 dias pra dizer à ANS se resolveu." },
    { p: "Como acompanhar a reclamação na ANS?", r: "Na Área do Solicitante, no site da ANS, ou pelo Disque ANS durante a NIP. Depois que ela termina, só pelo Disque ANS ou nos núcleos da ANS." },
  ],
  ajuda: "Procure a ANS, pela NIP, quando o plano negar sem motivo por escrito, não responder no prazo ou não garantir o atendimento. O Procon da sua cidade também recebe reclamação de consumidor contra o plano. Procure a Defensoria Pública se não tem como pagar advogado, e um advogado se a negativa continua depois da reclamação na ANS. Este guia organiza as regras e aponta a norma. Ele não substitui quem vai cuidar do seu caso nem a sua equipe de saúde.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o pedido médico, a negativa por escrito, os protocolos e os recibos. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O texto consolidado da RN 566/2022 no sistema de legislação da ANS, que só abre com JavaScript. Os números de prazo vêm da página e da cartilha da ANS, porque a cópia da norma no Saúde Legis parece incompleta no art. 3º.",
    "As regras da junta médica (RN 424/2017), que mudam o prazo de informação quando o plano abre uma junta.",
    "As Resoluções Consu 8 e 13/1998, sobre a cobertura de urgência e emergência, inclusive durante a carência.",
    "A RN 465/2021 e as Diretrizes de Utilização, que trazem critérios de cobertura pra alguns itens do rol.",
    "O horário do Disque ANS: a página da ANS diz das 8h às 20h, e a cartilha de setembro de 2026 diz das 9h às 17h.",
    "Se alguma norma da ANS publicada depois de 21/10/2026 mudou os prazos deste guia.",
  ],
  relacionados: ["como-cancelar-plano-ou-assinatura", "juizado-especial-pequenas-causas", "direitos-da-gestante-e-pre-natal", "bebe-nasceu-registro-e-documentos"],
};
