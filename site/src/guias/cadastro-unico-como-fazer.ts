// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia do Cadastro Único, então todo passo é
// inline. Os fatos vêm de docs/pesquisa/guia-cadastro-unico.md (consulta de 29/11/2026): Decreto 11.016/2022 e Leis
// 8.742/1993, 15.077/2024, 14.601/2023 e 12.212/2010 no Planalto; Portaria MC 810/2022 no texto consolidado pelo
// MDS em dezembro de 2025 (com a Portaria MDS 1.133/2025, que tornou o CPF obrigatório pra todos); páginas e
// informes do MDS e serviços do gov.br. O endereço do posto é de cada município e não entra aqui. Nenhuma renda
// por pessoa é calculada, de propósito.
import type { GuiaSite } from "../data/tipos";
import { guiaCadastroUnico as app } from "../../../app/src/data/guias/cadastroUnico";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const MDS = P("MDS, página Cadastro Único", "https://www.gov.br/mds/pt-br/acoes-e-programas/cadastro-unico");
const POSTO = { nome: "Posto do Cadastro Único ou CRAS da sua cidade" };
const APP = { nome: "App Cadastro Único ou site cadunico.dataprev.gov.br", url: "https://cadunico.dataprev.gov.br/" };

export const guia: GuiaSite = {
  slug: "cadastro-unico-como-fazer",
  ordem: 57,
  categoria: "familia",
  app,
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
        { de: "O registro das famílias de baixa renda" },
        { de: "Estar no cadastro é o primeiro passo, não o benefício" },
      ],
    },
    {
      id: "quem",
      curto: "Quem pode",
      resumo: "Até meio salário mínimo por pessoa",
      titulo: "Quem pode se inscrever",
      passos: [
        { de: "Renda de até meio salário mínimo por pessoa", prazo: "até meio salário mínimo" },
        { de: "O que não entra na renda" },
        { de: "Renda maior: só se um programa pedir" },
        { de: "Família é quem mora junto e divide renda ou despesas" },
        { de: "Quem mora sozinho pode se cadastrar" },
      ],
    },
    {
      id: "onde",
      curto: "Onde fazer",
      resumo: "Posto da prefeitura ou CRAS",
      titulo: "Onde e como fazer o cadastro",
      intro: "O cadastro é feito pela prefeitura, por isso o endereço e o horário são de cada cidade.",
      passos: [
        { de: "No posto do Cadastro Único ou no CRAS", onde: POSTO },
        { de: "Vai uma pessoa só: o responsável pela família", onde: POSTO, prazo: "cerca de 1 hora" },
        { de: "Sem responsável na casa: representante legal ou procurador" },
        { de: "Pela internet dá pra começar, não terminar", prazo: "até 90 dias" },
        { de: "Dificuldade de ir ao posto: cadastro em casa", onde: POSTO },
      ],
    },
    {
      id: "cpf",
      curto: "Documentos",
      resumo: "O CPF de todos da família",
      titulo: "Documentos: o CPF de todos da família",
      intro: "A regra mudou em dezembro de 2025, com a Portaria MDS 1.133: o título de eleitor não substitui mais o CPF.",
      passos: [
        { de: "CPF de cada pessoa da família", onde: POSTO },
        { de: "Do responsável: documento com foto e comprovante de endereço" },
        { de: "Sem CPF, o cadastro fica aguardando" },
        { de: "Faltou documento que não é obrigatório: não podem recusar" },
      ],
    },
    {
      id: "atualizar",
      curto: "Atualizar",
      resumo: "A cada 24 meses ou se algo mudar",
      titulo: "Atualizar o cadastro: a cada 24 meses ou quando algo mudar",
      passos: [
        { de: "No máximo a cada 24 meses", onde: POSTO, prazo: "24 meses" },
        { de: "Mudou algo na família: atualizar", onde: POSTO },
        { de: "Nada mudou: confirmar os dados vale como atualização" },
        { de: "Às vezes o cadastro atualiza sozinho" },
        { de: "A partir de 18 meses, pode vir a convocação", prazo: "18 meses" },
        { de: "Aviso de 90 dias antes de suspender o benefício", prazo: "90 dias" },
        { de: "Mudou de cidade: procurar a prefeitura nova", onde: POSTO },
        { de: "Com 48 meses sem atualizar, o cadastro pode ser excluído", prazo: "48 meses" },
      ],
    },
    {
      id: "consultar",
      curto: "Consultar",
      nome: "Consultar o cadastro",
      resumo: "No app ou no site, e como tirar o comprovante",
      titulo: "Como consultar e tirar o comprovante",
      passos: [
        { de: "No app Cadastro Único ou no site", onde: APP },
        { de: "Os dados pra consultar", onde: APP },
        { de: "O que vem no comprovante" },
        { de: "Como saber se precisa atualizar" },
      ],
    },
    {
      id: "programas",
      curto: "Programas",
      resumo: "Bolsa Família, BPC, Tarifa Social e outros",
      titulo: "Programas que usam o Cadastro Único",
      intro: "O MDS diz que o cadastro é a porta de entrada de mais de 40 programas. Cada um tem regra própria, nos guias abaixo.",
      passos: [
        { de: "Bolsa Família", prazo: "até R$ 218 por pessoa" },
        { de: "BPC: cadastro em dia, com prazo pra regularizar", prazo: "45 ou 90 dias" },
        { de: "Tarifa Social de energia" },
        { de: "Outros programas" },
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
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o CPF e os documentos da família que o Cadastro Único pede, e o comprovante do cadastro. O app avisa o que vence, como a validade de um documento.",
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
