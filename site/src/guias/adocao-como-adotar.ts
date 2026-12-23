// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de adoção, então todo passo é inline.
// Os fatos vêm de docs/pesquisa/guia-adocao.md (consulta de 29/11/2026): ECA (Lei 8.069/1990) lido no texto
// atualizado da Câmara dos Deputados e conferido em fragmentos literais no Planalto e na cópia local; CLT, Lei 8.213/1991,
// Código Penal e Código Civil no texto da Câmara; passo a passo da adoção, página e guia do SNA e notícias de novembro
// de 2026 no site do CNJ. Nenhuma data de prazo é calculada: cada prazo conta de um momento diferente, e o tempo na
// fila não tem prazo na lei. O tom é cuidadoso de propósito: o guia mostra a regra e aponta a Vara, sem prometer resultado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const URL_ECA = "https://www.planalto.gov.br/ccivil_03/leis/l8069.htm";
const ECA = (art: string) => P(`ECA (Lei 8.069/1990), ${art}`, URL_ECA);
const PASSO = "CNJ, página Como adotar uma criança no Brasil: passo a passo";
const URL_PASSO = "https://www.cnj.jus.br/programas-e-acoes/adocao/passo-a-passo-da-adocao/";
const GUIA_SNA = P("CNJ, Guia de utilização do SNA para pretendentes à adoção (2023)", "https://www.cnj.jus.br/wp-content/uploads/2023/12/guia-de-uso-do-sna-pelos-pretendentes-habilitados-ou-interessados-em-iniciar-1.pdf");
const ADOT = "CNJ, notícia de 09/11/2026 sobre o aplicativo A.dot SNA";
const RACISMO = "CNJ, notícia de 11/11/2026 sobre racismo na adoção";
const CAMARA = (lei: string, url: string) => P(lei, url);
const URL_CLT = "https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-5452-1-maio-1943-415500-normaatualizada-pe.html";
const URL_8213 = "https://www2.camara.leg.br/legin/fed/lei/1991/lei-8213-24-julho-1991-363650-normaatualizada-pl.html";
const VARA = { nome: "Vara da Infância e Juventude da sua cidade" };
const SNA = { nome: "Sistema Nacional de Adoção e Acolhimento (SNA), do CNJ, com a conta gov.br", url: "https://www.cnj.jus.br/sna" };
const DEFENSORIA = { nome: "Defensoria Pública do seu estado" };

export const guia: GuiaSite = {
  slug: "adocao-como-adotar",
  ordem: 59,
  categoria: "familia",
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
        {
          titulo: "Maior de 18 anos, casado ou não",
          texto: "Pode adotar quem é maior de 18 anos, qualquer que seja o estado civil: solteiro, casado, em união estável, divorciado ou viúvo. O CNJ diz que a idade mínima pra se habilitar é 18 anos.",
          prazo: "a partir de 18 anos",
          tipoPrazo: "sem_prazo",
          fonte: { ...ECA("art. 42, caput"), nome: `ECA (Lei 8.069/1990), art. 42, caput, e ${PASSO}` },
        },
        {
          titulo: "Pelo menos 16 anos mais velho que a criança",
          texto: "Quem adota tem de ser pelo menos 16 anos mais velho do que quem é adotado.",
          prazo: "16 anos de diferença",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 42, § 3º"),
        },
        {
          titulo: "Avós e irmãos não adotam",
          texto: "Não podem adotar os ascendentes, como avós e bisavós, nem os irmãos da criança. Outros parentes não estão nessa proibição, e o parente com quem a criança tem vínculo é um dos casos que dispensam a fila.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 42, § 1º, e art. 50, § 13, II"),
        },
        {
          titulo: "Em casal: casamento civil ou união estável",
          texto: "Pra adotar em casal, é preciso ser casado no civil ou viver em união estável, com a estabilidade da família comprovada. Divorciados e ex-companheiros podem adotar juntos se o estágio de convivência começou quando ainda viviam juntos, se combinarem guarda e visitas e se a criança tiver vínculo com quem não fica com a guarda.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 42, §§ 2º e 4º"),
        },
        {
          titulo: "Até 18 anos na data do pedido",
          texto: "A criança ou o adolescente tem de ter no máximo 18 anos na data do pedido, salvo se já está sob a guarda ou a tutela de quem adota. A adoção de maior de 18 anos também existe, por sentença do juiz, com as regras do ECA no que couber.",
          tipoPrazo: "sem_prazo",
          fonte: { ...ECA("art. 40"), nome: "ECA (Lei 8.069/1990), art. 40, e Código Civil, art. 1.619" },
        },
        {
          titulo: "O interesse da criança vem primeiro",
          texto: "A adoção só é concedida quando traz vantagens reais pra criança e tem motivo legítimo. Se os interesses dela batem com os de outras pessoas, até dos pais biológicos, valem os da criança. A lei chama a adoção de medida excepcional: ela vem quando não dá pra criança ficar com a família de origem ou com os parentes próximos.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 39, §§ 1º a 3º, e art. 43"),
        },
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
        {
          titulo: "Começa na Vara da Infância e Juventude",
          texto: "Os pedidos de adoção são da Justiça da Infância e da Juventude. O CNJ orienta procurar o fórum ou a Vara da Infância e Juventude da sua cidade ou região, levando os documentos.",
          tipoPrazo: "sem_prazo",
          onde: VARA,
          fonte: { ...ECA("art. 148, III"), nome: `ECA (Lei 8.069/1990), art. 148, III, e ${PASSO}` },
        },
        {
          titulo: "Pré-cadastro no SNA, pela internet ou na Vara",
          texto: "Onde o Sistema Nacional de Adoção e Acolhimento já funciona, dá pra fazer um pré-cadastro com seus dados, os da família e o perfil da criança que deseja. O acesso é com a conta gov.br, no site do SNA, e o pré-cadastro pode ser online ou presencial. No fim, você anota o número de protocolo e leva à Vara da Infância pra começar a habilitação.",
          tipoPrazo: "regulamento",
          onde: SNA,
          fonte: { ...GUIA_SNA, nome: `CNJ, Guia de utilização do SNA para pretendentes à adoção (2023), e ${PASSO}` },
        },
        {
          titulo: "Os documentos que a lei pede",
          texto: "O pedido de habilitação vai com sua qualificação completa, os dados da família e os documentos abaixo. O CNJ avisa que cada estado pode pedir outros, e a lista completa sai da Vara.",
          tipoPrazo: "sem_prazo",
          onde: VARA,
          documentos: [
            "Cópia autenticada da certidão de nascimento ou de casamento, ou declaração da união estável",
            "Cópia da identidade e do CPF",
            "Comprovante de renda e de residência",
            "Atestados de sanidade física e mental",
            "Certidão de antecedentes criminais",
            "Certidão negativa de distribuição cível",
          ],
          fonte: { ...ECA("art. 197-A"), nome: `ECA (Lei 8.069/1990), art. 197-A, e ${PASSO}` },
        },
        {
          titulo: "Ministério Público e estudo da equipe técnica",
          texto: "O juiz manda o pedido ao Ministério Público, que pode pedir mais documentos, perguntas pra equipe ou uma audiência. Uma equipe interprofissional da Justiça faz o estudo psicossocial, pra avaliar a capacidade e o preparo pra ser pai ou mãe.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("arts. 197-B e 197-C, caput"),
        },
        {
          titulo: "Curso de preparação obrigatório",
          texto: "A participação num programa de preparação da Justiça da Infância é obrigatória. Ele inclui preparação psicológica e orientação sobre adoção inter-racial, de crianças com deficiência, doença crônica ou necessidade específica de saúde, e de grupos de irmãos. Quando possível, inclui contato com crianças em acolhimento. Em novembro de 2026, o CNJ decidiu incluir discussão sobre racismo nesses cursos.",
          tipoPrazo: "sem_prazo",
          fonte: { ...ECA("art. 197-C, §§ 1º e 2º"), nome: `ECA (Lei 8.069/1990), art. 197-C, §§ 1º e 2º, e ${RACISMO}` },
        },
        {
          titulo: "Habilitação concluída em até 120 dias",
          texto: "Com o estudo, o curso e o parecer do Ministério Público, o juiz decide se aprova a habilitação. A lei fixa 120 dias como prazo máximo pra concluir a habilitação, que o juiz pode prorrogar por igual período, com decisão fundamentada.",
          prazo: "até 120 dias",
          tipoPrazo: "legal",
          fonte: ECA("arts. 197-D e 197-F"),
        },
        {
          titulo: "Se a habilitação não for aprovada",
          texto: "O CNJ diz que estilo de vida incompatível com a criação de uma criança, ou motivo equivocado, como aplacar a solidão, superar a perda de alguém ou uma crise no casamento, pode impedir a adoção. E diz que dá pra se adequar e começar o processo de novo.",
          tipoPrazo: "sem_prazo",
          fonte: P(PASSO, URL_PASSO),
        },
        {
          titulo: "A habilitação vale 3 anos e é renovada",
          texto: "A habilitação tem de ser renovada pelo menos a cada 3 anos, com avaliação da equipe técnica. O CNJ recomenda pedir a renovação na Vara quando faltarem 120 dias pro vencimento, pra o cadastro não ficar inativo. Quem já adotou e se candidata de novo não precisa renovar: basta a avaliação da equipe.",
          prazo: "a cada 3 anos",
          tipoPrazo: "legal",
          onde: VARA,
          fonte: { ...ECA("art. 197-E, §§ 2º e 3º"), nome: `ECA (Lei 8.069/1990), art. 197-E, §§ 2º e 3º, e ${PASSO}` },
        },
        {
          titulo: "Sem custas, e com Defensoria se precisar",
          texto: "As ações da Justiça da Infância e da Juventude não têm custas nem emolumentos, salvo má-fé, e o CNJ diz que a adoção é gratuita. Quem precisa tem assistência judiciária gratuita, por defensor público ou advogado nomeado.",
          tipoPrazo: "sem_prazo",
          onde: DEFENSORIA,
          fonte: { ...ECA("art. 141, §§ 1º e 2º"), nome: `ECA (Lei 8.069/1990), art. 141, §§ 1º e 2º, e ${PASSO}` },
        },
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
        {
          titulo: "Pela ordem de habilitação e pelo perfil",
          texto: "Aprovada a habilitação, você entra nos cadastros, e a chamada segue a ordem das habilitações e as crianças disponíveis. O SNA mostra sua posição na fila, que depende do tipo de habilitação: municipal, estadual ou nacional. O perfil desejado pode ser revisto com pedido na Vara.",
          tipoPrazo: "sem_prazo",
          onde: SNA,
          fonte: { ...ECA("art. 197-E, caput"), nome: "ECA (Lei 8.069/1990), art. 197-E, caput, e CNJ, Guia de utilização do SNA para pretendentes à adoção (2023)" },
        },
        {
          titulo: "O sistema procura uma família toda noite",
          texto: "Pelo guia do CNJ, toda noite o SNA procura pretendentes pras crianças aptas à adoção, respeitando a ordem. Quando há vínculo, a Vara da criança entra em contato, conta a história de vida dela e, se houver interesse, permite a aproximação. O CNJ diz que é importante manter os contatos do cadastro atualizados, porque é por eles que a Justiça chama.",
          tipoPrazo: "regulamento",
          fonte: { ...GUIA_SNA, nome: `CNJ, Guia de utilização do SNA para pretendentes à adoção (2023), e ${PASSO}` },
        },
        {
          titulo: "Busca ativa e o aplicativo A.dot SNA",
          texto: "Quem já está habilitado pode usar a busca ativa, que mostra crianças e adolescentes fora do perfil escolhido, como os mais velhos, com deficiência ou em grupo de irmãos. Dá pra manifestar interesse por uma criança ou um grupo de irmãos de cada vez, e a manifestação não pode ser cancelada por 20 dias. O aplicativo A.dot SNA, do CNJ, entra com a conta gov.br e só aceita quem já está habilitado. Ele não substitui as etapas da Justiça.",
          prazo: "20 dias",
          tipoPrazo: "regulamento",
          fonte: { ...GUIA_SNA, nome: `CNJ, Guia de utilização do SNA para pretendentes à adoção (2023), e ${ADOT}` },
        },
        {
          titulo: "Prioridade: deficiência, doença crônica e irmãos",
          texto: "Quem quer adotar criança ou adolescente com deficiência, doença crônica ou necessidade específica de saúde, ou grupo de irmãos, tem prioridade no cadastro. O processo de adoção de criança com deficiência ou doença crônica também anda com prioridade. Irmãos ficam com a mesma família, salvo risco de abuso ou outra situação excepcional.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 28, § 4º, art. 47, § 9º, e art. 50, § 15"),
        },
        {
          titulo: "3 recusas sem motivo: nova avaliação",
          texto: "Depois de 3 recusas sem justificativa de crianças indicadas dentro do perfil escolhido, a habilitação é reavaliada.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 197-E, § 4º"),
        },
      ],
    },
    {
      id: "convivencia",
      curto: "Convivência",
      resumo: "Aproximação e estágio de até 90 dias",
      titulo: "A aproximação e o estágio de convivência",
      passos: [
        {
          titulo: "Primeiro, a aproximação",
          texto: "Pelo passo a passo do CNJ, quem é chamado conhece a história de vida da criança e, se houver interesse, começa a aproximação, com visitas ao abrigo onde ela mora e pequenos passeios, acompanhados pela Justiça e pela equipe técnica.",
          tipoPrazo: "sem_prazo",
          fonte: P(PASSO, URL_PASSO),
        },
        {
          titulo: "Estágio de convivência de até 90 dias",
          texto: "A adoção vem depois de um estágio de convivência de no máximo 90 dias, conforme a idade da criança e o caso. Segundo o CNJ, nessa fase a criança passa a morar com a família. O juiz pode prorrogar por até igual período, com decisão fundamentada. O estágio é feito no Brasil, de preferência na cidade onde a criança mora.",
          prazo: "até 90 dias",
          tipoPrazo: "legal",
          fonte: { ...ECA("art. 46, caput, §§ 2º-A e 5º"), nome: `ECA (Lei 8.069/1990), art. 46, caput, §§ 2º-A e 5º, e ${PASSO}` },
        },
        {
          titulo: "A equipe técnica acompanha",
          texto: "O estágio é acompanhado pela equipe interprofissional da Justiça da Infância, que faz um relatório sobre a adoção pro juiz.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 46, § 4º"),
        },
        {
          titulo: "Quando o estágio pode ser dispensado",
          texto: "O estágio pode ser dispensado se a criança já está sob a tutela ou a guarda legal de quem adota há tempo suficiente pra avaliar o vínculo. Só cuidar da criança, sem guarda legal (a guarda de fato), não basta pra dispensar.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 46, §§ 1º e 2º"),
        },
        {
          titulo: "A criança é ouvida",
          texto: "Sempre que possível, a criança é ouvida pela equipe, e a opinião dela é considerada. Maior de 12 anos tem de concordar com a adoção, em audiência.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 28, §§ 1º e 2º, e art. 45, § 2º"),
        },
      ],
    },
    {
      id: "sentenca",
      curto: "Sentença",
      resumo: "A ação, a nova certidão e o sobrenome",
      titulo: "A ação, a sentença e a nova certidão",
      passos: [
        {
          titulo: "15 dias pra propor a ação de adoção",
          texto: "Terminado o estágio, quem tem a guarda tem 15 dias pra propor a ação de adoção, contados do dia seguinte ao fim do estágio. A regra está no artigo do ECA sobre a entrega voluntária, e o passo a passo do CNJ a repete pra todos os pretendentes.",
          prazo: "15 dias",
          tipoPrazo: "legal",
          onde: VARA,
          fonte: { ...ECA("art. 19-A, § 7º"), nome: `ECA (Lei 8.069/1990), art. 19-A, § 7º, e ${PASSO}` },
        },
        {
          titulo: "A ação termina em até 120 dias",
          texto: "A lei fixa 120 dias como prazo máximo pra concluir a ação de adoção, prorrogável uma única vez pelo mesmo tempo, com decisão fundamentada do juiz.",
          prazo: "até 120 dias",
          tipoPrazo: "legal",
          fonte: ECA("art. 47, § 10"),
        },
        {
          titulo: "A sentença e a nova certidão de nascimento",
          texto: "A adoção vale a partir da sentença definitiva. A sentença vai ao cartório, que faz um novo registro com os adotantes como pais e cancela o original. A certidão não pode ter nenhuma observação sobre a adoção. A pedido de quem adota, o registro novo pode ser feito no cartório da cidade onde mora.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 47, caput e §§ 1º a 4º e 7º"),
        },
        {
          titulo: "O sobrenome e o primeiro nome",
          texto: "A criança recebe o sobrenome de quem adota. A pedido, o juiz pode mudar também o primeiro nome; se quem pede é o adotante, a criança tem de ser ouvida.",
          tipoPrazo: "sem_prazo",
          fonte: { ...ECA("art. 47, §§ 5º e 6º"), nome: `ECA (Lei 8.069/1990), art. 47, §§ 5º e 6º, e ${PASSO}` },
        },
        {
          titulo: "Filho, com todos os direitos",
          texto: "O adotado passa a ser filho, com os mesmos direitos e deveres, inclusive de herança, e deixa de ter vínculo com os pais e parentes de origem, salvo os impedimentos pra casar. A lei proíbe qualquer distinção entre filho adotivo e os outros.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("arts. 20 e 41, caput"),
        },
        {
          titulo: "A adoção não se desfaz",
          texto: "A adoção é irrevogável. A morte de quem adotou não devolve o poder familiar aos pais de origem. Desistir da guarda pra adoção, ou devolver a criança depois da sentença, tira a pessoa dos cadastros e impede renovar a habilitação, salvo decisão do juiz.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 39, § 1º, art. 49 e art. 197-E, § 5º"),
        },
        {
          titulo: "O direito de conhecer a própria origem",
          texto: "Depois dos 18 anos, o adotado tem direito de conhecer sua origem biológica e de ver todo o processo de adoção. Antes disso, pode ter acesso a pedido dele, com orientação jurídica e psicológica.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 48"),
        },
      ],
    },
    {
      id: "sem-fila",
      curto: "Parente ou padrasto",
      nome: "Parente, padrasto ou madrasta",
      resumo: "Os 3 casos que dispensam o cadastro",
      titulo: "Adoção sem a fila: parente, padrasto ou madrasta",
      passos: [
        {
          titulo: "Só 3 casos dispensam o cadastro",
          texto: "Quem mora no Brasil e não está no cadastro só pode adotar em 3 casos: na adoção unilateral, quando alguém adota o filho do marido, da esposa ou do companheiro; quando quem pede é parente com quem a criança tem vínculo de afinidade e afeto; e quando quem pede tem a tutela ou a guarda legal de criança maior de 3 anos ou de adolescente, se a convivência mostra o vínculo e não há má-fé. Mesmo nesses casos, é preciso provar no processo os requisitos da adoção.",
          tipoPrazo: "sem_prazo",
          onde: VARA,
          fonte: ECA("art. 50, §§ 13 e 14"),
        },
        {
          titulo: "Padrasto ou madrasta: o vínculo com o pai ou a mãe continua",
          texto: "Quando alguém adota o filho do cônjuge ou do companheiro, a criança continua filha deste e parente da família dele.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 41, § 1º"),
        },
        {
          titulo: "Os pais precisam concordar, salvo exceções",
          texto: "A adoção depende do consentimento dos pais ou do representante legal da criança. Ele é dispensado se os pais são desconhecidos ou perderam o poder familiar. O consentimento só vale se for dado depois do nascimento e confirmado em audiência, e pode ser retirado até essa audiência. Depois da sentença que extingue o poder familiar, os pais ainda têm 10 dias pra se arrepender.",
          prazo: "10 dias",
          tipoPrazo: "legal",
          fonte: ECA("art. 45 e art. 166, §§ 4º a 6º"),
        },
        {
          titulo: "Sem advogado, em alguns casos",
          texto: "Se os pais morreram, perderam ou tiveram suspenso o poder familiar, ou concordaram expressamente com o pedido, ele pode ser feito direto no cartório, em petição assinada por quem quer adotar, sem advogado.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 166, caput"),
        },
      ],
    },
    {
      id: "entrega",
      curto: "Entrega voluntária",
      resumo: "Na Justiça da Infância, com sigilo",
      titulo: "Quando a mãe quer entregar o bebê para adoção",
      intro: "A lei protege a mãe que decide entregar o filho e leva o caso à Justiça da Infância. Fora dos 3 casos da lei, a adoção passa pelo cadastro.",
      passos: [
        {
          titulo: "A entrega é feita na Justiça da Infância",
          texto: "A gestante ou a mãe que quer entregar o filho pra adoção, antes ou logo depois do parto, é encaminhada à Justiça da Infância e da Juventude, sem constrangimento. Ela é ouvida pela equipe técnica e, se concordar, pode ser encaminhada à rede pública de saúde e de assistência social.",
          tipoPrazo: "sem_prazo",
          onde: VARA,
          fonte: ECA("art. 13, § 1º, e art. 19-A, caput, §§ 1º e 2º"),
        },
        {
          titulo: "A mãe tem direito a sigilo",
          texto: "A mãe tem direito ao sigilo sobre o nascimento, e a entrega é feita com sigilo, respeitado o direito do adotado de conhecer a origem. Antes, a Justiça procura a família extensa, por até 90 dias, prorrogáveis.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 19-A, §§ 3º, 5º e 9º"),
        },
        {
          titulo: "Se os pais desistirem depois do parto",
          texto: "Se os pais desistem da entrega depois do nascimento, na audiência ou perante a equipe, a criança fica com eles, e a Justiça da Infância acompanha a família por 180 dias.",
          prazo: "180 dias",
          tipoPrazo: "legal",
          fonte: ECA("art. 19-A, § 8º"),
        },
        {
          titulo: "Entregar criança em troca de pagamento é crime",
          texto: "O ECA trata como crime prometer ou entregar filho a outra pessoa em troca de pagamento ou recompensa, e também oferecer ou pagar. O Código Penal trata como crime registrar como seu o filho de outra pessoa.",
          tipoPrazo: "sem_prazo",
          fonte: { ...ECA("art. 238"), nome: "ECA (Lei 8.069/1990), art. 238, e Código Penal, art. 242" },
        },
      ],
    },
    {
      id: "apadrinhar",
      curto: "Apadrinhar",
      resumo: "O que é e quem pode apadrinhar",
      titulo: "Apadrinhar não é adotar",
      passos: [
        {
          titulo: "O apadrinhamento de quem está em acolhimento",
          texto: "Criança ou adolescente em acolhimento pode participar de programa de apadrinhamento, que cria vínculos fora da instituição pra convivência e ajuda no desenvolvimento. Pode ser padrinho ou madrinha quem é maior de 18 anos e não está no cadastro de adoção, seguindo as regras do programa. Cada programa define o perfil das crianças, com prioridade pra quem tem pouca chance de voltar à família ou de ser adotado.",
          tipoPrazo: "sem_prazo",
          fonte: ECA("art. 19-B"),
        },
      ],
    },
    {
      id: "licencas",
      curto: "Licenças",
      resumo: "Salário-maternidade de 120 dias",
      titulo: "Licença e salário-maternidade de quem adota",
      intro: "Quem adota tem licença e benefício como quem tem filho. Os detalhes estão nos guias do salário-maternidade e da licença-paternidade.",
      passos: [
        {
          titulo: "Licença-maternidade na adoção",
          texto: "A empregada que adota ou obtém guarda judicial pra adoção tem licença-maternidade nos termos da CLT, com a apresentação do termo judicial de guarda. Até 31/12/2026, na adoção em casal só um dos dois tem a licença-maternidade. A partir de 1º/01/2027 (Lei 15.371/2026), um tem licença-maternidade e o outro, licença-paternidade. A regra vale, no que couber, pro empregado que adota.",
          tipoPrazo: "sem_prazo",
          fonte: CAMARA("CLT, arts. 392-A e 392-C; Lei 15.371/2026, que muda o § 5º do art. 392-A em 2027", URL_CLT),
        },
        {
          titulo: "Salário-maternidade pago pelo INSS",
          texto: "Quem é segurado do INSS e adota ou obtém guarda judicial pra adoção de criança tem salário-maternidade por 120 dias, pago direto pela Previdência. Só um dos adotantes recebe pelo mesmo processo.",
          prazo: "120 dias",
          tipoPrazo: "legal",
          fonte: CAMARA("Lei 8.213/1991, art. 71-A, caput e §§ 1º e 2º", URL_8213),
        },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os documentos da habilitação, o protocolo e a sentença, e avisa o que vence, como a validade de um documento.",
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
