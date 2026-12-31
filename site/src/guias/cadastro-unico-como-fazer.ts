// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia do Cadastro Único, então todo passo é
// inline. Os fatos vêm de docs/pesquisa/guia-cadastro-unico.md (consulta de 29/11/2026): Decreto 11.016/2022 e Leis
// 8.742/1993, 15.077/2024, 14.601/2023 e 12.212/2010 no Planalto; Portaria MC 810/2022 no texto consolidado pelo
// MDS em dezembro de 2025 (com a Portaria MDS 1.133/2025, que tornou o CPF obrigatório pra todos); páginas e
// informes do MDS e serviços do gov.br. O endereço do posto é de cada município e não entra aqui. Nenhuma renda
// por pessoa é calculada, de propósito.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const URL_DEC = "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/decreto/d11016.htm";
const URL_PORT = "https://www.gov.br/mds/pt-br/acesso-a-informacao/legislacao/portaria/Portaria_N_810_texto_consolidado_dezembro_2025.pdf";
const DEC = (art: string) => P(`Decreto 11.016/2022, ${art}`, URL_DEC);
const PORT = (art: string) => P(`Portaria MC 810/2022, ${art}, no texto consolidado pelo MDS em dezembro de 2025`, URL_PORT);
const L15077 = (art: string) => P(`Lei 15.077/2024, ${art}`, "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L15077.htm");
const LOAS = (art: string) => P(`Lei 8.742/1993 (LOAS), ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/l8742.htm");
const L14601 = P("Lei 14.601/2023 (Bolsa Família), art. 5º", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14601.htm");
const L12212 = P("Lei 12.212/2010 (Tarifa Social), art. 2º, I e II, e art. 4º, parágrafo único", "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12212.htm");
const MDS = P("MDS, página Cadastro Único", "https://www.gov.br/mds/pt-br/acoes-e-programas/cadastro-unico");
const APP_MDS = P("MDS, página Aplicativo Cadastro Único", "https://www.gov.br/mds/pt-br/acoes-e-programas/cadastro-unico/paginas/app-cadunico");
const SERVICO = P("gov.br, serviço Inscrever-se no Cadastro Único", "https://www.gov.br/pt-br/servicos/inscrever-se-no-cadastro-unico-para-programas-sociais-do-governo-federal");
const COMPROVANTE = P("gov.br, serviço Emitir comprovante do Cadastro Único", "https://www.gov.br/pt-br/servicos/emitir-comprovante-do-cadastro-unico");
const INFORME79 = P("MDS, Informe Cadastro Único nº 79, de 09/12/2025", "https://www.gov.br/mds/pt-br/acoes-e-programas/cadastro-unico/informes/2025/informe_cadastro_unico_n_79.pdf");
const INFORME80 = P("MDS, Informe Cadastro Único nº 80, de 18/12/2025", "https://www.gov.br/mds/pt-br/acoes-e-programas/cadastro-unico/informes/2025/informe_cadastro_unico_n_80.pdf");
const POSTO = { nome: "Posto do Cadastro Único ou CRAS da sua cidade" };
const APP = { nome: "App Cadastro Único ou site cadunico.dataprev.gov.br", url: "https://cadunico.dataprev.gov.br/" };

export const guia: GuiaSite = {
  slug: "cadastro-unico-como-fazer",
  ordem: 57,
  categoria: "familia",
  pergunta: "Cadastro Único: como fazer, quem pode e como atualizar",
  tituloSeo: "Cadastro Único: como fazer, documentos e atualização",
  descricao: "Família com renda de até meio salário mínimo por pessoa se inscreve de graça na prefeitura ou no CRAS. O que levar e a atualização a cada 24 meses.",
  resumo: "O Cadastro Único é o registro das famílias de baixa renda do governo federal, feito de graça pela prefeitura. Ele é a porta de entrada do Bolsa Família, do BPC, da Tarifa Social de energia e de outros programas. Pode se inscrever a família com renda de até meio salário mínimo por pessoa. Desde dezembro de 2025, o CPF de todos da família é obrigatório. A gente não calcula a renda de ninguém.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "cartao",
  tema: "beneficio",
  linha: {
    titulo: "Contado da última atualização do cadastro",
    resumo: "A partir da última atualização",
    rotuloData: "Quando foi a última atualização do cadastro?",
    nota: "A data da última atualização aparece no comprovante e no app Cadastro Único. Se o cadastro nunca foi atualizado, os prazos contam da inclusão. Nada sai do seu aparelho.",
    marcos: [
      { quando: "na atualização", titulo: "Cadastro em dia: a contagem recomeça", tipoPrazo: "regulamento", ancora: "atualizar" },
      { quando: "18 meses", meses: 18, titulo: "A família já pode ser convocada pra atualizar", tipoPrazo: "regulamento", ancora: "atualizar" },
      { quando: "24 meses", meses: 24, titulo: "Fim do prazo máximo pra atualizar", tipoPrazo: "legal", ancora: "atualizar" },
      { quando: "48 meses", meses: 48, titulo: "O cadastro pode ser excluído", tipoPrazo: "regulamento", ancora: "atualizar" },
    ],
  },
  secoes: [
    {
      id: "o-que-e",
      curto: "O que é",
      resumo: "O registro das famílias de baixa renda",
      titulo: "O que é o Cadastro Único",
      passos: [
        {
          titulo: "O registro das famílias de baixa renda",
          texto: "É o registro que o governo usa pra identificar as famílias de baixa renda e saber como elas vivem. Ele foi criado pelo governo federal, e quem faz e atualiza o cadastro é a prefeitura, de graça.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("art. 2º"), nome: "Decreto 11.016/2022, art. 2º, e gov.br, serviço Inscrever-se no Cadastro Único" },
        },
        {
          titulo: "Estar no cadastro é o primeiro passo, não o benefício",
          texto: "O gov.br diz que, com o cadastro feito ou atualizado, a família pode tentar participar de vários programas sociais, e que cada programa tem uma exigência diferente.",
          tipoPrazo: "sem_prazo",
          fonte: SERVICO,
        },
      ],
    },
    {
      id: "quem",
      curto: "Quem pode",
      resumo: "Até meio salário mínimo por pessoa",
      titulo: "Quem pode se inscrever",
      passos: [
        {
          titulo: "Renda de até meio salário mínimo por pessoa",
          texto: "Pode se inscrever a família de baixa renda: a que tem renda mensal por pessoa de até meio salário mínimo. A renda por pessoa é a renda da família no mês dividida pelo número de pessoas da família. A gente não faz essa conta.",
          prazo: "até meio salário mínimo",
          tipoPrazo: "sem_prazo",
          fonte: DEC("art. 5º, II e VII"),
        },
        {
          titulo: "O que não entra na renda",
          texto: "Ficam fora da soma os benefícios assistenciais eventuais e temporários, a indenização por rompimento de barragem e os valores de programas assistenciais de transferência de renda. O BPC é a exceção: ele entra na renda. A renda eventual ou sazonal só sai da conta na forma que uma norma do ministério definir, e não achamos essa norma até 31/12/2026.",
          tipoPrazo: "sem_prazo",
          fonte: { ...PORT("art. 2º, X"), nome: "Portaria MC 810/2022, art. 2º, X, no texto consolidado pelo MDS em dezembro de 2025, e Decreto 11.016/2022, art. 5º, VI", consultadoEm: "2026-12-31" },
        },
        {
          titulo: "Renda maior: só se um programa pedir",
          texto: "Família com renda acima de meio salário mínimo por pessoa também pode ser cadastrada quando o Cadastro Único é exigido pra entrar num programa ou serviço social que usa o cadastro.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("art. 5º, parágrafo único"), nome: "Decreto 11.016/2022, art. 5º, parágrafo único, e página Cadastro Único do MDS" },
        },
        {
          titulo: "Família é quem mora junto e divide renda ou despesas",
          texto: "Cada pessoa entra em uma família só. Duas famílias que moram na mesma casa, mas não dividem renda nem despesas, ou dividem só as contas da casa, como aluguel, água e luz, são cadastradas separadas.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("arts. 5º, I, e 7º, II"), nome: "Decreto 11.016/2022, arts. 5º, I, e 7º, II, e Portaria MC 810/2022, art. 12" },
        },
        {
          titulo: "Quem mora sozinho pode se cadastrar",
          texto: "Quem mora sozinho entra como família de uma pessoa. Pra receber ou manter benefício federal de transferência de renda, como o Bolsa Família e o BPC, a lei manda fazer a inscrição ou a atualização na casa da pessoa, com as exceções que o governo define.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L15077("art. 2º, § 3º"), nome: "Lei 15.077/2024, art. 2º, § 3º, e página Cadastro Único do MDS" },
        },
      ],
    },
    {
      id: "onde",
      curto: "Onde fazer",
      resumo: "Posto da prefeitura ou CRAS",
      titulo: "Onde e como fazer o cadastro",
      intro: "O cadastro é feito pela prefeitura, por isso o endereço e o horário são de cada cidade.",
      passos: [
        {
          titulo: "No posto do Cadastro Único ou no CRAS",
          texto: "O cadastro é feito pessoalmente, num posto de atendimento da cidade onde a família mora. O lugar muda de cidade pra cidade: quem não sabe onde é pode procurar o CRAS (Centro de Referência de Assistência Social) ou o setor do Bolsa Família da prefeitura. É de graça.",
          tipoPrazo: "sem_prazo",
          onde: POSTO,
          fonte: SERVICO,
        },
        {
          titulo: "Vai uma pessoa só: o responsável pela família",
          texto: "Não precisa ir a família toda. Vai o responsável familiar, que mora na casa, tem pelo menos 16 anos e, de preferência, é mulher, e dá as informações de todos. A entrevista leva cerca de 1 hora.",
          prazo: "cerca de 1 hora",
          tipoPrazo: "sem_prazo",
          onde: POSTO,
          fonte: { ...DEC("art. 5º, IV, a"), nome: "Decreto 11.016/2022, art. 5º, IV, a, e gov.br, serviço Inscrever-se no Cadastro Único" },
        },
        {
          titulo: "Sem responsável na casa: representante legal ou procurador",
          texto: "Se ninguém da casa pode ser o responsável, o cadastro pode ser feito por um representante legal, com tutela, curatela ou guarda, que não mora com a família. O responsável também pode mandar um procurador maior de 18 anos, com procuração e CPF.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("art. 5º, IV, b"), nome: "Decreto 11.016/2022, art. 5º, IV, b, e Portaria MC 810/2022, art. 9º" },
        },
        {
          titulo: "Pela internet dá pra começar, não terminar",
          texto: "A norma do MDS deixa o responsável pedir o cadastro por meio eletrônico, mas os dados têm de ser completados no posto da cidade em até 90 dias. Sem isso, o pedido é excluído.",
          prazo: "até 90 dias",
          tipoPrazo: "regulamento",
          fonte: PORT("art. 13, I e §§ 1º e 2º"),
        },
        {
          titulo: "Dificuldade de ir ao posto: cadastro em casa",
          texto: "A prefeitura faz o cadastro em casa, com prioridade, pra família com dificuldade de acesso à informação ou de chegar ao posto. Ela também tem de manter postos fixos funcionando.",
          tipoPrazo: "sem_prazo",
          onde: POSTO,
          fonte: PORT("art. 15, I e § 1º"),
        },
      ],
    },
    {
      id: "cpf",
      curto: "Documentos",
      resumo: "O CPF de todos da família",
      titulo: "Documentos: o CPF de todos da família",
      intro: "A regra mudou em dezembro de 2025, com a Portaria MDS 1.133: o título de eleitor não substitui mais o CPF.",
      passos: [
        {
          titulo: "CPF de cada pessoa da família",
          texto: "Pra se cadastrar ou atualizar, é obrigatório levar documento com o número do CPF de todas as pessoas da família. O CPF passou a ser a chave de identificação de cada pessoa no Cadastro Único.",
          tipoPrazo: "regulamento",
          onde: POSTO,
          documentos: ["Documento com o CPF de cada pessoa da família"],
          fonte: PORT("art. 8º, I"),
        },
        {
          titulo: "Do responsável: documento com foto e comprovante de endereço",
          texto: "Além do CPF, o responsável leva um documento de identificação com foto e um comprovante de residência. Sem comprovante, vale uma declaração de onde mora, assinada por ele. Pessoa em situação de rua não precisa do comprovante.",
          tipoPrazo: "regulamento",
          documentos: ["Documento com foto do responsável", "Comprovante de residência ou declaração de onde mora"],
          fonte: PORT("art. 8º, II"),
        },
        {
          titulo: "Sem CPF, o cadastro fica aguardando",
          texto: "Quem não tem CPF pode ser incluído, mas fica como \"aguardando CPF\" e só passa a valer pros programas depois que o CPF entra no sistema. A prefeitura tem de encaminhar quem não tem documento pra tirar. Passado um prazo que o MDS ainda vai definir, o registro sem CPF pode ser excluído.",
          tipoPrazo: "regulamento",
          fonte: { ...INFORME79, nome: "MDS, Informe Cadastro Único nº 79, de 09/12/2025, e Portaria MC 810/2022, art. 8º, §§ 1º e 10" },
        },
        {
          titulo: "Faltou documento que não é obrigatório: não podem recusar",
          texto: "A prefeitura não pode recusar o cadastro nem a atualização por falta de documento que não é obrigatório, nem exigir cópia dos documentos. Ajudam, sem ser obrigatórios, o comprovante de matrícula escolar das crianças e jovens até 17 anos, ou o nome da escola, e a carteira de trabalho.",
          tipoPrazo: "regulamento",
          fonte: { ...PORT("art. 8º, § 8º"), nome: "Portaria MC 810/2022, art. 8º, § 8º, e gov.br, serviço Inscrever-se no Cadastro Único" },
        },
      ],
    },
    {
      id: "atualizar",
      curto: "Atualizar",
      resumo: "A cada 24 meses ou se algo mudar",
      titulo: "Atualizar o cadastro: a cada 24 meses ou quando algo mudar",
      passos: [
        {
          titulo: "No máximo a cada 24 meses",
          texto: "As informações têm de ser atualizadas no prazo máximo de 24 meses, contados da inclusão ou da última atualização, mesmo que nada tenha mudado. Pros programas federais de transferência de renda, a lei fixa o mesmo prazo máximo.",
          prazo: "24 meses",
          tipoPrazo: "legal",
          onde: POSTO,
          fonte: { ...L15077("art. 2º, caput"), nome: "Lei 15.077/2024, art. 2º, caput; Decreto 11.016/2022, art. 12; Portaria MC 810/2022, art. 19" },
        },
        {
          titulo: "Mudou algo na família: atualizar",
          texto: "O gov.br diz pra atualizar também sempre que houver mudança: alguém nasceu ou morreu, a família mudou de endereço ou de cidade, alguém foi morar em outro lugar, as crianças entraram ou mudaram de escola, alguém passou a ganhar mais ou menos.",
          tipoPrazo: "sem_prazo",
          onde: POSTO,
          fonte: SERVICO,
        },
        {
          titulo: "Nada mudou: confirmar os dados vale como atualização",
          texto: "Quando nada mudou nos dados, a norma do MDS prevê que o responsável confirme o cadastro por meio eletrônico, e diz que essa confirmação tem o mesmo efeito da atualização.",
          tipoPrazo: "regulamento",
          fonte: PORT("arts. 13, II, e 21"),
        },
        {
          titulo: "Às vezes o cadastro atualiza sozinho",
          texto: "Desde dezembro de 2025, o cadastro pode contar como atualizado quando o governo muda os dados com informação de outros registros, como renda de emprego formal, benefício do INSS ou a morte de alguém da família. Não vale pra quem mora sozinho, nem duas vezes seguidas: a atualização seguinte é feita pelo responsável, no posto ou em casa. O aviso chega pelo app Cadastro Único.",
          tipoPrazo: "regulamento",
          fonte: { ...INFORME80, nome: "MDS, Informe Cadastro Único nº 80, de 18/12/2025, e Portaria MC 810/2022, art. 19, § 1º" },
        },
        {
          titulo: "A partir de 18 meses, pode vir a convocação",
          texto: "A família pode ser convocada pra atualizar a partir de 18 meses da última atualização. O governo federal define um calendário pros cadastros nessa situação.",
          prazo: "18 meses",
          tipoPrazo: "regulamento",
          fonte: { ...MDS, nome: "Página Cadastro Único do MDS e Portaria MC 810/2022, art. 19, § 2º" },
        },
        {
          titulo: "Aviso de 90 dias antes de suspender o benefício",
          texto: "Nos programas federais de transferência de renda, a lei manda avisar a família com pelo menos 90 dias, prorrogáveis uma vez, antes de suspender o benefício por cadastro fora do prazo. A suspensão depende de ficar provado que a família recebeu o aviso. O BPC tem regra própria, na seção dos programas.",
          prazo: "90 dias",
          tipoPrazo: "legal",
          fonte: L15077("art. 2º, §§ 1º e 5º"),
        },
        {
          titulo: "Mudou de cidade: procurar a prefeitura nova",
          texto: "Quando a família muda de cidade, a norma do MDS manda procurar o Cadastro Único da cidade nova, com os documentos obrigatórios, pra fazer a transferência e a atualização.",
          tipoPrazo: "sem_prazo",
          onde: POSTO,
          fonte: PORT("art. 23"),
        },
        {
          titulo: "Com 48 meses sem atualizar, o cadastro pode ser excluído",
          texto: "A prefeitura e o governo federal podem excluir o cadastro cuja inclusão ou última atualização foi há 48 meses ou mais. O MDS diz que, com o cadastro desatualizado, benefícios podem ser bloqueados, suspensos ou cancelados.",
          prazo: "48 meses",
          tipoPrazo: "regulamento",
          fonte: { ...PORT("arts. 25, VI, e 27, I"), nome: "Portaria MC 810/2022, arts. 25, VI, e 27, I, e página Cadastro Único do MDS" },
        },
      ],
    },
    {
      id: "consultar",
      curto: "Consultar",
      nome: "Consultar o cadastro",
      resumo: "No app ou no site, e como tirar o comprovante",
      titulo: "Como consultar e tirar o comprovante",
      passos: [
        {
          titulo: "No app Cadastro Único ou no site",
          texto: "O app Cadastro Único, no celular ou na versão web, mostra quem está na família e o NIS de cada um, diz se o cadastro está atualizado e emite o comprovante. Pra quem ainda não tem cadastro, ele mostra um posto perto.",
          tipoPrazo: "sem_prazo",
          onde: APP,
          fonte: APP_MDS,
        },
        {
          titulo: "Os dados pra consultar",
          texto: "Pra consultar, o gov.br pede nome completo, nome da mãe, data de nascimento e o estado e a cidade onde o cadastro foi feito. Também dá pra entrar com a conta gov.br.",
          tipoPrazo: "sem_prazo",
          onde: APP,
          fonte: COMPROVANTE,
        },
        {
          titulo: "O que vem no comprovante",
          texto: "O comprovante traz o código familiar, a data do cadastro, a da última atualização e a data limite pra atualizar de novo, a faixa de renda, e o nome, a data de nascimento e o NIS de cada pessoa. Também sai no posto, no CRAS ou na prefeitura, de graça.",
          tipoPrazo: "sem_prazo",
          fonte: COMPROVANTE,
        },
        {
          titulo: "Como saber se precisa atualizar",
          texto: "O MDS diz que dá pra ver pelo site ou pelo app do Cadastro Único, por mensagem no app Bolsa Família ou no CAIXA Tem, ou no CRAS. Pra dúvidas, o telefone do MDS é o 121, de graça.",
          tipoPrazo: "sem_prazo",
          fonte: MDS,
        },
      ],
    },
    {
      id: "programas",
      curto: "Programas",
      resumo: "Bolsa Família, BPC, Tarifa Social e outros",
      titulo: "Programas que usam o Cadastro Único",
      intro: "O MDS diz que o cadastro é a porta de entrada de mais de 40 programas. Cada um tem regra própria, nos guias abaixo.",
      passos: [
        {
          titulo: "Bolsa Família",
          texto: "A lei do programa pede inscrição no Cadastro Único e renda por pessoa de até R$ 218 por mês. O guia do Bolsa Família tem as outras regras.",
          prazo: "até R$ 218 por pessoa",
          tipoPrazo: "sem_prazo",
          fonte: { ...L14601, consultadoEm: "2026-12-31" },
        },
        {
          titulo: "BPC: cadastro em dia, com prazo pra regularizar",
          texto: "A lei exige inscrição no CPF e no Cadastro Único pra conceder, manter e revisar o BPC. Quem recebe e está fora do cadastro, ou com ele desatualizado há mais de 24 meses, tem 45 dias, em cidade pequena, ou 90 dias, em cidade com mais de 50 mil habitantes, contados do aviso, pra regularizar.",
          prazo: "45 ou 90 dias",
          tipoPrazo: "legal",
          fonte: LOAS("art. 20, § 12, e art. 21-B"),
        },
        {
          titulo: "Tarifa Social de energia",
          texto: "Tem direito a casa de família do Cadastro Único com renda de até meio salário mínimo por pessoa, ou onde mora alguém que recebe o BPC. A lei manda o governo e as distribuidoras incluírem automaticamente quem se encaixa.",
          tipoPrazo: "sem_prazo",
          fonte: L12212,
        },
        {
          titulo: "Outros programas",
          texto: "O MDS cita também a Carteira da Pessoa Idosa, o Seguro-Defeso, o Pé-de-Meia, o Auxílio Gás e o Minha Casa, Minha Vida, que tem seleção própria. O gov.br cita a isenção de taxa em concurso público e o ID Jovem. Estados e cidades podem ter programas próprios que usam o cadastro.",
          tipoPrazo: "sem_prazo",
          fonte: { ...MDS, nome: "Página Cadastro Único do MDS e gov.br, serviço Inscrever-se no Cadastro Único" },
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que levar ao posto do Cadastro Único",
    itens: [
      "Documento com o CPF de cada pessoa da família",
      "Documento com foto do responsável pela família, como a carteira de identidade ou a carteira de trabalho",
      "Comprovante de residência, de preferência a conta de luz, ou declaração de onde mora assinada pelo responsável",
      "A renda de cada pessoa que mora na casa",
      "Ajuda levar: comprovante de matrícula escolar das crianças e jovens até 17 anos, ou o nome da escola, e a carteira de trabalho",
      "Representante legal: o documento da tutela, curatela ou guarda",
    ],
  },
  cuidados: [
    { titulo: "Título de eleitor não basta mais", texto: "Desde dezembro de 2025, a norma do MDS pede o CPF de todos da família. A página do serviço no gov.br ainda fala em CPF ou título de eleitor pro responsável." },
    { titulo: "Cadastro vencido pode travar o benefício", texto: "O MDS diz que, com o cadastro desatualizado, benefícios podem ser bloqueados, suspensos ou cancelados, e que o cadastro pode até ser excluído." },
    { titulo: "O cadastro é de graça", texto: "O gov.br e o MDS dizem que o Cadastro Único é gratuito. Ele é feito pela prefeitura." },
    { titulo: "Mora sozinho: a entrevista é em casa", texto: "Pra receber ou manter Bolsa Família ou BPC, a inscrição e a atualização de quem mora sozinho são feitas, em regra, na casa da pessoa. O MDS diz que quem declarou morar sozinho e não mora pode cancelar o cadastro pelo app, com a conta gov.br." },
  ],
  faq: [
    { p: "Cadastro Único: como fazer?", r: "No posto do Cadastro Único da sua cidade ou no CRAS, pessoalmente e de graça. Vai o responsável pela família, com o CPF de todos, um documento com foto e um comprovante de residência. A entrevista leva cerca de 1 hora." },
    { p: "Cadastro Único: quem pode se inscrever?", r: "A família com renda mensal de até meio salário mínimo por pessoa. Família com renda maior só entra quando um programa social que usa o cadastro exige. Quem mora sozinho também pode se cadastrar." },
    { p: "Cadastro Único tem que ser atualizado de quanto em quanto tempo?", r: "No máximo a cada 24 meses, contados da inclusão ou da última atualização, mesmo sem mudança, e sempre que algo mudar na família. A partir de 18 meses, a família já pode ser convocada." },
    { p: "Pode fazer Cadastro Único pela internet?", r: "Não por inteiro. O cadastro é feito pessoalmente no posto da cidade. A norma do MDS permite começar com um pedido por meio eletrônico, mas os dados têm de ser completados no posto em até 90 dias. Pela internet, no app ou no site, dá pra consultar e tirar o comprovante." },
    { p: "Cadastro Único e Bolsa Família são a mesma coisa?", r: "Não. O Cadastro Único é o registro das famílias de baixa renda, usado por vários programas. O Bolsa Família é um desses programas: pede o cadastro e renda por pessoa de até R$ 218 por mês." },
    { p: "Pode ter dois Cadastro Único no mesmo endereço?", r: "Pode, se forem duas famílias que moram na mesma casa e não dividem renda nem despesas, ou só dividem as contas da casa, como aluguel, água e luz. Cada pessoa só pode estar em uma família." },
    { p: "Pode fazer Cadastro Único com 17 anos?", r: "O responsável pela família tem de ter pelo menos 16 anos e morar na casa. Já o procurador, que vai no lugar do responsável, precisa ter 18 anos ou mais." },
    { p: "Cadastro Único atualiza sozinho?", r: "Às vezes. Desde dezembro de 2025, o cadastro pode contar como atualizado quando o governo muda os dados com informação de outros registros, como emprego formal, benefício do INSS ou óbito. Não vale pra quem mora sozinho nem duas vezes seguidas, e não dispensa atualizar quando algo muda." },
    { p: "Pode atualizar o Cadastro Único em outra cidade?", r: "Quando a família muda de cidade, a norma do MDS manda procurar o Cadastro Único da cidade nova pra fazer a transferência e a atualização, com os documentos obrigatórios." },
    { p: "Cadastro Único tem desconto na conta de luz?", r: "A Tarifa Social de energia é pra casa de família do Cadastro Único com renda de até meio salário mínimo por pessoa, ou com alguém que recebe o BPC. A lei manda incluir automaticamente quem se encaixa." },
  ],
  ajuda: "Pra dúvida sobre o cadastro, procure o posto do Cadastro Único ou o CRAS da sua cidade, ou ligue 121, do MDS, de graça. Se o cadastro foi recusado ou excluído, ou o benefício foi bloqueado, e a prefeitura não resolveu, procure a Defensoria Pública. Este guia organiza as regras e aponta a norma. Ele não substitui o atendimento do seu município.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o CPF e os documentos da família que o Cadastro Único pede, e o comprovante do cadastro, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Texto da Portaria MDS 1.133/2025 no Diário Oficial: lemos a Portaria 810 consolidada pelo MDS e o informe que descreve a mudança.",
    "Prazo máximo pra pessoa ficar \"aguardando CPF\" antes da exclusão: o MDS disse que sairia em instrução normativa, que não lemos.",
    "Se o app Cadastro Único faz hoje o pedido de cadastro e a confirmação de dados que a norma prevê: a página do app fala em consulta, comprovante e localizar posto.",
    "As exceções à entrevista em casa pra quem mora sozinho: ficam em portaria e instruções do MDS que não lemos.",
    "Quais rendas eventuais ou sazonais saem da conta da renda: a portaria deixa essa lista pra uma instrução normativa, que não achamos até 31/12/2026.",
    "Quanto tempo leva pra família entrar num programa depois do cadastro: depende de cada programa.",
    "Endereço e horário de cada posto e CRAS: são de cada cidade.",
  ],
  relacionados: ["bolsa-familia-quem-tem-direito", "salario-minimo-2027-valor", "bpc-loas-quem-tem-direito", "corte-de-energia-falta-de-pagamento", "nova-carteira-de-identidade-cin", "perdi-meus-documentos", "reforma-tributaria-2027-o-que-muda"],
};
