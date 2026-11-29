// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de guarda, então todo passo é inline.
// Os fatos vêm de docs/pesquisa/guia-guarda-compartilhada.md (lidos na fonte oficial em 29/11/2026: Código Civil
// compilado, Leis 13.058/2014 e 14.713/2023, CPC, ECA e Lei 11.340/2006 no Planalto; Resoluções CNJ 35/2007 e
// 295/2019 no portal de atos do CNJ; página do Ligue 180 no gov.br; tudo conferido com a cópia local).
// Pensão não é tratada aqui: o guia aponta pro guia da pensão alimentícia. Nenhum valor é calculado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CC = (art: string) => P(`Código Civil, ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm");
const CPC = (art: string) => P(`CPC, ${art}`, "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm");
const L14713 = P("Código Civil, art. 1.584, § 2º, e CPC, art. 699-A, na redação da Lei 14.713/2023", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14713.htm");
const LMP = P("Lei 11.340/2006 (Lei Maria da Penha), art. 22, IV e V", "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm");
const ECA = (art: string) => P(`ECA (Lei 8.069/1990), ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/l8069.htm");
const CNJ35 = P("CPC, art. 733, e Resolução CNJ 35/2007, art. 34, § 2º (redação da Resolução 571/2024)", "https://atos.cnj.jus.br/atos/detalhar/179");
const CNJ295 = P("ECA, art. 83, e Resolução CNJ 295/2019, arts. 2º, III, e 3º", "https://atos.cnj.jus.br/atos/detalhar/3015");
const JUSTICA = { nome: "Justiça, com advogado ou Defensoria Pública" };

export const guia: GuiaSite = {
  slug: "guarda-compartilhada-como-funciona",
  ordem: 49,
  categoria: "familia",
  pergunta: "Guarda compartilhada: como funciona",
  tituloSeo: "Guarda compartilhada: como funciona, pensão e mudança",
  descricao: "É a regra quando não há acordo, salvo risco de violência doméstica. Tempo equilibrado, cidade-base, informação pros dois. Pensão e viagem à parte.",
  resumo: "Na guarda compartilhada, pai e mãe que não moram juntos dividem a responsabilidade pelos filhos e o tempo de convívio, de forma equilibrada. Quando os dois não chegam a um acordo e ambos estão aptos, a lei manda aplicar a guarda compartilhada, salvo se um não quiser a guarda ou houver risco de violência doméstica ou familiar. A pensão é outro assunto.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "casas",
  pressa: [
    { ancora: "regra", titulo: "Quando é a regra", sub: "sem acordo, salvo violência" },
    { ancora: "tempo", titulo: "Tempo e moradia", sub: "convívio equilibrado e cidade-base" },
    { ancora: "pensao", titulo: "E a pensão?", sub: "é decidida à parte" },
    { ancora: "mudanca", titulo: "Mudança e viagem", sub: "o que depende dos dois" },
  ],
  secoes: [
    {
      id: "o-que-e",
      curto: "O que é",
      titulo: "O que é guarda compartilhada",
      passos: [
        {
          titulo: "Responsabilidade dos dois",
          texto: "A lei diz que a guarda é unilateral ou compartilhada. Compartilhada é a responsabilização conjunta e o exercício de direitos e deveres do pai e da mãe que não vivem sob o mesmo teto, sobre os filhos comuns. Unilateral é a dada a um só dos pais, ou a alguém que o substitua.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.583, caput e § 1º"),
        },
        {
          titulo: "A separação não muda a relação com os filhos",
          texto: "Separação, divórcio e fim da união estável não mudam a relação entre pais e filhos, a não ser quanto a ter os filhos em sua companhia. O poder familiar é dos dois, seja qual for a situação do casal, e inclui dirigir a criação e a educação dos filhos.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.632 e 1.634, caput e I"),
        },
        {
          titulo: "Vale pra filho maior incapaz",
          texto: "As regras de guarda e de pensão dos filhos menores valem também pros filhos maiores incapazes.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.590"),
        },
      ],
    },
    {
      id: "regra",
      curto: "A regra",
      titulo: "Quando a guarda compartilhada é a regra",
      passos: [
        {
          titulo: "Sem acordo, a lei manda compartilhar",
          texto: "Se a mãe e o pai não chegam a um acordo sobre a guarda e os dois estão aptos a exercer o poder familiar, a guarda compartilhada é aplicada.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.584, § 2º (redação da Lei 14.713/2023)"),
        },
        {
          titulo: "Quando um dos dois não quer a guarda",
          texto: "Ela não é aplicada se um dos pais declarar ao juiz que não deseja a guarda da criança ou do adolescente.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.584, § 2º (redação da Lei 14.713/2023)"),
        },
        {
          titulo: "Quando há risco de violência doméstica",
          texto: "Desde 31 de outubro de 2023, ela também não é aplicada quando há elementos que mostrem a probabilidade de risco de violência doméstica ou familiar. Nas ações de guarda, antes da audiência de mediação e conciliação, o juiz pergunta às partes e ao Ministério Público se há esse risco e dá 5 dias pra apresentar provas ou indícios.",
          prazo: "5 dias",
          tipoPrazo: "legal",
          fonte: L14713,
        },
        {
          titulo: "Medida protetiva e visitas",
          texto: "Pela Lei Maria da Penha, constatada violência doméstica e familiar contra a mulher, o juiz pode, de imediato, restringir ou suspender as visitas do agressor aos dependentes menores, ouvida a equipe de atendimento multidisciplinar, e fixar alimentos provisórios.",
          tipoPrazo: "sem_prazo",
          fonte: LMP,
        },
        {
          titulo: "Motivos graves",
          texto: "Havendo motivos graves, o juiz pode, a bem dos filhos, regular a situação deles de um jeito diferente do previsto nesses artigos.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.586"),
        },
        {
          titulo: "Guarda com outra pessoa, e a visita dos avós",
          texto: "Se o juiz verificar que o filho não deve ficar com o pai nem com a mãe, dá a guarda a outra pessoa, considerando de preferência o parentesco e os laços de afinidade e de afeto. Os avós têm direito de visita, a critério do juiz.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.584, § 5º, e 1.589, parágrafo único"),
        },
      ],
    },
    {
      id: "tempo",
      curto: "Tempo e casa",
      titulo: "Tempo de convívio e cidade-base",
      passos: [
        {
          titulo: "Tempo dividido de forma equilibrada",
          texto: "Na guarda compartilhada, o tempo de convívio com os filhos é dividido de forma equilibrada com a mãe e com o pai, sempre de acordo com as condições de fato e os interesses dos filhos. A lei não diz que é metade pra cada um nem fixa dias da semana.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.583, § 2º (redação da Lei 13.058/2014)"),
        },
        {
          titulo: "O juiz pode ouvir uma equipe",
          texto: "Pra fixar as tarefas de cada um e os períodos de convivência, o juiz pode se basear em orientação técnica ou de equipe interdisciplinar, que busca a divisão equilibrada do tempo com o pai e com a mãe.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.584, § 3º (redação da Lei 13.058/2014)"),
        },
        {
          titulo: "A cidade-base de moradia",
          texto: "A cidade considerada base de moradia dos filhos é a que melhor atender aos interesses deles. Os artigos sobre guarda não usam as expressões guarda alternada nem lar de referência.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.583, § 3º (redação da Lei 13.058/2014)"),
        },
        {
          titulo: "Descumprir pode reduzir direitos",
          texto: "Mudar sem autorização, ou descumprir sem motivo, uma cláusula da guarda unilateral ou compartilhada pode reduzir as prerrogativas de quem fez isso.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.584, § 4º (redação da Lei 13.058/2014)"),
        },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      titulo: "Como a guarda é pedida e decidida",
      passos: [
        {
          titulo: "Por acordo ou decidida pelo juiz",
          texto: "A guarda pode ser pedida em acordo pelos dois, ou por qualquer um deles, numa ação própria, de divórcio, de separação, de fim de união estável ou em medida cautelar. Ou é decretada pelo juiz, pelas necessidades do filho ou pelo tempo de convívio com cada um.",
          tipoPrazo: "sem_prazo",
          onde: JUSTICA,
          fonte: CC("art. 1.584, I e II"),
        },
        {
          titulo: "Audiência de conciliação, com advogado",
          texto: "Nas ações de família, o CPC manda buscar a solução por acordo. O juiz marca uma audiência de mediação e conciliação, e as partes vão com advogado ou defensor público. Na audiência, o juiz explica o que é a guarda compartilhada, os direitos e deveres parecidos dos dois e as sanções por descumprir.",
          tipoPrazo: "sem_prazo",
          onde: JUSTICA,
          fonte: { ...CPC("arts. 694 e 695, § 4º"), nome: "CPC, arts. 694 e 695, § 4º, e Código Civil, art. 1.584, § 1º" },
        },
        {
          titulo: "Decisão provisória",
          texto: "Mesmo provisória, a decisão sobre guarda vem de preferência depois de ouvir os dois perante o juiz, salvo se a proteção dos filhos exigir uma decisão urgente sem ouvir a outra parte.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.585 (redação da Lei 13.058/2014)"),
        },
        {
          titulo: "No cartório, só com tudo já decidido na Justiça",
          texto: "O divórcio em cartório só acontece sem filho incapaz ou, desde 2024, com guarda, visitas e pensão do filho menor ou incapaz já resolvidas antes na Justiça. Os detalhes estão no guia do divórcio extrajudicial.",
          tipoPrazo: "regulamento",
          fonte: CNJ35,
        },
      ],
    },
    {
      id: "informacao",
      curto: "Escola e médico",
      titulo: "Escola, médico e informação sobre os filhos",
      passos: [
        {
          titulo: "Escola, hospital e outros estabelecimentos informam os dois",
          texto: "Qualquer estabelecimento, público ou privado, é obrigado a dar informações sobre os filhos a qualquer dos pais. A lei, de 2014, prevê multa de R$ 200 a R$ 500 por dia se o pedido não for atendido.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.584, § 6º (incluído pela Lei 13.058/2014)"),
        },
        {
          titulo: "Na guarda unilateral, quem não tem a guarda acompanha",
          texto: "Na guarda unilateral, quem não tem a guarda é obrigado a supervisionar os interesses dos filhos e pode sempre pedir informações e prestação de contas sobre saúde física e psicológica e educação. Também pode visitar e ter os filhos em sua companhia, como combinado ou fixado pelo juiz.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.583, § 5º, e 1.589"),
        },
      ],
    },
    {
      id: "mudanca",
      curto: "Mudança e viagem",
      titulo: "Mudança de cidade e viagem",
      passos: [
        {
          titulo: "Mudar de cidade: consentimento dos dois",
          texto: "Faz parte do poder familiar, que é dos dois, dar ou negar consentimento pro filho mudar a residência permanente pra outro município. A cidade-base de moradia é a que melhor atender aos interesses dos filhos.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.634, V, e 1.583, § 3º"),
        },
        {
          titulo: "Viagem ao exterior",
          texto: "Também é dos dois o consentimento pra viajar ao exterior. Pelo ECA, a autorização do juiz é dispensada quando a criança ou o adolescente viaja com os dois pais, ou com um deles e a autorização expressa do outro, em documento com firma reconhecida.",
          tipoPrazo: "sem_prazo",
          fonte: { ...ECA("art. 84"), nome: "ECA (Lei 8.069/1990), art. 84, e Código Civil, art. 1.634, IV" },
        },
        {
          titulo: "Viagem dentro do Brasil",
          texto: "O ECA exige autorização judicial pra criança ou adolescente menor de 16 anos que viaja pra fora da comarca onde mora desacompanhado dos pais ou responsáveis, com exceções. Pela resolução do CNJ, pra viajar sozinho ou com outro adulto, não precisa de juiz se qualquer dos pais autorizar por escritura pública ou documento com firma reconhecida. Se a autorização não disser o prazo, ela vale 2 anos.",
          prazo: "2 anos, se não disser",
          tipoPrazo: "regulamento",
          fonte: CNJ295,
        },
      ],
    },
    {
      id: "pensao",
      curto: "Pensão",
      titulo: "Guarda compartilhada e pensão",
      passos: [
        {
          titulo: "Pensão é outro assunto",
          texto: "Os artigos do Código Civil sobre guarda não dizem que a guarda compartilhada dispensa a pensão. A regra da pensão está em outro artigo: os pais separados contribuem pra manutenção dos filhos na proporção dos seus recursos. Como pedir e até quando estão no guia da pensão alimentícia.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.703"),
        },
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
    { titulo: "No cartório, só com a guarda já decidida", texto: "O divórcio em cartório com filho menor ou incapaz só sai se guarda, visitas e pensão já tiverem sido resolvidas antes na Justiça." },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a decisão da guarda, as certidões e as autorizações de viagem, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Dias com cada um, fins de semana, férias e feriados: a lei não fixa, e não lemos decisão de tribunal.",
    "Viagem dentro do Brasil com só um dos pais: o ECA e a resolução do CNJ não tratam desse caso com todas as letras.",
    "Viagem internacional pela Resolução CNJ 131/2011: não lemos; usamos o ECA e o Código Civil.",
    "Lei da alienação parental (Lei 12.318/2010): não lemos neste guia.",
    "Se há exceção à exigência de advogado em algum juizado.",
    "Guarda de animais de estimação: fora deste guia.",
  ],
  relacionados: ["pensao-alimenticia-como-pedir", "divorcio-extrajudicial", "uniao-estavel-como-fazer", "curatela-interdicao-como-pedir", "como-tirar-passaporte", "bebe-nasceu-registro-e-documentos"],
};
