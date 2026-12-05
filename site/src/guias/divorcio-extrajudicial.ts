// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/divorcioExtrajudicial.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos seguem docs/pesquisa/guia-divorcio-extrajudicial.md (consulta de 29/11/2026), só itens marcados
// [li na fonte]: CPC arts. 731 e 733, EC 66/2010, Código Civil arts. 1.571 e 1.581, Lei 6.015 art. 57,
// Resolução CNJ 35/2007 com a redação da 571/2024, Provimento CNJ 149/2023 e a página do e-Notariado.
// Sem valor de emolumento: a tabela muda por estado.
import type { GuiaSite } from "../data/tipos";
import { guiaDivorcioExtrajudicial as app } from "../../../app/src/data/guias/divorcioExtrajudicial";

const TABELIONATO = { nome: "Tabelionato de notas, à escolha do casal" };
const E_NOTARIADO = { nome: "e-Notariado (divórcio online)", url: "https://www.notariado.org.br/e-notariado/" };

export const guia: GuiaSite = {
  slug: "divorcio-extrajudicial",
  ordem: 19,
  categoria: "familia",
  app,
  pergunta: "Divórcio extrajudicial: como fazer o divórcio em cartório",
  tituloSeo: "Divórcio extrajudicial: requisitos, documentos e online",
  descricao: "Divórcio em cartório sem tempo mínimo de casamento, com acordo e advogado, filho menor só com guarda e pensão resolvidas na Justiça, e online. Com a norma.",
  resumo: "Quando o casal está de acordo, o divórcio pode ser feito em cartório, sem juiz e sem tempo mínimo de casamento. Aqui estão as condições, o que levar, como ficam os bens e o nome, e como fazer pela internet.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
  tema: "casamento",
  pressa: [
    { ancora: "quem-pode", titulo: "Dá pra fazer em cartório?", sub: "acordo, gravidez e advogado" },
    { ancora: "filhos", titulo: "Tenho filho menor", sub: "o que mudou em 2024" },
    { ancora: "online", titulo: "Divórcio online", sub: "pelo e-Notariado" },
    { ancora: "documentos", titulo: "Lista de documentos", sub: "pra marcar e imprimir" },
  ],
  secoes: [
    {
      id: "quem-pode",
      curto: "Quem pode",
      titulo: "Quem pode se divorciar em cartório",
      intro: "Divórcio extrajudicial é o feito por escritura pública num tabelionato de notas, sem processo na Justiça. A lei só permite quando as condições abaixo estão presentes.",
      passos: [
        { de: "Não existe tempo mínimo de casamento" },
        { de: "Os dois precisam estar de acordo" },
        { de: "Com gravidez, não dá em cartório" },
        { de: "Advogado ou defensor público é obrigatório" },
      ],
    },
    {
      id: "filhos",
      curto: "Filhos",
      titulo: "Filhos menores ou incapazes",
      intro: "O CPC fala em não haver filhos incapazes. Desde agosto de 2024, a resolução do CNJ que organiza o divórcio em cartório abriu uma possibilidade, com uma condição.",
      passos: [
        { de: "Declarar os filhos no cartório" },
        { de: "Com filho menor: guarda, convivência e pensão resolvidas antes, na Justiça" },
      ],
    },
    {
      id: "passo-a-passo",
      curto: "Passo a passo",
      titulo: "Passo a passo",
      passos: [
        { de: "Reunir os documentos" },
        { de: "Escolher o tabelionato de notas", onde: TABELIONATO },
        { de: "Ir pessoalmente ou mandar um procurador", prazo: "procuração vale 30 dias" },
        { de: "Assinar a escritura", onde: TABELIONATO },
        { de: "Averbar o divórcio no cartório do casamento", onde: { nome: "Cartório de Registro Civil onde o casamento foi registrado" } },
      ],
    },
    {
      id: "bens-e-nome",
      curto: "Bens e nome",
      titulo: "Bens, pensão e nome",
      passos: [
        { de: "Dá pra se divorciar sem dividir os bens agora" },
        { de: "Partilha na escritura: o que é de cada um" },
        { de: "A pensão combinada pode ser mudada depois" },
        { de: "Manter ou não o sobrenome de casado" },
        { de: "Tirar o sobrenome do ex depois, sem juiz", onde: { nome: "Cartório de Registro Civil" } },
      ],
    },
    {
      id: "online",
      curto: "Online",
      titulo: "Divórcio online",
      intro: "A escritura também pode ser feita pela internet, com o mesmo valor da presencial.",
      passos: [
        { de: "Pela plataforma e-Notariado, com videoconferência", onde: E_NOTARIADO },
        { de: "O certificado digital do e-Notariado é gratuito", onde: E_NOTARIADO },
      ],
    },
  ],
  checklist: {
    titulo: "O que o cartório vai pedir",
    itens: [
      "Certidão de casamento",
      "Documento de identidade oficial e CPF dos dois",
      "Pacto antenupcial, se houver",
      "Certidão de nascimento ou documento de identidade dos filhos, se houver",
      "Decisão da Justiça sobre guarda, visitas e pensão dos filhos menores ou incapazes, se houver",
      "Certidão dos imóveis, se houver",
      "Documentos que provem de quem são os outros bens, como carro, contas e investimentos",
      "Comprovante do imposto, se a partilha for desigual ou um bem de um passar pro outro",
      "Procuração feita em cartório, com validade de 30 dias, se alguém for representado",
    ],
  },
  cuidados: [
    { titulo: "Filho menor não impede, mas não dispensa a Justiça", texto: "Desde 2024 dá pra fazer em cartório com filho menor, desde que guarda, visitas e pensão já tenham sido decididas pelo juiz. Sem isso, o tabelião não faz a escritura." },
    { titulo: "A escritura de divórcio não é sigilosa", texto: "A resolução do CNJ diz que não há sigilo na escritura de divórcio. Se for preciso mostrar só uma parte, o casal pode pedir ao tabelião uma certidão por quesitos, só com os bens e obrigações que quiser mostrar." },
    { titulo: "O tabelião pode recusar", texto: "Se houver sinal de que um dos dois sai prejudicado, ou dúvida sobre a vontade de algum deles, o tabelião pode se negar a fazer a escritura, explicando por escrito." },
    { titulo: "Sem averbação, o registro não muda", texto: "Assinar a escritura não basta pro registro do casamento: o traslado precisa ser levado ao Cartório de Registro Civil onde o casamento foi registrado." },
    { titulo: "União estável segue as mesmas regras", texto: "O fim de uma [união estável](/guias/uniao-estavel-como-fazer) de comum acordo também pode ser feito por escritura, com as mesmas regras do divórcio, no que couber." },
  ],
  faq: [
    { p: "Divórcio extrajudicial com filho menor pode?", r: "Pode, desde 2024, se guarda, visitas e pensão do filho menor ou incapaz já tiverem sido resolvidas antes na Justiça. Isso é comprovado e fica escrito na escritura." },
    { p: "Divórcio extrajudicial precisa de advogado?", r: "Precisa. A lei exige advogado ou defensor público. O cartório não pode indicar advogado e, se o casal não tem como pagar, deve indicar a Defensoria Pública ou a OAB." },
    { p: "Qual o valor do divórcio extrajudicial?", r: "O valor do cartório muda de estado pra estado, e a gente não conferiu as tabelas. A resolução do CNJ proíbe fixar esse valor como percentual do negócio feito na escritura. Quem declara que não pode pagar fica isento dos emolumentos da escritura, mesmo com advogado." },
    { p: "Dá pra fazer divórcio extrajudicial online?", r: "Dá, pela plataforma e-Notariado, com videoconferência gravada com o tabelião e assinatura digital. O certificado digital do e-Notariado é emitido de graça." },
    { p: "Como funciona o divórcio extrajudicial com partilha de bens?", r: "A escritura separa o que é de cada um e o que é do casal. Se alguém fica com mais do que a sua metade, o imposto sobre a parte transferida é pago antes. A partilha também pode ficar pra depois do divórcio." },
    { p: "Precisa estar casado há quanto tempo pra se divorciar?", r: "Nenhum tempo. Desde a Emenda Constitucional 66, de 2010, não se exige tempo de casamento nem separação anterior." },
    { p: "Depois do divórcio volto a usar o nome de solteira?", r: "Só se quiser. A lei permite manter o nome de casado. E dá pra tirar o sobrenome do ex depois, direto no Cartório de Registro Civil, sem juiz." },
    { p: "Divórcio extrajudicial sai na hora?", r: "Não achamos prazo na lei nem na resolução do CNJ pro tabelião fazer a escritura. Assinada, ela não depende de homologação do juiz e já serve pra averbar o divórcio no cartório onde o casamento foi registrado." },
    { p: "O que acontece se não averbar o divórcio?", r: "A escritura vale sem juiz, mas quem leva o divórcio ao registro do casamento é a averbação, feita no cartório onde o casamento foi registrado. Sem ela, o registro não muda, e a certidão de casamento não traz o divórcio. Não achamos prazo pra averbar na resolução do CNJ." },
    { p: "Divórcio extrajudicial com filhos maiores pode?", r: "Pode. O CPC permite a escritura quando não há gravidez nem filho incapaz, e a condição extra do CNJ vale pra filho menor ou incapaz. Com filho maior e capaz, o casal declara no cartório o nome e a data de nascimento dele." },
  ],
  ajuda: "Advogado ou defensor público é obrigatório no divórcio em cartório, e é quem cuida do caso. Se não tiver como pagar, procure a Defensoria Pública: o próprio tabelião deve indicar a Defensoria ou, onde não houver, a OAB. Sem acordo entre os dois, com gravidez ou com filho menor sem guarda e pensão decididas, o caminho é a Justiça, e aí também é com advogado ou defensor. Este guia organiza os passos e aponta a norma. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a escritura, a certidão de casamento e os outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Valor do cartório e da averbação em cada estado, e honorários de advogado.",
    "Se um advogado só pode atender o casal: o CPC atual não diz.",
    "Qual tabelionato pode fazer o divórcio online: a norma do CNJ fala em circunscrição territorial, mas não achamos a regra própria do divórcio.",
    "Se a gratuidade da escritura vale também pra averbação no registro civil.",
    "Prazo pra averbar o divórcio no registro civil.",
    "Se o tabelionato pode pedir certidão de casamento atualizada: a resolução fala só em certidão de casamento.",
    "Como fazer em cartório a partilha deixada pra depois do divórcio.",
    "Qual imposto incide na partilha desigual e com que alíquota.",
    "O site da plataforma e-notariado.org.br recusou a leitura automática; lemos a página do Colégio Notarial que o apresenta.",
  ],
  relacionados: ["segunda-via-de-certidao", "uniao-estavel-como-fazer", "casamento-civil-documentos", "inventario-extrajudicial"],
};
