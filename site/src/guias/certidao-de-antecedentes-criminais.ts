// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de certidão de antecedentes, então todo
// passo é inline. Os fatos vêm de docs/pesquisa/guia-antecedentes-criminais.md (consulta de 29/11/2026): páginas
// da Polícia Federal no gov.br lidas direto; Leis 12.037/2009, 9.051/1995, 14.811/2024 e 7.210/1984, Código Penal
// e Código de Processo Penal lidos no Planalto (pelo WebFetch, com citação literal, conferida na cópia local);
// notícia do CJF sobre a certidão unificada da Justiça Federal; tese do Tema 1 do TST na página do TRT6.
// O formulário da PF (Cloudflare) e a página de apostila do Itamaraty (CAPTCHA) bloquearam a leitura.
// A regra de cada estado fica de fora, de propósito: cada um tem a sua certidão.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const GOV_CAC = P("gov.br, Emitir Certidão de Antecedentes Criminais (Polícia Federal)", "https://www.gov.br/pt-br/servicos/emitir-certidao-de-antecedentes-criminais");
const PF = P("Polícia Federal, página Antecedentes Criminais", "https://www.gov.br/pf/pt-br/assuntos/antecedentes-criminais");
const VALIDAR = P("gov.br, Validar Certidão de Antecedentes Criminais (Polícia Federal)", "https://www.gov.br/pt-br/servicos/validar-certidao-de-antecedentes-criminais");
const CJF = P("Conselho da Justiça Federal, notícia da certidão unificada (27/06/2024)", "https://www.cjf.jus.br/cjf/2024/06/cjf-lancara-sistema-de-certidao-unificada-da-justica-federal-durante-o-encontro-nacional-das-secoes-judiciarias");
const L12037 = P("Lei 12.037/2009, art. 6º", "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12037.htm");
const L9051 = P("Lei 9.051/1995, arts. 1º e 2º", "https://www.planalto.gov.br/ccivil_03/leis/l9051.htm");
const LEP = P("Lei 7.210/1984 (Lei de Execução Penal), art. 202", "https://www.planalto.gov.br/ccivil_03/leis/l7210.htm");
const CP = P("Código Penal, arts. 93 e 94", "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm");
const CPP = P("Código de Processo Penal, art. 748", "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm");
const ECA = P("Lei 8.069/1990 (ECA), art. 59-A, incluído pela Lei 14.811/2024", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm");
const TST = P("TST, Tema 1 de recursos repetitivos (IRR-RR-243000-58.2013.5.13.0023), na página do TRT6", "https://www.trt6.jus.br/portal/jurisprudencia/temas-e-precedentes/14444");
const SITE_PF = { nome: "Site da Polícia Federal pra emitir a certidão", url: "https://servicos.pf.gov.br/epol-sinic-publico/" };
const UNIDADE_PF = { nome: "Unidade da Polícia Federal (atendimento ao público ou cartório)" };
const VALIDAR_PF = { nome: "Validar certidão, no site da Polícia Federal", url: "https://servicos.pf.gov.br/epol-sinic-publico/validar-cac" };
const CJF_SISTEMA = { nome: "Certidão unificada da Justiça Federal (CJF)", url: "https://certidao-unificada.cjf.jus.br/" };

export const guia: GuiaSite = {
  slug: "certidao-de-antecedentes-criminais",
  ordem: 53,
  categoria: "documentos-e-golpe",
  pergunta: "Certidão de antecedentes criminais: como tirar, validade e homônimo",
  tituloSeo: "Certidão de antecedentes criminais: como tirar e validade",
  descricao: "Sai de graça pela internet, na Polícia Federal, e vale 90 dias. Ponha a data de emissão e veja até quando vale. Com homônimo, leva até 15 dias.",
  resumo: "A certidão de antecedentes criminais da Polícia Federal sai de graça, pela internet, e vale 90 dias. Ela diz nada consta quando não há condenação definitiva no nome da pessoa. Ela não reúne tudo dos estados: a Justiça Estadual e a Justiça Federal têm certidões próprias.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "documento",
  tema: "documentos",
  linha: {
    titulo: "Contado da emissão da certidão da PF",
    resumo: "A partir da emissão da certidão",
    rotuloData: "Quando a certidão foi emitida?",
    nota: "Os 90 dias de validade contam da emissão. Os 6 meses valem pra quem trabalha em instituição que atende crianças e adolescentes, que tem de manter a certidão atualizada, e aparecem sem data calculada. Nada sai do seu aparelho.",
    marcos: [
      { quando: "na emissão", titulo: "Certidão emitida pela internet", tipoPrazo: "sem_prazo", ancora: "emitir" },
      { quando: "90 dias", dias: 90, titulo: "A certidão da PF deixa de valer", tipoPrazo: "regulamento", ancora: "emitir" },
      { quando: "a cada 6 meses", titulo: "Instituição com crianças: certidão atualizada", tipoPrazo: "legal", ancora: "pedir" },
    ],
  },
  secoes: [
    {
      id: "o-que-e",
      curto: "O que mostra",
      nome: "O que a certidão mostra",
      resumo: "Só entra condenação definitiva",
      titulo: "O que a certidão da Polícia Federal mostra",
      passos: [
        {
          titulo: "Nada consta, quando não há condenação definitiva",
          texto: "A certidão de antecedentes criminais da Polícia Federal diz NADA CONSTA quando não há registro de decisão condenatória com trânsito em julgado, a condenação definitiva, no nome da pessoa consultada.",
          tipoPrazo: "sem_prazo",
          fonte: GOV_CAC,
        },
        {
          titulo: "Investigação e processo em andamento não entram",
          texto: "Pra fins civis, a PF só considera a condenação com trânsito em julgado. A lei proíbe citar a identificação criminal de quem só foi indiciado em atestado de antecedentes antes da sentença condenatória definitiva.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L12037, nome: "Lei 12.037/2009, art. 6º, e gov.br, Emitir Certidão de Antecedentes Criminais" },
        },
        {
          titulo: "Pela internet, a PF não emite certidão que diz consta",
          texto: "O serviço online não emite certidão com a informação consta. Isso depende de confirmação presencial na Polícia Federal, principalmente por causa das pessoas com o mesmo nome (homônimos).",
          tipoPrazo: "regulamento",
          fonte: GOV_CAC,
        },
        {
          titulo: "A base é nacional, mas não tem tudo dos estados",
          texto: "A certidão usa o sistema nacional de informações criminais da PF (SINIC). Ele tem, obrigatoriamente, os crimes da Polícia Federal e da Justiça Federal, e só parte do que vem das Justiças e das polícias dos estados. Pra informação da Justiça Estadual, a própria PF diz que é preciso tirar certidão em cada órgão de cada estado.",
          tipoPrazo: "regulamento",
          fonte: GOV_CAC,
        },
        {
          titulo: "De graça e pra qualquer pessoa",
          texto: "A certidão da PF é gratuita, e qualquer cidadão pode emitir.",
          tipoPrazo: "sem_prazo",
          fonte: { ...PF, nome: "Polícia Federal, página Antecedentes Criminais, e gov.br, Emitir Certidão de Antecedentes Criminais" },
        },
      ],
    },
    {
      id: "emitir",
      curto: "Como emitir",
      nome: "Tirar a certidão agora",
      resumo: "Grátis, no site da PF",
      titulo: "Como emitir pela internet",
      passos: [
        {
          titulo: "Preencher o formulário no site da PF",
          texto: "O pedido é feito no site da Polícia Federal, pelo botão Acesse o site do serviço Emitir Certidão de Antecedentes Criminais, no gov.br. Quando não há homônimo nem problema com os dados do CPF, a certidão sai na hora e pode ser impressa.",
          prazo: "na hora",
          tipoPrazo: "regulamento",
          onde: SITE_PF,
          fonte: GOV_CAC,
        },
        {
          titulo: "Vale por 90 dias",
          texto: "A certidão emitida pra fins civis tem validade de 90 dias, segundo a Polícia Federal.",
          prazo: "90 dias",
          tipoPrazo: "regulamento",
          fonte: { ...GOV_CAC, nome: "gov.br, Emitir Certidão de Antecedentes Criminais, e Polícia Federal, página Antecedentes Criminais" },
        },
        {
          titulo: "O site não funcionou: pop-up, e-mail ou unidade da PF",
          texto: "Se o sistema não funcionar, a PF orienta conferir a internet e liberar as janelas pop-up no navegador. Persistindo, o contato é o e-mail suporte.sinic@pf.gov.br, com a descrição do erro e, se der, a imagem da tela. Na urgência, a certidão pode ser pedida numa unidade da PF.",
          tipoPrazo: "regulamento",
          onde: UNIDADE_PF,
          fonte: GOV_CAC,
        },
        {
          titulo: "Conferir se uma certidão é verdadeira",
          texto: "Qualquer pessoa pode validar a certidão no site da PF, com o número dela. O sistema mostra uma certidão igual à original, com os mesmos dados. A validação é de graça.",
          tipoPrazo: "regulamento",
          onde: VALIDAR_PF,
          fonte: VALIDAR,
        },
        {
          titulo: "Pra usar fora do Brasil: só em português",
          texto: "A certidão da PF sai só em português. A PF diz que o documento brasileiro usado no exterior, por exemplo nos Estados Unidos, precisa ser traduzido e apostilado, e aponta a página de apostilamento do Itamaraty.",
          tipoPrazo: "regulamento",
          fonte: GOV_CAC,
        },
      ],
    },
    {
      id: "homonimo",
      curto: "Homônimo",
      nome: "Não saiu pela internet",
      resumo: "Homônimo: até 15 dias",
      titulo: "Não saiu pela internet: homônimo ou CPF",
      intro: "A PF explica que algumas pessoas não conseguem emitir a certidão pela internet por causa de homônimo ou de diferença nos dados do CPF.",
      passos: [
        {
          titulo: "Mesmo nome ou CPF com dados diferentes",
          texto: "Tem gente que não consegue emitir pela internet porque existem outras pessoas com o mesmo nome. Outras, por diferença entre os dados do CPF e os da base da Receita Federal. Nesses casos, o sistema gera um número de protocolo.",
          tipoPrazo: "regulamento",
          fonte: GOV_CAC,
        },
        {
          titulo: "Levar o protocolo a uma unidade da PF",
          texto: "Com o protocolo, você ou um procurador vai a uma unidade da Polícia Federal, no setor de atendimento ao público ou no cartório, levando os documentos originais que quer que constem da certidão. Dia, horário e agendamento mudam de unidade pra unidade.",
          tipoPrazo: "regulamento",
          onde: UNIDADE_PF,
          documentos: [
            "Número do protocolo gerado pelo site",
            "Documentos originais que você quer que constem da certidão",
            "Se for outra pessoa no seu lugar: a procuração",
          ],
          fonte: GOV_CAC,
        },
        {
          titulo: "Pronta em até 15 dias",
          texto: "Depois da ida à unidade, a certidão leva até 15 dias pra ficar pronta, segundo a PF.",
          prazo: "até 15 dias",
          tipoPrazo: "regulamento",
          fonte: GOV_CAC,
        },
        {
          titulo: "A lei das certidões: 15 dias sem prorrogação",
          texto: "Pela Lei 9.051/1995, a certidão pedida a órgão público pra defesa de direitos ou esclarecimento de situação sai em até 15 dias, sem prorrogação, contados do registro do pedido. No pedido, a pessoa diz pra que precisa da certidão. O gov.br da PF cita essa lei.",
          prazo: "15 dias",
          tipoPrazo: "legal",
          fonte: L9051,
        },
      ],
    },
    {
      id: "estados",
      curto: "Estado e Justiça Federal",
      nome: "Estadual e federal",
      resumo: "Cada um emite a sua",
      titulo: "Certidão do estado e da Justiça Federal",
      intro: "Os registros criminais ficam em lugares diferentes, e cada um emite a sua certidão.",
      passos: [
        {
          titulo: "Cada estado tem a sua",
          texto: "Processo na Justiça Estadual não aparece por inteiro na certidão da PF. A própria PF diz que, pra isso, é preciso tirar certidão em cada órgão de cada estado. Quem emite, como pedir e por quanto tempo vale mudam de estado pra estado: a gente não traz a regra de cada um.",
          tipoPrazo: "sem_prazo",
          fonte: GOV_CAC,
        },
        {
          titulo: "Justiça Federal: certidão unificada do CJF",
          texto: "O Conselho da Justiça Federal tem um sistema de certidão unificada dos Tribunais Regionais Federais, com certidão criminal, cível e pra fins eleitorais. Você escolhe o tipo e os tribunais e informa o CPF e um e-mail. Na notícia do lançamento, em 2024, eram os TRFs da 1ª à 5ª Região.",
          tipoPrazo: "regulamento",
          onde: CJF_SISTEMA,
          fonte: CJF,
        },
        {
          titulo: "Negativa na hora, positiva por e-mail",
          texto: "Pelo sistema do CJF, a certidão negativa sai pra baixar na hora e vai também pro e-mail. Se aparecer algum processo, a certidão vai só por e-mail, em até 6 horas. Dá pra validar pelo código, pelo QR Code ou pelo link que vem na certidão.",
          prazo: "até 6 horas",
          tipoPrazo: "regulamento",
          onde: CJF_SISTEMA,
          fonte: CJF,
        },
      ],
    },
    {
      id: "pena",
      curto: "Pena cumprida",
      resumo: "O que deixa de aparecer e a reabilitação",
      titulo: "Pena cumprida e reabilitação",
      passos: [
        {
          titulo: "Pena cumprida não aparece na certidão da polícia",
          texto: "Depois de cumprida ou extinta a pena, as certidões e os atestados dados pela polícia ou por auxiliares da Justiça não trazem notícia da condenação. A exceção é pra instruir processo por novo crime e outros casos que a lei disser.",
          tipoPrazo: "sem_prazo",
          fonte: LEP,
        },
        {
          titulo: "Reabilitação: pedido depois de 2 anos",
          texto: "A reabilitação garante o sigilo dos registros do processo e da condenação. Ela pode ser pedida 2 anos depois do dia em que a pena foi extinta ou terminou de ser cumprida, se a pessoa preenche as condições do Código Penal.",
          prazo: "2 anos",
          tipoPrazo: "legal",
          fonte: CP,
        },
        {
          titulo: "Reabilitado: a condenação não vai pra certidão do juízo",
          texto: "Do reabilitado, a condenação anterior não aparece na folha de antecedentes nem em certidão tirada dos livros do juízo, a não ser quando um juiz criminal pede.",
          tipoPrazo: "sem_prazo",
          fonte: CPP,
        },
      ],
    },
    {
      id: "pedir",
      curto: "Quem pede",
      nome: "Empresa pode pedir?",
      resumo: "A lei e o que o TST entende",
      titulo: "Quem pode pedir a certidão",
      intro: "Quem pede a certidão é quem vai contratar, nomear ou receber o documento. Uma lei e uma tese do TST tratam disso.",
      passos: [
        {
          titulo: "Quem trabalha com criança e adolescente",
          texto: "Desde janeiro de 2024, instituições públicas ou privadas que atendem crianças e adolescentes e recebem dinheiro público têm de exigir e guardar certidões de antecedentes criminais de todos os colaboradores, atualizadas a cada 6 meses. Escolas e lugares parecidos que atendem crianças e adolescentes, mesmo sem dinheiro público, mantêm fichas e certidões atualizadas de todos os colaboradores.",
          prazo: "a cada 6 meses",
          tipoPrazo: "legal",
          fonte: ECA,
        },
        {
          titulo: "Empresa pode pedir? O que o TST entende",
          texto: "O TST entende que a empresa pode exigir a certidão do candidato quando a lei manda, ou quando a função ou a confiança exigida justificam, como empregado doméstico, cuidador de criança, idoso ou pessoa com deficiência, motorista de carga, bancário e quem lida com arma, substância tóxica ou informação sigilosa. Fora disso, ou quando a exigência discrimina, o tribunal entende que há dano moral, mesmo que a pessoa não tenha sido contratada. É entendimento do tribunal, não lei.",
          tipoPrazo: "sem_prazo",
          fonte: TST,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter à mão pra tirar a certidão",
    itens: [
      "Seus dados do jeito que estão no CPF, na Receita Federal",
      "Navegador com as janelas pop-up liberadas",
      "Se o site gerar protocolo: o número dele",
      "Se o site gerar protocolo: os documentos originais que você quer que constem da certidão",
      "Pra Justiça Federal pelo CJF: CPF e um e-mail",
      "Pra usar fora do Brasil: tradução e apostila do documento",
    ],
  },
  cuidados: [
    { titulo: "Nada consta da PF não cobre tudo", texto: "A certidão da PF não reúne todas as informações dos estados. Pra Justiça Estadual, cada estado emite a sua." },
    { titulo: "A PF não emite consta pela internet", texto: "Na dúvida por homônimo, a confirmação é presencial, numa unidade da Polícia Federal." },
    { titulo: "A certidão da PF é de graça", texto: "A Polícia Federal diz que o serviço de emissão e o de validação são gratuitos." },
    { titulo: "Certidão só em português", texto: "Pra uso no exterior, a PF fala em tradução e apostila. A página do Itamaraty sobre apostila não abriu pra gente." },
  ],
  faq: [
    { p: "Certidão de antecedentes criminais: qual a validade?", r: "A da Polícia Federal vale 90 dias. A dos estados e a da Justiça Federal seguem a regra de quem emite." },
    { p: "Como tirar certidão de antecedentes criminais federal?", r: "No site da Polícia Federal, pelo serviço Emitir Certidão de Antecedentes Criminais do gov.br. É de graça e, sem homônimo nem problema nos dados do CPF, sai na hora." },
    { p: "Certidão de antecedentes criminais tem que pagar?", r: "A da Polícia Federal, não: a PF diz que o serviço é gratuito. A validação da certidão também é de graça." },
    { p: "Qual a diferença da certidão de antecedentes criminais estadual e federal?", r: "A da PF usa o sistema nacional, que tem obrigatoriamente os crimes federais e só parte das informações dos estados. Pra processos da Justiça Estadual, a PF diz que é preciso tirar certidão em cada estado. A Justiça Federal tem ainda a certidão unificada do CJF." },
    { p: "Certidão de antecedentes criminais: quanto tempo demora?", r: "Pela internet, sai na hora. Se o site gerar protocolo por homônimo ou por dado do CPF, você leva o protocolo a uma unidade da PF, e a certidão fica pronta em até 15 dias." },
    { p: "Empresa pode pedir certidão de antecedentes criminais?", r: "O TST entende que sim quando a lei manda ou quando a função justifica, como doméstico, cuidador, motorista de carga, bancário e quem lida com arma ou informação sigilosa. Fora disso, o tribunal entende que a exigência gera dano moral. É entendimento do tribunal, não lei." },
    { p: "Certidão negativa de antecedentes criminais: Lei 14.811", r: "A Lei 14.811/2024 incluiu no ECA a regra de que instituições que atendem crianças e adolescentes com dinheiro público exigem certidão de todos os colaboradores, atualizada a cada 6 meses. Escolas, mesmo sem dinheiro público, mantêm as certidões atualizadas." },
  ],
  ajuda: "Se a certidão não sai e a unidade da Polícia Federal não resolve, ou se aparece registro que não é seu, a ouvidoria da PF, indicada no gov.br, recebe a reclamação, e a Defensoria Pública ou um advogado podem ajudar. Se a exigência da certidão num emprego parecer discriminatória, o caminho é a Defensoria, o sindicato ou um advogado. Este guia organiza as regras e aponta a norma. Ele não substitui o atendimento da Polícia Federal.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a certidão e os outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O texto que vem impresso na certidão da PF e a tela do formulário: o sistema da PF bloqueou a leitura automática.",
    "Página de apostilamento do Itamaraty: pediu CAPTCHA e não lemos.",
    "Se a certidão unificada do CJF já inclui o TRF da 6ª Região: a notícia de 2024 cita os TRFs da 1ª à 5ª Região, e o sistema só abre com JavaScript.",
    "Validade das certidões dos estados e da Justiça Federal: cada órgão define a sua.",
    "Certidões da Justiça Eleitoral e da Justiça Militar: não lemos.",
    "As condições da reabilitação (incisos do art. 94 do Código Penal) e o caminho do pedido na Justiça.",
    "Qual certidão cada concurso, embaixada ou empresa aceita: depende de quem pede.",
  ],
  relacionados: ["alistamento-militar-prazo", "como-tirar-passaporte", "carteira-de-trabalho-digital-primeiro-emprego", "segunda-via-de-certidao", "perdi-meus-documentos"],
};
