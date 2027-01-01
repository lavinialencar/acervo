// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de adoção, então todo passo é inline.
// Os fatos vêm de docs/pesquisa/guia-adocao.md (consulta de 29/11/2026): ECA (Lei 8.069/1990) lido no texto
// atualizado da Câmara dos Deputados e conferido em fragmentos literais no Planalto e na cópia local; CLT, Lei 8.213/1991,
// Código Penal e Código Civil no texto da Câmara; passo a passo da adoção, página e guia do SNA e notícias de novembro
// de 2026 no site do CNJ. Nenhuma data de prazo é calculada: cada prazo conta de um momento diferente, e o tempo na
// fila não tem prazo na lei. O tom é cuidadoso de propósito: o guia mostra a regra e aponta a Vara, sem prometer resultado.
import type { GuiaSite } from "../data/tipos";
import { guiaAdocao as app } from "../../../app/src/data/guias/adocao";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const URL_ECA = "https://www.planalto.gov.br/ccivil_03/leis/l8069.htm";
const ECA = (art: string) => P(`ECA (Lei 8.069/1990), ${art}`, URL_ECA);
const VARA = { nome: "Vara da Infância e Juventude da sua cidade" };
const SNA = { nome: "Sistema Nacional de Adoção e Acolhimento (SNA), do CNJ, com a conta gov.br", url: "https://www.cnj.jus.br/sna" };
const DEFENSORIA = { nome: "Defensoria Pública do seu estado" };

export const guia: GuiaSite = {
  slug: "adocao-como-adotar",
  ordem: 59,
  categoria: "familia",
  app,
  pergunta: "Como adotar uma criança no Brasil: passo a passo",
  tituloSeo: "Como adotar uma criança no Brasil: quem pode e os prazos",
  descricao: "Pode adotar quem é maior de 18 anos, casado ou não, e 16 anos mais velho que a criança. Não tem custas. O passo a passo na Vara da Infância e os prazos.",
  resumo: "Pode adotar quem é maior de 18 anos, de qualquer estado civil, e pelo menos 16 anos mais velho que a criança. O caminho começa na Vara da Infância e Juventude: pedido de habilitação com documentos, estudo da equipe técnica e curso obrigatório. Aprovada a habilitação, você entra no Sistema Nacional de Adoção e Acolhimento do CNJ e é chamado pela ordem e pelo perfil. Os processos da Justiça da Infância não têm custas.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "coracao",
  tema: "filhos",
  linha: {
    titulo: "As etapas, da habilitação à sentença",
    nome: "Quanto tempo leva",
    resumo: "Os prazos máximos da lei",
    nota: "Cada prazo conta de um momento diferente, e a lei não diz de quando contam os 120 dias da habilitação. Os 90 dias são do estágio de convivência; os 15 dias contam do dia seguinte ao fim do estágio. O juiz pode prorrogar a habilitação, o estágio e a ação. O tempo na fila não tem prazo na lei: depende das crianças disponíveis e do perfil. Por isso a gente não calcula datas.",
    marcos: [
      { quando: "Pedido", titulo: "Pré-cadastro e documentos na Vara da Infância", tipoPrazo: "sem_prazo", ancora: "habilitacao" },
      { quando: "Até 120 dias", titulo: "Prazo máximo pra concluir a habilitação", tipoPrazo: "legal", ancora: "habilitacao" },
      { quando: "Na fila", titulo: "Inscrição no SNA, pela ordem e pelo perfil", tipoPrazo: "sem_prazo", ancora: "fila" },
      { quando: "A cada 3 anos", titulo: "Renovar a habilitação enquanto espera", tipoPrazo: "legal", ancora: "habilitacao" },
      { quando: "Até 90 dias", titulo: "Estágio de convivência com a criança", tipoPrazo: "legal", ancora: "convivencia" },
      { quando: "15 dias", titulo: "Pra propor a ação, depois do estágio", tipoPrazo: "legal", ancora: "sentenca" },
      { quando: "Até 120 dias", titulo: "Prazo máximo pra concluir a ação de adoção", tipoPrazo: "legal", ancora: "sentenca" },
    ],
  },
  secoes: [
    {
      id: "quem-pode",
      curto: "Quem pode",
      nome: "Quem pode adotar",
      resumo: "Maior de 18, 16 anos mais velho",
      titulo: "Quem pode adotar, e quem pode ser adotado",
      intro: "As regras estão no Estatuto da Criança e do Adolescente (ECA). O pedido é sempre da própria pessoa: a lei proíbe adoção por procuração.",
      passos: [
        { de: "Maior de 18 anos, casado ou não", prazo: "a partir de 18 anos" },
        { de: "Pelo menos 16 anos mais velho que a criança", prazo: "16 anos de diferença" },
        { de: "Avós e irmãos não adotam" },
        { de: "Em casal: casamento civil ou união estável" },
        { de: "Até 18 anos na data do pedido" },
        { de: "O interesse da criança vem primeiro" },
      ],
    },
    {
      id: "habilitacao",
      curto: "Habilitação",
      nome: "Como começar",
      resumo: "Vara da Infância e pré-cadastro",
      titulo: "Como começar: a habilitação na Vara da Infância",
      intro: "Antes de adotar, a pessoa ou o casal passa pela habilitação: um pedido na Justiça da Infância e da Juventude que avalia o preparo pra adotar. Só depois entra no cadastro.",
      passos: [
        { de: "Começa na Vara da Infância e Juventude", onde: VARA },
        { de: "Pré-cadastro no SNA, pela internet ou na Vara", onde: SNA },
        { de: "Os documentos que a lei pede", onde: VARA },
        { de: "Ministério Público e estudo da equipe técnica" },
        { de: "Curso de preparação obrigatório" },
        { de: "Habilitação concluída em até 120 dias", prazo: "até 120 dias" },
        { de: "Se a habilitação não for aprovada" },
        { de: "A habilitação vale 3 anos e é renovada", onde: VARA, prazo: "a cada 3 anos" },
        { de: "Sem custas, e com Defensoria se precisar", onde: DEFENSORIA },
      ],
    },
    {
      id: "fila",
      curto: "Fila",
      nome: "Na fila",
      resumo: "A ordem, o perfil e a busca ativa",
      titulo: "Na fila do Sistema Nacional de Adoção e Acolhimento",
      intro: "O SNA é o cadastro do CNJ, criado em 2019, que junta as crianças em acolhimento, as que podem ser adotadas e as pessoas habilitadas.",
      passos: [
        { de: "Pela ordem de habilitação e pelo perfil", onde: SNA },
        { de: "O sistema procura uma família toda noite" },
        { de: "Busca ativa e o aplicativo A.dot SNA", prazo: "20 dias" },
        { de: "Prioridade: deficiência, doença crônica e irmãos" },
        { de: "3 recusas sem motivo: nova avaliação" },
      ],
    },
    {
      id: "convivencia",
      curto: "Convivência",
      resumo: "Aproximação e estágio de até 90 dias",
      titulo: "A aproximação e o estágio de convivência",
      passos: [
        { de: "Primeiro, a aproximação" },
        { de: "Estágio de convivência de até 90 dias", prazo: "até 90 dias" },
        { de: "A equipe técnica acompanha" },
        { de: "Quando o estágio pode ser dispensado" },
        { de: "A criança é ouvida" },
      ],
    },
    {
      id: "sentenca",
      curto: "Sentença",
      resumo: "A ação, a nova certidão e o sobrenome",
      titulo: "A ação, a sentença e a nova certidão",
      passos: [
        { de: "15 dias pra propor a ação de adoção", onde: VARA, prazo: "15 dias" },
        { de: "A ação termina em até 120 dias", prazo: "até 120 dias" },
        { de: "A sentença e a nova certidão de nascimento" },
        { de: "O sobrenome e o primeiro nome" },
        { de: "Filho, com todos os direitos" },
        { de: "A adoção não se desfaz" },
        { de: "O direito de conhecer a própria origem" },
      ],
    },
    {
      id: "sem-fila",
      curto: "Parente ou padrasto",
      nome: "Parente, padrasto ou madrasta",
      resumo: "Os 3 casos que dispensam o cadastro",
      titulo: "Adoção sem a fila: parente, padrasto ou madrasta",
      passos: [
        { de: "Só 3 casos dispensam o cadastro", onde: VARA },
        { de: "Padrasto ou madrasta: o vínculo com o pai ou a mãe continua" },
        { de: "Os pais precisam concordar, salvo exceções", prazo: "10 dias" },
        { de: "Sem advogado, em alguns casos" },
      ],
    },
    {
      id: "entrega",
      curto: "Entrega voluntária",
      resumo: "Na Justiça da Infância, com sigilo",
      titulo: "Quando a mãe quer entregar o bebê para adoção",
      intro: "A lei protege a mãe que decide entregar o filho e leva o caso à Justiça da Infância. Fora dos 3 casos da lei, a adoção passa pelo cadastro.",
      passos: [
        { de: "A entrega é feita na Justiça da Infância", onde: VARA },
        { de: "A mãe tem direito a sigilo" },
        { de: "Se os pais desistirem depois do parto", prazo: "180 dias" },
        { de: "Entregar criança em troca de pagamento é crime" },
      ],
    },
    {
      id: "apadrinhar",
      curto: "Apadrinhar",
      resumo: "O que é e quem pode apadrinhar",
      titulo: "Apadrinhar não é adotar",
      passos: [
        { de: "O apadrinhamento de quem está em acolhimento" },
      ],
    },
    {
      id: "licencas",
      curto: "Licenças",
      resumo: "Salário-maternidade de 120 dias",
      titulo: "Licença e salário-maternidade de quem adota",
      intro: "Quem adota tem licença e benefício como quem tem filho. Os detalhes estão nos guias do salário-maternidade e da licença-paternidade.",
      passos: [
        { de: "Licença-maternidade na adoção" },
        { de: "Salário-maternidade pago pelo INSS", prazo: "120 dias" },
      ],
    },
  ],
  checklist: {
    titulo: "Documentos pra pedir a habilitação",
    itens: [
      "Qualificação completa e dados da família",
      "Cópia autenticada da certidão de nascimento ou de casamento, ou declaração da união estável",
      "Cópia da identidade e do CPF",
      "Comprovante de renda e de residência",
      "Atestados de sanidade física e mental",
      "Certidão de antecedentes criminais",
      "Certidão negativa de distribuição cível",
      "Se fez o pré-cadastro no SNA: o número de protocolo",
    ],
  },
  cuidados: [
    { titulo: "Adoção é pra sempre", texto: "A lei diz que a adoção é irrevogável. Desistir da guarda ou devolver a criança depois da sentença tira a pessoa dos cadastros." },
    { titulo: "Acerto direto não é o caminho da lei", texto: "A mãe que quer entregar o filho é encaminhada à Justiça da Infância. Fora dos 3 casos da lei, a adoção passa pelo cadastro. Entregar criança por pagamento e registrar como seu o filho de outra pessoa são crimes." },
    { titulo: "Apadrinhar não é adotar", texto: "Quem quer conviver com uma criança em acolhimento sem adotar tem o apadrinhamento, previsto no ECA, com as regras de cada programa." },
    { titulo: "Adoção de criança de outro país", texto: "A adoção internacional tem regras próprias no ECA e na Convenção de Haia, que este guia não detalha." },
  ],
  faq: [
    { p: "Quem pode adotar uma criança no Brasil?", r: "Quem é maior de 18 anos, de qualquer estado civil, e pelo menos 16 anos mais velho que a criança. Avós e irmãos da criança não podem adotar. Pra adotar em casal, é preciso casamento civil ou união estável." },
    { p: "Pode adotar uma criança sendo solteira?", r: "Pode. A lei diz que podem adotar os maiores de 18 anos, independentemente do estado civil. Vale também pra homem solteiro." },
    { p: "Quanto custa adotar uma criança no Brasil?", r: "As ações da Justiça da Infância e da Juventude não têm custas, salvo má-fé, e o CNJ diz que o processo de adoção é gratuito. Quem precisa tem assistência gratuita da Defensoria Pública." },
    { p: "Quanto tempo demora para adotar uma criança?", r: "A lei fixa máximos por etapa: 120 dias pra habilitação e 120 dias pra ação de adoção, e até 90 dias de estágio de convivência, todos prorrogáveis. O tempo na fila não tem prazo: depende das crianças disponíveis e do perfil escolhido." },
    { p: "Como fazer o cadastro para adotar uma criança?", r: "Pelo pré-cadastro no Sistema Nacional de Adoção e Acolhimento, com a conta gov.br, onde ele já funciona, ou na Vara da Infância. Com o protocolo e os documentos, você pede a habilitação na Vara. Só depois de aprovado entra no cadastro." },
    { p: "Como adotar uma criança direto com a mãe?", r: "A lei manda a gestante ou mãe que quer entregar o filho ser encaminhada à Justiça da Infância. Sem cadastro, a adoção só é concedida em 3 casos: pelo cônjuge ou companheiro do pai ou da mãe, por parente com vínculo, ou por quem tem a guarda legal de criança maior de 3 anos. Entregar criança por pagamento é crime." },
    { p: "Casal homoafetivo pode adotar uma criança?", r: "Pra adoção em casal, o ECA exige casamento civil ou união estável, com família estável, e não fala em sexo dos adotantes. O casamento civil e a união estável de pessoas do mesmo sexo têm regras do CNJ, nos guias de casamento civil e de união estável." },
  ],
  ajuda: "A Vara da Infância e Juventude da sua cidade orienta sobre a habilitação, os documentos e o curso. Quem não tem como pagar advogado conta com a Defensoria Pública, de graça. O Ministério Público acompanha os pedidos de habilitação e o cadastro. Este guia organiza as regras e aponta a lei. Ele não substitui o atendimento da Vara.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, os documentos da habilitação, o protocolo e a sentença. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se o pedido de habilitação exige advogado: o ECA não diz com essas palavras, e o CNJ orienta ir à Vara com os documentos.",
    "Documentos extras pedidos em cada estado, e como é o curso em cada Vara.",
    "Quanto tempo se espera na fila: depende do perfil e das crianças disponíveis; não lemos estatística do SNA pra este guia.",
    "Resolução CNJ 289/2019, que regula o SNA: não lemos o texto.",
    "Texto da decisão do CNJ de novembro de 2026 sobre racismo nos cursos: lemos só a notícia do CNJ.",
    "Adoção internacional (ECA, arts. 51 a 52-D): não lemos pra este guia.",
    "Norma específica sobre adoção por casal do mesmo sexo: não lemos.",
    "Se os 15 dias pra propor a ação valem em todo caso de adoção: a regra está no artigo da entrega voluntária, e o CNJ a repete pra todos.",
    "De quando contam os 120 dias da habilitação: a lei não diz.",
  ],
  relacionados: ["salario-maternidade-quem-tem-direito", "licenca-paternidade-quantos-dias", "bebe-nasceu-registro-e-documentos", "guarda-compartilhada-como-funciona", "uniao-estavel-como-fazer", "casamento-civil-documentos"],
};
