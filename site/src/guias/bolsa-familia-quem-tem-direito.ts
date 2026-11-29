// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia do Bolsa Família, então todo
// passo é inline. Os fatos vêm de docs/pesquisa/guia-bolsa-familia.md (lidos na fonte oficial em 29/11/2026:
// Lei 14.601/2023, Lei 15.077/2024, Decretos 12.064/2024, 13.120/2026 e 11.016/2022 no Planalto; Portaria
// MDS 897/2023 consolidada, páginas e informes do MDS e serviço do Cadastro Único no gov.br).
// Os valores são os do Decreto 13.120/2026, em vigor desde outubro de 2026. Nenhum valor de família é somado ou
// calculado aqui, de propósito. A página do Bolsa Família no site da Caixa não abriu (laço de redirecionamento).
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const LEI = (art: string) => ({ nome: `Lei 14.601/2023, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14601.htm", consultadoEm: D, status: "lido" as const });
const DEC = (art: string) => ({ nome: `Decreto 12.064/2024, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/d12064.htm", consultadoEm: D, status: "lido" as const });
const DEC13120 = { nome: "Decreto 13.120/2026, arts. 2º e 3º (nova redação do art. 21 do Decreto 12.064/2024)", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13120.htm", consultadoEm: D, status: "lido" as const };
const CAD = (art: string) => ({ nome: `Decreto 11.016/2022, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/decreto/d11016.htm", consultadoEm: D, status: "lido" as const });
const PORT = (art: string) => ({ nome: `Portaria MDS 897/2023, ${art} (versão consolidada pelo MDS)`, url: "https://www.gov.br/mds/pt-br/acesso-a-informacao/legislacao/portaria/portaria-mds-no-897-de-07-de-julho-de-2023/PortariaMDSn897de07dejulhode2023BeneficiosPBF.pdf", consultadoEm: D, status: "lido" as const });
const MDS_PROTECAO = { nome: "MDS, página Regra de Proteção", url: "https://www.gov.br/mds/pt-br/acoes-e-programas/bolsa-familia/paginas/regra-de-protecao", consultadoEm: D, status: "lido" as const };
const MDS_PAG = { nome: "MDS, página Pagamentos e Benefícios", url: "https://www.gov.br/mds/pt-br/acoes-e-programas/bolsa-familia/paginas/pagamentos-e-beneficios", consultadoEm: D, status: "lido" as const };
const MDS_REGRAS = { nome: "MDS, página Conheça as Regras (perguntas frequentes)", url: "https://www.gov.br/mds/pt-br/acoes-e-programas/bolsa-familia/paginas/conheca-as-regras", consultadoEm: D, status: "lido" as const };
const INFORME133 = { nome: "MDS, Informe Bolsa Família nº 133 (19/10/2026), sobre a Portaria MDS 1.221/2026", url: "https://www.gov.br/mds/pt-br/acoes-e-programas/bolsa-familia/informes/2026/informe_bolsa_familia_n_133.pdf", consultadoEm: D, status: "lido" as const };
const GOVCAD = { nome: "gov.br, serviço Inscrever-se no Cadastro Único (atualizado em 15/12/2025)", url: "https://www.gov.br/pt-br/servicos/inscrever-se-no-cadastro-unico-para-programas-sociais-do-governo-federal", consultadoEm: D, status: "lido" as const };
const POSTO = { nome: "Posto do Cadastro Único ou CRAS da sua cidade" };
const SETOR = { nome: "Setor do Bolsa Família da prefeitura" };
const APPS = { nome: "App Bolsa Família e app CAIXA Tem" };

export const guia: GuiaSite = {
  slug: "bolsa-familia-quem-tem-direito",
  ordem: 42,
  categoria: "familia",
  pergunta: "Bolsa Família: quem tem direito e como se cadastrar",
  tituloSeo: "Bolsa Família 2026: quem tem direito, valores e cadastro",
  descricao: "Renda de até R$ 218 por pessoa e Cadastro Único em dia. Desde outubro de 2026, R$ 164 por pessoa mais adicionais. Calendário de dezembro de 2026.",
  resumo: "Tem direito a família inscrita no Cadastro Único com renda de até R$ 218 por pessoa por mês. Os valores foram corrigidos por decreto e valem desde outubro de 2026. O valor da sua família aparece no app Bolsa Família e no extrato: a gente não faz essa conta.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "sacola",
  pressa: [
    { ancora: "direito", titulo: "Quem tem direito", sub: "renda de até R$ 218 por pessoa" },
    { ancora: "cadastro", titulo: "Como se cadastrar", sub: "Cadastro Único na prefeitura" },
    { ancora: "valores", titulo: "Valores", sub: "desde outubro de 2026" },
    { ancora: "calendario", titulo: "Calendário de dezembro", sub: "10, 11 ou 14/12/2026" },
  ],
  linha: {
    titulo: "Se a renda subiu, contado da atualização do cadastro",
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
      titulo: "Quem tem direito ao Bolsa Família",
      passos: [
        {
          titulo: "Cadastro Único e renda de até R$ 218 por pessoa",
          texto: "A lei diz que tem direito a família inscrita no Cadastro Único com renda por pessoa de até R$ 218 por mês. Esse limite é de 2023 e não mudou com a correção dos valores em 2026.",
          prazo: "até R$ 218 por pessoa",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 5º"), nome: "Lei 14.601/2023, art. 5º, e Decreto 12.064/2024, art. 19" },
        },
        {
          titulo: "Renda por pessoa: a da casa dividida por quem mora nela",
          texto: "Família, pra lei, é uma ou mais pessoas que moram na mesma casa e dividem a renda ou as despesas. A renda por pessoa é a soma do que todos ganham dividida pelo número de pessoas. A gente não faz essa conta: quem faz é o cadastro.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 4º, I a III"),
        },
        {
          titulo: "O que fica fora da renda, e o BPC que entra",
          texto: "Não entram na conta benefícios eventuais, temporários ou sazonais do governo, indenizações por dano material ou moral e outros programas de transferência de renda. O BPC de qualquer pessoa da família entra na conta.",
          tipoPrazo: "sem_prazo",
          fonte: LEI("art. 4º, §§ 1º e 2º"),
        },
        {
          titulo: "Estar no cadastro não é entrada na hora",
          texto: "A lei manda o governo ajustar o número de famílias ao orçamento. Pela portaria do MDS, a entrada depende também da estimativa de famílias pobres da cidade e, no caso de quem mora sozinho, de um limite municipal. Cadastro com dado inconsistente não entra enquanto o erro não for corrigido.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 11, § 1º"), nome: "Lei 14.601/2023, art. 11, § 1º; Decreto 12.064/2024, art. 18, § 1º; Portaria MDS 897/2023, art. 6º" },
        },
      ],
    },
    {
      id: "unipessoal",
      curto: "Mora sozinho",
      titulo: "Família de uma pessoa só (unipessoal)",
      intro: "Pela lei, família pode ser uma pessoa só, e a regra de renda é a mesma. O que muda é a entrevista e um limite por cidade.",
      passos: [
        {
          titulo: "Entrevista em casa antes de entrar",
          texto: "Quem mora sozinho só entra no Bolsa Família depois de fazer a inscrição ou a atualização do cadastro por entrevista no próprio domicílio.",
          tipoPrazo: "regulamento",
          onde: POSTO,
          fonte: { ...DEC("art. 18, § 3º (incluído pelo Decreto 12.417/2025)"), nome: "Decreto 12.064/2024, art. 18, § 3º (Decreto 12.417/2025), e Portaria MDS 897/2023, art. 10, § 1º" },
        },
        {
          titulo: "Quem não precisa da entrevista em casa",
          texto: "A exigência não vale pra quem mora em área de violência, em lugar de difícil acesso, em cidade em calamidade ou emergência, em domicílio coletivo, pra quem está em programa de proteção ou medida protetiva, nem pros grupos prioritários da portaria.",
          tipoPrazo: "regulamento",
          fonte: PORT("art. 10, § 2º (redação da Portaria MDS 1.191/2026)"),
        },
        {
          titulo: "Cada cidade tem um limite de famílias de uma pessoa",
          texto: "A lei manda cada cidade respeitar um teto de famílias de uma pessoa só. A portaria fixa esse teto em 16% das famílias atendidas no município. Batido o teto, novas famílias de uma pessoa não entram ali, salvo exceções como pessoa em situação de rua, indígena, quilombola, catador de reciclável e quem fez o cadastro por entrevista em casa.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 12-A (Lei 15.077/2024)"), nome: "Lei 14.601/2023, art. 12-A (Lei 15.077/2024), e Portaria MDS 897/2023, art. 6º, §§ 2º e 3º" },
        },
      ],
    },
    {
      id: "cadastro",
      curto: "Cadastro Único",
      titulo: "Como se cadastrar no Cadastro Único",
      intro: "O Bolsa Família não tem inscrição própria: a porta de entrada é o Cadastro Único, feito pela prefeitura.",
      passos: [
        {
          titulo: "Ir ao posto do Cadastro Único da sua cidade",
          texto: "O cadastro é de graça e feito pessoalmente, num posto de atendimento da cidade onde a família mora. Se você não sabe onde fica, procure o CRAS ou o setor do Bolsa Família. A entrevista leva cerca de uma hora. Pode se cadastrar a família com renda de até meio salário mínimo por pessoa.",
          tipoPrazo: "sem_prazo",
          onde: POSTO,
          fonte: { ...GOVCAD, nome: "gov.br, serviço Inscrever-se no Cadastro Único, e Decreto 11.016/2022, arts. 5º, II, e 7º" },
        },
        {
          titulo: "Vai o responsável pela família",
          texto: "Não precisa ir todo mundo. Vai uma pessoa da família que mora na casa, com pelo menos 16 anos, de preferência mulher. Ela responde pela família toda e precisa ter os dados de todos.",
          tipoPrazo: "sem_prazo",
          fonte: CAD("art. 5º, IV, a, e art. 7º, § 1º"),
        },
        {
          titulo: "Os documentos",
          texto: "Do responsável: CPF ou título de eleitor, documento com foto e comprovante de endereço. Sem comprovante, vale uma declaração de onde mora. De cada pessoa da família, um documento. Faltando documento, a prefeitura cadastra, mas o cadastro fica incompleto e a família não consegue entrar nos programas.",
          tipoPrazo: "sem_prazo",
          documentos: [
            "Responsável: CPF (de preferência) ou título de eleitor",
            "Responsável: documento com foto, como RG ou carteira de trabalho",
            "Comprovante de endereço ou declaração de residência",
            "De cada pessoa: CPF (de preferência), título, certidão de nascimento ou casamento, RG ou carteira de trabalho",
          ],
          fonte: GOVCAD,
        },
        {
          titulo: "Atualizar a cada 2 anos, ou quando algo mudar",
          texto: "O cadastro tem de ser atualizado ou confirmado a cada 2 anos, contados da inclusão ou da última atualização. A página do serviço pede atualizar também quando muda algo: nascimento, morte, mudança de casa ou de cidade, escola das crianças, renda.",
          prazo: "a cada 2 anos",
          tipoPrazo: "regulamento",
          onde: POSTO,
          fonte: { ...CAD("art. 12"), nome: "Decreto 11.016/2022, art. 12, e Decreto 12.064/2024, art. 32, § 2º" },
        },
        {
          titulo: "Cadastro velho: convocação e risco de bloqueio",
          texto: "Todo mês o MDS convoca quem recebe o Bolsa Família e está com o cadastro há mais de 24 meses sem atualizar. A convocação aparece no extrato de pagamento. Quem é convocado e não se apresenta à prefeitura no prazo pode ter o benefício bloqueado ou cancelado.",
          prazo: "mais de 24 meses",
          tipoPrazo: "regulamento",
          onde: SETOR,
          fonte: PORT("art. 38, §§ 1º, 3º e 4º (redação da Portaria MDS 1.152/2026)"),
        },
      ],
    },
    {
      id: "valores",
      curto: "Valores",
      titulo: "Os benefícios e os valores, desde outubro de 2026",
      intro: "A lei de 2023 fixou os valores e deixou o governo corrigir por decreto. O Decreto 13.120/2026 corrigiu pela inflação (INPC) e vale desde outubro de 2026. A gente mostra o valor de cada benefício e não soma o da sua família.",
      passos: [
        {
          titulo: "R$ 164 por pessoa",
          texto: "É o Benefício de Renda de Cidadania, pago por pessoa da família. Era R$ 142 na lei de 2023.",
          prazo: "por pessoa",
          tipoPrazo: "sem_prazo",
          fonte: DEC13120,
        },
        {
          titulo: "Complemento até R$ 691 por família",
          texto: "É o Benefício Complementar. Se a soma dos R$ 164 por pessoa fica abaixo de R$ 691, a família recebe a diferença. Era R$ 600 na lei de 2023. Uma página do MDS ainda fala em R$ 600 nesse trecho; o decreto diz R$ 691.",
          tipoPrazo: "sem_prazo",
          fonte: DEC13120,
        },
        {
          titulo: "Mais R$ 173 por criança de até 6 anos",
          texto: "É o Benefício Primeira Infância, pago por criança de 0 a 7 anos incompletos. Era R$ 150 na lei de 2023.",
          prazo: "por criança",
          tipoPrazo: "sem_prazo",
          fonte: DEC13120,
        },
        {
          titulo: "Mais R$ 58 por gestante, nutriz, criança ou adolescente",
          texto: "É o Benefício Variável Familiar, pago por gestante, por nutriz e por criança ou adolescente de 7 a 18 anos incompletos. Era R$ 50 na lei de 2023. O da gestante acaba depois da nona parcela. O da nutriz vale pra família com bebê que ainda não fez 7 meses e acaba depois da sexta parcela.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC13120, nome: "Decreto 13.120/2026, art. 2º, e Decreto 12.064/2024, art. 21, §§ 4º a 6º" },
        },
        {
          titulo: "Correção a cada no máximo 24 meses, sem baixar",
          texto: "A lei deixa o governo mudar os valores e a linha de pobreza por decreto. A correção pode ser feita a cada intervalo de no máximo 24 meses, e os valores não podem ser reduzidos.",
          tipoPrazo: "legal",
          fonte: LEI("art. 7º, §§ 3º e 4º"),
        },
      ],
    },
    {
      id: "protecao",
      curto: "Renda subiu",
      titulo: "Se a renda subiu: a regra de proteção",
      intro: "Quem passa de R$ 218 por pessoa não sai na hora. O teto e o prazo estão numa portaria do MDS, dentro do limite da lei.",
      passos: [
        {
          titulo: "Até R$ 706 por pessoa: 50% por até 18 meses",
          texto: "A família cuja renda passa de R$ 218, mas fica em até R$ 706 por pessoa, continua no programa por até 18 meses, contados da atualização do cadastro, recebendo 50% do valor. Se a renda voltar a até R$ 218 por pessoa, o valor volta a ser integral.",
          prazo: "até 18 meses",
          tipoPrazo: "regulamento",
          fonte: { ...PORT("arts. 20 e 21 (art. 20 na redação da Portaria MDS 1.191/2026)"), nome: "Portaria MDS 897/2023, arts. 20 e 21 (art. 20 na redação da Portaria MDS 1.191/2026), e página Regra de Proteção do MDS" },
        },
        {
          titulo: "Aposentadoria, pensão ou BPC idoso: 2 meses",
          texto: "Se a renda da família tem pensão por morte, aposentadoria, benefício previdenciário pago pelo setor público ou BPC de idoso, o prazo é de 2 meses, contados da atualização do cadastro. Família com pessoa com deficiência que recebe BPC fica na regra dos 18 meses.",
          prazo: "2 meses",
          tipoPrazo: "regulamento",
          fonte: { ...PORT("art. 20, parágrafo único (Portaria MDS 1.084/2025)"), nome: "Portaria MDS 897/2023, art. 20, parágrafo único (Portaria MDS 1.084/2025), e página Regra de Proteção do MDS" },
        },
        {
          titulo: "Quem entrou até junho de 2025: até 24 meses",
          texto: "A família que já estava na regra de proteção até junho de 2025 fica até 24 meses, contados da atualização do cadastro, com renda de até R$ 759 por pessoa, recebendo 50%.",
          prazo: "até 24 meses",
          tipoPrazo: "regulamento",
          fonte: PORT("art. 54-A (Portaria MDS 1.084/2025)"),
        },
        {
          titulo: "O limite da lei: meio salário mínimo e 24 meses",
          texto: "A lei fixa o máximo: renda de meio salário mínimo por pessoa, sem contar o Bolsa Família, e 24 meses. O governo pode baixar o teto de renda e o prazo, mas não passar desse máximo.",
          tipoPrazo: "legal",
          fonte: LEI("art. 6º, caput e §§ 1º, 2º e 5º (§ 5º incluído pela Lei 15.077/2024)"),
        },
        {
          titulo: "A renda caiu de novo: retorno garantido em até 3 anos",
          texto: "Quem saiu pelo fim da regra de proteção, ou pediu pra sair, e volta a ter renda de até R$ 218 por pessoa tem prioridade pra voltar por até 3 anos depois do cancelamento. A família atualiza o cadastro na prefeitura, e a prefeitura pede a reversão. Quem saiu por outro motivo pode ter o cancelamento revertido em até 6 meses.",
          prazo: "até 3 anos",
          tipoPrazo: "regulamento",
          onde: SETOR,
          fonte: { ...MDS_PROTECAO, nome: "Decreto 12.064/2024, art. 33, § 4º (Decreto 12.417/2025), e página Regra de Proteção do MDS" },
        },
      ],
    },
    {
      id: "condicionalidades",
      curto: "Saúde e escola",
      titulo: "Saúde e escola: as condicionalidades",
      intro: "Pra continuar recebendo, a família cumpre compromissos de saúde e de escola, conferidos pelos ministérios da Saúde e da Educação.",
      passos: [
        {
          titulo: "Frequência escolar de 60% ou 75%",
          texto: "Criança de 4 e 5 anos: frequência escolar de pelo menos 60%. De 6 a 17 anos, enquanto não terminou a educação básica: pelo menos 75%. O decreto fala em frequência mensal.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 10, IV"), nome: "Lei 14.601/2023, art. 10, IV, e Decreto 12.064/2024, art. 39" },
        },
        {
          titulo: "Vacinas, peso e altura, e pré-natal",
          texto: "Vacinas em dia pelo calendário nacional, acompanhamento do estado nutricional de quem tem até 7 anos incompletos e pré-natal da gestante. No atendimento de saúde, o MDS orienta avisar que é do Bolsa Família e informar o NIS ou o CPF.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 10, I a III"), nome: "Lei 14.601/2023, art. 10, I a III, e página Conheça as Regras do MDS" },
        },
        {
          titulo: "Descumpriu: os efeitos vêm aos poucos",
          texto: "O decreto diz que os efeitos são graduais, pelo histórico da família. O MDS descreve a ordem: alerta no extrato, sem mudar o valor; bloqueio por um mês, com saque no mês seguinte; suspensão por dois meses; e, se continuar, cancelamento. Força maior, falta do serviço e motivo de saúde registrados não contam.",
          tipoPrazo: "regulamento",
          fonte: { ...DEC("art. 41, caput e § 1º"), nome: "Decreto 12.064/2024, art. 41, e página Conheça as Regras do MDS" },
        },
        {
          titulo: "Dá pra recorrer na prefeitura",
          texto: "O efeito pode ser revisto por recurso. O responsável familiar apresenta a justificativa e os documentos no setor do Bolsa Família da cidade, dentro do prazo do calendário de condicionalidades. Aceito o recurso, as parcelas devidas podem ser pagas depois.",
          tipoPrazo: "regulamento",
          onde: SETOR,
          fonte: { ...DEC("art. 41, § 2º"), nome: "Decreto 12.064/2024, art. 41, § 2º, e página Conheça as Regras do MDS" },
        },
      ],
    },
    {
      id: "consulta",
      curto: "Fui aprovada?",
      titulo: "Como saber se foi aprovada e onde ver o valor",
      passos: [
        {
          titulo: "O aviso de que entrou",
          texto: "Quando a família entra, o governo emite uma notificação da concessão, enviada ao endereço do Cadastro Único ou por outro meio do MDS. Também é aberta uma conta na Caixa em nome do responsável familiar e emitido o cartão.",
          tipoPrazo: "sem_prazo",
          fonte: DEC("art. 24"),
        },
        {
          titulo: "O app Bolsa Família e o CAIXA Tem",
          texto: "No app Bolsa Família você vê a situação do benefício, o valor das parcelas e o calendário. O app CAIXA Tem movimenta a conta e mostra o extrato, onde vêm as mensagens do programa.",
          tipoPrazo: "sem_prazo",
          onde: APPS,
          fonte: { ...MDS_REGRAS, nome: "Páginas Conheça as Regras e Pagamentos e Benefícios do MDS" },
        },
        {
          titulo: "Quem recebe e como",
          texto: "O pagamento é mensal, ao responsável familiar do cadastro, de preferência a mulher. Sem conta, a Caixa abre uma poupança social digital, sem custo. O MDS diz que é seu direito receber o valor integral, sem pagar taxa extra.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 8º, § 1º"), nome: "Lei 14.601/2023, art. 8º, § 1º, e página Pagamentos e Benefícios do MDS" },
        },
        {
          titulo: "Telefones: 121 do MDS e 111 da Caixa",
          texto: "Dúvida sobre o programa: Disque Social 121, do MDS. Dúvida sobre pagamento e serviços da Caixa: Central 111.",
          tipoPrazo: "sem_prazo",
          fonte: INFORME133,
        },
      ],
    },
    {
      id: "calendario",
      curto: "Calendário",
      titulo: "Calendário de pagamento de dezembro de 2026",
      passos: [
        {
          titulo: "Dezembro de 2026: dias 10, 11 e 14",
          texto: "Por um calendário extraordinário do MDS pra outubro, novembro e dezembro de 2026, por causa do risco do El Niño, em dezembro recebe quem tem NIS final 1 no dia 10, final 2 no dia 11 e finais 3 a 0 no dia 14. Em cidade com emergência ou calamidade reconhecida, as famílias abrangidas recebem no primeiro dia.",
          prazo: "10, 11 ou 14/12",
          tipoPrazo: "regulamento",
          fonte: INFORME133,
        },
        {
          titulo: "Fora disso: últimos 10 dias úteis do mês",
          texto: "Na regra geral, o pagamento sai nos últimos 10 dias úteis de cada mês, pelo último número do NIS do responsável familiar. O dia pode mudar de um mês pro outro. O calendário está no app Bolsa Família, no CAIXA Tem, no CRAS e nas agências da Caixa.",
          tipoPrazo: "regulamento",
          onde: APPS,
          fonte: MDS_REGRAS,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir no Cadastro Único",
    itens: [
      "CPF do responsável pela família (ou título de eleitor)",
      "Documento com foto do responsável, como RG ou carteira de trabalho",
      "Comprovante de endereço, ou declaração de onde mora",
      "Um documento de cada pessoa da família, de preferência o CPF",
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
    { p: "Bolsa Família 2026: quem tem direito?", r: "A família inscrita no Cadastro Único com renda de até R$ 218 por pessoa por mês. Estar no cadastro não garante entrada na hora: o governo ajusta o número de famílias ao orçamento." },
    { p: "Bolsa Família: quem tem direito e qual o valor?", r: "Desde outubro de 2026, R$ 164 por pessoa, complemento pra família chegar a R$ 691, mais R$ 173 por criança de até 6 anos e R$ 58 por gestante, nutriz, criança ou adolescente de 7 a 17. O valor da sua família aparece no app Bolsa Família e no extrato." },
    { p: "Como se cadastrar no Bolsa Família?", r: "Pelo Cadastro Único, no posto de atendimento da prefeitura ou no CRAS. Vai o responsável pela família, com CPF, documento com foto, comprovante de endereço e um documento de cada pessoa. É de graça." },
    { p: "Bolsa Família: como saber se fui aprovada?", r: "Quem entra recebe uma notificação no endereço do cadastro ou por outro meio do MDS. A situação do benefício aparece no app Bolsa Família. Dúvidas: Disque Social 121." },
    { p: "Bolsa Família unipessoal: quem tem direito?", r: "Quem mora sozinho segue a mesma regra de renda, mas só entra depois de cadastro ou atualização por entrevista em casa, salvo exceções. Cada cidade também tem um limite de famílias de uma pessoa." },
    { p: "Cadastro Único: de quanto em quanto tempo atualizar?", r: "A cada 2 anos, contados da inclusão ou da última atualização, e sempre que algo mudar na família. Quem recebe o Bolsa Família com cadastro há mais de 24 meses sem atualizar é convocado." },
    { p: "Bolsa Família: calendário de dezembro de 2026", r: "Pelo calendário extraordinário do MDS: NIS final 1 no dia 10/12, final 2 no dia 11/12 e finais 3 a 0 no dia 14/12." },
  ],
  ajuda: "Pra dúvida sobre o cadastro ou o benefício, procure o CRAS ou o setor do Bolsa Família da sua cidade, o Disque Social 121 do MDS ou a Central 111 da Caixa. Se o benefício foi bloqueado ou cancelado e o recurso na prefeitura não resolveu, procure a Defensoria Pública. Este guia organiza as regras e aponta a norma. Ele não substitui o atendimento do seu município.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os documentos da família que o Cadastro Único pede, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Texto da Portaria MDS 1.221/2026, do calendário extraordinário: lemos só o informe do MDS que a descreve.",
    "Calendário de pagamento de 2027: não achamos página oficial até 29/11/2026.",
    "Se os 18 meses valem também pra quem entrou na regra de proteção entre julho de 2025 e junho de 2026, quando o prazo era de 12 meses.",
    "Prazo exato pra atender a convocação do cadastro e prazo do recurso por condicionalidade: ficam em normas e calendários do MDS que não lemos.",
    "Página do Bolsa Família no site da Caixa: não abriu.",
  ],
  relacionados: ["bpc-loas-quem-tem-direito", "bebe-nasceu-registro-e-documentos", "direitos-da-gestante-e-pre-natal", "seguro-desemprego-quem-tem-direito", "nova-carteira-de-identidade-cin"],
};
