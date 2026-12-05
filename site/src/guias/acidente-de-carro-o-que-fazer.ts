// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/sinistro.ts, que segue
// docs/pesquisa/hub-vida-adulta-guias-2.md, seção 1 (Lei 15.040/2024 lida no Planalto em 05/10/2026).
// Os 3 passos inline (reconsideração, exclusões, foro) são da mesma seção, do trecho marcado como lido.
// Regras de trânsito no local do acidente (CTB) e boletim de ocorrência não estão na pesquisa: ficaram em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaSinistro as app } from "../../../app/src/data/guias/sinistro";

const L15040 = (art: string) => ({ nome: `Lei 15.040/2024, ${art}`, consultadoEm: "2026-10-05", status: "lido" as const });

export const guia: GuiaSite = {
  slug: "acidente-de-carro-o-que-fazer",
  ordem: 11,
  categoria: "carro-e-transito",
  app,
  pergunta: "Acidente de carro: o que fazer e como acionar o seguro",
  tituloSeo: "Acidente de carro: o que fazer e como acionar o seguro",
  descricao: "Proteger as pessoas, avisar a seguradora logo, resposta em 30 dias, pagamento em mais 30 e 1 ano pra ir à Justiça se ela recusar. Com a lei.",
  resumo: "Depois de uma batida, poucos prazos estão na lei, e a maioria é da seguradora: 30 dias pra responder e 30 pra pagar. Aqui está a ordem dos passos, do local do acidente até uma possível recusa.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-10-05",
  desenho: "carro",
  tema: "acidente",
  pressa: [
    { ancora: "na-hora", titulo: "Acabou de acontecer", sub: "pessoas, local e fotos" },
    { ancora: "seguro", titulo: "Acionar o seguro", sub: "o aviso e os 30 + 30 dias" },
    { ancora: "recusa", titulo: "A seguradora recusou", sub: "documentos e o prazo de 1 ano" },
    { ancora: "documentos", titulo: "O que guardar", sub: "pra marcar e imprimir" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir do aviso completo à seguradora",
    rotuloData: "Quando o aviso ficou completo na seguradora?",
    nota: "Os 30 dias da resposta contam do aviso feito com todos os elementos. O pagamento conta do aceite e o prazo pra Justiça conta da recusa, por isso eles aparecem sem data calculada. Nada sai do seu aparelho.",
    marcos: [
      { quando: "logo", titulo: "Avisar a seguradora", tipoPrazo: "legal", ancora: "seguro" },
      { quando: "30 dias", dias: 30, titulo: "A seguradora diz se cobre", tipoPrazo: "legal", ancora: "seguro" },
      { quando: "30 dias do aceite", titulo: "A seguradora paga a indenização", tipoPrazo: "legal", ancora: "seguro" },
      { quando: "1 ano da recusa", titulo: "Limite pra ir à Justiça, se ela recusar", tipoPrazo: "legal", ancora: "recusa" },
    ],
  },
  secoes: [
    {
      id: "na-hora",
      curto: "Na hora",
      titulo: "No local do acidente",
      intro: "Este guia segue a lei do seguro. As regras do Código de Trânsito pra quem se envolve num acidente não estão aqui, porque não conferimos.",
      passos: [
        {
          de: "Proteger pessoas e reduzir o dano",
          titulo: "Primeiro, as pessoas",
          texto: "Antes de qualquer outro passo: proteger quem está envolvido e evitar que o dano aumente. A lei do seguro trata isso como dever de quem tem o seguro.",
        },
        {
          de: "Não mexer no local",
          titulo: "Preservar o local e as provas",
          texto: "A lei pede que você preserve o local e os vestígios até a seguradora orientar, salvo o que for preciso pra conter o dano.",
          documentos: ["Fotos do local e dos danos"],
        },
      ],
    },
    {
      id: "seguro",
      curto: "Seguro",
      titulo: "Acionar o seguro",
      intro: "No seguro, o acidente se chama sinistro. Avisar a seguradora é o seu passo. Depois do aviso, os prazos são dela.",
      passos: [
        {
          de: "Avisar a seguradora",
          titulo: "Avisar a seguradora logo",
          prazo: "prontamente",
          onde: { nome: "Sua seguradora" },
          texto: "A lei manda avisar prontamente, sem fixar um número de dias. Quem deixa de avisar de propósito perde a indenização. Quem deixa de avisar por descuido tem o valor reduzido. Guarde o protocolo do aviso.",
          documentos: ["Apólice e número do processo na SUSEP"],
        },
        {
          de: "Esperar a resposta sobre cobertura",
          titulo: "30 dias pra seguradora dizer se cobre",
          prazo: "30 dias",
          texto: "O prazo conta do aviso feito com todos os elementos. Se a seguradora não responder em 30 dias, perde o direito de recusar depois.",
        },
        {
          de: "Receber o pagamento",
          titulo: "Mais 30 dias pra pagar",
          prazo: "30 dias",
          texto: "Aceita a cobertura, a indenização é paga em até 30 dias. Se atrasar, a seguradora paga multa de 2% mais juros. A gente não calcula o valor.",
        },
      ],
    },
    {
      id: "recusa",
      curto: "Recusa",
      titulo: "Se a seguradora recusar",
      intro: "A lei exige que a recusa venha com os documentos que a justificam e dá a quem tem o seguro um prazo pra ir à Justiça.",
      passos: [
        {
          de: "Se a seguradora recusar",
          titulo: "A recusa vem com documentos e abre 1 ano",
          prazo: "1 ano",
          texto: "A recusa tem que vir com os documentos que a fundamentam. A partir do dia em que você fica sabendo da recusa expressa, há 1 ano pra reclamar na Justiça. Esse prazo conta da recusa, não do dia do acidente.",
        },
        {
          titulo: "Pedir reconsideração suspende o prazo, uma vez",
          texto: "Se você pedir à seguradora que reconsidere a recusa, a contagem desse 1 ano fica suspensa. Isso vale uma única vez.",
          tipoPrazo: "legal",
          fonte: L15040("art. 127"),
        },
        {
          titulo: "Exclusão de cobertura se lê de forma restrita",
          texto: "Quando a seguradora diz que o caso está fora da apólice, a lei manda interpretar as exclusões de forma restrita, e o ônus da prova é dela.",
          tipoPrazo: "sem_prazo",
          fonte: L15040("arts. 57 e 59"),
        },
        {
          titulo: "O foro é o do domicílio do segurado",
          texto: "Se o caso for à Justiça, a lei do seguro fixa o foro do domicílio do segurado, ou seja, da cidade onde mora quem tem o seguro.",
          tipoPrazo: "sem_prazo",
          fonte: L15040("art. 131"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Apólice e número do processo na SUSEP",
      "Protocolo do aviso de sinistro",
      "Fotos do local e dos danos",
      "Dados do outro condutor",
      "Boletim de Ocorrência, quando houver crime ou a seguradora pedir",
      "Orçamentos do conserto",
      "A recusa, se houver, com a data em que chegou e os documentos que vieram com ela",
      "Comprovante de pagamento da indenização",
    ],
  },
  cuidados: [
    { titulo: "O prazo de 1 ano conta da recusa", texto: "Não é do dia do acidente. É do dia em que você ficou sabendo da recusa expressa. Anote essa data." },
    { titulo: "Deixar de avisar pesa na indenização", texto: "Quem não avisa de propósito perde a indenização. Quem não avisa por descuido tem o valor reduzido. A lei não dá número de dias: fala em avisar prontamente." },
    { titulo: "Seguradora que não responde em 30 dias não recusa depois", texto: "Se ela não disser se cobre em 30 dias do aviso completo, perde o direito de recusar mais tarde." },
    { titulo: "Este guia não cobre as regras de trânsito", texto: "O que o Código de Trânsito exige no local do acidente, e se o boletim de ocorrência é obrigatório no seu caso, nós não conferimos. Confira com o órgão de trânsito ou com a polícia." },
  ],
  faq: [
    { p: "Sofri um acidente de carro, o que fazer?", r: "Primeiro, proteger as pessoas e evitar que o dano aumente. Depois, preservar o local e as provas e avisar a seguradora logo, guardando o protocolo. Com o aviso completo, ela tem 30 dias pra dizer se cobre." },
    { p: "Acidente de carro sem vítima: o que fazer?", r: "Pelo lado do seguro, os passos são os mesmos: conter o dano, preservar as provas e avisar a seguradora prontamente. O que o Código de Trânsito pede no local de um acidente sem vítima nós não conferimos." },
    { p: "Acidente de carro: tem que fazer BO?", r: "Pro seguro, o boletim de ocorrência entra quando há crime ou quando a seguradora pede. Se a lei obriga o BO em todo acidente de carro, nós não conferimos." },
    { p: "Pode fazer BO online?", r: "Não conferimos se o seu caso pode ser registrado pela internet. Veja o site da Polícia Civil do seu estado." },
    { p: "Sinistro do seguro do carro: como funciona?", r: "Você avisa a seguradora prontamente e guarda o protocolo. Com o aviso completo, ela tem 30 dias pra dizer se cobre. Aceita a cobertura, tem mais 30 dias pra pagar." },
    { p: "Quanto tempo a seguradora tem pra pagar?", r: "Até 30 dias depois de aceitar a cobertura. A resposta sobre a cobertura vem antes, em até 30 dias do aviso completo. Atraso no pagamento gera multa de 2% mais juros." },
    { p: "A seguradora negou o sinistro. E agora?", r: "A recusa tem que vir com os documentos que a fundamentam. Você tem 1 ano, contado do dia em que soube da recusa, pra ir à Justiça. Pedir reconsideração suspende esse prazo uma vez." },
    { p: "Acidente de carro: pra quem ligar?", r: "Com gente ferida, o SAMU atende de graça pelo 192, 24 horas por dia. Em rodovia federal, o Ministério dos Transportes orienta acionar a Polícia Rodoviária Federal pelo 191 e, em trecho concedido, também o atendimento ao usuário da concessionária, informando a BR, o quilômetro e o estado das vítimas." },
    { p: "Acidente de carro dentro de condomínio: vale o Código de Trânsito?", r: "Vale. O Código de Trânsito considera via terrestre também as vias internas dos condomínios formados por unidades autônomas, e as vias e áreas de estacionamento de estabelecimentos privados de uso coletivo." },
    { p: "O que o seguro paga quando bate o carro?", r: "Paga o que a apólice garante. Pela lei do seguro, a seguradora cobre o interesse do segurado contra os riscos predeterminados no contrato, e a indenização não pode passar do valor da garantia contratada. O dano causado a outras pessoas entra quando a apólice tem seguro de responsabilidade civil, que garante também a indenização de quem foi prejudicado." },
    { p: "Acidente de trânsito gera multa?", r: "Pode gerar. Num acidente com vítima, o condutor envolvido que deixa de prestar socorro quando pode, de preservar o local ou de se identificar ao policial comete infração gravíssima, com multa multiplicada por 5 e suspensão do direito de dirigir. Num acidente sem vítima, deixar de tirar o carro do local, quando isso é preciso pra segurança e a fluidez do trânsito, é infração média." },
  ],
  ajuda: "Pra reclamar de uma recusa ou de um atraso, existem o SAC e a ouvidoria da seguradora, o Procon, o consumidor.gov.br e a SUSEP, que fiscaliza os seguros. Procure a Defensoria Pública, se não tiver como pagar advogado, ou um advogado se houver gente ferida, briga sobre quem causou o acidente ou recusa da seguradora. Este guia organiza os passos e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, você guarda no celular, sem conta, a apólice, as fotos, o boletim de ocorrência e o protocolo do aviso. Os prazos do seguro contam do aviso, do aceite ou da recusa, então este guia fica pra consulta e o app não cria pendência sozinho.",
  naoVerificado: [
    "O que o Código de Trânsito manda fazer no local de um acidente, com ou sem vítima.",
    "Se é obrigatório fazer boletim de ocorrência em todo acidente de carro, e se dá pra registrar pela internet no seu estado.",
    "Se existe hoje seguro obrigatório de carro: o SPVAT foi criado e depois revogado por leis complementares em sequência (LC 207/2024 e LC 211/2024), e não confirmamos o efeito disso.",
    "Como quem foi atingido cobra do seguro do outro motorista, e de quando conta o prazo dele.",
    "Franquia, perda total e o que acontece com o carro batido: dependem da apólice e não lemos regra oficial.",
  ],
  relacionados: ["como-recorrer-de-multa", "cnh-vencida-o-que-fazer"],
};
