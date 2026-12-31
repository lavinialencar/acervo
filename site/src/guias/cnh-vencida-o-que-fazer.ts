// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/cnhVencida.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-cnh-vencida.md (normas lidas na fonte
// oficial em 29/11/2026: CTB compilado, Lei 14.071/2020 e Lei 15.428/2026 no Planalto; Resolução
// Contran 1.020/2025, Deliberação Contran 279/2026 e Resolução Contran 1.033/2026 no site do Ministério dos Transportes).
// Fim da prorrogação conferido em 11/12/2026: a lista de deliberações do Contran no site do Ministério dos Transportes
// termina na 279/2026 (nada novo depois de 9/12), e o art. 2º, § 1º, dá 30 dias pra renovar, até 8/1/2027.
// O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaCnhVencida as app } from "../../../app/src/data/guias/cnhVencida";

const DETRAN = { nome: "Detran do seu estado" };

export const guia: GuiaSite = {
  slug: "cnh-vencida-o-que-fazer",
  ordem: 16,
  categoria: "carro-e-transito",
  app,
  pergunta: "CNH vencida: o que fazer e até quando pode dirigir",
  tituloSeo: "CNH vencida: pode dirigir? Prazo, multa e renovação",
  descricao: "Até 30 dias depois do vencimento não é infração; depois, é gravíssima. Venceu entre 5/6 e 8/12/2026? Renove até 8/1/2027. Ponha a validade e veja as datas.",
  resumo: "A CNH vence junto com o exame médico. Nos primeiros 30 dias depois do vencimento não há a infração de dirigir com ela vencida. Depois disso, há. Aqui estão a validade por idade, a prorrogação de 2026 e o que a renovação exige.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "cartao",
  tema: "dirigir",
  linha: {
    titulo: "A linha do tempo, a partir da data de validade da CNH",
    resumo: "A partir do vencimento da CNH",
    rotuloData: "Qual é a data de validade da sua CNH?",
    nota: "Use a data impressa na CNH ou no app. Se ela venceu entre 5 de junho e 8 de dezembro de 2026, o prazo pra renovar vai até 8 de janeiro de 2027, como explicado abaixo. Nada sai do seu aparelho.",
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
      nome: "Quanto tempo vale",
      resumo: "10, 5 ou 3 anos, conforme a idade",
      titulo: "Quanto tempo a CNH vale",
      intro: "A CNH vale enquanto vale o exame de aptidão física e mental, o exame médico. O prazo desse exame muda com a idade.",
      passos: [
        { de: "10, 5 ou 3 anos, conforme a idade" },
        { de: "CNH antiga vale até a data impressa" },
        { de: "O Detran avisa 30 dias antes", prazo: "30 dias antes" },
      ],
    },
    {
      id: "dirigir",
      curto: "Dirigir vencida",
      nome: "Venceu. Posso dirigir?",
      resumo: "Os 30 dias e a multa",
      titulo: "Dirigir com a CNH vencida",
      intro: "O Código de Trânsito só pune quem dirige com a CNH vencida há mais de 30 dias.",
      passos: [
        { de: "Até 30 dias do vencimento, não há a infração", prazo: "30 dias" },
        { de: "Passou de 30 dias: infração gravíssima" },
      ],
    },
    {
      id: "prorrogacao",
      curto: "Prorrogação 2026",
      nome: "Venceu em 2026",
      resumo: "Renovar até 8 de janeiro de 2027",
      titulo: "CNH que venceu entre junho e dezembro de 2026",
      intro: "O Contran prorrogou, de forma excepcional, a validade de quem tinha a CNH vencendo nesse período. A prorrogação acabou em 9/12/2026, e agora corre o prazo pra renovar.",
      passos: [
        { de: "Vencimento de 5/6 a 8/12/2026: vale até 9/12/2026", prazo: "até 9/12/2026" },
        {
          titulo: "Renovar até 8/1/2027",
          texto: "Acabada a prorrogação, a deliberação dá 30 dias pra renovar: de 10/12/2026 a 8/1/2027. Depois disso vale a regra geral, e dirigir com a CNH vencida há mais de 30 dias é infração gravíssima.",
          prazo: "até 8/1/2027",
          tipoPrazo: "regulamento",
          fonte: { nome: "Deliberação Contran 279/2026, art. 2º, § 1º", url: "https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/deliberacoes/deliberacao2792026.pdf", consultadoEm: "2026-12-11", status: "lido" },
        },
      ],
    },
    {
      id: "identidade",
      curto: "Identidade",
      nome: "Serve de identidade?",
      resumo: "Mesmo vencida",
      titulo: "A CNH vencida serve como documento?",
      passos: [
        { de: "Vale como identidade mesmo vencida" },
      ],
    },
    {
      id: "renovar",
      curto: "Renovar",
      nome: "Quero renovar",
      resumo: "O que a renovação exige",
      titulo: "Como renovar",
      intro: "Renovar é refazer o exame médico, e em alguns casos outros exames, pra estender a validade. Quem expede a CNH é o Detran do seu estado.",
      passos: [
        { de: "Os exames da renovação", onde: DETRAN },
        { de: "Multa em aberto trava a renovação" },
        { de: "Renovação automática ainda pede exame médico" },
        { de: "CNH vencida há anos não é cancelada por isso" },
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
    { p: "A validade da CNH foi prorrogada em 2026?", r: "Sim, pra quem tinha vencimento entre 5 de junho e 8 de dezembro de 2026: a validade foi até 9 de dezembro de 2026, com mais 30 dias pra renovar, ou seja, até 8 de janeiro de 2027. Até 11/12/2026, o Contran não publicou prorrogação nova." },
    { p: "Renovação automática da CNH precisa de exame médico?", r: "Precisa. A Lei 15.428/2026 manteve o exame de aptidão física e mental na renovação automática de quem está no cadastro de bom condutor." },
    { p: "Por quanto tempo a CNH vencida vale como documento de identidade?", r: "Não tem prazo. O Código de Trânsito diz que a CNH equivale a documento de identidade, e a resolução do Contran completa: o vencimento só tira o direito de dirigir, e a CNH só deixa de valer como identidade na baixa definitiva, que acontece só com o óbito." },
    { p: "CNH vencida há mais de 30 dias: paga multa pra renovar?", r: "Só se houver multa ou outro débito em aberto no seu prontuário, porque a renovação só sai depois de pagos esses débitos. A infração ligada à CNH vencida é dirigir com ela vencida há mais de 30 dias. Pra categoria C, D ou E, com menos de 70 anos, existe ainda outra multa: deixar de fazer o exame toxicológico periódico, passados 30 dias do prazo, é infração gravíssima." },
    { p: "CNH vencida precisa fazer reciclagem?", r: "A resolução do Contran lista quando o curso de reciclagem é obrigatório: suspensão do direito de dirigir, sinistro grave pra o qual o condutor contribuiu, condenação por delito de trânsito, risco à segurança do trânsito e o curso preventivo do Código. A CNH vencida não está nessa lista. Pra renovar, a mesma resolução pede só os exames: o médico, o toxicológico pra categoria C, D ou E e a avaliação psicológica pra quem dirige por trabalho." },
  ],
  ajuda: "Procure o Detran do seu estado pra saber o canal, as taxas e onde fazer os exames. Procure um advogado, ou a Defensoria Pública se não tem como pagar, se recebeu multa por CNH vencida e quer se defender, ou se a renovação foi negada por motivo de saúde. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a CNH e os outros documentos. O app avisa o que vence, como a validade da própria CNH.",
  naoVerificado: [
    "Como a renovação automática com exame médico funciona na prática: onde fazer o exame e como o resultado entra no sistema.",
    "O canal de renovação, as taxas e o preço do exame em cada Detran.",
    "Se alguma norma depois da Resolução Contran 1.020/2025 voltou a exigir curso ou prova pra CNH vencida há muito tempo. Não achamos.",
    "Se haverá nova prorrogação depois da Deliberação Contran 279/2026.",
    "Se cada lugar que pede identidade, como companhia aérea, banco ou seção eleitoral, aceita a CNH vencida na prática.",
  ],
  relacionados: ["como-recorrer-de-multa", "perdi-meus-documentos", "mudei-de-endereco", "ipva-2027-calendario-por-estado"],
};
