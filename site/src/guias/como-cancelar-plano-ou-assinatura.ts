// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/cancelamentoServicos.ts
// (reconferido na fonte em 18/11/2026). Os inline seguem docs/pesquisa/guia-cancelamento-servicos.md:
// comprovante e menu do telefone são [li na fonte] no RGC; Anatel, Procon e protocolo são [terceiro].
// A regra é da Anatel e do CDC, igual pra qualquer operadora: nenhuma marca tem regra própria aqui.
import type { GuiaSite } from "../data/tipos";
import { guiaCancelamentoServicos as app } from "../../../app/src/data/guias/cancelamentoServicos";

const RGC = (art: string) => ({ nome: `Resolução Anatel 765/2023 (RGC), ${art}`, url: "https://informacoes.anatel.gov.br/legislacao/resolucoes/2023/1900-resolucao-765", consultadoEm: "2026-11-18", status: "lido" as const });
const TERCEIRO = { nome: "Orientação citada por terceiros", consultadoEm: "2026-10-05", status: "orientacao" as const };

export const guia: GuiaSite = {
  slug: "como-cancelar-plano-ou-assinatura",
  ordem: 8,
  categoria: "consumo",
  app,
  pergunta: "Como cancelar plano de celular, internet ou assinatura",
  tituloSeo: "Como cancelar plano ou assinatura: o que diz a lei",
  descricao: "Telefone e internet cancelam a qualquer hora: na hora com atendente ou em 2 dias úteis pelo app. Fidelidade de até 12 meses e 7 dias pra desistir.",
  resumo: "Pra telefone, internet e TV, a regra de cancelamento é da Anatel e vale pra qualquer operadora. Pra compra pela internet ou por telefone, o CDC dá 7 dias pra desistir. Aqui está cada regra, com a norma.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "tesoura",
  tema: "compras",
  pressa: [
    { ancora: "telecom", titulo: "Plano de celular ou internet", sub: "cancelar e a fidelidade" },
    { ancora: "arrependimento", titulo: "Contratei há poucos dias", sub: "os 7 dias pra desistir" },
    { ancora: "tv-e-streaming", titulo: "TV e streaming", sub: "o que já é lei" },
    { ancora: "reclamar", titulo: "Não deixaram cancelar", sub: "onde reclamar" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir do dia em que você contratou",
    rotuloData: "Quando você contratou?",
    nota: "O prazo de 7 dias conta da assinatura do contrato ou do recebimento do produto ou serviço, conforme o caso. Nada sai do seu aparelho.",
    marcos: [
      { quando: "7 dias", dias: 7, titulo: "Último dia pra desistir sem justificar", tipoPrazo: "legal", ancora: "arrependimento" },
      { quando: "quando quiser", titulo: "Pedir o cancelamento do plano", tipoPrazo: "regulamento", ancora: "telecom" },
      { quando: "até 12 meses", titulo: "Limite da fidelidade em telecom", tipoPrazo: "regulamento", ancora: "telecom" },
    ],
  },
  secoes: [
    {
      id: "arrependimento",
      curto: "7 dias",
      titulo: "Os 7 dias pra desistir",
      intro: "Vale pra contrato fechado fora da loja: pelo telefone, pelo site ou pelo app.",
      passos: [
        {
          de: "Direito de arrependimento, 7 dias",
          titulo: "Desistir em até 7 dias",
          prazo: "7 dias",
          texto: "Contratou por telefone, site ou app? Dá pra desistir em até 7 dias, sem dar motivo. O prazo conta da assinatura ou do recebimento, conforme o caso. O que você pagou volta na hora, com correção.",
        },
        {
          de: "Como exercer o arrependimento",
          titulo: "Como desistir",
          texto: "Você pode desistir pelo mesmo canal em que contratou. A empresa tem que mandar confirmação de que recebeu o pedido. E é ela, não você, quem avisa o banco ou o cartão pra cobrança não entrar na fatura, ou ser estornada.",
        },
      ],
    },
    {
      id: "telecom",
      curto: "Telefone e internet",
      titulo: "Plano de celular, telefone e internet",
      intro: "A regra é da Anatel e vale igual pra todas as operadoras.",
      passos: [
        {
          de: "Cancelar telecom a qualquer momento",
          titulo: "Dá pra cancelar a qualquer hora",
          texto: "Você pode pedir o cancelamento quando quiser, por qualquer canal de atendimento da operadora, mesmo com conta atrasada.",
        },
        {
          de: "Prazo pra efetivar o cancelamento",
          titulo: "Quando o cancelamento vale",
          prazo: "imediato ou 2 dias úteis",
          texto: "Pedido com atendente vale na hora: a operadora não pode cobrar por nada depois dele. Pedido sem atendente, pelo app ou pelo site, vale em até 2 dias úteis. Nesse intervalo você paga o que usar e pode desistir do pedido.",
        },
        {
          titulo: "Cancelar no primeiro menu do telefone",
          texto: "O primeiro menu do atendimento por telefone tem que oferecer o cancelamento automático, sem precisar falar com atendente.",
          tipoPrazo: "regulamento",
          fonte: RGC("art. 18, I"),
        },
        {
          titulo: "Pedir o comprovante",
          texto: "A operadora tem que dar comprovante do pedido de cancelamento, por carta ou pelo meio eletrônico que você escolher.",
          tipoPrazo: "regulamento",
          fonte: RGC("art. 85"),
        },
        {
          de: "Fidelidade em telecom, máximo 12 meses",
          titulo: "Fidelidade: até 12 meses, multa proporcional",
          texto: "A fidelidade dura no máximo 12 meses. A multa por sair antes é proporcional ao tempo que falta e nunca passa do valor do benefício que você recebeu. A fidelidade não pode ser renovada sem você concordar expressamente. A gente não calcula o valor da multa.",
        },
      ],
    },
    {
      id: "tv-e-streaming",
      curto: "TV e streaming",
      titulo: "TV por assinatura e streaming",
      passos: [
        {
          de: "Cancelar TV por assinatura por telefone ou internet",
          titulo: "TV por assinatura: cancelar por telefone ou internet",
          texto: "Pra TV por assinatura, uma lei federal garante cancelar por telefone ou pela internet. Pra streaming e outras assinaturas, essa regra ainda é só projeto de lei. Neles, vale o direito de arrependimento de 7 dias quando a contratação foi pelo site ou pelo app.",
        },
      ],
    },
    {
      id: "reclamar",
      curto: "Reclamar",
      titulo: "Se dificultarem o cancelamento",
      intro: "Guarde o número de protocolo de cada contato. É o que prova que você pediu.",
      passos: [
        {
          de: "Reclamação no consumidor.gov.br",
          titulo: "Reclamar no consumidor.gov.br",
          prazo: "10 dias",
          onde: { nome: "consumidor.gov.br", url: "https://www.consumidor.gov.br" },
          texto: "A reclamação vai direto pra empresa, que tem até 10 dias pra analisar e responder.",
        },
        {
          titulo: "Reclamar na Anatel",
          texto: "Pra problema com operadora de telefone, internet ou TV, a reclamação pode ir pra Anatel, pelo site, pelo telefone 1331 ou pelo app Anatel Consumidor.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Anatel Consumidor, telefone 1331" },
          fonte: TERCEIRO,
        },
        {
          titulo: "Procurar o Procon",
          texto: "O Procon do seu estado ou da sua cidade recebe reclamação formal e pode chamar a empresa pra uma audiência de conciliação.",
          tipoPrazo: "sem_prazo",
          fonte: TERCEIRO,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Número de protocolo de cada contato",
      "Comprovante do pedido de cancelamento",
      "Contrato original ou a tela da contratação",
      "Data em que você contratou ou recebeu o serviço",
      "Faturas cobradas depois do pedido, se houver",
    ],
  },
  cuidados: [
    { titulo: "Conta atrasada não impede cancelar", texto: "A regra da Anatel deixa cancelar mesmo com pagamento em atraso." },
    { titulo: "Cobrança depois do pedido com atendente", texto: "Pedido feito com atendente vale na hora. Serviço cobrado depois disso não pode entrar na conta." },
    { titulo: "Streaming já assistido", texto: "O CDC não traz exceção pros 7 dias quando o serviço digital já foi usado, mas há divergência e não há posição fechada da Justiça. Não tratamos isso como regra." },
    { titulo: "Lei de streaming ainda não existe", texto: "Um projeto de lei pra cancelar assinatura digital tão fácil quanto assinar foi aprovado na Câmara em 08/12/2026 e segue pro Senado. Outro continua na Câmara. Nenhum dos dois é lei ainda." },
  ],
  faq: [
    { p: "Como cancelar plano da Vivo, da Claro ou de outra operadora?", r: "A regra é da Anatel e vale igual pra todas: dá pra cancelar a qualquer hora, por qualquer canal, mesmo com conta atrasada. Com atendente vale na hora; pelo app ou site, em até 2 dias úteis. Peça o comprovante e anote o protocolo." },
    { p: "Como cancelar assinatura de streaming?", r: "Ainda não há lei federal específica pra isso; é projeto de lei. Se contratou pelo site ou pelo app, vale o [direito de arrependimento](/guias/compra-arrependimento-e-produto-com-defeito) de 7 dias, pelo mesmo canal da contratação." },
    { p: "Como funciona o direito de arrependimento de 7 dias?", r: "Vale pra contrato fechado fora da loja, por telefone, site ou app. Você desiste sem dar motivo em até 7 dias da assinatura ou do recebimento, e o valor pago volta na hora, com correção." },
    { p: "Tem multa pra cancelar plano com fidelidade?", r: "Pode ter. A multa é proporcional ao tempo que falta e não passa do valor do benefício que você recebeu. A fidelidade dura no máximo 12 meses." },
    { p: "Posso cancelar o plano com conta atrasada?", r: "Pode. A regra da Anatel permite cancelar mesmo sem estar em dia com os pagamentos." },
    { p: "Quem cancela a cobrança no cartão quando eu desisto?", r: "A empresa. Ela tem que avisar o banco ou a operadora do cartão na hora, pra cobrança não entrar na fatura ou ser estornada." },
    { p: "A empresa não deixa cancelar. Onde reclamo?", r: "No consumidor.gov.br a empresa tem até 10 dias pra responder. Pra telefone, internet e TV também há a Anatel, e o Procon aceita reclamação formal." },
    { p: "Qual a lei do consumidor sobre o cancelamento de serviços?", r: "O CDC dá 7 dias pra desistir de contrato fechado fora da loja, como por telefone, site ou app. Pros serviços regulados pelo governo federal que se enquadram nos critérios da agência reguladora, e pros serviços financeiros digitais sob o Banco Central, vale também o decreto do SAC, o Decreto 13.135/2026, publicado em 13/10/2026 e em vigor 20 dias depois. Ele manda aceitar o cancelamento por todos os canais em que dá pra contratar, com efeito imediato mesmo com conta atrasada, salvo necessidade técnica justificada, e mandar o comprovante por meio eletrônico." },
    { p: "Como cancelar plano de saúde?", r: "Pela regra da ANS, o titular de plano individual ou familiar pode pedir o cancelamento na operadora, presencialmente, por telefone ou pelo site, e ela tem que dar comprovante de que recebeu o pedido. O cancelamento vale na hora em que a operadora fica sabendo, e o comprovante do cancelamento efetivo tem que chegar em até 10 dias úteis. Se o contrato prever multa, ela pode ser cobrada quando o pedido vem antes de 12 meses contados da assinatura da proposta." },
    { p: "Como cancelar plano de saúde empresarial?", r: "No plano coletivo empresarial, o titular pede a exclusão à empresa, por qualquer meio, e ela tem até 30 dias pra avisar a operadora. Se a empresa não avisar nesse prazo, o titular pode pedir direto à operadora. A exclusão vale na hora em que a operadora fica sabendo." },
    { p: "Como cancelar plano de academia?", r: "A gente não achou lei federal própria pra academia: valem as regras gerais do CDC. Se a matrícula foi feita pelo site, pelo app ou por telefone, dá pra desistir em 7 dias sem dar motivo. O CDC anula cláusula que deixe só a empresa cancelar o contrato, sem o mesmo direito pro consumidor, e cláusula que coloque o consumidor em desvantagem exagerada." },
  ],
  ajuda: "Procure o Procon ou a Anatel se a empresa não cancelar ou continuar cobrando, e a Defensoria Pública ou um advogado se a cobrança indevida não for resolvida por esses canais. Este guia organiza as regras e aponta a norma. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, você guarda no celular, sem conta, o protocolo, o comprovante do pedido e o contrato. Os prazos aqui contam do pedido ou da contratação, então este guia fica pra consulta e o app não cria pendência sozinho.",
  naoVerificado: [
    ...(app.naoVerificado ?? []),
    "Os canais da Anatel (site, 1331, app) e do Procon: mantidos da pesquisa de 05/10/2026, não reconferidos.",
    "O que diz o art. 31, V do RGC, uma das hipóteses em que a multa de fidelidade não pode ser cobrada.",
    "O teor do Acórdão Anatel 389/2024 sobre renovação da fidelidade.",
  ],
  relacionados: ["compra-arrependimento-e-produto-com-defeito", "juizado-especial-pequenas-causas", "golpe-do-pix-o-que-fazer", "mudei-de-endereco", "lista-de-material-escolar-e-matricula"],
};
