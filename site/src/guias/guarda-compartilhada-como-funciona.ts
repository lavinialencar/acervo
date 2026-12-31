// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/guardaCompartilhada.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas).
// Os fatos vêm de docs/pesquisa/guia-guarda-compartilhada.md (lidos na fonte oficial em 29/11/2026: Código Civil
// compilado, Leis 13.058/2014 e 14.713/2023, CPC, ECA e Lei 11.340/2006 no Planalto; Resoluções CNJ 35/2007 e
// 295/2019 no portal de atos do CNJ; página do Ligue 180 no gov.br; tudo conferido com a cópia local).
// Pensão não é tratada aqui: o guia aponta pro guia da pensão alimentícia. Nenhum valor é calculado.
import type { GuiaSite } from "../data/tipos";
import { guiaGuardaCompartilhada as app } from "../../../app/src/data/guias/guardaCompartilhada";

const JUSTICA = { nome: "Justiça, com advogado ou Defensoria Pública" };

export const guia: GuiaSite = {
  slug: "guarda-compartilhada-como-funciona",
  ordem: 49,
  categoria: "familia",
  app,
  pergunta: "Guarda compartilhada: como funciona",
  tituloSeo: "Guarda compartilhada: como funciona, pensão e mudança",
  descricao: "Quando pai e mãe não chegam a um acordo, a lei manda a guarda compartilhada, salvo risco de violência. Como fica o tempo, a cidade-base e a pensão.",
  resumo: "Na guarda compartilhada, pai e mãe que não moram juntos dividem a responsabilidade pelos filhos e o tempo de convívio, de forma equilibrada. Quando os dois não chegam a um acordo e ambos estão aptos, a lei manda aplicar a guarda compartilhada, salvo se um não quiser a guarda ou houver risco de violência doméstica ou familiar. A pensão é outro assunto.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "casas",
  tema: "filhos",
  secoes: [
    {
      id: "o-que-e",
      curto: "O que é",
      resumo: "A responsabilidade é dos dois",
      titulo: "O que é guarda compartilhada",
      passos: [
        { de: "Responsabilidade dos dois" },
        { de: "A separação não muda a relação com os filhos" },
        { de: "Vale pra filho maior incapaz" },
      ],
    },
    {
      id: "regra",
      curto: "A regra",
      nome: "Quando é a regra",
      resumo: "Sem acordo, salvo violência",
      titulo: "Quando a guarda compartilhada é a regra",
      passos: [
        { de: "Sem acordo, a lei manda compartilhar" },
        { de: "Quando um dos dois não quer a guarda" },
        { de: "Quando há risco de violência doméstica", prazo: "5 dias" },
        { de: "Medida protetiva e visitas" },
        { de: "Motivos graves" },
        { de: "Guarda com outra pessoa, e a visita dos avós" },
      ],
    },
    {
      id: "tempo",
      curto: "Tempo e casa",
      nome: "Tempo e moradia",
      resumo: "Convívio equilibrado e cidade-base",
      titulo: "Tempo de convívio e cidade-base",
      passos: [
        { de: "Tempo dividido de forma equilibrada" },
        { de: "O juiz pode ouvir uma equipe" },
        { de: "A cidade-base de moradia" },
        { de: "Descumprir pode reduzir direitos" },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      resumo: "Por acordo ou decidida pelo juiz",
      titulo: "Como a guarda é pedida e decidida",
      passos: [
        { de: "Por acordo ou decidida pelo juiz", onde: JUSTICA },
        { de: "Audiência de conciliação, com advogado", onde: JUSTICA },
        { de: "Decisão provisória" },
        { de: "No cartório, só com tudo já decidido na Justiça" },
      ],
    },
    {
      id: "informacao",
      curto: "Escola e médico",
      resumo: "A informação é devida aos dois",
      titulo: "Escola, médico e informação sobre os filhos",
      passos: [
        { de: "Escola, hospital e outros estabelecimentos informam os dois" },
        { de: "Na guarda unilateral, quem não tem a guarda acompanha" },
      ],
    },
    {
      id: "mudanca",
      curto: "Mudança e viagem",
      resumo: "O que depende dos dois",
      titulo: "Mudança de cidade e viagem",
      passos: [
        { de: "Mudar de cidade: consentimento dos dois" },
        { de: "Viagem ao exterior" },
        { de: "Viagem dentro do Brasil", prazo: "2 anos, se não disser" },
      ],
    },
    {
      id: "pensao",
      curto: "Pensão",
      nome: "E a pensão?",
      resumo: "É decidida à parte",
      titulo: "Guarda compartilhada e pensão",
      passos: [
        { de: "Pensão é outro assunto" },
      ],
    },
  ],
  checklist: {
    titulo: "O que conferir no acordo ou na decisão",
    itens: [
      "Qual é a guarda: unilateral ou compartilhada",
      "Como fica o tempo de convívio com cada um",
      "Qual é a cidade-base de moradia dos filhos",
      "As visitas, inclusive dos avós, se o juiz fixar",
      "A pensão, decidida à parte, com o valor da contribuição pra criar e educar os filhos",
      "Viagem ao exterior com um só dos pais: autorização do outro com firma reconhecida",
    ],
  },
  cuidados: [
    { titulo: "Equilibrado não quer dizer metade", texto: "A lei fala em tempo dividido de forma equilibrada, pelos interesses dos filhos. Ela não fixa 15 dias com cada um nem semana sim, semana não." },
    { titulo: "Risco de violência muda a regra", texto: "Desde a Lei 14.713/2023, o risco de violência doméstica ou familiar afasta a guarda compartilhada. O Ligue 180 orienta mulheres em situação de violência, de graça, 24 horas. Em emergência, o número é o 190." },
    { titulo: "Mudança sem acordo tem efeito", texto: "Descumprir sem motivo uma cláusula da guarda pode reduzir as prerrogativas de quem descumpriu. Mudar a residência do filho pra outro município depende do consentimento dos dois." },
    { titulo: "No cartório, só com a guarda já decidida", texto: "O [divórcio](/guias/divorcio-extrajudicial) em cartório com filho menor ou incapaz só sai se guarda, visitas e pensão já tiverem sido resolvidas antes na Justiça." },
  ],
  faq: [
    { p: "Guarda compartilhada: como funciona?", r: "Pai e mãe que não moram juntos dividem a responsabilidade e os direitos e deveres sobre os filhos, e o tempo de convívio é dividido de forma equilibrada, pelos interesses dos filhos." },
    { p: "Guarda compartilhada: o pai tem que pagar pensão?", r: "Os artigos sobre guarda não dizem que ela dispensa pensão. O Código Civil diz que os pais separados contribuem pra manutenção dos filhos na proporção dos seus recursos. A pensão é decidida à parte." },
    { p: "Guarda compartilhada: quantos dias fica com o pai?", r: "A lei não fixa dias. Ela manda dividir o tempo de forma equilibrada, e o juiz pode se basear em orientação de equipe técnica pra fixar os períodos de convivência." },
    { p: "Guarda compartilhada: a mãe pode mudar de cidade?", r: "Dar ou negar consentimento pro filho mudar a residência permanente pra outro município faz parte do poder familiar, que é dos dois. Mudar uma cláusula da guarda sem autorização pode reduzir as prerrogativas de quem mudou." },
    { p: "Guarda compartilhada e violência doméstica", r: "Desde 31/10/2023, a guarda compartilhada não é aplicada quando há elementos que mostrem probabilidade de risco de violência doméstica ou familiar. O juiz pergunta sobre esse risco antes da audiência de conciliação." },
    { p: "Guarda compartilhada a partir de que idade?", r: "Os artigos do Código Civil sobre guarda não falam em idade mínima." },
    { p: "Guarda compartilhada precisa de autorização para viajar?", r: "Pro exterior com um só dos pais, o ECA dispensa o juiz se o outro autorizar por escrito, com firma reconhecida. No Brasil, o menor de 16 anos que viaja pra fora da comarca sozinho ou com outro adulto pode ir com autorização de qualquer dos pais, em escritura ou documento com firma reconhecida, pela resolução do CNJ." },
  ],
  ajuda: "Pra pedir ou mudar a guarda na Justiça, as partes vão com advogado ou defensor público. Se não tem como pagar advogado, procure a Defensoria Pública do seu estado. Em situação de violência contra a mulher, o Ligue 180 orienta de graça, 24 horas, e em emergência o número é o 190. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a decisão da guarda, as certidões e as autorizações de viagem. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Dias com cada um, fins de semana, férias e feriados: a lei não fixa, e não lemos decisão de tribunal.",
    "Viagem dentro do Brasil com só um dos pais: o ECA e a resolução do CNJ não tratam desse caso com todas as letras.",
    "Viagem internacional pela Resolução CNJ 131/2011: não lemos; usamos o ECA e o Código Civil.",
    "Lei da alienação parental (Lei 12.318/2010): não lemos neste guia.",
    "Se há exceção à exigência de advogado em algum juizado.",
    "Guarda de animais de estimação: fora deste guia.",
  ],
  relacionados: ["pensao-alimenticia-como-pedir", "adocao-como-adotar", "divorcio-extrajudicial", "uniao-estavel-como-fazer", "curatela-interdicao-como-pedir", "como-tirar-passaporte", "bebe-nasceu-registro-e-documentos"],
};
