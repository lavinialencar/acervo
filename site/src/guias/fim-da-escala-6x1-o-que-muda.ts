// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia da jornada e do repouso, então todo
// passo é inline. Os fatos vêm de docs/pesquisa/guia-escala-6x1.md (consulta de 29/11/2026): Emenda
// Constitucional 141/2026 e art. 7º da Constituição no Planalto (lidos pelo WebFetch, em trechos literais) e
// CLT, arts. 59-A e 67, no texto atualizado da Câmara dos Deputados. A emenda conta as etapas da publicação
// (16/10/2026) e não escreve o dia exato de cada uma: o guia diz o mês, sem calcular data, e nenhum valor
// (salário, hora ou teto do INSS) é calculado aqui.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const EC = "https://www.planalto.gov.br/ccivil_03/constituicao/Emendas/Emc/emc141.htm";
const CF = "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm";
const CAMARA = "https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-5452-1-maio-1943-415500-normaatualizada-pe.html";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const EMENDA = (art: string) => P(`Emenda Constitucional 141/2026, ${art}`, EC);
const CONST = (art: string) => P(`Constituição, art. 7º, ${art}, na redação da Emenda Constitucional 141/2026`, CF);

export const guia: GuiaSite = {
  slug: "fim-da-escala-6x1-o-que-muda",
  ordem: 60,
  categoria: "trabalho-e-renda",
  pergunta: "Fim da escala 6x1: o que muda e quando começa a valer",
  tituloSeo: "Fim da escala 6x1: o que muda e quando começa a valer",
  descricao: "A Emenda 141/2026 dá 2 dias de repouso e 42 horas desde dezembro de 2026, e 40 horas em dezembro de 2027, sem corte de salário. As exceções e a fonte.",
  resumo: "A Emenda Constitucional 141, publicada em 16/10/2026, trocou o repouso semanal de 1 dia por 2 dias, um de preferência no domingo, e baixou a jornada normal de 44 para até 40 horas por semana, sem redução de salário. Os 2 dias de repouso e o limite de 42 horas valem 2 meses depois da publicação, em dezembro de 2026. As 40 horas chegam 1 ano depois disso, em dezembro de 2027.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "calendario",
  tema: "emprego",
  pressa: [
    { ancora: "quando", titulo: "Quando começa a valer", sub: "dezembro de 2026 e de 2027" },
    { ancora: "muda", titulo: "O que muda", sub: "2 dias de repouso e até 40 horas" },
    { ancora: "muda", titulo: "O salário cai?", sub: "não, nem o piso" },
    { ancora: "excecoes", titulo: "Escala com compensação", sub: "só por acordo ou convenção" },
  ],
  linha: {
    titulo: "As etapas da emenda",
    nota: "A emenda conta cada etapa da publicação, em 16/10/2026, e não escreve o dia exato em que ela começa. Por isso a linha mostra o mês, sem data calculada.",
    marcos: [
      { quando: "16/10/2026", titulo: "Emenda publicada: o salário não pode cair", tipoPrazo: "legal", ancora: "quando" },
      { quando: "dezembro de 2026", titulo: "2 dias de repouso e até 42 horas", tipoPrazo: "legal", ancora: "quando" },
      { quando: "dezembro de 2027", titulo: "Jornada de até 40 horas por semana", tipoPrazo: "legal", ancora: "quando" },
    ],
  },
  secoes: [
    {
      id: "muda",
      curto: "O que muda",
      titulo: "O que a Emenda 141 muda",
      intro: "A emenda mudou o art. 7º da Constituição, que lista os direitos de quem trabalha na cidade e no campo. Ela não usa a expressão escala 6x1: o que ela muda é o repouso semanal e o limite de horas.",
      passos: [
        {
          titulo: "Repouso semanal de 2 dias, um de preferência no domingo",
          texto: "Antes, a Constituição garantia um repouso semanal remunerado, de preferência no domingo. Agora são 2 dias de repouso semanal remunerado, um deles de preferência no domingo.",
          tipoPrazo: "legal",
          prazo: "dezembro de 2026",
          fonte: CONST("XV"),
        },
        {
          titulo: "Jornada de até 8 horas por dia e 40 por semana",
          texto: "O limite da jornada normal passou de 8 horas por dia e 44 por semana para 8 horas por dia e 40 por semana. A compensação de horários e a redução da jornada por acordo ou convenção coletiva continuam permitidas. As 40 horas chegam em etapas.",
          tipoPrazo: "legal",
          prazo: "em etapas",
          fonte: CONST("XIII"),
        },
        {
          titulo: "O salário não pode cair, nem o piso",
          texto: "A jornada menor e os 2 dias de repouso valem pros contratos de trabalho que já existem e entram sem qualquer redução de salário. A regra vale também pro piso salarial da categoria.",
          tipoPrazo: "sem_prazo",
          fonte: EMENDA("art. 2º e parágrafo único"),
        },
        {
          titulo: "Quem já trabalha até 40 horas não tem a jornada reduzida",
          texto: "A emenda não reduz na mesma proporção a jornada de quem já tem 40 horas por semana ou menos. O repouso de 2 dias vale pra essa pessoa também.",
          tipoPrazo: "sem_prazo",
          fonte: EMENDA("art. 4º, e Constituição, art. 7º, XV"),
        },
        {
          titulo: "Empregada e empregado doméstico também têm",
          texto: "A lista de direitos dos trabalhadores domésticos, no § 1º do art. 7º, inclui o inciso XIII, da jornada, e o XV, do repouso semanal.",
          tipoPrazo: "sem_prazo",
          fonte: P("Constituição, art. 7º, § 1º, na redação da Emenda Constitucional 141/2026", CF),
        },
      ],
    },
    {
      id: "quando",
      curto: "Quando vale",
      titulo: "Quando começa a valer",
      intro: "Cada etapa conta da publicação no Diário Oficial, em 16/10/2026. A emenda não escreve o dia exato em que cada uma começa.",
      passos: [
        {
          titulo: "Desde 16/10/2026: a regra do salário",
          texto: "A emenda foi publicada no Diário Oficial de 16/10/2026, em edição extra, e vale desde então, com duas esperas: o repouso de 2 dias, que começa 2 meses depois, e as horas, que caem em etapas. A proibição de reduzir o salário já vale.",
          tipoPrazo: "legal",
          prazo: "desde 16/10/2026",
          fonte: EMENDA("art. 10, II"),
        },
        {
          titulo: "2 meses depois: 2 dias de repouso",
          texto: "O repouso semanal de 2 dias vale depois de passados 2 meses da publicação, em dezembro de 2026.",
          tipoPrazo: "legal",
          prazo: "dezembro de 2026",
          fonte: EMENDA("art. 10, I"),
        },
        {
          titulo: "2 meses depois: jornada de até 42 horas",
          texto: "A redução para 40 horas é feita aos poucos. Na primeira etapa, 2 meses depois da publicação, a jornada normal não pode passar de 42 horas por semana.",
          tipoPrazo: "legal",
          prazo: "dezembro de 2026",
          fonte: EMENDA("art. 6º, caput e I"),
        },
        {
          titulo: "1 ano depois disso: jornada de até 40 horas",
          texto: "Na segunda etapa, 1 ano depois do fim do prazo da primeira, a jornada normal não pode passar de 40 horas por semana.",
          tipoPrazo: "legal",
          prazo: "dezembro de 2027",
          fonte: EMENDA("art. 6º, II"),
        },
        {
          titulo: "Convenção ou acordo coletivo contrário perde efeito",
          texto: "Passados 2 meses da publicação, as cláusulas de convenção e de acordo coletivo sobre duração do trabalho e repouso semanal que não combinam com a emenda ficam sem efeito.",
          tipoPrazo: "legal",
          prazo: "dezembro de 2026",
          fonte: EMENDA("art. 3º"),
        },
      ],
    },
    {
      id: "excecoes",
      curto: "Exceções",
      titulo: "Compensação, cargos de nível superior e pequenas empresas",
      intro: "A emenda abre algumas portas, sempre com o repouso de 2 dias como base.",
      passos: [
        {
          titulo: "Escala com compensação, só por acordo ou convenção",
          texto: "Acordo ou convenção coletiva pode, como exceção, montar um regime de compensação que garanta, na média, 2 dias de repouso por semana dentro do mês, com pelo menos 1 dia de folga em cada semana de trabalho. Ou seja: com acordo coletivo, pode haver semana com 1 dia de folga, se o mês fechar a média de 2.",
          tipoPrazo: "sem_prazo",
          fonte: CONST("§ 2º"),
        },
        {
          titulo: "Regimes diferentes, só por lei",
          texto: "Uma lei pode dizer em que casos a jornada e o repouso seguem regimes diferentes, respeitando os limites dos incisos XIII, XIV e XV do art. 7º.",
          tipoPrazo: "sem_prazo",
          fonte: CONST("§ 3º"),
        },
        {
          titulo: "Diploma e salário alto: sem controle de jornada, com os 2 dias",
          texto: "Pra quem tem diploma de nível superior e ganha por mês 2,5 vezes o teto dos benefícios do INSS ou mais, as regras de duração e controle de jornada não se aplicam, a não ser que a empresa queira ou que acordo ou convenção coletiva preveja. O repouso de 2 dias e a regra da compensação continuam valendo. Pela emenda, essa exceção não vale pra empregado público. Uma liminar do STF, de 12/11/2026, abriu a exceção pra quem trabalha em empresa pública ou sociedade de economia mista que concorre com empresas privadas, desde que tenha o diploma e o salário exigidos. A decisão é provisória.",
          tipoPrazo: "sem_prazo",
          fonte: EMENDA("art. 8º, caput e § 1º"),
        },
        {
          titulo: "MEI e pequenas empresas: transição por lei complementar",
          texto: "A emenda deixa uma lei complementar criar medidas de transição pro microempreendedor individual, a microempresa e a empresa de pequeno porte, ligadas à manutenção do emprego.",
          tipoPrazo: "sem_prazo",
          fonte: EMENDA("art. 5º"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "O contrato ou a carteira de trabalho, com a jornada e os dias de folga",
      "A escala de trabalho de cada mês",
      "A convenção ou o acordo coletivo da sua categoria",
      "Os holerites de antes e de depois de dezembro de 2026",
      "O registro de ponto, se a empresa usa",
    ],
  },
  cuidados: [
    { titulo: "A CLT ainda tem o texto antigo", texto: "A CLT, no art. 67, ainda fala em descanso semanal de 24 horas seguidas. A emenda mudou a Constituição, e até 29/11/2026 a gente não leu lei nova que mude a CLT." },
    { titulo: "Escala 6x1 com acordo coletivo", texto: "A emenda não usa a expressão escala 6x1. Com acordo ou convenção coletiva, uma semana pode ter 1 dia de folga, desde que o mês feche a média de 2 dias por semana e toda semana tenha pelo menos 1." },
    { titulo: "Férias e o repouso de 2 dias", texto: "A CLT proíbe começar as férias nos 2 dias antes do repouso semanal. Como isso fica com 2 dias de repouso, a gente não achou norma. Veja o [guia de férias](/guias/ferias-clt-regras-e-prazos)." },
    { titulo: "O dia exato não está na emenda", texto: "As etapas contam da publicação, em 16/10/2026, mas a emenda não escreve o dia em que cada uma começa. Confira com o sindicato ou com a empresa a data aplicada no seu contrato." },
  ],
  faq: [
    { p: "Escala 6x1 foi aprovada?", r: "A proposta conhecida como fim da escala 6x1 virou a Emenda Constitucional 141, publicada no Diário Oficial de 16/10/2026. O repouso semanal passa a ser de 2 dias, e a jornada normal cai para até 40 horas por semana, em etapas." },
    { p: "Fim da escala 6x1: quando começa a valer?", r: "O repouso de 2 dias e o limite de 42 horas por semana valem 2 meses depois da publicação, em dezembro de 2026. As 40 horas chegam 1 ano depois disso, em dezembro de 2027. A proibição de reduzir o salário vale desde 16/10/2026." },
    { p: "Fim da escala 6x1: o que muda?", r: "Jornada normal de até 8 horas por dia e 40 por semana, no lugar de 44, e 2 dias de repouso semanal remunerado, um de preferência no domingo. Tudo sem redução de salário." },
    { p: "O salário vai diminuir com o fim da escala 6x1?", r: "Não pela emenda. Ela proíbe reduzir o salário nos contratos que já existem, e a regra vale também pro piso da categoria." },
    { p: "Fim da escala 6x1 afeta a escala 12x36?", r: "A emenda não cita a escala 12x36, que está na CLT, art. 59-A. Ela deixa acordo ou convenção coletiva montar compensação com média de 2 dias de repouso por semana no mês e pelo menos 1 dia em cada semana, e deixa uma lei tratar de regimes diferentes." },
    { p: "Fim da escala 6x1 afeta quem trabalha de segunda a sexta?", r: "A emenda não reduz na mesma proporção a jornada de quem já tem 40 horas por semana ou menos. Quem trabalha mais que isso tem a jornada reduzida nas etapas, e o repouso de 2 dias vale pra todos." },
    { p: "Empregada doméstica também tem 2 dias de folga?", r: "Sim. O § 1º do art. 7º da Constituição garante aos trabalhadores domésticos os incisos XIII e XV, os da jornada e do repouso semanal." },
  ],
  ajuda: "Procure o sindicato da sua categoria, o Ministério do Trabalho e Emprego ou um advogado trabalhista se a empresa não aplicar o repouso ou a jornada novos, ou se o salário cair.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a carteira de trabalho, os holerites e outros documentos do trabalho, e avisa o que vence.",
  naoVerificado: [
    "O efeito de cada item da liminar do STF na ADI 8.041 (12/11/2026) sobre os passos deste guia, como a compensação dos repousos por acordo coletivo: o julgamento final está marcado pra 14 e 15/12/2026, e o guia vai ser conferido de novo depois dele.",
    "O dia exato em que terminam os 2 meses e o 1 ano: a emenda conta da publicação e não escreve o dia.",
    "Se já existe a lei complementar do art. 5º, com medidas de transição pra MEI, microempresa e empresa de pequeno porte.",
    "Lei nova que mude a CLT (arts. 58, 59-A e 67) pra combinar com a emenda: não achamos até 29/11/2026.",
    "Como fica a escala 12x36 da CLT (art. 59-A): a emenda não cita.",
    "Como fica a proibição de começar as férias nos 2 dias antes do repouso semanal (CLT, art. 134, § 3º).",
    "Contratos de empresas com o poder público (art. 9º da emenda): não detalhamos.",
  ],
  relacionados: ["ferias-clt-regras-e-prazos", "falta-justificada-licencas-clt", "feriados-nacionais-2027", "rescisao-o-que-receber-e-prazo", "carteira-de-trabalho-digital-primeiro-emprego", "aviso-previo-e-pedido-de-demissao", "demissao-por-justa-causa"],
};
