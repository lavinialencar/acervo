// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/segundaViaCertidao.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos seguem docs/pesquisa/guia-segunda-via-certidao.md (consulta de 29/11/2026). Passos "lido" vêm de
// itens [li na fonte]: Lei 6.015/1973 (arts. 17, 18, 19 e 30), Código Civil art. 1.512 e
// Provimento CNJ 149/2023 (arts. 113 a 118, 229 a 240, 515-I e 541). O único passo de orientação
// é o prazo de "certidão atualizada" fora dos procedimentos do CNJ, onde não achamos norma geral.
// Sem valor de emolumento: a tabela muda por estado.
import type { GuiaSite } from "../data/tipos";
import { guiaSegundaViaCertidao as app } from "../../../app/src/data/guias/segundaViaCertidao";

const CARTORIO = { nome: "Cartório de Registro Civil" };
const CENTRAL = { nome: "Registro Civil, central dos cartórios (pedido pela internet)", url: "https://registrocivil.org.br" };

export const guia: GuiaSite = {
  slug: "segunda-via-de-certidao",
  ordem: 20,
  categoria: "documentos-e-golpe",
  app,
  pergunta: "Segunda via de certidão de nascimento, casamento ou óbito: como pedir",
  tituloSeo: "Segunda via de certidão: nascimento, casamento e óbito",
  descricao: "Qualquer pessoa pede, em qualquer cartório ou pela internet, e sai em até 5 dias. É grátis pra quem declara pobreza. Nascimento, casamento e óbito.",
  resumo: "A segunda via sai no cartório onde está o registro, em qualquer outro cartório de registro civil ou pela internet. Aqui está quem pode pedir, quanto tempo leva, quando é de graça e o que quer dizer certidão atualizada.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "documento",
  tema: "documentos",
  pressa: [
    { ancora: "onde", titulo: "Onde pedir", sub: "cartório ou internet" },
    { ancora: "gratis", titulo: "É de graça?", sub: "quem não paga" },
    { ancora: "atualizada", titulo: "Certidão atualizada", sub: "o que são os 90 dias" },
    { ancora: "documentos", titulo: "Lista do que separar", sub: "pra marcar e imprimir" },
  ],
  secoes: [
    {
      id: "quem",
      curto: "Quem pede",
      titulo: "Quem pode pedir",
      intro: "Vale pra certidão de nascimento, de casamento e de óbito, todas do Cartório de Registro Civil.",
      passos: [
        { de: "Qualquer pessoa, sem dizer o motivo", onde: CARTORIO },
        { de: "Certidão de inteiro teor tem regra própria", onde: CARTORIO },
      ],
    },
    {
      id: "onde",
      curto: "Onde pedir",
      titulo: "Onde pedir e quanto tempo leva",
      passos: [
        { de: "No cartório onde está o registro", onde: CARTORIO, prazo: "até 5 dias" },
        { de: "Em qualquer outro cartório de registro civil", onde: CARTORIO },
        { de: "Pela internet, na central dos cartórios", onde: CENTRAL, prazo: "até 5 dias úteis" },
      ],
    },
    {
      id: "digital",
      curto: "Digital",
      titulo: "Certidão digital ou de papel",
      passos: [
        { de: "A digital vale o mesmo que a de papel" },
        { de: "Baixar a certidão digital em até 30 dias", onde: CENTRAL, prazo: "30 dias" },
        { de: "Precisa em papel? Qualquer cartório da central imprime", onde: CARTORIO },
      ],
    },
    {
      id: "gratis",
      curto: "De graça",
      titulo: "Quando a certidão é de graça",
      passos: [
        { de: "A primeira certidão de nascimento e de óbito é gratuita pra todos", onde: CARTORIO },
        { de: "Segunda via de graça pra quem declara pobreza", onde: CARTORIO },
        { de: "Casamento: grátis só pra quem declara pobreza", onde: CARTORIO },
      ],
    },
    {
      id: "atualizada",
      curto: "Atualizada",
      titulo: "Certidão atualizada",
      intro: "Alguns pedidos exigem certidão emitida há pouco tempo, a chamada certidão atualizada. Achamos esse prazo escrito só em procedimentos do próprio cartório.",
      passos: [
        { de: "Nos pedidos do registro civil: emitida há até 90 dias", onde: CARTORIO, prazo: "90 dias" },
        { de: "Fora disso, o prazo é de quem pede" },
      ],
    },
  ],
  checklist: {
    titulo: "O que separar e guardar",
    itens: [
      "Uma certidão antiga, se tiver: ela traz o livro do registro e ajuda a achar o registro",
      "Declaração de pobreza assinada, se for pedir de graça",
      "Requerimento escrito e assinado, se for certidão de inteiro teor",
      "Documento de identidade original, se a assinatura do requerimento for conferida com ele",
      "O arquivo da certidão digital, baixado dentro dos 30 dias",
    ],
  },
  cuidados: [
    { titulo: "A certidão digital não chega por e-mail comum", texto: "A norma do CNJ proíbe mandar a certidão eletrônica por e-mail comum. Ela fica disponível na central dos cartórios, pra baixar." },
    { titulo: "Confira o endereço da central", texto: "A central eletrônica dos cartórios é mantida pelo operador nacional do registro civil, e o site desse operador leva a registrocivil.org.br." },
    { titulo: "Pedir em outro cartório pode custar mais", texto: "Quando o pedido passa por um cartório diferente daquele que tem o registro, paga-se o valor dos cartórios envolvidos, salvo gratuidade." },
    { titulo: "A certidão gratuita não fala em pobreza", texto: "A certidão tirada de graça traz só a expressão \"isento de emolumentos\". A lei proíbe qualquer expressão que indique pobreza nela." },
  ],
  faq: [
    { p: "Como tirar segunda via da certidão de nascimento online?", r: "Pela central eletrônica dos cartórios de registro civil, a CRC. Pagos os valores, a certidão eletrônica fica pronta em até 5 dias úteis e fica 30 dias disponível pra baixar." },
    { p: "A segunda via da certidão de nascimento é gratuita?", r: "A primeira certidão de nascimento é gratuita pra todos. A segunda via é gratuita pra quem declara que é pobre, numa declaração da própria pessoa. Fora disso, paga-se o valor do cartório, que a gente não conferiu." },
    { p: "Pode tirar a segunda via em qualquer cartório?", r: "Pode. A lei permite pedir, em qualquer cartório de registro civil, a certidão eletrônica de um registro feito em outro. Paga-se o valor dos cartórios envolvidos, salvo gratuidade." },
    { p: "Quanto tempo demora a segunda via da certidão?", r: "No cartório, a lei dá até 5 dias. Pela central eletrônica, a certidão fica pronta em até 5 dias úteis depois do pagamento." },
    { p: "O que é certidão de casamento atualizada?", r: "Pra mudar sobrenome e registrar [união estável](/guias/uniao-estavel-como-fazer) no cartório, a norma do CNJ considera atualizada a certidão emitida há até 90 dias. Pra outros órgãos, não achamos regra geral: vale o prazo que o órgão pede." },
    { p: "Certidão digital vale como a de papel?", r: "Vale. A lei dá à certidão eletrônica e à impressa a mesma validade e fé pública. Se precisar em papel assinado, qualquer cartório ligado à central imprime, cobrando por isso." },
    { p: "Posso pedir a certidão de outra pessoa?", r: "Pode, sem dizer o motivo, na certidão comum. A de inteiro teor pede requerimento assinado com o motivo, e dado sensível de outra pessoa só sai com autorização do juiz." },
    { p: "A segunda via da certidão de casamento sai com o divórcio averbado?", r: "Sai, se o [divórcio](/guias/divorcio-extrajudicial) já foi averbado. A lei manda o cartório mencionar na certidão toda alteração feita depois do registro, mesmo que o pedido não fale nisso, com a anotação de que ela \"envolve elementos de averbação\"." },
    { p: "Quem pode pedir a segunda via da certidão de óbito?", r: "Qualquer pessoa, sem dizer o motivo. Pela norma do CNJ, a [certidão de óbito](/guias/o-que-fazer-quando-alguem-morre) não depende de requerimento nem de autorização do juiz em nenhuma das suas formas, nem na de inteiro teor." },
    { p: "Como tirar a segunda via da certidão de divórcio?", r: "O divórcio é averbado no registro do casamento, e é a certidão de casamento que passa a mostrá-lo: a segunda via é pedida no registro civil, como as outras. No divórcio feito em cartório, o tabelionato onde está a escritura também dá certidão ou traslado dela, com a mesma força de prova." },
  ],
  ajuda: "Pra valor, prazo e dúvida sobre o registro, procure o próprio Cartório de Registro Civil. Se o registro tiver erro, se o cartório negar a gratuidade ou se a certidão de outra pessoa depender de juiz, procure a Defensoria Pública ou um advogado. Este guia organiza os passos e aponta a norma. Ele não substitui o atendimento do cartório.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o arquivo da certidão e os outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O que o portal registrocivil.org.br cobra e como funciona por dentro: a página só abre com JavaScript e reCAPTCHA, e não foi lida.",
    "Valor da certidão e das taxas da central em cada estado.",
    "Se os 5 dias da Lei 6.015 são úteis ou corridos.",
    "Prazo de entrega da certidão em papel pelo correio.",
    "Como fazer a declaração de pobreza pela central: a instrução do operador nacional não foi lida.",
    "Certidão de registro feito no exterior, em consulado.",
  ],
  relacionados: ["perdi-meus-documentos", "bebe-nasceu-registro-e-documentos", "divorcio-extrajudicial", "casamento-civil-documentos"],
};
