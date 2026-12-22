// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/compraArrependimentoDefeito.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de
// docs/pesquisa/guia-compra-arrependimento-defeito.md (lidos na fonte oficial em 29/11/2026: Código de Defesa
// do Consumidor no Planalto e no texto atualizado da Câmara, Decreto 7.962/2013 e Lei 9.099/1995 no Planalto,
// cartilha da Senacon de novembro de 2026, página do Ministério da Justiça e página do consumidor.gov.br).
// Nenhum valor é calculado aqui. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaCompraArrependimentoDefeito as app } from "../../../app/src/data/guias/compraArrependimentoDefeito";

const LOJA = { nome: "Atendimento da loja ou do fabricante" };

export const guia: GuiaSite = {
  slug: "compra-arrependimento-e-produto-com-defeito",
  ordem: 47,
  categoria: "consumo",
  app,
  pergunta: "Direito de arrependimento e produto com defeito: os prazos do Código do Consumidor",
  tituloSeo: "Direito de arrependimento e produto com defeito: prazos",
  descricao: "7 dias pra desistir da compra pela internet. Defeito: 30 ou 90 dias pra reclamar e 30 pro conserto. Ponha a data em que recebeu e veja até quando vai.",
  resumo: "Na compra fora da loja, como pela internet ou por telefone, o Código de Defesa do Consumidor dá 7 dias pra desistir, sem dar motivo. Se o produto veio com defeito, o prazo pra reclamar é de 30 dias, no não durável, ou 90, no durável. O fornecedor tem até 30 dias pra consertar, e depois a escolha é sua.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "sacola",
  tema: "compras",
  pressa: [
    { ancora: "arrependimento", titulo: "Me arrependi", sub: "7 dias, compra fora da loja" },
    { ancora: "defeito", titulo: "Veio com defeito", sub: "30 ou 90 dias pra reclamar" },
    { ancora: "conserto", titulo: "Mandei consertar", sub: "até 30 dias, depois você escolhe" },
    { ancora: "reclamar", titulo: "Onde reclamar", sub: "loja, consumidor.gov.br, Procon" },
  ],
  linha: {
    titulo: "Contado do dia em que você recebeu o produto",
    rotuloData: "Quando você recebeu o produto?",
    nota: "Os 7 dias contam da assinatura ou do recebimento; na compra de produto pela internet, a Senacon diz que a referência é o recebimento. Os 30 e os 90 dias valem pro defeito aparente e contam da entrega. No defeito oculto, o prazo começa quando o defeito aparece, e estas datas não valem. Reclamar ao fornecedor, de forma comprovada, impede o prazo de acabar até a resposta negativa. Nada sai do seu aparelho.",
    marcos: [
      { quando: "7 dias", dias: 7, titulo: "Fim do prazo pra desistir da compra feita fora da loja", tipoPrazo: "legal", ancora: "arrependimento" },
      { quando: "30 dias", dias: 30, titulo: "Fim do prazo pra reclamar de defeito aparente em produto não durável", tipoPrazo: "legal", ancora: "defeito" },
      { quando: "90 dias", dias: 90, titulo: "Fim do prazo pra reclamar de defeito aparente em produto durável", tipoPrazo: "legal", ancora: "defeito" },
    ],
  },
  secoes: [
    {
      id: "arrependimento",
      curto: "7 dias",
      titulo: "Comprei fora da loja e me arrependi: 7 dias",
      intro: "O direito de arrependimento vale pra compra feita fora do estabelecimento comercial: pela internet, por telefone ou em casa.",
      passos: [
        { de: "7 dias pra desistir", prazo: "7 dias" },
        { de: "Sem dar motivo, mesmo sem defeito" },
        { de: "O dinheiro volta na hora, com correção", prazo: "de imediato" },
        { de: "Frete de ida devolvido, sem pagar o de volta" },
        { de: "Como desistir: pelo mesmo canal da compra", onde: LOJA },
        { de: "No cartão, quem avisa o banco é a loja" },
        { de: "Loja física: o CDC não dá os 7 dias" },
      ],
    },
    {
      id: "defeito",
      curto: "Defeito",
      titulo: "Veio com defeito: o prazo pra reclamar",
      intro: "O prazo do CDC é pra reclamar do defeito ao fornecedor. Ele muda se o produto é durável ou não, e se o defeito é aparente ou oculto.",
      passos: [
        { de: "30 dias: produto ou serviço não durável", prazo: "30 dias" },
        { de: "90 dias: produto ou serviço durável", prazo: "90 dias" },
        { de: "Defeito aparente: conta da entrega" },
        { de: "Defeito oculto: conta de quando aparece" },
        { de: "Reclamar com o fornecedor segura o prazo", onde: LOJA },
        { de: "Quem responde: quem fabrica e quem vende" },
      ],
    },
    {
      id: "conserto",
      curto: "Conserto",
      titulo: "Os 30 dias do conserto e o que você escolhe depois",
      passos: [
        { de: "O fornecedor tem até 30 dias pra consertar", onde: LOJA, prazo: "até 30 dias" },
        { de: "Não consertou: troca, dinheiro de volta ou desconto" },
        { de: "O prazo só muda por acordo: de 7 a 180 dias", prazo: "de 7 a 180 dias" },
        { de: "Produto essencial ou defeito grave: escolha na hora" },
        { de: "Não há o mesmo produto pra troca" },
        { de: "Defeito nos 7 dias da compra pela internet" },
        { de: "Serviço com defeito: refazer, devolver ou abater" },
      ],
    },
    {
      id: "garantia",
      curto: "Garantia",
      titulo: "Garantia da lei e garantia do fabricante",
      passos: [
        { de: "A garantia da lei não depende de papel" },
        { de: "A garantia do fabricante complementa a da lei" },
        { de: "O que o termo de garantia tem de dizer" },
      ],
    },
    {
      id: "reclamar",
      curto: "Onde reclamar",
      titulo: "Onde reclamar",
      intro: "A cartilha da Senacon diz que, se o problema não se resolveu com a loja, os canais de defesa do consumidor podem ajudar.",
      passos: [
        { de: "Na compra pela internet, a loja responde em até 5 dias", onde: LOJA, prazo: "até 5 dias" },
        { de: "consumidor.gov.br: a empresa responde em até 10 dias", onde: { nome: "consumidor.gov.br", url: "https://www.consumidor.gov.br" }, prazo: "até 10 dias" },
        { de: "Procon da sua cidade ou do estado", onde: { nome: "Procon da sua cidade ou do seu estado" } },
        { de: "Juizado Especial Cível: sem advogado até 20 salários mínimos", onde: { nome: "Juizado Especial Cível da sua cidade" } },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Nota fiscal ou comprovante da compra",
      "A data em que você recebeu o produto",
      "A confirmação da desistência mandada pela loja",
      "Protocolo, e-mail ou mensagem da reclamação, com a data (a lei fala em reclamação comprovada)",
      "Comprovante de entrega pro conserto, com a data e o problema descrito (orientação da Senacon)",
      "Termo de garantia e manual",
    ],
  },
  cuidados: [
    { titulo: "Loja física não tem os 7 dias", texto: "O direito de arrependimento é da compra fora do estabelecimento comercial. Na loja física, a troca sem defeito depende da política da loja." },
    { titulo: "Durável ou não durável", texto: "O CDC não define. A Senacon dá exemplos: eletrodomésticos, eletrônicos e móveis são duráveis; alimentos, não duráveis." },
    { titulo: "Reclamação comprovada", texto: "O que impede o prazo de acabar é a reclamação comprovadamente feita ao fornecedor, até a resposta negativa. A Senacon orienta registrar a reclamação e guardar o comprovante." },
    { titulo: "O site de reclamação não é sanção", texto: "O consumidor.gov.br diz que, se a reclamação não for resolvida ali, não há medida ou sanção direta contra a empresa. Procon e Juizado continuam à disposição." },
  ],
  faq: [
    { p: "Direito de arrependimento: quantos dias?", r: "7 dias, na compra feita fora do estabelecimento comercial, como pela internet ou por telefone, contados da assinatura ou do recebimento. Na compra de produto pela internet, a Senacon diz que conta do recebimento." },
    { p: "Direito de arrependimento vale em loja física?", r: "Não pelo CDC. A Senacon diz que o direito de arrependimento não vale pra compra em loja física. Algumas lojas têm política própria de troca, que não é obrigatória." },
    { p: "Produto com defeito: qual o prazo para reclamar?", r: "30 dias pra produto não durável e 90 pra durável, contados da entrega quando o defeito é aparente. No defeito oculto, o prazo começa quando ele aparece." },
    { p: "Produto com defeito: a loja tem quantos dias para resolver?", r: "Até 30 dias. Se não resolver, você escolhe entre a troca, o dinheiro de volta com correção ou o desconto no preço. O prazo só muda por acordo, entre 7 e 180 dias." },
    { p: "A loja é obrigada a trocar produto com defeito?", r: "Se o defeito não é resolvido em 30 dias, o CDC deixa você exigir a troca por outro igual em perfeitas condições, o dinheiro de volta ou o abatimento do preço. No produto essencial, a escolha pode ser na hora." },
    { p: "Direito de arrependimento: o frete volta?", r: "A Senacon diz que, na devolução da compra inteira, você recebe de volta o valor do produto e do frete de envio e não paga o frete de retorno." },
    { p: "Produto com defeito depois de 90 dias: ainda dá pra reclamar?", r: "Se o defeito estava oculto, o prazo começa quando ele aparece. A garantia do fabricante complementa a da lei. A gente não verificou como os dois prazos se somam." },
  ],
  ajuda: "Pela Senacon, os canais de defesa do consumidor entram quando a loja não resolve: o consumidor.gov.br, o Procon da sua cidade ou do estado e o Juizado Especial Cível. Se o valor é alto ou o caso é complicado, procure a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a nota fiscal, o termo de garantia e os protocolos de reclamação, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "De quando contam os 30 dias do conserto: o CDC não diz.",
    "Como a garantia do fabricante se soma ao prazo da lei.",
    "Exceções ao direito de arrependimento, como produto personalizado, perecível ou conteúdo digital, e as regras próprias de passagem aérea, academia, banco, empréstimo e imóvel.",
    "Compra em marketplace: se a plataforma responde junto com o vendedor.",
    "Prazo pra pedir indenização por dano causado pelo produto (CDC, art. 27): não lemos pra este guia.",
    "O que conta como produto essencial: o CDC não lista.",
    "Prazo de resposta de cada Procon.",
    "O teto do Juizado em reais: muda com o salário mínimo de cada ano.",
  ],
  relacionados: ["como-cancelar-plano-ou-assinatura", "juizado-especial-pequenas-causas", "golpe-do-pix-o-que-fazer", "nome-sujo-negativacao-e-prazo", "plano-de-saude-negou-cobertura", "lista-de-material-escolar-e-matricula", "reforma-tributaria-2027-o-que-muda"],
};
