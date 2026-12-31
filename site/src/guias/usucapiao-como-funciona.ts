// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/usucapiao.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-usucapiao.md (lidos na fonte oficial em 29/11/2026: Código Civil,
// Constituição, Lei 6.015/1973, Estatuto da Cidade e CPC no Planalto; Código Nacional de Normas do CNJ,
// Provimento 149/2023, arts. 398 a 423, no site do CNJ). O Provimento 65/2017 está revogado e não é citado como regra.
// O guia mostra a regra de cada tipo e não diz se alguém tem direito: isso é o cartório ou o juiz que decidem.
// Nenhum valor de emolumento é calculado aqui.
import type { GuiaSite } from "../data/tipos";
import { guiaUsucapiao as app } from "../../../app/src/data/guias/usucapiao";

const REGISTRO = { nome: "Cartório de registro de imóveis da região do imóvel" };
const NOTAS = { nome: "Tabelionato de notas do município do imóvel" };

export const guia: GuiaSite = {
  slug: "usucapiao-como-funciona",
  ordem: 50,
  categoria: "casa",
  app,
  pergunta: "Usucapião: como funciona, quais os prazos e requisitos",
  tituloSeo: "Usucapião: prazos de cada tipo, cartório e documentos",
  descricao: "15, 10, 5 ou 2 anos de posse, conforme o tipo. Como pedir no cartório ou na Justiça, os documentos e os prazos de cada etapa.",
  resumo: "Usucapião é o jeito de virar dono de um imóvel, ou de uma coisa como um carro, pela posse longa, contínua e sem oposição, como se fosse seu. A lei tem vários tipos, com prazos de 2 a 15 anos. O pedido pode ser feito no cartório de registro de imóveis, com advogado ou defensor público, ou na Justiça. O guia mostra a regra; quem decide cada caso é o cartório ou o juiz.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "casa",
  tema: "moradia",
  linha: {
    titulo: "No cartório: as etapas do pedido",
    resumo: "As etapas do pedido no cartório",
    nota: "Cada prazo de 15 dias conta da notificação ou da publicação do edital daquela etapa, e não de uma data só. Por isso não há data calculada. O tempo de posse de cada tipo está na seção dos tipos.",
    marcos: [
      { quando: "antes", titulo: "Ata notarial no tabelionato do município do imóvel", tipoPrazo: "sem_prazo", ancora: "cartorio" },
      { quando: "no pedido", titulo: "Pedido no registro de imóveis, com advogado ou defensor", tipoPrazo: "sem_prazo", ancora: "cartorio" },
      { quando: "15 dias", titulo: "Donos e vizinhos que não assinaram a planta respondem", tipoPrazo: "legal", ancora: "concordar" },
      { quando: "15 dias", titulo: "União, estado e município respondem", tipoPrazo: "legal", ancora: "concordar" },
      { quando: "15 dias", titulo: "Edital: qualquer interessado pode se opor", tipoPrazo: "legal", ancora: "concordar" },
      { quando: "no fim", titulo: "Sem oposição e com tudo em ordem: registro", tipoPrazo: "regulamento", ancora: "resultado" },
    ],
  },
  secoes: [
    {
      id: "tipos",
      curto: "Tipos e prazos",
      nome: "Quantos anos de posse",
      resumo: "De 2 a 15, conforme o tipo",
      titulo: "Os tipos de usucapião e o tempo de posse de cada um",
      intro: "Os tipos de usucapião de imóvel pedem posse sem interrupção e sem oposição, e a maioria fala em ter o imóvel como seu. O que muda é o tempo e as condições. O guia mostra a regra: quem diz se ela vale no seu caso é o cartório ou o juiz.",
      passos: [
        { de: "Extraordinária: 15 anos, ou 10 se mora ou produz no imóvel", prazo: "15 ou 10 anos" },
        { de: "Ordinária: 10 anos com justo título e boa-fé", prazo: "10 ou 5 anos" },
        { de: "Especial urbana: 5 anos, área de até 250 m², pra morar", prazo: "5 anos" },
        { de: "Especial rural: 5 anos, até 50 hectares, morando e produzindo", prazo: "5 anos" },
        { de: "Familiar: 2 anos, quando o ex abandonou o lar", prazo: "2 anos" },
        { de: "Coletiva: núcleo urbano informal há mais de 5 anos", prazo: "mais de 5 anos" },
        { de: "Dá pra somar o tempo de quem estava antes" },
        { de: "Imóvel público não se adquire por usucapião" },
      ],
    },
    {
      id: "movel",
      curto: "Carro e móveis",
      resumo: "3 anos com justo título e boa-fé, ou 5 sem",
      titulo: "Usucapião de carro e de outras coisas móveis",
      passos: [
        { de: "3 anos com justo título e boa-fé, ou 5 anos sem", prazo: "3 ou 5 anos" },
      ],
    },
    {
      id: "cartorio",
      curto: "No cartório",
      resumo: "Com advogado ou defensor público",
      titulo: "Usucapião no cartório (extrajudicial)",
      intro: "A Lei de Registros Públicos permite pedir a usucapião direto no cartório de registro de imóveis, sem processo na Justiça. As regras de como o cartório faz isso estão no Código Nacional de Normas do CNJ, de 2023, que substituiu o Provimento 65/2017.",
      passos: [
        { de: "O pedido vai pro registro de imóveis da região do imóvel", onde: REGISTRO },
        { de: "Com advogado ou defensor público" },
        { de: "Começa pela ata notarial no tabelionato", onde: NOTAS },
        { de: "Dá pra trocar a Justiça pelo cartório", prazo: "30 dias" },
        { de: "Custos: tabela do estado, e o cartório não exige ITBI" },
      ],
    },
    {
      id: "concordar",
      curto: "Quem concorda",
      nome: "Quem precisa concordar",
      resumo: "Prazos de 15 dias",
      titulo: "Quem precisa concordar e os prazos de 15 dias",
      intro: "No cartório, quem tem direito registrado sobre o imóvel ou sobre os vizinhos é chamado a dizer se concorda. Cada prazo conta da notificação ou do edital.",
      passos: [
        { de: "Donos e vizinhos: 15 dias, e o silêncio vale como sim", prazo: "15 dias" },
        { de: "Apartamento em condomínio: basta o síndico" },
        { de: "Ninguém achado: edital duas vezes", prazo: "15 dias cada" },
        { de: "Dono registrado que morreu: assinam os herdeiros" },
        { de: "Com contrato ou recibo, pode dispensar a notificação" },
        { de: "União, estado e município: 15 dias", prazo: "15 dias" },
        { de: "Edital pra qualquer interessado: 15 dias", prazo: "15 dias" },
      ],
    },
    {
      id: "resultado",
      curto: "Resultado",
      nome: "Oposição e recusa",
      resumo: "O acordo, o juiz e o registro",
      titulo: "Oposição, recusa e o registro",
      passos: [
        { de: "Alguém se opôs: tentativa de acordo, e sem acordo vai pro juiz" },
        { de: "Faltou prova da posse: justificação no próprio cartório" },
        { de: "O cartório recusou: 15 dias pra contestar, e a Justiça segue aberta", prazo: "15 dias" },
        { de: "Tudo em ordem: registro e matrícula", onde: REGISTRO },
        { de: "Gravame na matrícula continua" },
      ],
    },
    {
      id: "justica",
      curto: "Na Justiça",
      resumo: "A sentença vai pro registro",
      titulo: "Usucapião na Justiça",
      passos: [
        { de: "O juiz declara, e a sentença vai pro registro" },
        { de: "Vizinhos citados pessoalmente e edital" },
        { de: "Especial urbana: justiça gratuita e Ministério Público" },
        { de: "Pode ser alegada como defesa" },
      ],
    },
  ],
  checklist: {
    titulo: "O que juntar no pedido no cartório",
    resumo: "Ata notarial, planta e certidões",
    itens: [
      "Ata notarial feita no tabelionato de notas do município do imóvel",
      "Planta e memorial descritivo assinados por profissional habilitado, com ART ou RRT (dispensados em unidade de condomínio ou loteamento regular)",
      "Justo título ou documentos da posse, como contrato, recibos e comprovantes de IPTU e taxas",
      "Certidões negativas da Justiça Estadual e da Justiça Federal do local do imóvel, de até 30 dias, em nome de quem pede, do dono registrado, dos possuidores anteriores e dos cônjuges",
      "Procuração ao advogado, ou declaração passando a representação ao defensor público",
      "Certidão de que o imóvel é urbano ou rural, de até 30 dias",
      "Imóvel rural: georreferenciamento quando a lei exige, CAR, CCIR quitado e certificação do Incra",
    ],
  },
  cuidados: [
    { titulo: "Ata notarial não é escritura", texto: "O CNJ manda o tabelião escrever na ata que ela não confirma nem estabelece propriedade. Ela só instrui o pedido no registro de imóveis." },
    { titulo: "Declaração falsa é crime", texto: "O tabelião, na ata notarial, e o registrador, quando analisa contrato ou recibo no lugar da notificação, avisam que declaração falsa configura crime de falsidade." },
    { titulo: "Provimento 65 foi revogado", texto: "Textos antigos citam o Provimento 65/2017 do CNJ. Ele foi revogado: desde 2023 a regra está no Código Nacional de Normas (Provimento 149/2023), arts. 398 a 423." },
    { titulo: "O guia não diz se você tem direito", texto: "Posse como sua, sem oposição, e o tempo de cada tipo são avaliados caso a caso pelo cartório ou pelo juiz." },
  ],
  faq: [
    { p: "Usucapião: quantos anos?", r: "Depende do tipo. Extraordinária: 15 anos, ou 10 se mora ou produz no imóvel. Ordinária, com justo título e boa-fé: 10, ou 5 num caso especial. Especial urbana e rural: 5. Familiar: 2. Coisa móvel, como carro: 3 ou 5 anos." },
    { p: "Usucapião pode ser feito em cartório?", r: "Sim. A Lei de Registros Públicos, art. 216-A, permite o pedido direto no cartório de registro de imóveis da região do imóvel. Se alguém se opõe e não há acordo, o caso vai pro juiz." },
    { p: "Usucapião extrajudicial precisa de advogado?", r: "Sim. A lei diz que quem pede é representado por advogado, e o Código Nacional de Normas do CNJ aceita também o defensor público." },
    { p: "Usucapião paga ITBI?", r: "Pra registrar a usucapião, o cartório não exige o ITBI: a regra do CNJ diz que é aquisição originária. Lei municipal de cada cidade não foi lida pra este guia." },
    { p: "Usucapião: pode ter outro imóvel?", r: "Na especial urbana, na rural e na familiar, a lei exige não ser dono de outro imóvel, urbano ou rural. Os artigos da extraordinária e da ordinária no Código Civil não trazem essa condição." },
    { p: "Usucapião familiar: qual o prazo?", r: "2 anos de posse direta e só sua, morando no imóvel urbano de até 250 m² que você divide com o ex que abandonou o lar, sem ser dono de outro imóvel. Só uma vez." },
    { p: "Usucapião de bem público pode?", r: "Não. A Constituição e o Código Civil dizem que imóvel público não é adquirido por usucapião." },
  ],
  ajuda: "Pra pedir no cartório, é preciso advogado ou defensor público. Quem não pode pagar advogado pode procurar a Defensoria Pública. Dúvidas sobre documentos e custos, o cartório de registro de imóveis da região do imóvel informa. Este guia organiza as regras e aponta a norma; quem decide se a usucapião vale no seu caso é o cartório ou o juiz.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, os papéis que contam a história da posse, como contratos, recibos e comprovantes de IPTU. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se quem paga aluguel, quem mora de favor ou o herdeiro que ficou na casa tem posse como sua: é questão de cada caso, decidida pelo cartório ou pelo juiz. Não lemos decisão de tribunal pra este guia.",
    "Usucapião entre herdeiros e de imóvel de herança: lemos só o art. 9º, § 3º, do Estatuto da Cidade e o art. 409 do Código de Normas do CNJ.",
    "Quanto tempo leva o pedido no cartório ou na Justiça: não há prazo total na lei nem no CNJ, só os prazos de 15 dias de cada etapa.",
    "Rito da ação na Justiça depois do CPC de 2015 (o Estatuto da Cidade fala em rito sumário): não lemos o artigo do CPC sobre isso.",
    "Tabela de emolumentos de cada estado e se há lei estadual própria pra usucapião: não lidas.",
    "Se a prefeitura cobra ITBI fora do cartório: o CNJ só diz que o registrador não exige. Lei municipal não lida.",
    "Causas que suspendem ou interrompem o prazo: o Código Civil manda usar as da prescrição, que não lemos pra este guia.",
    "Usucapião de carro no Detran: lemos a regra do Código Civil, não o procedimento do Detran.",
  ],
  relacionados: ["aluguel-direitos-do-inquilino", "inventario-extrajudicial", "divorcio-extrajudicial", "financiamento-e-consorcio-de-imovel", "o-que-fazer-quando-alguem-morre", "acao-de-despejo-prazos"],
};
