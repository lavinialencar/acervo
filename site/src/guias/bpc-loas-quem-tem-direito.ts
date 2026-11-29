// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de BPC, então todo passo é inline.
// Os fatos vêm de docs/pesquisa/guia-bpc-loas.md (normas lidas na fonte oficial em 29/11/2026: Lei 8.742/1993,
// Decreto 6.214/2007 e Lei 12.764/2012 no Planalto; páginas de serviço do gov.br e do INSS sobre o BPC e o
// recurso ordinário). O critério de renda é o da redação vigente do art. 20, § 3º (Lei 14.176/2021).
// O guia não faz a conta da renda nem promete o limite de meio salário mínimo, que depende de regulamento.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const LOAS = (art: string) => ({ nome: `Lei 8.742/1993 (LOAS), ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l8742.htm", consultadoEm: D, status: "lido" as const });
const DEC = (art: string) => ({ nome: `Decreto 6.214/2007, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6214.htm", consultadoEm: D, status: "lido" as const });
const TEA = { nome: "Lei 12.764/2012, art. 1º, § 2º", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12764.htm", consultadoEm: D, status: "lido" as const };
const IDOSO = { nome: "gov.br, Solicitar Benefício Assistencial ao Idoso", url: "https://www.gov.br/pt-br/servicos/solicitar-beneficio-assistencial-ao-idoso", consultadoEm: D, status: "lido" as const };
const PCD = { nome: "gov.br, Solicitar Benefício Assistencial à Pessoa com Deficiência", url: "https://www.gov.br/pt-br/servicos/solicitar-beneficio-assistencial-a-pessoa-com-deficiencia", consultadoEm: D, status: "lido" as const };
const INSS = { nome: "INSS, página do BPC à pessoa com deficiência", url: "https://www.gov.br/inss/pt-br/direitos-e-deveres/beneficios-assistenciais/beneficio-assistencial-a-pessoa-com-deficiencia-bpc-loas", consultadoEm: D, status: "lido" as const };
const RECURSO = { nome: "gov.br, Apresentar Recurso Ordinário (Inicial)", url: "https://www.gov.br/pt-br/servicos/apresentar-recurso-ordinario-inicial", consultadoEm: D, status: "lido" as const };
const MEU_INSS = { nome: "Meu INSS (site ou aplicativo) ou telefone 135", url: "https://meu.inss.gov.br" };

export const guia: GuiaSite = {
  slug: "bpc-loas-quem-tem-direito",
  ordem: 26,
  categoria: "familia",
  pergunta: "BPC/LOAS: quem tem direito e como pedir",
  tituloSeo: "BPC/LOAS: quem tem direito, renda e como pedir",
  descricao: "Idoso de 65 anos ou pessoa com deficiência, renda de até 1/4 do salário mínimo por pessoa e CadÚnico em dia. Não paga 13º nem deixa pensão. Com a lei.",
  resumo: "O BPC é um salário mínimo por mês, pago pelo INSS a quem tem 65 anos ou mais ou tem deficiência e vive numa família de renda muito baixa. Não precisa ter contribuído. Não é aposentadoria: tem regras próprias de renda, de cadastro e de revisão.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
  pressa: [
    { ancora: "direito", titulo: "Tenho direito?", sub: "idade, deficiência e renda" },
    { ancora: "renda", titulo: "A conta da renda", sub: "quem entra e o que fica fora" },
    { ancora: "pedir", titulo: "Quero pedir", sub: "CadÚnico e Meu INSS" },
    { ancora: "documentos", titulo: "Lista de documentos", sub: "pra marcar e imprimir" },
  ],
  linha: {
    titulo: "Se chegou aviso pra atualizar o CadÚnico",
    rotuloData: "Quando chegou o aviso?",
    nota: "Vale pra quem já recebe o BPC e está fora do CadÚnico ou com o cadastro sem atualizar há mais de 24 meses. Os prazos de 45 e 90 dias contam do dia em que o aviso chegou. Nada sai do seu aparelho.",
    marcos: [
      { quando: "30 dias do envio", titulo: "Sem ciência do aviso, o pagamento é bloqueado", tipoPrazo: "legal", ancora: "revisao" },
      { quando: "45 dias", dias: 45, titulo: "Prazo pra regularizar: município de pequeno porte", tipoPrazo: "legal", ancora: "revisao" },
      { quando: "90 dias", dias: 90, titulo: "Prazo pra regularizar: município com mais de 50 mil habitantes", tipoPrazo: "legal", ancora: "revisao" },
    ],
  },
  secoes: [
    {
      id: "direito",
      curto: "Quem tem direito",
      titulo: "Quem tem direito",
      intro: "O BPC é da assistência social, não da previdência. Por isso não pede contribuição: pede idade ou deficiência, e renda familiar muito baixa.",
      passos: [
        {
          titulo: "Idoso com 65 anos ou mais",
          texto: "Tem direito quem tem 65 anos ou mais e vive numa família com renda dentro do limite da lei. Pro idoso, a lei pede idade e renda.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LOAS("art. 20"), nome: "Lei 8.742/1993 (LOAS), art. 20, e Decreto 6.214/2007, art. 8º" },
        },
        {
          titulo: "Pessoa com deficiência",
          texto: "Vale pra pessoa com impedimento de longo prazo, físico, mental, intelectual ou sensorial, que, diante das barreiras do dia a dia, pode impedir a participação na sociedade em igualdade com os outros. Longo prazo, pela lei, é o que produz efeitos por pelo menos 2 anos.",
          tipoPrazo: "sem_prazo",
          fonte: LOAS("art. 20, §§ 2º e 10"),
        },
        {
          titulo: "Autismo conta como deficiência",
          texto: "Pela Lei 12.764/2012, a pessoa com transtorno do espectro autista é considerada pessoa com deficiência pra todos os efeitos legais. O BPC continua dependendo da renda da família e da avaliação do INSS.",
          tipoPrazo: "sem_prazo",
          fonte: TEA,
        },
        {
          titulo: "Não precisa ter contribuído",
          texto: "O BPC não exige contribuição ao INSS. Também não depende de interdição na Justiça, e morar numa instituição de longa permanência não tira o direito.",
          tipoPrazo: "sem_prazo",
          fonte: { ...INSS, nome: "Página do INSS, Decreto 6.214/2007, art. 18, e Lei 8.742/1993, art. 20, § 5º" },
        },
        {
          titulo: "Brasileiro, ou português que mora no Brasil",
          texto: "Pode pedir o brasileiro nato ou naturalizado e a pessoa de nacionalidade portuguesa, com residência no Brasil.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("art. 7º"), nome: "Decreto 6.214/2007, art. 7º, e páginas do serviço no gov.br" },
        },
      ],
    },
    {
      id: "renda",
      curto: "Renda",
      titulo: "O critério de renda",
      intro: "A conta é a renda da família dividida pelas pessoas que moram juntas. A gente não faz essa conta por você: o INSS usa os dados do CadÚnico e de outros cadastros.",
      passos: [
        {
          titulo: "Renda de até 1/4 do salário mínimo por pessoa",
          texto: "Tem direito quem vive numa família com renda mensal por pessoa igual ou menor que 1/4 do salário mínimo. É a redação que está na lei desde 2021, dada pela Lei 14.176.",
          tipoPrazo: "sem_prazo",
          fonte: LOAS("art. 20, § 3º"),
        },
        {
          titulo: "Quem entra na família",
          texto: "Entram na conta você, cônjuge ou companheiro, pais (ou, na falta de um deles, madrasta ou padrasto), irmãos solteiros, filhos e enteados solteiros e menores tutelados, desde que morem na mesma casa. A renda é a soma do que todos eles ganham por mês, sem descontos que a lei não preveja.",
          tipoPrazo: "sem_prazo",
          fonte: LOAS("art. 20, §§ 1º e 3º-A"),
        },
        {
          titulo: "O que fica fora da conta",
          texto: "Não entram a renda de estágio e de aprendizagem, nem auxílio ou indenização por rompimento de barragem. O BPC ou o benefício do INSS de até um salário mínimo pago a outro idoso ou pessoa com deficiência da mesma família também fica fora, quando um segundo idoso ou pessoa com deficiência pede o BPC. Mais de uma pessoa da mesma família pode receber.",
          tipoPrazo: "sem_prazo",
          fonte: LOAS("art. 20, §§ 9º, 14 e 15"),
        },
        {
          titulo: "A lei abre espaço pra um limite maior",
          texto: "A lei permite que o regulamento amplie o limite até meio salário mínimo por pessoa, olhando o grau da deficiência, a dependência de outra pessoa pras atividades do dia a dia e os gastos com saúde, fraldas, alimentos especiais e remédios que o SUS não dá. Não conferimos se essa ampliação já está em uso.",
          tipoPrazo: "sem_prazo",
          fonte: LOAS("art. 20, § 11-A, e art. 20-B"),
        },
        {
          titulo: "O INSS confere a renda em outros cadastros",
          texto: "A renda é declarada na inscrição do CadÚnico. O INSS cruza com outros cadastros, e vale a informação que mostrar a renda maior.",
          tipoPrazo: "sem_prazo",
          fonte: DEC("art. 13"),
        },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      titulo: "CadÚnico e pedido no INSS",
      intro: "Antes do pedido no INSS, a família precisa estar no Cadastro Único, que é feito no CRAS.",
      passos: [
        {
          titulo: "Estar no CadÚnico, com o cadastro atualizado",
          texto: "A inscrição no CPF e no Cadastro Único é requisito pra receber e pra continuar recebendo, e tem de existir antes do pedido. O cadastro, feito no CRAS, deve estar atualizado há menos de 2 anos e ter o CPF de todas as pessoas da família.",
          prazo: "atualizado há menos de 2 anos",
          tipoPrazo: "regulamento",
          onde: { nome: "CRAS do seu município" },
          fonte: { ...LOAS("art. 20, § 12"), nome: "Lei 8.742/1993, art. 20, § 12, Decreto 6.214/2007, art. 15, e páginas do serviço no gov.br" },
        },
        {
          titulo: "Registro biométrico",
          texto: "O INSS solicita o registro biométrico de quem pede, nos cadastros da Carteira de Identidade Nacional, do título de eleitor ou da CNH. Se a pessoa não puder fazer, o registro passa a ser obrigatório pro responsável legal.",
          tipoPrazo: "sem_prazo",
          fonte: LOAS("art. 20, §§ 12-A e 12-B"),
        },
        {
          titulo: "Pedir pelo Meu INSS",
          texto: "No Meu INSS, procure \"Benefício assistencial ao idoso\" ou \"Benefício assistencial à pessoa com deficiência\". Se o sistema estiver fora do ar, ligue 135, que também agenda atendimento presencial. É gratuito, e a resposta aparece em \"Consultar Pedidos\".",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          documentos: ["Documento de identificação (RG, CIN, CNH ou CTPS)", "CPF de todas as pessoas da família", "Documentos que comprovem a deficiência, no caso da pessoa com deficiência", "Procuração e termo de tutela, curatela ou guarda, se for representante"],
          fonte: { ...IDOSO, nome: "gov.br, serviços do BPC ao idoso e à pessoa com deficiência, e página do INSS" },
        },
      ],
    },
    {
      id: "avaliacao",
      curto: "Avaliação",
      titulo: "A avaliação da deficiência",
      intro: "Pra pessoa com deficiência, o pedido passa por duas avaliações no INSS. Pro idoso, a lei pede idade e renda.",
      passos: [
        {
          titulo: "Avaliação médica e avaliação social",
          texto: "A deficiência e o grau do impedimento são avaliados por um perito médico federal e pelo serviço social do INSS. As duas olham aspectos biopsicossociais, e a social considera fatores do ambiente, sociais e pessoais. A lei manda registrar o código da CID no sistema, com sigilo. Segundo o INSS, a pessoa é avisada antes quando precisar de atendimento presencial.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LOAS("art. 20, § 6º, e art. 40-B"), nome: "Lei 8.742/1993, art. 20, § 6º, e art. 40-B, Decreto 6.214/2007, art. 16, e página do INSS" },
        },
        {
          titulo: "Avaliação também no pedido pela Justiça",
          texto: "Desde a Lei 15.077/2024, o BPC da pessoa com deficiência fica sujeito a avaliação tanto no pedido ao INSS quanto quando é concedido pela Justiça.",
          tipoPrazo: "sem_prazo",
          fonte: LOAS("art. 20, § 2º-A"),
        },
      ],
    },
    {
      id: "nao-e-aposentadoria",
      curto: "Não é aposentadoria",
      titulo: "BPC não é aposentadoria",
      intro: "O valor é de um salário mínimo, mas as regras são outras.",
      passos: [
        {
          titulo: "Não paga 13º",
          texto: "O BPC não dá direito ao abono anual, o 13º, e não tem desconto de contribuição.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("art. 22"), nome: "Decreto 6.214/2007, art. 22, e páginas do serviço no gov.br" },
        },
        {
          titulo: "Não deixa pensão por morte",
          texto: "O BPC é pessoal e não vira pensão pra família quando a pessoa morre. O valor que ela tinha a receber e não recebeu em vida é pago aos herdeiros.",
          tipoPrazo: "sem_prazo",
          fonte: DEC("art. 23"),
        },
        {
          titulo: "Não se soma a outro benefício",
          texto: "Quem recebe o BPC não pode receber junto outro benefício da seguridade social ou de outro regime, e o regulamento inclui aí o seguro-desemprego. A lei abre exceção pra assistência médica, pra pensão especial de natureza indenizatória e pra algumas transferências de renda.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LOAS("art. 20, § 4º"), nome: "Lei 8.742/1993, art. 20, § 4º, e Decreto 6.214/2007, arts. 8º e 9º" },
        },
      ],
    },
    {
      id: "revisao",
      curto: "Revisão",
      titulo: "Revisão e quando o BPC para",
      intro: "O BPC é revisto de tempos em tempos e pode ser suspenso se as condições mudarem.",
      passos: [
        {
          titulo: "Revisão a cada 2 anos",
          texto: "A lei manda rever o BPC a cada 2 anos, pra ver se as condições continuam. Quem tem impedimento permanente, irreversível ou irrecuperável fica dispensado da perícia periódica, salvo suspeita fundamentada de fraude ou erro.",
          prazo: "a cada 2 anos",
          tipoPrazo: "legal",
          fonte: LOAS("art. 21, caput e § 5º"),
        },
        {
          titulo: "Manter o CadÚnico em dia",
          texto: "Quem recebe e está fora do CadÚnico, ou com o cadastro sem atualizar há mais de 24 meses, é avisado pelo banco ou por outro canal. Tem 45 dias pra regularizar, em município de pequeno porte, ou 90 dias, em município com mais de 50 mil habitantes, contados do aviso. Sem ciência do aviso, o pagamento é bloqueado 30 dias depois do envio. Dá pra atualizar até o fim do prazo da suspensão sem perder pagamento.",
          prazo: "45 ou 90 dias do aviso",
          tipoPrazo: "legal",
          onde: { nome: "CRAS do seu município" },
          fonte: LOAS("art. 21-B"),
        },
        {
          titulo: "Começou a trabalhar",
          texto: "Se a pessoa com deficiência passa a ter trabalho remunerado, inclusive como MEI, o BPC é suspenso, e ela pode pedir o auxílio-inclusão. Quando o trabalho acaba, pode pedir a volta do BPC sem nova perícia. Contrato de aprendiz não suspende: dá pra receber o salário e o BPC juntos por até 2 anos.",
          tipoPrazo: "legal",
          fonte: { ...LOAS("art. 21-A"), nome: "Lei 8.742/1993, art. 21-A, e página do INSS" },
        },
        {
          titulo: "Quando o BPC acaba",
          texto: "O pagamento acaba quando as condições deixam de existir ou com a morte da pessoa, e o benefício é cancelado se houver irregularidade. Se o BPC da pessoa com deficiência acabar, ela pode pedir de novo quando voltar a cumprir os requisitos. Desenvolver capacidades e fazer atividades não remuneradas de habilitação e reabilitação não suspende o benefício.",
          tipoPrazo: "sem_prazo",
          fonte: LOAS("art. 21, §§ 1º a 4º"),
        },
      ],
    },
    {
      id: "negado",
      curto: "Foi negado",
      titulo: "Se o pedido foi negado",
      passos: [
        {
          titulo: "Recorrer em até 30 dias",
          texto: "Dá pra contestar a decisão do INSS em até 30 dias depois de saber do resultado. O recurso vai pra Junta de Recursos, a primeira instância do Conselho de Recursos da Previdência Social. No Meu INSS, procure \"Recurso ordinário\". É gratuito.",
          prazo: "30 dias",
          tipoPrazo: "regulamento",
          onde: { nome: "Meu INSS, \"Recurso ordinário\", ou telefone 135", url: RECURSO.url },
          documentos: ["Documento de identificação (RG, CIN, CNH ou CTPS)", "CPF", "Os motivos do recurso, por escrito", "Documentos que reforcem o pedido, se tiver"],
          fonte: RECURSO,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "Documento de identificação de quem pede (RG, CIN, CNH ou CTPS)",
      "CPF de todas as pessoas que moram na casa",
      "Cadastro Único feito no CRAS e atualizado há menos de 2 anos",
      "A renda de cada pessoa da família, pra declarar no CadÚnico",
      "Documentos que comprovem a deficiência, no pedido da pessoa com deficiência",
      "Procuração e termo de tutela, curatela ou guarda, se for representante",
      "Resultado do pedido, se for recorrer",
    ],
  },
  cuidados: [
    { titulo: "BPC não vira pensão", texto: "Quando a pessoa que recebe morre, o BPC acaba e não passa pra família. Só o valor que ficou sem receber em vida vai pros herdeiros." },
    { titulo: "Cadastro velho pode suspender", texto: "Com o CadÚnico sem atualizar há mais de 24 meses, chega um aviso, e o prazo pra regularizar é de 45 ou 90 dias. Sem atualizar, o benefício é suspenso." },
    { titulo: "Vale a renda maior", texto: "O INSS cruza o que foi declarado no CadÚnico com outros cadastros, e vale a informação de renda maior. A renda de todos que moram na casa entra na conta." },
    { titulo: "Trabalho remunerado suspende", texto: "Pra pessoa com deficiência, trabalho remunerado, inclusive como MEI, suspende o BPC. Aprendiz é a exceção, por até 2 anos." },
  ],
  faq: [
    { p: "BPC/LOAS: quem tem direito?", r: "Quem tem 65 anos ou mais, ou tem deficiência com impedimento de longo prazo, e vive numa família com renda por pessoa de até 1/4 do salário mínimo. É preciso ter CPF e estar no CadÚnico. Não precisa ter contribuído pro INSS." },
    { p: "BPC/LOAS para autismo: tem direito?", r: "A lei considera a pessoa com transtorno do espectro autista pessoa com deficiência pra todos os efeitos legais. Como pra qualquer pessoa com deficiência, o BPC depende da renda da família e da avaliação médica e social do INSS." },
    { p: "Qual a renda per capita do BPC/LOAS?", r: "Até 1/4 do salário mínimo por pessoa da família que mora na mesma casa. A lei permite que o regulamento amplie até meio salário mínimo em alguns casos; não conferimos se essa ampliação já está em uso." },
    { p: "Como solicitar o BPC/LOAS?", r: "Primeiro, a família precisa estar no Cadastro Único, no CRAS, com o cadastro atualizado há menos de 2 anos. Depois, o pedido é feito no Meu INSS, em \"Benefício assistencial ao idoso\" ou \"Benefício assistencial à pessoa com deficiência\", ou pelo 135." },
    { p: "BPC/LOAS do idoso: qual a idade?", r: "65 anos ou mais. Pro idoso, a lei pede idade e renda; a avaliação médica e social é da pessoa com deficiência." },
    { p: "BPC/LOAS paga 13º?", r: "Não. O BPC não dá direito ao 13º e não deixa pensão por morte." },
    { p: "Quem recebe BPC pode trabalhar?", r: "Pra pessoa com deficiência, trabalho remunerado, inclusive como MEI, suspende o BPC, e dá pra pedir o auxílio-inclusão. Quando o trabalho acaba, dá pra pedir a volta do BPC sem nova perícia. Como aprendiz, dá pra receber os dois juntos por até 2 anos." },
  ],
  ajuda: "Procure o CRAS pra fazer ou atualizar o Cadastro Único, e o 135 ou uma agência do INSS se o pedido travar. Procure a Defensoria Pública se não tem como pagar advogado, e um advogado ou defensor se o pedido foi negado por causa da renda ou da avaliação. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os documentos da família e os laudos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se a ampliação do limite de renda até meio salário mínimo, prevista no art. 20-B da Lei 8.742/1993, já está regulamentada e em uso.",
    "Uma lista oficial dos documentos médicos pra avaliação da deficiência.",
    "Se a avaliação médica do BPC pode ser feita por telemedicina ou só por documentos (art. 40-B, § 2º): a vigência desse trecho não ficou clara na leitura.",
    "As exceções ao CadÚnico previstas em ato do governo federal, citadas no regulamento.",
    "As regras do auxílio-inclusão, citado aqui só pelo nome.",
    "O prazo de resposta do pedido: a página do serviço estima até 45 dias, mas não lemos norma que fixe esse prazo.",
  ],
  relacionados: ["auxilio-por-incapacidade-pericia-inss", "como-dar-entrada-na-aposentadoria", "perdi-meus-documentos", "segunda-via-de-certidao"],
};
