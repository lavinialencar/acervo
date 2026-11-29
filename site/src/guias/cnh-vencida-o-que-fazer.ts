// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de CNH vencida, então
// todo passo é inline. Os fatos vêm de docs/pesquisa/guia-cnh-vencida.md (normas lidas na fonte
// oficial em 29/11/2026: CTB compilado, Lei 14.071/2020 e Lei 15.428/2026 no Planalto; Resolução
// Contran 1.020/2025, Deliberação Contran 279/2026 e Resolução Contran 1.033/2026 no site do Ministério dos Transportes).
// O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const CTB = (art: string) => ({ nome: `Código de Trânsito Brasileiro, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm", consultadoEm: D, status: "lido" as const });
const R1020 = (art: string) => ({ nome: `Resolução Contran 1.020/2025, ${art}`, url: "https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf", consultadoEm: D, status: "lido" as const });
const L14071 = { nome: "Lei 14.071/2020, art. 4º", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14071.htm", consultadoEm: D, status: "lido" as const };
const D279 = { nome: "Deliberação Contran 279/2026, aprovada pela Resolução Contran 1.033/2026", url: "https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/deliberacoes/deliberacao2792026.pdf", consultadoEm: D, status: "lido" as const };
const DETRAN = { nome: "Detran do seu estado" };

export const guia: GuiaSite = {
  slug: "cnh-vencida-o-que-fazer",
  ordem: 16,
  categoria: "carro-e-transito",
  pergunta: "CNH vencida: o que fazer e até quando pode dirigir",
  tituloSeo: "CNH vencida: pode dirigir? Prazo, multa e renovação",
  descricao: "Dirigir com a CNH vencida há mais de 30 dias é infração gravíssima. Validade de 10, 5 ou 3 anos, a prorrogação de 2026 e o que pede a renovação.",
  resumo: "A CNH vence junto com o exame médico. Nos primeiros 30 dias depois do vencimento não há a infração de dirigir com ela vencida. Depois disso, há. Aqui estão a validade por idade, a prorrogação de 2026 e o que a renovação exige.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "cartao",
  pressa: [
    { ancora: "dirigir", titulo: "Venceu. Posso dirigir?", sub: "os 30 dias e a multa" },
    { ancora: "prorrogacao", titulo: "Venceu em 2026", sub: "a prorrogação até 9 de dezembro" },
    { ancora: "renovar", titulo: "Quero renovar", sub: "o que a renovação exige" },
    { ancora: "identidade", titulo: "Serve de identidade?", sub: "mesmo vencida" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir da data de validade da CNH",
    rotuloData: "Qual é a data de validade da sua CNH?",
    nota: "Use a data impressa na CNH ou no app. Se ela venceu entre 5 de junho e 8 de dezembro de 2026, vale a prorrogação explicada abaixo. Nada sai do seu aparelho.",
    marcos: [
      { quando: "30 dias antes", titulo: "O Detran manda o aviso de vencimento", tipoPrazo: "legal", ancora: "validade" },
      { quando: "no vencimento", titulo: "A validade acaba: hora de renovar", tipoPrazo: "legal", ancora: "renovar" },
      { quando: "30 dias", dias: 30, titulo: "Depois disso, dirigir é infração gravíssima", tipoPrazo: "legal", ancora: "dirigir" },
    ],
  },
  secoes: [
    {
      id: "validade",
      curto: "Validade",
      titulo: "Quanto tempo a CNH vale",
      intro: "A CNH vale enquanto vale o exame de aptidão física e mental, o exame médico. O prazo desse exame muda com a idade.",
      passos: [
        {
          titulo: "10, 5 ou 3 anos, conforme a idade",
          texto: "O exame médico é renovado a cada 10 anos por quem tem menos de 50 anos, a cada 5 anos por quem tem de 50 a 69, e a cada 3 anos a partir dos 70. O médico pode indicar um prazo menor se houver doença que possa piorar a capacidade de dirigir.",
          tipoPrazo: "legal",
          fonte: CTB("art. 147, §§ 2º e 4º, e art. 159, § 10"),
        },
        {
          titulo: "CNH antiga vale até a data impressa",
          texto: "Esses prazos vieram com a Lei 14.071/2020. A CNH emitida antes de a lei entrar em vigor manteve a validade que já tinha. Vale a data que está no documento.",
          tipoPrazo: "legal",
          fonte: L14071,
        },
        {
          titulo: "O Detran avisa 30 dias antes",
          texto: "O Detran do estado tem de mandar, por meio eletrônico, um aviso de vencimento 30 dias antes da data de validade. É uma obrigação do órgão.",
          prazo: "30 dias antes",
          tipoPrazo: "legal",
          fonte: CTB("art. 159, § 12"),
        },
      ],
    },
    {
      id: "dirigir",
      curto: "Dirigir vencida",
      titulo: "Dirigir com a CNH vencida",
      intro: "O Código de Trânsito só pune quem dirige com a CNH vencida há mais de 30 dias.",
      passos: [
        {
          titulo: "Até 30 dias do vencimento, não há a infração",
          texto: "A infração de dirigir com a CNH vencida só existe quando ela está vencida há mais de 30 dias. Esses 30 dias não renovam a carteira: ela continua vencida e precisa ser renovada.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: CTB("art. 162, V"),
        },
        {
          titulo: "Passou de 30 dias: infração gravíssima",
          texto: "É infração gravíssima, com multa de R$ 293,47 e 7 pontos. O carro fica retido até chegar outra pessoa com habilitação pra dirigir.",
          tipoPrazo: "legal",
          fonte: CTB("arts. 162, V, 258, I, e 259, I"),
        },
      ],
    },
    {
      id: "prorrogacao",
      curto: "Prorrogação 2026",
      titulo: "CNH que venceu entre junho e dezembro de 2026",
      intro: "O Contran prorrogou, de forma excepcional, a validade de quem tinha a CNH vencendo nesse período.",
      passos: [
        {
          titulo: "Vencimento de 5/6 a 8/12/2026: vale até 9/12/2026",
          texto: "A CNH com vencimento entre 5 de junho e 8 de dezembro de 2026 teve a validade prorrogada até 9 de dezembro de 2026. Depois dessa data, há mais 30 dias pra renovar. Não precisa pedir nada nem tirar documento novo. A prorrogação não vale pra quem está com o direito de dirigir suspenso ou cassado.",
          prazo: "até 9/12/2026",
          tipoPrazo: "regulamento",
          fonte: D279,
        },
      ],
    },
    {
      id: "identidade",
      curto: "Identidade",
      titulo: "A CNH vencida serve como documento?",
      passos: [
        {
          titulo: "Vale como identidade mesmo vencida",
          texto: "A lei diz que a CNH equivale a documento de identidade em todo o país. A resolução do Contran completa: quando a CNH vence, ela deixa de valer só pra dirigir e continua valendo como documento oficial de identificação.",
          tipoPrazo: "sem_prazo",
          fonte: { ...R1020("art. 8º, § 1º"), nome: "Código de Trânsito Brasileiro, art. 159, III, e Resolução Contran 1.020/2025, art. 8º, § 1º" },
        },
      ],
    },
    {
      id: "renovar",
      curto: "Renovar",
      titulo: "Como renovar",
      intro: "Renovar é refazer o exame médico, e em alguns casos outros exames, pra estender a validade. Quem expede a CNH é o Detran do seu estado.",
      passos: [
        {
          titulo: "Os exames da renovação",
          texto: "Todo mundo faz o exame de aptidão física e mental. Quem tem categoria C, D ou E faz também o exame toxicológico. Quem exerce atividade remunerada ao volante faz ainda a avaliação psicológica.",
          tipoPrazo: "regulamento",
          onde: DETRAN,
          documentos: ["Exame de aptidão física e mental", "Exame toxicológico, se for categoria C, D ou E", "Avaliação psicológica, se dirige por trabalho remunerado"],
          fonte: { ...R1020("art. 92"), nome: "Resolução Contran 1.020/2025, art. 92, e Código de Trânsito Brasileiro, art. 148-A" },
        },
        {
          titulo: "Multa em aberto trava a renovação",
          texto: "A renovação só é feita depois de pagos os débitos que estão no seu prontuário de condutor.",
          tipoPrazo: "legal",
          fonte: CTB("art. 159, § 8º"),
        },
        {
          titulo: "Renovação automática ainda pede exame médico",
          texto: "Quem está no Registro Nacional Positivo de Condutores, o cadastro de quem passou 12 meses sem infração com pontos, tem a CNH renovada automaticamente no fim da validade. Desde a Lei 15.428/2026, essa renovação dispensa os outros procedimentos, mas não o exame de aptidão física e mental. Entrar no cadastro depende de autorização sua.",
          tipoPrazo: "legal",
          fonte: CTB("art. 268-A, caput, §§ 2º e 7º"),
        },
        {
          titulo: "CNH vencida há anos não é cancelada por isso",
          texto: "A resolução do Contran lista os casos em que a CNH é cancelada: a pedido do condutor, por irregularidade na emissão ou por infração durante a Permissão para Dirigir. O vencimento não está entre eles. E a lista de exames da renovação não muda conforme o tempo de vencimento.",
          tipoPrazo: "regulamento",
          fonte: R1020("arts. 7º e 92"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que a renovação exige",
    itens: [
      "Exame de aptidão física e mental, feito no lugar onde você mora",
      "Exame toxicológico, se você tem categoria C, D ou E",
      "Avaliação psicológica, se você dirige por trabalho remunerado",
      "Multas e outros débitos do prontuário pagos",
      "Autorização pro Registro Nacional Positivo de Condutores, se quiser a renovação automática",
    ],
  },
  cuidados: [
    { titulo: "Os 30 dias não são uma renovação", texto: "Eles só marcam quando começa a infração. A CNH continua vencida e precisa ser renovada." },
    { titulo: "Renovação automática não dispensa o médico", texto: "Mesmo no cadastro de bom condutor, a lei de 2026 manteve o exame de aptidão física e mental." },
    { titulo: "Prorrogação não vale pra todo mundo", texto: "Ela cobre só a CNH que venceu entre 5 de junho e 8 de dezembro de 2026, e não vale pra quem está com o direito de dirigir suspenso ou cassado." },
    { titulo: "Multa pendente atrasa tudo", texto: "Débito no prontuário impede a renovação. Confira antes de marcar o exame." },
  ],
  faq: [
    { p: "CNH vencida pode dirigir?", r: "A infração só existe quando a CNH está vencida há mais de 30 dias. Esses 30 dias não renovam a carteira: ela continua vencida e precisa ser renovada." },
    { p: "CNH vencida há mais de 30 dias: o que acontece?", r: "É infração gravíssima, com multa de R$ 293,47 e 7 pontos, e o carro fica retido até chegar outra pessoa habilitada pra dirigir." },
    { p: "CNH vencida serve como documento de identificação?", r: "Sim. A resolução do Contran diz que a CNH vencida deixa de valer só pra dirigir e continua valendo como documento oficial de identificação." },
    { p: "CNH vencida: como renovar?", r: "Pelo Detran do seu estado, com o exame de aptidão física e mental. Categoria C, D ou E faz também o toxicológico, e quem dirige por trabalho remunerado faz a avaliação psicológica. Débitos do prontuário precisam estar pagos." },
    { p: "CNH vencida há mais de 5 anos: ainda dá pra renovar?", r: "A resolução do Contran que regula a renovação pede os mesmos exames pra qualquer CNH vencida, e o vencimento não está entre os casos de cancelamento. Não achamos nela regra diferente pra quem venceu há mais de 5 anos. Confirme com o Detran do seu estado." },
    { p: "A validade da CNH foi prorrogada em 2026?", r: "Sim, pra quem tinha vencimento entre 5 de junho e 8 de dezembro de 2026: a validade foi até 9 de dezembro de 2026, com mais 30 dias pra renovar depois disso." },
    { p: "Renovação automática da CNH precisa de exame médico?", r: "Precisa. A Lei 15.428/2026 manteve o exame de aptidão física e mental na renovação automática de quem está no cadastro de bom condutor." },
  ],
  ajuda: "Procure o Detran do seu estado pra saber o canal, as taxas e onde fazer os exames. Procure um advogado, ou a Defensoria Pública se não tem como pagar, se recebeu multa por CNH vencida e quer se defender, ou se a renovação foi negada por motivo de saúde. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a CNH e os outros documentos, e avisa o que vence, como a validade da própria CNH.",
  naoVerificado: [
    "Como a renovação automática com exame médico funciona na prática: onde fazer o exame e como o resultado entra no sistema.",
    "O canal de renovação, as taxas e o preço do exame em cada Detran.",
    "Se alguma norma depois da Resolução Contran 1.020/2025 voltou a exigir curso ou prova pra CNH vencida há muito tempo. Não achamos.",
    "Se haverá nova prorrogação depois da Deliberação Contran 279/2026.",
    "Se cada lugar que pede identidade, como companhia aérea, banco ou seção eleitoral, aceita a CNH vencida na prática.",
  ],
  relacionados: ["como-recorrer-de-multa", "perdi-meus-documentos", "mudei-de-endereco"],
};
