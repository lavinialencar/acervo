// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Este guia ainda não existe no app: todos os passos são inline e
// seguem docs/pesquisa/guia-pensao-alimenticia.md (consulta de 29/11/2026), só itens marcados
// [li na fonte]: Código Civil arts. 197, 206, 1.634, 1.694 a 1.710; Lei de Alimentos (Lei 5.478/1968);
// CPC arts. 53, 528 a 532; Lei 11.804/2008 (alimentos gravídicos); Lei Complementar 80/1994;
// Súmula 358 do STJ. A lista de documentos é a do TJSP e entra como orientação, valendo pra São Paulo.
// Nenhum percentual de salário e nenhum cálculo: as leis lidas não fixam percentual.
import type { GuiaSite } from "../data/tipos";

const LIDO = { consultadoEm: "2026-11-29", status: "lido" as const };
const CC_URL = "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm";
const CPC_URL = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm";
const L5478_URL = "https://www.planalto.gov.br/ccivil_03/leis/l5478.htm";
const CC = (art: string) => ({ nome: `Código Civil, ${art}`, url: CC_URL, ...LIDO });
const CPC = (art: string) => ({ nome: `CPC (Lei 13.105/2015), ${art}`, url: CPC_URL, ...LIDO });
const L5478 = (art: string) => ({ nome: `Lei de Alimentos (Lei 5.478/1968), ${art}`, url: L5478_URL, ...LIDO });
const L11804 = (art: string) => ({ nome: `Lei 11.804/2008 (alimentos gravídicos), ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11804.htm", ...LIDO });
const FORUM = { nome: "Fórum da cidade onde mora quem vai receber a pensão" };
const DEFENSORIA = { nome: "Defensoria Pública do estado" };

export const guia: GuiaSite = {
  slug: "pensao-alimenticia-como-pedir",
  ordem: 28,
  categoria: "familia",
  pergunta: "Pensão alimentícia: como pedir",
  tituloSeo: "Pensão alimentícia: como pedir, valor e até quando",
  descricao: "Quem pode pedir pensão, como pedir na Justiça ou na Defensoria, pensão na gravidez, revisão, até quando vale e se não pagar: 3 dias e prisão.",
  resumo: "Pensão alimentícia é pedida na Justiça, e quem não pode pagar advogado tem a Defensoria Pública. Aqui estão quem pode pedir, o que levar, como o valor é decidido, a pensão na gravidez, até quando ela vale e o que acontece quando não é paga.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "berco",
  pressa: [
    { ancora: "como-pedir", titulo: "Quero pedir", sub: "com advogado, defensor ou sozinho" },
    { ancora: "gravidez", titulo: "Estou grávida", sub: "alimentos gravídicos" },
    { ancora: "nao-paga", titulo: "Não está pagando", sub: "cobrança, protesto e prisão" },
    { ancora: "documentos", titulo: "Lista de documentos", sub: "pra marcar e imprimir" },
  ],
  secoes: [
    {
      id: "quem-pode",
      curto: "Quem pode",
      titulo: "Quem pode pedir e de quem",
      intro: "Pensão alimentícia, que a lei chama de alimentos, é o valor pra quem precisa de ajuda pra viver de acordo com a sua condição social, incluindo a educação.",
      passos: [
        {
          titulo: "Parentes, cônjuges e companheiros",
          texto: "Parentes, cônjuges e companheiros podem pedir alimentos uns aos outros. Entre pais e filhos o dever vale nos dois sentidos. Quando o pedido é do filho, até os 16 anos ele é representado pelo pai ou pela mãe e, depois dessa idade, é assistido por eles.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.694, 1.696 e 1.634, VII"),
        },
        {
          titulo: "Avós podem ser chamados a completar",
          texto: "A obrigação cai primeiro nos parentes mais próximos em grau. Se quem deve em primeiro lugar não consegue pagar tudo, os parentes do grau seguinte, como os avós, podem ser chamados a completar. Quando há mais de uma pessoa obrigada, cada uma paga na proporção dos seus recursos. Faltando ascendentes, a obrigação passa aos descendentes.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.696, 1.697 e 1.698"),
        },
      ],
    },
    {
      id: "valor",
      curto: "Valor",
      titulo: "Como o valor é decidido",
      intro: "Nas leis que lemos não há percentual fixo do salário. O valor é decidido caso a caso, e a gente não calcula valor de pensão.",
      passos: [
        {
          titulo: "Necessidade de quem pede, possibilidade de quem paga",
          texto: "A pensão é fixada na proporção das necessidades de quem pede e dos recursos de quem paga. Ela é devida quando quem pede não tem bens suficientes nem consegue se manter pelo próprio trabalho, e quem paga consegue pagar sem faltar o necessário pro próprio sustento. Depois de fixada, é atualizada por índice oficial.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.694, § 1º, 1.695 e 1.710"),
        },
      ],
    },
    {
      id: "como-pedir",
      curto: "Como pedir",
      titulo: "Como pedir a pensão",
      intro: "A pensão é pedida na Justiça. A Lei de Alimentos dá a esse pedido um rito especial.",
      passos: [
        {
          titulo: "Na cidade de quem vai receber",
          texto: "O pedido é feito no fórum da cidade onde mora quem vai receber a pensão.",
          tipoPrazo: "sem_prazo",
          onde: FORUM,
          fonte: CPC("art. 53, II"),
        },
        {
          titulo: "Com advogado, com a Defensoria ou pessoalmente",
          texto: "Quem pede pode ir ao juiz pessoalmente ou por advogado. Se for pessoalmente, sem advogado, o juiz indica quem vai acompanhar o pedido. A Defensoria Pública atende de graça quem não pode pagar. E quem não pode pagar as custas do processo sem prejudicar o próprio sustento tem a gratuidade só de declarar isso ao juiz.",
          tipoPrazo: "sem_prazo",
          onde: DEFENSORIA,
          fonte: { nome: "Lei de Alimentos (Lei 5.478/1968), arts. 1º e 2º, e Lei Complementar 80/1994, art. 1º", url: L5478_URL, ...LIDO },
        },
        {
          titulo: "O que contar e provar no pedido",
          texto: "Quem pede conta as suas necessidades e prova só o parentesco, ou a obrigação de quem deve pagar. Também informa o nome e o sobrenome de quem vai pagar, onde mora ou trabalha, a profissão, a naturalidade e quanto ganha, mais ou menos, ou os recursos que tem.",
          tipoPrazo: "sem_prazo",
          fonte: L5478("art. 2º"),
        },
        {
          titulo: "Os documentos, no exemplo de São Paulo",
          texto: "O Tribunal de Justiça de São Paulo pede, pra pensão de filho menor de 18: identidade, CPF e comprovante de residência do pai ou da mãe que está com a criança, e certidão de nascimento ou RG dos filhos. Pra pensão de cônjuge: certidão de casamento, RG, CPF e comprovante de residência. Outros estados podem pedir algo diferente.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Orientação do Tribunal de Justiça de São Paulo (vale pra SP)", url: "https://www.tjsp.jus.br/UtilidadePublica/UtilidadePublica/PensaoAlimenticia", consultadoEm: "2026-11-29", status: "orientacao" },
        },
        {
          titulo: "Pensão provisória logo no começo",
          texto: "Ao receber o pedido, o juiz já fixa alimentos provisórios, a não ser que quem pede diga que não precisa. A pensão fixada vale desde a data em que quem vai pagar foi citado.",
          tipoPrazo: "sem_prazo",
          fonte: L5478("arts. 4º e 13, § 2º"),
        },
        {
          titulo: "Acordo feito com a Defensoria",
          texto: "A Defensoria também busca o acordo entre as partes. O acordo referendado pelo defensor público vale como título executivo extrajudicial: é um documento que já pode ser cobrado na Justiça.",
          tipoPrazo: "sem_prazo",
          onde: DEFENSORIA,
          fonte: { nome: "Lei Complementar 80/1994, art. 4º, II e § 4º", url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp80.htm", ...LIDO },
        },
      ],
    },
    {
      id: "gravidez",
      curto: "Na gravidez",
      titulo: "Pensão na gravidez: alimentos gravídicos",
      intro: "A mulher grávida pode pedir alimentos ao futuro pai antes de o bebê nascer.",
      passos: [
        {
          titulo: "O que os alimentos gravídicos cobrem",
          texto: "Cobrem as despesas a mais da gravidez, da concepção ao parto: alimentação especial, assistência médica e psicológica, exames, internações, parto, remédios e outros cuidados que o médico indicar, além de outras que o juiz considerar. O futuro pai paga a parte dele, e a grávida também contribui, na proporção dos recursos de cada um.",
          tipoPrazo: "sem_prazo",
          fonte: L11804("art. 2º"),
        },
        {
          titulo: "O juiz decide com indícios da paternidade",
          texto: "Convencido de que há indícios da paternidade, o juiz fixa os alimentos gravídicos, pesando as necessidades de quem pede e as possibilidades de quem vai pagar. Depois de citado, o futuro pai tem 5 dias pra responder.",
          prazo: "5 dias pra resposta do réu",
          tipoPrazo: "legal",
          fonte: L11804("arts. 6º e 7º"),
        },
        {
          titulo: "Depois do nascimento, vira pensão da criança",
          texto: "Os alimentos gravídicos duram até o nascimento. Se o bebê nasce com vida, eles viram pensão alimentícia da criança, até que um dos dois peça revisão.",
          tipoPrazo: "sem_prazo",
          fonte: L11804("art. 6º"),
        },
      ],
    },
    {
      id: "ate-quando",
      curto: "Até quando",
      titulo: "Até quando vale e como mudar o valor",
      passos: [
        {
          titulo: "Fazer 18 anos não acaba a pensão sozinho",
          texto: "O cancelamento da pensão do filho que fez 18 anos depende de decisão do juiz, com o filho podendo se manifestar. Pode ser no mesmo processo da pensão. Nas leis que lemos não há uma idade final fixa.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Súmula 358 do STJ", url: "https://arquivocidadao.stj.jus.br/index.php/sumula-358", ...LIDO },
        },
        {
          titulo: "Revisão: aumentar, diminuir ou acabar",
          texto: "Se mudar a situação financeira de quem paga ou de quem recebe, o interessado pode pedir ao juiz pra aumentar, diminuir ou acabar com a pensão. A decisão sobre pensão pode ser revista a qualquer tempo.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Código Civil, art. 1.699, e Lei de Alimentos (Lei 5.478/1968), art. 15", url: CC_URL, ...LIDO },
        },
        {
          titulo: "Quando o dever de pagar acaba pela lei",
          texto: "O dever de pagar acaba se quem recebe se casa, entra em união estável ou em concubinato, ou tem procedimento indigno com quem paga. Já o novo casamento de quem paga não acaba a pensão fixada na sentença de divórcio.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.708 e 1.709"),
        },
      ],
    },
    {
      id: "nao-paga",
      curto: "Se não pagar",
      titulo: "O que acontece se a pensão não é paga",
      intro: "A cobrança da pensão fixada pelo juiz segue o Código de Processo Civil, e vale tanto pra pensão definitiva quanto pra provisória.",
      passos: [
        {
          titulo: "3 dias pra pagar, provar ou justificar",
          texto: "A pedido de quem recebe, o juiz manda intimar pessoalmente quem deve. Ele tem 3 dias pra pagar, provar que já pagou ou justificar por que não consegue. Só um fato que torne o pagamento absolutamente impossível justifica o atraso.",
          prazo: "3 dias da intimação",
          tipoPrazo: "legal",
          fonte: CPC("art. 528, caput e § 2º"),
        },
        {
          titulo: "Protesto e prisão de 1 a 3 meses",
          texto: "Se não pagar nem justificar, ou se a justificativa não for aceita, o juiz manda protestar a decisão e decreta a prisão, de 1 a 3 meses, em regime fechado e separado dos presos comuns. Cumprir a prisão não apaga a dívida. Se pagar, o juiz suspende a ordem de prisão.",
          tipoPrazo: "legal",
          fonte: CPC("art. 528, §§ 1º e 3º a 6º"),
        },
        {
          titulo: "A prisão vale pelas 3 últimas parcelas",
          texto: "A prisão pode ser pedida pela dívida de até 3 parcelas anteriores ao pedido de cobrança e das que vencerem durante o processo. Quem recebe também pode escolher a cobrança comum, com penhora, e nesse caso não há prisão.",
          tipoPrazo: "legal",
          fonte: CPC("art. 528, §§ 7º e 8º"),
        },
        {
          titulo: "Desconto direto no salário",
          texto: "Se quem deve é servidor público, militar, diretor ou gerente de empresa, ou empregado com carteira assinada, quem recebe pode pedir o desconto da pensão direto na folha de pagamento.",
          tipoPrazo: "sem_prazo",
          fonte: CPC("art. 529"),
        },
        {
          titulo: "Atraso de propósito pode virar caso criminal",
          texto: "Se o juiz vê que quem deve está adiando de propósito, ele avisa o Ministério Público sobre indícios do crime de abandono material.",
          tipoPrazo: "sem_prazo",
          fonte: CPC("art. 532"),
        },
        {
          titulo: "Pensão atrasada: 2 anos pra cobrar cada parcela",
          texto: "A cobrança de cada parcela atrasada prescreve em 2 anos, contados do dia em que ela venceu. Entre pais e filhos, esse prazo não corre enquanto durar o poder familiar.",
          prazo: "2 anos de cada parcela",
          tipoPrazo: "legal",
          fonte: CC("arts. 206, § 2º, e 197, II"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que levar ao pedir",
    itens: [
      "Documento de identidade, CPF e comprovante de residência de quem está com a criança",
      "Certidão de nascimento ou RG dos filhos",
      "Certidão de casamento, se a pensão é pro cônjuge",
      "Uma lista das necessidades de quem vai receber",
      "Nome e sobrenome de quem vai pagar",
      "Endereço ou local de trabalho de quem vai pagar",
      "Profissão e naturalidade de quem vai pagar, e quanto ganha, mais ou menos",
    ],
  },
  cuidados: [
    { titulo: "Não existe percentual fixo", texto: "Nas leis que lemos não há percentual do salário pra pensão. O valor depende da necessidade de quem recebe e dos recursos de quem paga, e quem fixa é o juiz, ou o acordo entre as partes." },
    { titulo: "Parar de pagar aos 18 anos não encerra a pensão", texto: "O cancelamento da pensão do filho que fez 18 anos depende de decisão do juiz. Parar de pagar por conta própria não resolve a obrigação." },
    { titulo: "O direito à pensão não se renuncia", texto: "Quem tem direito pode deixar de cobrar, mas não pode renunciar ao direito à pensão. O crédito da pensão também não pode ser cedido, compensado com outra dívida nem penhorado." },
    { titulo: "A lista de documentos muda por estado", texto: "A lista deste guia é a do Tribunal de Justiça de São Paulo. A Defensoria ou o fórum do seu estado podem pedir outros papéis." },
  ],
  faq: [
    { p: "Pensão alimentícia: como pedir?", r: "Na Justiça, na cidade onde mora quem vai receber. Dá pra ir pessoalmente, com advogado ou pela Defensoria Pública. Quem pede prova o parentesco e informa os dados de quem vai pagar. No começo, o juiz já fixa uma pensão provisória." },
    { p: "Pensão alimentícia até que idade?", r: "As leis que lemos não fixam uma idade final. Pela Súmula 358 do STJ, a pensão do filho que fez 18 anos só é cancelada por decisão do juiz, com o filho podendo se manifestar." },
    { p: "Qual o valor da pensão alimentícia?", r: "Não há percentual fixo nas leis que lemos. O juiz fixa na proporção das necessidades de quem recebe e dos recursos de quem paga. A gente não calcula valor de pensão." },
    { p: "Pensão alimentícia atrasada: o que acontece?", r: "Quem recebe pede a cobrança ao juiz. Quem deve tem 3 dias pra pagar, provar que pagou ou justificar. Sem isso, vem protesto e prisão de 1 a 3 meses, pelas até 3 parcelas anteriores ao pedido e as que vencerem depois. Cada parcela prescreve em 2 anos, mas entre pais e filhos o prazo não corre durante o poder familiar." },
    { p: "Como pedir pensão na Defensoria?", r: "Procure a Defensoria Pública do seu estado, que atende de graça quem não pode pagar advogado e também tenta acordo. O acordo referendado pelo defensor vale como título executivo. Leve os documentos e os dados de quem vai pagar." },
    { p: "Grávida pode pedir pensão?", r: "Pode. São os alimentos gravídicos: com indícios da paternidade, o juiz fixa um valor pras despesas da gravidez até o parto. Depois do nascimento, eles viram pensão da criança." },
    { p: "Avó tem que pagar pensão?", r: "Pode ser chamada. Se quem deve em primeiro lugar não consegue pagar tudo, os parentes do grau seguinte, como os avós, podem ser chamados a completar, cada um na proporção dos seus recursos." },
  ],
  ajuda: "Quem não pode pagar advogado procura a Defensoria Pública do estado. Em São Paulo, o Tribunal de Justiça orienta que pedido contra avós, pedido de maior de idade que não seja cônjuge e alimentos gravídicos sejam feitos por advogado, e quem não pode pagar procura a Defensoria ou, onde não houver defensor, a OAB. Revisão, cancelamento e cobrança também passam pelo juiz. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a certidão de nascimento, a decisão do juiz e os outros documentos da família, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Percentual do salário: não está nas leis que lemos, e a gente não calcula valor de pensão.",
    "Idade-limite pra filho estudante, como 24 anos: é tema de jurisprudência que não lemos.",
    "Como cobrar o acordo feito na Defensoria ou em cartório: os artigos do CPC sobre isso não abriram na fonte oficial.",
    "Limite de desconto em folha pra pagar dívida atrasada junto com a parcela.",
    "Lista de documentos de cada Defensoria e tribunal fora de São Paulo.",
    "Pensão entre ex-cônjuges depois do divórcio e pensão pra pessoa idosa.",
    "Investigação de paternidade quando o nome do pai não está na certidão.",
    "Súmula 596 do STJ, sobre a obrigação dos avós: não lemos; o guia usa só o Código Civil.",
    "O portal de súmulas do STJ recusou a leitura automática; lemos a Súmula 358 no Arquivo Cidadão do STJ.",
  ],
  relacionados: ["direitos-da-gestante-e-pre-natal", "bebe-nasceu-registro-e-documentos", "divorcio-extrajudicial", "uniao-estavel-como-fazer"],
};
