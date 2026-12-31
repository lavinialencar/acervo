// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/bolsaFamilia.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-bolsa-familia.md (lidos na fonte oficial em 29/11/2026:
// Lei 14.601/2023, Lei 15.077/2024, Decretos 12.064/2024, 13.120/2026 e 11.016/2022 no Planalto; Portaria
// MDS 897/2023 consolidada, páginas e informes do MDS e serviço do Cadastro Único no gov.br).
// Os valores são os do Decreto 13.120/2026, em vigor desde outubro de 2026. Nenhum valor de família é somado ou
// calculado aqui, de propósito. A página do Bolsa Família no site da Caixa não abriu (laço de redirecionamento).
import type { GuiaSite } from "../data/tipos";
import { guiaBolsaFamilia as app } from "../../../app/src/data/guias/bolsaFamilia";

const POSTO = { nome: "Posto do Cadastro Único ou CRAS da sua cidade" };
const SETOR = { nome: "Setor do Bolsa Família da prefeitura" };
const APPS = { nome: "App Bolsa Família e app CAIXA Tem" };

export const guia: GuiaSite = {
  slug: "bolsa-familia-quem-tem-direito",
  ordem: 42,
  categoria: "familia",
  app,
  pergunta: "Bolsa Família: quem tem direito e como se cadastrar",
  tituloSeo: "Bolsa Família 2026: quem tem direito, valores e cadastro",
  descricao: "Tem direito a família com renda de até R$ 218 por pessoa e Cadastro Único em dia. O valor base é R$ 164 por pessoa desde outubro de 2026, mais adicionais.",
  resumo: "Tem direito a família inscrita no Cadastro Único com renda de até R$ 218 por pessoa por mês. Em 2027, o pagamento sai em 4 dias úteis por mês, pelo final do NIS; em janeiro, de 18 a 21. Os valores foram corrigidos por decreto e valem desde outubro de 2026. O valor da sua família aparece no app Bolsa Família e no extrato: a gente não faz essa conta.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "sacola",
  tema: "beneficio",
  linha: {
    titulo: "Se a renda subiu, contado da atualização do cadastro",
    resumo: "Se a renda subiu",
    rotuloData: "Quando o cadastro foi atualizado com a renda nova?",
    nota: "Vale pra quem entra na regra de proteção desde julho de 2025, com renda de até R$ 706 por pessoa. Os 2 e os 18 meses contam da atualização do cadastro. Os 3 anos contam do cancelamento e aparecem sem data calculada. Nada sai do seu aparelho.",
    marcos: [
      { quando: "na atualização", titulo: "Começa a regra de proteção: a família recebe 50%", tipoPrazo: "regulamento", ancora: "protecao" },
      { quando: "2 meses", meses: 2, titulo: "Fim, se a renda vem de aposentadoria, pensão ou BPC idoso", tipoPrazo: "regulamento", ancora: "protecao" },
      { quando: "18 meses", meses: 18, titulo: "Fim da regra de proteção nos outros casos", tipoPrazo: "regulamento", ancora: "protecao" },
      { quando: "3 anos após sair", titulo: "Fim do retorno garantido, se a renda voltar a até R$ 218", tipoPrazo: "regulamento", ancora: "protecao" },
    ],
  },
  secoes: [
    {
      id: "direito",
      curto: "Quem tem direito",
      resumo: "Renda de até R$ 218 por pessoa",
      titulo: "Quem tem direito ao Bolsa Família",
      passos: [
        { de: "Cadastro Único e renda de até R$ 218 por pessoa", prazo: "até R$ 218 por pessoa" },
        { de: "Renda por pessoa: a da casa dividida por quem mora nela" },
        { de: "O que fica fora da renda, e o BPC que entra" },
        { de: "Contrato de safra: o salário deixa de contar" },
        { de: "Estar no cadastro não é entrada na hora" },
      ],
    },
    {
      id: "unipessoal",
      curto: "Mora sozinho",
      nome: "Quem mora sozinho",
      resumo: "Entrevista em casa antes de entrar",
      titulo: "Família de uma pessoa só (unipessoal)",
      intro: "Pela lei, família pode ser uma pessoa só, e a regra de renda é a mesma. O que muda é a entrevista e um limite por cidade.",
      passos: [
        { de: "Entrevista em casa antes de entrar", onde: POSTO },
        { de: "Quem não precisa da entrevista em casa" },
        { de: "Cada cidade tem um limite de famílias de uma pessoa" },
      ],
    },
    {
      id: "cadastro",
      curto: "Cadastro Único",
      nome: "Como se cadastrar",
      resumo: "Cadastro Único na prefeitura",
      titulo: "Como se cadastrar no Cadastro Único",
      intro: "O Bolsa Família não tem inscrição própria: a porta de entrada é o Cadastro Único, feito pela prefeitura.",
      passos: [
        { de: "Ir ao posto do Cadastro Único da sua cidade", onde: POSTO },
        { de: "Vai o responsável pela família" },
        { de: "Os documentos" },
        { de: "Atualizar a cada 2 anos, ou quando algo mudar", onde: POSTO, prazo: "a cada 2 anos" },
        { de: "Cadastro velho: convocação e risco de bloqueio", onde: SETOR, prazo: "mais de 24 meses" },
      ],
    },
    {
      id: "valores",
      curto: "Valores",
      resumo: "Desde outubro de 2026",
      titulo: "Os benefícios e os valores, desde outubro de 2026",
      intro: "A lei de 2023 fixou os valores e deixou o governo corrigir por decreto. O Decreto 13.120/2026 corrigiu pela inflação (INPC) e vale desde outubro de 2026. A gente mostra o valor de cada benefício e não soma o da sua família.",
      passos: [
        { de: "R$ 164 por pessoa", prazo: "por pessoa" },
        { de: "Complemento até R$ 691 por família" },
        { de: "Mais R$ 173 por criança de até 6 anos", prazo: "por criança" },
        { de: "Mais R$ 58 por gestante, nutriz, criança ou adolescente" },
        { de: "Correção a cada no máximo 24 meses, sem baixar" },
      ],
    },
    {
      id: "protecao",
      curto: "Renda subiu",
      nome: "A renda subiu",
      resumo: "A regra de proteção e quanto ela dura",
      titulo: "Se a renda subiu: a regra de proteção",
      intro: "Quem passa de R$ 218 por pessoa não sai na hora. O teto e o prazo estão numa portaria do MDS, dentro do limite da lei.",
      passos: [
        { de: "Até R$ 706 por pessoa: 50% por até 18 meses", prazo: "até 18 meses" },
        { de: "Aposentadoria, pensão ou BPC idoso: 2 meses", prazo: "2 meses" },
        { de: "Quem entrou até junho de 2025: até 24 meses", prazo: "até 24 meses" },
        { de: "O limite da lei: meio salário mínimo e 24 meses" },
        { de: "A renda caiu de novo: retorno garantido em até 3 anos", onde: SETOR, prazo: "até 3 anos" },
      ],
    },
    {
      id: "condicionalidades",
      curto: "Saúde e escola",
      resumo: "Frequência, vacinas e pré-natal",
      titulo: "Saúde e escola: as condicionalidades",
      intro: "Pra continuar recebendo, a família cumpre compromissos de saúde e de escola, conferidos pelos ministérios da Saúde e da Educação.",
      passos: [
        { de: "Frequência escolar de 60% ou 75%" },
        { de: "Vacinas, peso e altura, e pré-natal" },
        { de: "Descumpriu: os efeitos vêm aos poucos" },
        { de: "Dá pra recorrer na prefeitura", onde: SETOR },
      ],
    },
    {
      id: "consulta",
      curto: "Fui aprovada?",
      resumo: "Onde ver a resposta e o valor",
      titulo: "Como saber se foi aprovada e onde ver o valor",
      passos: [
        { de: "O aviso de que entrou" },
        { de: "O app Bolsa Família e o CAIXA Tem", onde: APPS },
        { de: "Quem recebe e como" },
        { de: "Telefones: 121 do MDS e 111 da Caixa" },
      ],
    },
    {
      id: "calendario",
      curto: "Calendário",
      nome: "Calendário de 2027",
      resumo: "4 dias por mês, pelo final do NIS",
      titulo: "Calendário de pagamento do Bolsa Família em 2027",
      passos: [
        { de: "Janeiro e fevereiro de 2027", onde: APPS },
        { de: "A partir de 2027: 4 dias úteis por mês" },
        { de: "De março a dezembro de 2027" },
        { de: "Dezembro de 2026: todos no dia 10", prazo: "10/12/2026" },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir no Cadastro Único",
    itens: [
      "CPF de cada pessoa da família",
      "Documento com foto do responsável, como RG ou carteira de trabalho",
      "Comprovante de endereço, ou declaração de onde mora",
      "A renda de cada pessoa que mora na casa",
      "Ajuda levar: comprovante de matrícula escolar das crianças e carteira de trabalho",
    ],
  },
  cuidados: [
    { titulo: "Ninguém cobra pra liberar benefício", texto: "O MDS diz que não cobra nada pra liberar benefício e que você tem direito ao valor integral, sem taxa extra. Também diz que não existe 13º do Bolsa Família." },
    { titulo: "O cadastro vence em 2 anos", texto: "Cadastro sem atualizar há mais de 24 meses entra na convocação do MDS. Sem atender no prazo, o benefício pode ser bloqueado ou cancelado." },
    { titulo: "12 ou 18 meses?", texto: "A portaria do MDS foi mudada em junho de 2026 e hoje diz 18 meses de regra de proteção. Uma página de perguntas do MDS ainda fala em 12 meses." },
    { titulo: "Mudou algo, atualiza", texto: "A renda que vale é a do cadastro. Nascimento, mudança de casa e renda nova entram no cadastro na prefeitura." },
  ],
  faq: [
    { p: "Bolsa Família 2026: quem tem direito?", r: "A família inscrita no [Cadastro Único](/guias/cadastro-unico-como-fazer) com renda de até R$ 218 por pessoa por mês. Estar no cadastro não garante entrada na hora: o governo ajusta o número de famílias ao orçamento." },
    { p: "Bolsa Família: quem tem direito e qual o valor?", r: "Desde outubro de 2026, R$ 164 por pessoa, complemento pra família chegar a R$ 691, mais R$ 173 por criança de até 6 anos e R$ 58 por gestante, nutriz, criança ou adolescente de 7 a 17. O valor da sua família aparece no app Bolsa Família e no extrato." },
    { p: "Como se cadastrar no Bolsa Família?", r: "Pelo Cadastro Único, no posto de atendimento da prefeitura ou no CRAS. Vai o responsável pela família, com documento com foto, comprovante de endereço e o CPF de cada pessoa da família. É de graça." },
    { p: "Bolsa Família: como saber se fui aprovada?", r: "Quem entra recebe uma notificação no endereço do cadastro ou por outro meio do MDS. A situação do benefício aparece no app Bolsa Família. Dúvidas: Disque Social 121." },
    { p: "Bolsa Família unipessoal: quem tem direito?", r: "Quem mora sozinho segue a mesma regra de renda, mas só entra depois de cadastro ou atualização por entrevista em casa, salvo exceções. Cada cidade também tem um limite de famílias de uma pessoa." },
    { p: "Cadastro Único: de quanto em quanto tempo atualizar?", r: "A cada 2 anos, contados da inclusão ou da última atualização, e sempre que algo mudar na família. Quem recebe o Bolsa Família com cadastro há mais de 24 meses sem atualizar é convocado." },
    { p: "Calendário do Bolsa Família 2027: quando cai o pagamento?", r: "Em janeiro, o final 1 do NIS recebe no dia 18, o 2 no dia 19, o 3 no dia 20, e os finais de 4 a 9 e 0 no dia 21. Em fevereiro, nos dias 15, 16, 17 e 18, na mesma ordem. De março a dezembro, são quatro dias por mês: finais 1 e 2 no primeiro, 3 a 5 no segundo, 6 a 8 no terceiro, 9 e 0 no quarto. O MDS publicou as datas em dezembro de 2026." },
  ],
  ajuda: "Pra dúvida sobre o cadastro ou o benefício, procure o CRAS ou o setor do Bolsa Família da sua cidade, o Disque Social 121 do MDS ou a Central 111 da Caixa. Se o benefício foi bloqueado ou cancelado e o recurso na prefeitura não resolveu, procure a Defensoria Pública. Este guia organiza as regras e aponta a norma. Ele não substitui o atendimento do seu município.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, os documentos da família que o Cadastro Único pede. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Texto da Portaria MDS 1.221/2026, do calendário extraordinário: lemos só o informe do MDS que a descreve.",
    "Se os 18 meses valem também pra quem entrou na regra de proteção entre julho de 2025 e junho de 2026, quando o prazo era de 12 meses.",
    "Prazo exato pra atender a convocação do cadastro e prazo do recurso por condicionalidade: ficam em normas e calendários do MDS que não lemos.",
    "Se a regra do contrato de safra vale também pra quem ainda vai pedir o Bolsa Família: a lei fala em manter o benefício, mas muda a conta da renda sem separar os dois casos.",
    "Página do Bolsa Família no site da Caixa: não abriu.",
  ],
  relacionados: ["bpc-loas-quem-tem-direito", "cadastro-unico-como-fazer", "bebe-nasceu-registro-e-documentos", "direitos-da-gestante-e-pre-natal", "seguro-desemprego-quem-tem-direito", "nova-carteira-de-identidade-cin", "reforma-tributaria-2027-o-que-muda"],
};
