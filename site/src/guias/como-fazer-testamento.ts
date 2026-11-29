// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Este guia ainda não existe no app: todos os passos são inline e
// seguem docs/pesquisa/guia-testamento.md (consulta de 29/11/2026), só itens marcados [li na fonte]:
// Código Civil arts. 1.789, 1.801, 1.845, 1.846, 1.857 a 1.879, 1.969, 1.970 e 1.972; CPC arts. 735
// a 737; Provimento CNJ 149/2023 (CENSEC, RCTO e e-Notariado); Resolução CNJ 35/2007, art. 12-B;
// páginas do Colégio Notarial do Brasil; Resolução CFM 1.995/2012 (só no cuidado sobre testamento vital).
// Sem valor de emolumento: a tabela do cartório muda por estado.
import type { GuiaSite } from "../data/tipos";

const LIDO = { consultadoEm: "2026-11-29", status: "lido" as const };
const CC_URL = "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm";
const CC = (art: string) => ({ nome: `Código Civil, ${art}`, url: CC_URL, ...LIDO });
const PROV149 = (art: string) => ({ nome: `Provimento CNJ 149/2023, ${art}`, url: "https://atos.cnj.jus.br/atos/detalhar/5243", ...LIDO });
const TABELIONATO = { nome: "Tabelionato de notas" };

export const guia: GuiaSite = {
  slug: "como-fazer-testamento",
  ordem: 27,
  categoria: "perda-e-luto",
  pergunta: "Como fazer testamento",
  tituloSeo: "Como fazer testamento: formas, testemunhas e regras",
  descricao: "Quem pode fazer testamento, as 3 formas (público, cerrado e particular), quantas testemunhas, a parte dos herdeiros e como saber se existe um.",
  resumo: "Testamento pode ser feito no cartório ou escrito pela própria pessoa, mas cada forma tem exigências da lei. Aqui estão quem pode fazer, as três formas, as testemunhas, a parte que fica reservada à família e como descobrir se alguém deixou testamento.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
  pressa: [
    { ancora: "quem-pode", titulo: "Quem pode fazer", sub: "e a metade da família" },
    { ancora: "formas", titulo: "As três formas", sub: "no cartório ou de próprio punho" },
    { ancora: "existe-testamento", titulo: "Alguém morreu", sub: "saber se deixou testamento" },
    { ancora: "documentos", titulo: "Lista do que separar", sub: "pra marcar e imprimir" },
  ],
  secoes: [
    {
      id: "quem-pode",
      curto: "Quem pode",
      titulo: "Quem pode fazer testamento",
      intro: "Testamento é o documento em que a pessoa diz o que deve acontecer com os bens dela depois da morte. As regras estão no Código Civil.",
      passos: [
        {
          titulo: "Maior de 16 anos, com discernimento",
          texto: "Pode fazer testamento quem é maior de 16 anos e está com pleno discernimento no momento de fazer. Segundo o Colégio Notarial do Brasil, não há limite de idade.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Código Civil, art. 1.860, e página do Colégio Notarial do Brasil sobre testamento público", url: CC_URL, ...LIDO },
        },
        {
          titulo: "Com herdeiros necessários, só metade entra no testamento",
          texto: "Descendentes (filhos, netos), ascendentes (pais, avós) e o cônjuge são herdeiros necessários. Se a pessoa tem algum deles, metade da herança é deles por lei. Essa metade se chama legítima e não pode entrar no testamento. O testamento só dispõe da outra metade.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.789, 1.845, 1.846 e 1.857, § 1º"),
        },
        {
          titulo: "Cada pessoa faz o seu e pode mudar quando quiser",
          texto: "O testamento é um ato pessoal, e a lei proíbe o testamento conjuntivo. Ele pode ser mudado a qualquer tempo. A revogação pode ser total ou parcial e é feita do mesmo modo e na mesma forma em que se faz um testamento.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.858, 1.863, 1.969 e 1.970"),
        },
      ],
    },
    {
      id: "formas",
      curto: "As 3 formas",
      titulo: "As três formas de testamento",
      intro: "O Código Civil prevê três formas comuns: o público, o cerrado e o particular. Cada uma tem requisitos próprios.",
      passos: [
        {
          titulo: "Público: feito pelo tabelião, no cartório",
          texto: "O tabelião escreve no livro de notas o que a pessoa declara, e ela pode levar anotações. Depois ele lê o testamento em voz alta pra pessoa e pra duas testemunhas, todos juntos. Em seguida, a pessoa, as testemunhas e o tabelião assinam. Quem é cego só pode fazer testamento desta forma.",
          tipoPrazo: "sem_prazo",
          onde: TABELIONATO,
          fonte: CC("arts. 1.864 e 1.867"),
        },
        {
          titulo: "Cerrado: escrito pela pessoa e aprovado pelo tabelião",
          texto: "A pessoa escreve o testamento, ou outra pessoa escreve a pedido dela, e ela assina. Depois entrega ao tabelião, na frente de duas testemunhas, e declara que aquele é o seu testamento. O tabelião faz na hora o auto de aprovação, lê, e todos assinam. O testamento é fechado e devolvido à pessoa. Quem não sabe ou não pode ler não pode usar esta forma.",
          tipoPrazo: "sem_prazo",
          onde: TABELIONATO,
          fonte: CC("arts. 1.868, 1.872 e 1.874"),
        },
        {
          titulo: "Particular: escrito pela própria pessoa, sem cartório",
          texto: "Pode ser escrito à mão ou digitado. A pessoa lê o testamento na frente de pelo menos três testemunhas e assina, e as testemunhas também assinam. Se for digitado, não pode ter rasura nem espaço em branco. Depois da morte, ele é levado à Justiça, com os herdeiros chamados.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.876 e 1.877"),
        },
        {
          titulo: "Particular sem testemunhas: só em caso excepcional",
          texto: "Em circunstância excepcional, que precisa estar declarada no próprio papel, o testamento escrito à mão e assinado pela pessoa, sem testemunhas, pode ser confirmado. Quem decide é o juiz.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.879"),
        },
      ],
    },
    {
      id: "testemunhas",
      curto: "Testemunhas",
      titulo: "As testemunhas",
      passos: [
        {
          titulo: "Duas ou três testemunhas, conforme a forma",
          texto: "O testamento público e o cerrado pedem duas testemunhas. O particular pede pelo menos três.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.864, 1.868 e 1.876"),
        },
        {
          titulo: "Testemunha não pode ser herdeira no testamento",
          texto: "A lei proíbe nomear as testemunhas do testamento como herdeiras ou como legatárias. Ou seja, quem assina como testemunha não pode ser nomeado naquele testamento pra receber herança ou legado.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.801, II"),
        },
      ],
    },
    {
      id: "advogado-e-online",
      curto: "Advogado e online",
      titulo: "Advogado e testamento online",
      passos: [
        {
          titulo: "No cartório, advogado não é obrigatório",
          texto: "Segundo o Colégio Notarial do Brasil, o testamento público pode ser pedido direto ao tabelião. A pessoa pode ir com advogado, se quiser.",
          tipoPrazo: "sem_prazo",
          onde: TABELIONATO,
          fonte: { nome: "Página do Colégio Notarial do Brasil sobre testamento público", url: "https://www.notariado.org.br/familia/testamento-publico/", ...LIDO },
        },
        {
          titulo: "Testamento online, pelo e-Notariado",
          texto: "O Colégio Notarial lista o testamento entre os atos que dá pra fazer pela internet, na plataforma e-Notariado. O tabelião conduz uma videoconferência gravada e a assinatura é digital, com certificado ICP-Brasil ou com o certificado do e-Notariado, que é gratuito e vale 2 anos. Todo tabelionato de notas tem que oferecer atos eletrônicos. A norma do CNJ não traz uma regra própria pro testamento online.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "e-Notariado", url: "https://www.notariado.org.br/e-notariado/" },
          fonte: { nome: "Página do e-Notariado (Colégio Notarial do Brasil) e Provimento CNJ 149/2023, arts. 284, 286, 287, 299 e 300", url: "https://www.notariado.org.br/e-notariado/", ...LIDO },
        },
      ],
    },
    {
      id: "existe-testamento",
      curto: "Existe testamento?",
      titulo: "Como saber se alguém deixou testamento",
      intro: "Os cartórios de notas avisam a uma central nacional cada testamento público e cada aprovação de testamento cerrado. Essa central é a CENSEC, mantida pelo Colégio Notarial do Brasil.",
      passos: [
        {
          titulo: "O Registro Central de Testamentos",
          texto: "Dentro da CENSEC, o Registro Central de Testamentos On-Line serve pra pesquisar testamentos públicos e aprovações de testamento cerrado feitos no país, pelo menos desde 1º de janeiro de 2000. Os cartórios mandam essa informação a cada 15 dias. A norma não fala de testamento particular, que é feito sem cartório.",
          tipoPrazo: "sem_prazo",
          fonte: PROV149("arts. 264, 265 e 267"),
        },
        {
          titulo: "Pedir a informação com a certidão de óbito",
          texto: "Depois da morte, quem tem interesse pode pedir a informação de que existe ou não testamento, apresentando a certidão de óbito. A resposta sai em até 48 horas. Pode haver valor a pagar, conforme a lei do estado onde a pessoa morreu. Quando o pedido vem do juiz, do Ministério Público ou da Defensoria Pública, é gratuito.",
          prazo: "resposta em até 48 horas",
          tipoPrazo: "regulamento",
          onde: { nome: "CENSEC, do Colégio Notarial do Brasil", url: "https://www.censec.org.br" },
          fonte: PROV149("arts. 268 e 269"),
        },
        {
          titulo: "A certidão do testamento",
          texto: "Enquanto a pessoa está viva, só ela pode pedir a certidão do próprio testamento, a não ser por ordem do juiz. Depois da morte, a certidão pode ser dada a quem apresentar a certidão de óbito.",
          tipoPrazo: "sem_prazo",
          fonte: PROV149("art. 110"),
        },
        {
          titulo: "No inventário em cartório, a consulta é obrigatória",
          texto: "Pra fazer inventário, partilha ou divórcio em cartório, a consulta ao Registro Central de Testamentos é obrigatória.",
          tipoPrazo: "sem_prazo",
          fonte: PROV149("art. 441, II"),
        },
      ],
    },
    {
      id: "depois",
      curto: "Depois da morte",
      titulo: "Depois da morte: o testamento passa pelo juiz",
      intro: "O testamento vale pra depois da morte. Antes de se cumprir, ele passa pela Justiça.",
      passos: [
        {
          titulo: "Abrir e cumprir o testamento na Justiça",
          texto: "O testamento cerrado é levado ao juiz, que o abre e manda registrar e cumprir. No público, qualquer interessado com o traslado ou a certidão pede ao juiz que mande cumprir. O particular é publicado em juízo, com os herdeiros chamados, e o juiz o confirma se os requisitos da lei estiverem presentes.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "CPC (Lei 13.105/2015), arts. 735 a 737, e Código Civil, arts. 1.875 e 1.877", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm", ...LIDO },
        },
        {
          titulo: "Inventário em cartório com testamento, desde 2024",
          texto: "Desde 2024, o inventário pode ser feito em cartório mesmo com testamento, se todos tiverem advogado, forem capazes e estiverem de acordo, e se o juiz tiver autorizado na ação de abertura e cumprimento do testamento, em sentença definitiva. A certidão do testamento vai junto com o pedido. Se o testamento reconhece um filho ou traz outra declaração irrevogável, o inventário fica na Justiça.",
          tipoPrazo: "regulamento",
          onde: TABELIONATO,
          fonte: { nome: "Resolução CNJ 35/2007, art. 12-B, incluído pela Resolução 571/2024", url: "https://atos.cnj.jus.br/atos/detalhar/179", ...LIDO },
        },
        {
          titulo: "Contestar a validade: 5 anos",
          texto: "O direito de contestar a validade do testamento acaba em 5 anos, contados da data em que ele foi registrado.",
          prazo: "5 anos do registro",
          tipoPrazo: "legal",
          fonte: CC("art. 1.859"),
        },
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
    { titulo: "Testamento vital é outra coisa", texto: "O testamento do Código Civil trata dos bens pra depois da morte. O chamado testamento vital trata de cuidados médicos pra quando a pessoa não puder mais se expressar. A norma sobre isso é do Conselho Federal de Medicina e usa o nome diretivas antecipadas de vontade. O Colégio Notarial trata os dois como atos diferentes." },
    { titulo: "A metade da família não é livre", texto: "Quem tem descendentes, ascendentes ou cônjuge só pode deixar por testamento metade da herança. A outra metade é deles por lei." },
    { titulo: "Testamento particular depende das testemunhas", texto: "Depois da morte, o testamento particular é confirmado na Justiça a partir do que as testemunhas disserem sobre ele e sobre as assinaturas. E o Registro Central de Testamentos é feito pro testamento público e pro cerrado." },
    { titulo: "Testamento cerrado não se abre em casa", texto: "O testamento cerrado aberto ou rasgado por quem o fez, ou com o consentimento dele, é considerado revogado. Depois da morte, quem abre é o juiz." },
  ],
  faq: [
    { p: "Como fazer testamento em cartório?", r: "No testamento público, o tabelião escreve o que a pessoa declara, lê em voz alta pra ela e pra duas testemunhas, e todos assinam. Segundo o Colégio Notarial, não precisa de advogado. O valor muda de estado pra estado, e a gente não conferiu as tabelas." },
    { p: "Como fazer testamento particular?", r: "Escrito à mão ou digitado, ele é lido e assinado pela pessoa na frente de pelo menos três testemunhas, que também assinam. Digitado, não pode ter rasura nem espaço em branco. Depois da morte, precisa ser confirmado na Justiça." },
    { p: "Dá pra fazer testamento sem advogado?", r: "No cartório, dá: o Colégio Notarial diz que o testamento público pode ser pedido direto ao tabelião, e a pessoa pode levar advogado se quiser. Os requisitos do testamento particular no Código Civil também não incluem advogado." },
    { p: "Testamento online vale?", r: "O Colégio Notarial lista o testamento entre os atos feitos pelo e-Notariado, com videoconferência gravada com o tabelião e assinatura digital. Pela norma do CNJ, o ato notarial eletrônico é autêntico e tem fé pública. Ele produz efeito quando cumpre os requisitos de validade da lei. A norma não traz regra própria pro testamento." },
    { p: "Como saber se existe testamento?", r: "Com a certidão de óbito, quem tem interesse pede à CENSEC, do Colégio Notarial do Brasil, a informação de que existe ou não testamento público ou cerrado. A resposta sai em até 48 horas e pode ter custo, conforme o estado." },
    { p: "Posso deixar todos os meus bens pra uma pessoa só?", r: "Só se não tiver herdeiros necessários: descendentes, ascendentes ou cônjuge. Se tiver, o testamento só alcança metade da herança." },
    { p: "Com quantos anos posso fazer testamento?", r: "A lei permite aos maiores de 16 anos, desde que tenham pleno discernimento no momento de fazer." },
  ],
  ajuda: "O testamento público é pedido direto ao tabelião de notas, e um advogado pode acompanhar. Pro inventário em cartório com testamento, a norma do CNJ exige advogado pra todos. Se não tiver como pagar, procure a Defensoria Pública. Briga entre herdeiros ou dúvida sobre a validade do testamento também é caso pra advogado ou defensor. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a certidão do testamento e os outros documentos da família, e avisa o que vence, como a validade de um documento.",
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
