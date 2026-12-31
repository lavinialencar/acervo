// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/testamento.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos seguem docs/pesquisa/guia-testamento.md (consulta de 29/11/2026), só itens marcados [li na fonte]:
// Código Civil arts. 1.789, 1.801, 1.845, 1.846, 1.857 a 1.879, 1.969, 1.970 e 1.972; CPC arts. 735
// a 737; Provimento CNJ 149/2023 (CENSEC, RCTO e e-Notariado); Resolução CNJ 35/2007, art. 12-B;
// páginas do Colégio Notarial do Brasil; Resolução CFM 1.995/2012 (só no cuidado sobre testamento vital).
// Sem valor de emolumento: a tabela do cartório muda por estado.
import type { GuiaSite } from "../data/tipos";
import { guiaTestamento as app } from "../../../app/src/data/guias/testamento";

const TABELIONATO = { nome: "Tabelionato de notas" };

export const guia: GuiaSite = {
  slug: "como-fazer-testamento",
  ordem: 27,
  categoria: "perda-e-luto",
  app,
  pergunta: "Como fazer testamento",
  tituloSeo: "Como fazer testamento em vida: formas, testemunhas e regras",
  descricao: "Público, cerrado ou particular: cada forma de testamento tem testemunhas e regras próprias. Quem pode fazer, a parte dos herdeiros e como saber se há um.",
  resumo: "Testamento pode ser feito no cartório ou escrito pela própria pessoa, mas cada forma tem exigências da lei. Aqui estão quem pode fazer, as três formas, as testemunhas, a parte que fica reservada à família e como descobrir se alguém deixou testamento.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "documento",
  tema: "luto",
  secoes: [
    {
      id: "quem-pode",
      curto: "Quem pode",
      nome: "Quem pode fazer",
      resumo: "E a metade da família",
      titulo: "Quem pode fazer testamento",
      intro: "Testamento é o documento em que a pessoa diz o que deve acontecer com os bens dela depois da morte. As regras estão no Código Civil.",
      passos: [
        { de: "Maior de 16 anos, com discernimento" },
        { de: "Com herdeiros necessários, só metade entra no testamento" },
        { de: "Cada pessoa faz o seu e pode mudar quando quiser" },
      ],
    },
    {
      id: "formas",
      curto: "As 3 formas",
      nome: "As três formas",
      resumo: "No cartório ou de próprio punho",
      titulo: "As três formas de testamento",
      intro: "O Código Civil prevê três formas comuns: o público, o cerrado e o particular. Cada uma tem requisitos próprios.",
      passos: [
        { de: "Público: feito pelo tabelião, no cartório", onde: TABELIONATO },
        { de: "Cerrado: escrito pela pessoa e aprovado pelo tabelião", onde: TABELIONATO },
        { de: "Particular: escrito pela própria pessoa, sem cartório" },
        { de: "Particular sem testemunhas: só em caso excepcional" },
      ],
    },
    {
      id: "testemunhas",
      curto: "Testemunhas",
      resumo: "Quantas são e quem não pode ser",
      titulo: "As testemunhas",
      passos: [
        { de: "Duas ou três testemunhas, conforme a forma" },
        { de: "Testemunha não pode ser herdeira no testamento" },
      ],
    },
    {
      id: "advogado-e-online",
      curto: "Advogado e online",
      resumo: "No cartório, advogado não é obrigatório",
      titulo: "Advogado e testamento online",
      passos: [
        { de: "No cartório, advogado não é obrigatório", onde: TABELIONATO },
        { de: "Testamento online, pelo e-Notariado", onde: { nome: "e-Notariado", url: "https://www.notariado.org.br/e-notariado/" } },
      ],
    },
    {
      id: "existe-testamento",
      curto: "Existe testamento?",
      nome: "Alguém morreu",
      resumo: "Saber se deixou testamento",
      titulo: "Como saber se alguém deixou testamento",
      intro: "Os cartórios de notas avisam a uma central nacional cada testamento público e cada aprovação de testamento cerrado. Essa central é a CENSEC, mantida pelo Colégio Notarial do Brasil.",
      passos: [
        { de: "O Registro Central de Testamentos" },
        { de: "Pedir a informação com a certidão de óbito", onde: { nome: "CENSEC, do Colégio Notarial do Brasil", url: "https://www.censec.org.br" }, prazo: "resposta em até 48 horas" },
        { de: "A certidão do testamento" },
        { de: "No inventário em cartório, a consulta é obrigatória" },
      ],
    },
    {
      id: "depois",
      curto: "Depois da morte",
      resumo: "O juiz, o inventário e a contestação",
      titulo: "Depois da morte: o testamento passa pelo juiz",
      intro: "O testamento vale pra depois da morte. Antes de se cumprir, ele passa pela Justiça.",
      passos: [
        { de: "Abrir e cumprir o testamento na Justiça" },
        { de: "Inventário em cartório com testamento, desde 2024", onde: TABELIONATO },
        { de: "Contestar a validade: 5 anos", prazo: "5 anos do registro" },
      ],
    },
  ],
  checklist: {
    titulo: "Pra fazer ou procurar um testamento",
    itens: [
      "Documento de identidade e CPF de quem vai fazer o testamento",
      "Duas testemunhas pro testamento público ou cerrado",
      "Pelo menos três testemunhas pro testamento particular",
      "Testemunhas que não sejam herdeiras nem legatárias naquele testamento",
      "Certidão de óbito, pra saber se quem morreu deixou testamento",
      "Traslado ou certidão do testamento público, pra pedir ao juiz que mande cumprir",
      "Certidão do testamento e sentença do juiz, pro inventário em cartório",
    ],
  },
  cuidados: [
    { titulo: "Testamento vital é outra coisa", texto: "O testamento do Código Civil trata dos bens pra depois da morte. O chamado testamento vital trata de cuidados médicos pra quando a pessoa não puder mais se expressar. Desde abril de 2026, o assunto está numa lei federal, o Estatuto dos Direitos do Paciente (Lei 15.378/2026), com o nome diretivas antecipadas de vontade. É a declaração escrita dos cuidados que a pessoa aceita ou recusa. A família e os profissionais de saúde têm de respeitar essa declaração quando a pessoa não puder mais se expressar. O Colégio Notarial trata os dois como atos diferentes." },
    { titulo: "A metade da família não é livre", texto: "Quem tem descendentes, ascendentes ou cônjuge só pode deixar por testamento metade da herança. A outra metade é deles por lei." },
    { titulo: "Testamento particular depende das testemunhas", texto: "Depois da morte, o testamento particular é confirmado na Justiça a partir do que as testemunhas disserem sobre ele e sobre as assinaturas. E o Registro Central de Testamentos é feito pro testamento público e pro cerrado." },
    { titulo: "Testamento cerrado não se abre em casa", texto: "O testamento cerrado aberto ou rasgado por quem o fez, ou com o consentimento dele, é considerado revogado. Depois da morte, quem abre é o juiz." },
  ],
  faq: [
    { p: "Como fazer testamento em cartório?", r: "No testamento público, o tabelião escreve o que a pessoa declara, lê em voz alta pra ela e pra duas testemunhas, e todos assinam. Segundo o Colégio Notarial, não precisa de advogado. O valor muda de estado pra estado, e a gente não conferiu as tabelas." },
    { p: "Como fazer testamento particular?", r: "Escrito à mão ou digitado, ele é lido e assinado pela pessoa na frente de pelo menos três testemunhas, que também assinam. Digitado, não pode ter rasura nem espaço em branco. Depois da morte, precisa ser confirmado na Justiça." },
    { p: "Dá pra fazer testamento sem advogado?", r: "No cartório, dá: o Colégio Notarial diz que o testamento público pode ser pedido direto ao tabelião, e a pessoa pode levar advogado se quiser. Os requisitos do testamento particular no Código Civil também não incluem advogado." },
    { p: "Testamento online vale?", r: "O Colégio Notarial lista o testamento entre os atos feitos pelo e-Notariado, com videoconferência gravada com o tabelião e assinatura digital. Pela norma do CNJ, o ato notarial eletrônico é autêntico e tem fé pública. Ele produz efeito quando cumpre os requisitos de validade da lei. A norma não traz regra própria pro testamento." },
    { p: "Como saber se existe testamento?", r: "Com a [certidão de óbito](/guias/o-que-fazer-quando-alguem-morre), quem tem interesse pede à CENSEC, do Colégio Notarial do Brasil, a informação de que existe ou não testamento público ou cerrado. A resposta sai em até 48 horas e pode ter custo, conforme o estado." },
    { p: "Posso deixar todos os meus bens pra uma pessoa só?", r: "Só se não tiver herdeiros necessários: descendentes, ascendentes ou cônjuge. Se tiver, o testamento só alcança metade da herança." },
    { p: "Com quantos anos posso fazer testamento?", r: "A lei permite aos maiores de 16 anos, desde que tenham pleno discernimento no momento de fazer." },
    { p: "Testamento pode beneficiar um dos filhos?", r: "Pode. Quem tem herdeiros necessários pode deixar a metade disponível da herança pra um dos filhos, e esse filho continua com direito à parte dele na legítima, a metade que a lei reserva aos herdeiros necessários." },
    { p: "Testamento pode excluir herdeiro?", r: "Depende de quem é o herdeiro. Parentes colaterais, como irmãos, ficam de fora se o testamento dispuser dos bens sem incluir esses parentes. Já os herdeiros necessários só perdem a legítima por deserdação, nos casos que a lei lista e com a causa declarada no testamento, e quem se beneficia tem 4 anos, contados da abertura do testamento, pra provar que a causa é verdadeira." },
    { p: "Testamento ou doação em vida: qual a diferença?", r: "Na doação, a pessoa transfere o bem a outra ainda em vida, por contrato; o testamento vale pra depois da morte. A doação de pais pra filhos, ou de um cônjuge pro outro, conta como adiantamento da herança, e a doação é nula na parte que passar do que a pessoa poderia deixar em testamento. Também é nula a doação de todos os bens sem reservar o suficiente pro sustento de quem doa." },
    { p: "Quem tem testamento precisa fazer inventário?", r: "Precisa. Pelo CPC, havendo testamento, o [inventário](/guias/inventario-extrajudicial) é feito na Justiça. Desde 2024 uma norma do CNJ permite fazer em cartório, se o juiz autorizar na ação de abertura e cumprimento do testamento e todos os herdeiros forem capazes, estiverem de acordo e tiverem advogado." },
    { p: "O que acontece se o testamento passar da metade?", r: "A lei manda reduzir o que passou do limite: as disposições que excedem a parte disponível são diminuídas até caber nela. A redução começa pelas quotas dos herdeiros nomeados no testamento e, se não bastar, chega aos legados, na proporção do valor deles." },
  ],
  ajuda: "O testamento público é pedido direto ao tabelião de notas, e um advogado pode acompanhar. Pro inventário em cartório com testamento, a norma do CNJ exige advogado pra todos. Se não tiver como pagar, procure a Defensoria Pública. Briga entre herdeiros ou dúvida sobre a validade do testamento também é caso pra advogado ou defensor. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a certidão do testamento e os outros documentos da família. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Valor do testamento no cartório em cada estado, e o valor da informação da CENSEC, que depende da lei estadual.",
    "A lista de documentos do Colégio Notarial: é um arquivo pra baixar e não abrimos.",
    "O site Busca Testamento, do Colégio Notarial: só carrega com JavaScript e não lemos o passo a passo nem o custo.",
    "Se o companheiro de união estável é herdeiro necessário: o art. 1.845 fala em cônjuge, e não lemos a decisão do STF sobre o tema.",
    "Se a regra geral de quem não pode ser testemunha (Código Civil, art. 228) vale pra testemunha do testamento.",
    "Uma regra própria do testamento eletrônico: o Provimento CNJ 149/2023 não traz; só a página do Colégio Notarial lista o testamento entre os atos online.",
    "Prazo e custo da ação de abertura e cumprimento do testamento na Justiça.",
    "Testamentos especiais (marítimo, aeronáutico e militar) e codicilo.",
    "O nome \"testamento vital\" não aparece na resolução do CFM; a ligação com as diretivas antecipadas vem de um estudo da Consultoria do Senado.",
  ],
  relacionados: ["inventario-extrajudicial", "o-que-fazer-quando-alguem-morre", "uniao-estavel-como-fazer", "casamento-civil-documentos"],
};
