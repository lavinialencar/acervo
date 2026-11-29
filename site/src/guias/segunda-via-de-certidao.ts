// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Este guia ainda não existe no app: todos os passos são inline e
// seguem docs/pesquisa/guia-segunda-via-certidao.md (consulta de 29/11/2026). Passos "lido" vêm de
// itens [li na fonte]: Lei 6.015/1973 (arts. 17, 18, 19 e 30), Código Civil art. 1.512 e
// Provimento CNJ 149/2023 (arts. 113 a 118, 229 a 240, 515-I e 541). O único passo de orientação
// é o prazo de "certidão atualizada" fora dos procedimentos do CNJ, onde não achamos norma geral.
// Sem valor de emolumento: a tabela muda por estado.
import type { GuiaSite } from "../data/tipos";

const LIDO = { consultadoEm: "2026-11-29", status: "lido" as const };
const L6015 = (art: string) => ({ nome: `Lei 6.015/1973, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm", ...LIDO });
const PROV149 = (art: string) => ({ nome: `Provimento CNJ 149/2023, ${art}`, url: "https://atos.cnj.jus.br/atos/detalhar/5243", ...LIDO });
const CARTORIO = { nome: "Cartório de Registro Civil" };
const CENTRAL = { nome: "Registro Civil, central dos cartórios (pedido pela internet)", url: "https://registrocivil.org.br" };

export const guia: GuiaSite = {
  slug: "segunda-via-de-certidao",
  ordem: 20,
  categoria: "documentos-e-golpe",
  pergunta: "Segunda via de certidão de nascimento, casamento ou óbito: como pedir",
  tituloSeo: "Segunda via de certidão: nascimento, casamento e óbito",
  descricao: "Qualquer pessoa pede, em qualquer cartório ou pela internet. Até 5 dias no cartório, a digital fica 30 dias pra baixar e é grátis pra quem declara pobreza.",
  resumo: "A segunda via sai no cartório onde está o registro, em qualquer outro cartório de registro civil ou pela internet. Aqui está quem pode pedir, quanto tempo leva, quando é de graça e o que quer dizer certidão atualizada.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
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
        {
          titulo: "Qualquer pessoa, sem dizer o motivo",
          texto: "Qualquer pessoa pode pedir a certidão de um registro sem explicar o motivo. A certidão comum, a de breve relato, sai sem pedido escrito e sem identificar quem pede. E não depende de juiz, salvo em poucos casos que a própria lei ressalva.",
          tipoPrazo: "sem_prazo",
          onde: CARTORIO,
          fonte: { ...L6015("arts. 17 e 18"), nome: "Lei 6.015/1973, arts. 17 e 18, e Provimento CNJ 149/2023, art. 113" },
        },
        {
          titulo: "Certidão de inteiro teor tem regra própria",
          texto: "A de inteiro teor copia o registro inteiro e pede requerimento escrito e assinado, com firma reconhecida, assinatura digital, gov.br ou assinatura conferida com o documento. O pedido diz o motivo e o parentesco com a pessoa registrada. Se quem pede é outra pessoa e a certidão tem dado sensível, só com autorização do juiz; depois da morte da pessoa, os parentes em linha reta recebem sem juiz. A certidão de óbito não precisa de requerimento em nenhuma modalidade.",
          tipoPrazo: "sem_prazo",
          onde: CARTORIO,
          fonte: PROV149("arts. 114, 117 e 118"),
        },
      ],
    },
    {
      id: "onde",
      curto: "Onde pedir",
      titulo: "Onde pedir e quanto tempo leva",
      passos: [
        {
          titulo: "No cartório onde está o registro",
          texto: "O cartório tem até 5 dias pra entregar a certidão. Ele também tem que atender pedido feito por correio, telefone ou internet, pagos os valores e a remessa.",
          prazo: "até 5 dias",
          tipoPrazo: "legal",
          onde: CARTORIO,
          fonte: { ...L6015("art. 19"), nome: "Lei 6.015/1973, art. 19, e Provimento CNJ 149/2023, art. 240" },
        },
        {
          titulo: "Em qualquer outro cartório de registro civil",
          texto: "Dá pra pedir, em qualquer cartório de registro civil, a certidão eletrônica de um registro feito em outro. Nesse caso, paga-se o valor de todos os cartórios envolvidos, a não ser que o pedido seja gratuito.",
          tipoPrazo: "sem_prazo",
          onde: CARTORIO,
          fonte: { ...L6015("art. 19, § 6º"), nome: "Lei 6.015/1973, art. 19, § 6º, e Provimento CNJ 149/2023, art. 239, § 3º" },
        },
        {
          titulo: "Pela internet, na central dos cartórios",
          texto: "Todos os cartórios de registro civil fazem parte de uma central eletrônica, a CRC, mantida pelo operador nacional do registro civil. Por ela se acha o registro e se pede a certidão. Pagos os valores, a certidão eletrônica fica pronta em até 5 dias úteis.",
          prazo: "até 5 dias úteis",
          tipoPrazo: "regulamento",
          onde: CENTRAL,
          fonte: PROV149("arts. 230, 231, 232 e 239"),
        },
      ],
    },
    {
      id: "digital",
      curto: "Digital",
      titulo: "Certidão digital ou de papel",
      passos: [
        {
          titulo: "A digital vale o mesmo que a de papel",
          texto: "A lei dá à certidão eletrônica e à impressa pelo próprio usuário a mesma validade e fé pública. A eletrônica vem em PDF ou XML, com assinatura digital e código de rastreamento.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L6015("art. 19, §§ 5º e 7º"), nome: "Lei 6.015/1973, art. 19, §§ 5º e 7º, e Provimento CNJ 149/2023, art. 239, § 1º" },
        },
        {
          titulo: "Baixar a certidão digital em até 30 dias",
          texto: "A certidão eletrônica fica 30 dias corridos disponível na central pra baixar. Ela não é mandada por e-mail comum.",
          prazo: "30 dias",
          tipoPrazo: "regulamento",
          onde: CENTRAL,
          fonte: PROV149("art. 239, § 2º"),
        },
        {
          titulo: "Precisa em papel? Qualquer cartório da central imprime",
          texto: "Qualquer cartório de registro civil ligado à central pode imprimir a certidão eletrônica em papel e assinar, cobrando por isso.",
          tipoPrazo: "sem_prazo",
          onde: CARTORIO,
          fonte: PROV149("art. 239, § 4º"),
        },
      ],
    },
    {
      id: "gratis",
      curto: "De graça",
      titulo: "Quando a certidão é de graça",
      passos: [
        {
          titulo: "A primeira certidão de nascimento e de óbito é gratuita pra todos",
          texto: "O registro de nascimento, o de óbito e a primeira certidão de cada um não são cobrados.",
          tipoPrazo: "sem_prazo",
          onde: CARTORIO,
          fonte: L6015("art. 30"),
        },
        {
          titulo: "Segunda via de graça pra quem declara pobreza",
          texto: "Quem é pobre não paga as outras certidões do registro civil, inclusive a segunda via. Basta a declaração da própria pessoa, no papel ou pela internet. Se ela não sabe ler, alguém assina a pedido dela, com duas testemunhas. A certidão gratuita não pode trazer nenhuma palavra que indique pobreza. Declaração falsa gera responsabilidade civil e criminal.",
          tipoPrazo: "sem_prazo",
          onde: CARTORIO,
          fonte: { ...L6015("art. 30, §§ 1º a 4º"), nome: "Lei 6.015/1973, art. 30, §§ 1º a 4º, e Provimento CNJ 149/2023, art. 239, § 5º" },
        },
        {
          titulo: "Casamento: grátis só pra quem declara pobreza",
          texto: "No casamento, a regra é outra. A habilitação, o registro e a primeira certidão só são isentos pra quem declara pobreza. A segunda via segue a regra de cima.",
          tipoPrazo: "sem_prazo",
          onde: CARTORIO,
          fonte: { nome: "Código Civil, art. 1.512, parágrafo único", url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm", ...LIDO },
        },
      ],
    },
    {
      id: "atualizada",
      curto: "Atualizada",
      titulo: "Certidão atualizada",
      intro: "Alguns pedidos exigem certidão emitida há pouco tempo, a chamada certidão atualizada. Achamos esse prazo escrito só em procedimentos do próprio cartório.",
      passos: [
        {
          titulo: "Nos pedidos do registro civil: emitida há até 90 dias",
          texto: "Pra mudar sobrenome no cartório e pra registrar união estável, a norma do CNJ considera atualizada a certidão emitida há, no máximo, 90 dias.",
          prazo: "90 dias",
          tipoPrazo: "regulamento",
          onde: CARTORIO,
          fonte: PROV149("arts. 515-I, § 3º, e 541"),
        },
        {
          titulo: "Fora disso, o prazo é de quem pede",
          texto: "Não achamos lei federal nem norma do CNJ que dê um prazo de validade geral pra certidão de nascimento, casamento ou óbito. Quando um banco, órgão ou consulado pede certidão emitida há menos de tantos dias, a exigência é dele. Confira com quem está pedindo antes de tirar a nova via.",
          tipoPrazo: "pratica",
          fonte: { nome: "Exigência de cada órgão; não achamos norma geral", consultadoEm: "2026-11-29", status: "orientacao" },
        },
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
    { titulo: "A gratuidade não marca a certidão", texto: "A certidão tirada de graça é igual às outras. A lei proíbe qualquer expressão que indique pobreza nela." },
  ],
  faq: [
    { p: "Como tirar segunda via da certidão de nascimento online?", r: "Pela central eletrônica dos cartórios de registro civil, a CRC. Pagos os valores, a certidão eletrônica fica pronta em até 5 dias úteis e fica 30 dias disponível pra baixar." },
    { p: "A segunda via da certidão de nascimento é gratuita?", r: "A primeira certidão de nascimento é gratuita pra todos. A segunda via é gratuita pra quem declara que é pobre, numa declaração da própria pessoa. Fora disso, paga-se o valor do cartório, que a gente não conferiu." },
    { p: "Pode tirar a segunda via em qualquer cartório?", r: "Pode. A lei permite pedir, em qualquer cartório de registro civil, a certidão eletrônica de um registro feito em outro. Paga-se o valor dos cartórios envolvidos, salvo gratuidade." },
    { p: "Quanto tempo demora a segunda via da certidão?", r: "No cartório, a lei dá até 5 dias. Pela central eletrônica, a certidão fica pronta em até 5 dias úteis depois do pagamento." },
    { p: "O que é certidão de casamento atualizada?", r: "Pra mudar sobrenome e registrar união estável no cartório, a norma do CNJ considera atualizada a certidão emitida há até 90 dias. Pra outros órgãos, não achamos regra geral: vale o prazo que o órgão pede." },
    { p: "Certidão digital vale como a de papel?", r: "Vale. A lei dá à certidão eletrônica e à impressa a mesma validade e fé pública. Se precisar em papel assinado, qualquer cartório ligado à central imprime, cobrando por isso." },
    { p: "Posso pedir a certidão de outra pessoa?", r: "Pode, sem dizer o motivo, na certidão comum. A de inteiro teor pede requerimento assinado com o motivo, e dado sensível de outra pessoa só sai com autorização do juiz." },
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
