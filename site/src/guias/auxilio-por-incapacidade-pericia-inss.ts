// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de auxílio por incapacidade, então
// todo passo é inline. Os fatos vêm de docs/pesquisa/guia-auxilio-incapacidade.md (normas lidas na fonte
// oficial em 29/11/2026: Lei 8.213/1991 e Decreto 3.048/1999 no Planalto; páginas do INSS e do gov.br
// sobre o auxílio, a prorrogação e o recurso ordinário).
// O valor do benefício não é calculado aqui, de propósito. As portarias do Atestmed de 2026 não foram lidas
// no Diário Oficial: o guia usa a lei e a página do INSS, e o resto ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const LEI = (art: string) => ({ nome: `Lei 8.213/1991, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm", consultadoEm: D, status: "lido" as const });
const DEC = (art: string) => ({ nome: `Decreto 3.048/1999, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/decreto/d3048.htm", consultadoEm: D, status: "lido" as const });
const INSS = { nome: "INSS, página do auxílio por incapacidade temporária", url: "https://www.gov.br/inss/pt-br/direitos-e-deveres/beneficios-por-incapacidade/auxilio-por-incapacidade-temporaria", consultadoEm: D, status: "lido" as const };
const SERVICO = { nome: "gov.br, Solicitar Auxílio por Incapacidade Temporária", url: "https://www.gov.br/pt-br/servicos/solicitar-beneficio-por-incapacidade-temporaria-auxilio-doenca", consultadoEm: D, status: "lido" as const };
const PRORROGACAO = { nome: "gov.br, pedido de prorrogação do auxílio", url: "https://www.gov.br/pt-br/servicos/solicitar-pericia-de-prorrogacao-e-transformacao-de-especie", consultadoEm: D, status: "lido" as const };
const RECURSO = { nome: "gov.br, Apresentar Recurso Ordinário (Inicial)", url: "https://www.gov.br/pt-br/servicos/apresentar-recurso-ordinario-inicial", consultadoEm: D, status: "lido" as const };
const MEU_INSS = { nome: "Meu INSS (site ou aplicativo) ou telefone 135", url: "https://meu.inss.gov.br" };

export const guia: GuiaSite = {
  slug: "auxilio-por-incapacidade-pericia-inss",
  ordem: 25,
  categoria: "trabalho-e-renda",
  pergunta: "Auxílio-doença: quem tem direito e como funciona a perícia do INSS",
  tituloSeo: "Auxílio-doença: quem tem direito, perícia e Atestmed",
  descricao: "A empresa paga os 15 primeiros dias, a carência é de 12 contribuições, o Atestmed troca a perícia pelo atestado e o recurso tem 30 dias. Com a lei.",
  resumo: "O auxílio por incapacidade temporária, o antigo auxílio-doença, é pago pelo INSS a quem fica mais de 15 dias seguidos sem poder trabalhar. O pedido é feito no Meu INSS, e a incapacidade é avaliada pelo atestado, no Atestmed, ou numa perícia.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "calendario",
  pressa: [
    { ancora: "direito", titulo: "Tenho direito?", sub: "carência e os 15 dias" },
    { ancora: "pedir", titulo: "Quero pedir agora", sub: "Meu INSS e o atestado" },
    { ancora: "prorrogar", titulo: "Vai acabar e não melhorei", sub: "a prorrogação" },
    { ancora: "negado", titulo: "Foi negado", sub: "recurso em 30 dias" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir do primeiro dia de afastamento",
    rotuloData: "Qual foi o primeiro dia de afastamento?",
    nota: "Coloque a data e a gente mostra o 16º dia. A prorrogação conta do fim do benefício, e o recurso conta do dia em que você soube da decisão. Nada sai do seu aparelho.",
    marcos: [
      { quando: "1º ao 15º dia", titulo: "Empregado: a empresa paga o salário", tipoPrazo: "legal", ancora: "quem-paga" },
      { quando: "16º dia", dias: 15, titulo: "Empregado: o INSS passa a pagar", tipoPrazo: "legal", ancora: "quem-paga" },
      { quando: "30 dias", titulo: "Pedido depois disso é pago só a partir do pedido", tipoPrazo: "legal", ancora: "pedir" },
      { quando: "últimos 15 dias", titulo: "Pedir prorrogação antes do fim do benefício", tipoPrazo: "regulamento", ancora: "prorrogar" },
      { quando: "30 dias da decisão", titulo: "Recorrer, se o pedido foi negado", tipoPrazo: "regulamento", ancora: "negado" },
    ],
  },
  secoes: [
    {
      id: "direito",
      curto: "Quem tem direito",
      titulo: "Quem tem direito",
      intro: "O benefício é do INSS, pra quem contribui. A lei olha três coisas: se a incapacidade passa de 15 dias, se você é segurado e se cumpriu a carência, quando ela é exigida.",
      passos: [
        {
          titulo: "Ficar mais de 15 dias sem poder trabalhar",
          texto: "O auxílio é pago a quem fica incapacitado pro seu trabalho ou pra sua atividade habitual por mais de 15 dias seguidos. A lei ainda usa o nome auxílio-doença; o INSS hoje chama de auxílio por incapacidade temporária.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 59"), nome: "Lei 8.213/1991, art. 59, e Decreto 3.048/1999, art. 71" },
        },
        {
          titulo: "Ser segurado do INSS",
          texto: "É preciso ter qualidade de segurado do INSS. Quem já tinha a doença ou a lesão quando começou a contribuir não tem direito, a não ser que a incapacidade venha da piora ou do avanço dela.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LEI("art. 59, § 1º"), nome: "Lei 8.213/1991, art. 59, § 1º, e página do INSS" },
        },
        {
          titulo: "Carência: 12 contribuições",
          texto: "Em regra, a carência é de 12 contribuições mensais. Quem perdeu a condição de segurado e voltou a contribuir precisa de metade disso, contada a partir da volta: 6 contribuições.",
          tipoPrazo: "legal",
          fonte: LEI("arts. 25, I, e 27-A"),
        },
        {
          titulo: "Quando não precisa de carência",
          texto: "Não há carência em acidente de qualquer tipo, em doença profissional ou do trabalho e nas doenças de uma lista oficial do governo, como tuberculose ativa, neoplasia maligna e cardiopatia grave. A lista completa está na página do INSS.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "INSS, página do auxílio (lista de doenças)", url: INSS.url },
          fonte: { ...LEI("art. 26, II"), nome: "Lei 8.213/1991, art. 26, II, e página do INSS" },
        },
      ],
    },
    {
      id: "quem-paga",
      curto: "15 primeiros dias",
      titulo: "Quem paga os primeiros 15 dias",
      intro: "Pra quem é empregado, o começo do afastamento fica com a empresa. O INSS entra a partir do 16º dia.",
      passos: [
        {
          titulo: "Empregado: a empresa paga os 15 primeiros dias",
          texto: "Nos primeiros 15 dias seguidos de afastamento por doença, a empresa paga o salário integral. Se ela tem serviço médico próprio ou conveniado, é ele que faz o exame e abona essas faltas, e só manda pra perícia do INSS quando a incapacidade passa de 15 dias.",
          prazo: "15 dias",
          tipoPrazo: "legal",
          fonte: LEI("art. 60, §§ 3º e 4º"),
        },
        {
          titulo: "Do 16º dia em diante, paga o INSS",
          texto: "Pro empregado, o benefício é devido a partir do 16º dia de afastamento. Pros demais segurados, como o autônomo que contribui por conta própria, é devido desde o início da incapacidade, se o afastamento passar de 15 dias. Enquanto recebe, o empregado é considerado licenciado pela empresa.",
          prazo: "16º dia",
          tipoPrazo: "legal",
          fonte: { ...LEI("arts. 60 e 63"), nome: "Lei 8.213/1991, arts. 60 e 63, e Decreto 3.048/1999, art. 72" },
        },
        {
          titulo: "Afastou de novo pela mesma doença",
          texto: "Se o novo benefício pela mesma doença for pedido em até 60 dias depois que o anterior acabou, a empresa não precisa pagar de novo os 15 primeiros dias.",
          prazo: "60 dias",
          tipoPrazo: "regulamento",
          fonte: DEC("art. 75, § 3º"),
        },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      titulo: "Como pedir e como é a avaliação",
      intro: "O pedido é feito pela internet. O INSS pode decidir olhando o atestado, sem perícia presencial: é o Atestmed. A perícia presencial fica pra algumas situações previstas em lei.",
      passos: [
        {
          titulo: "Pedir pelo Meu INSS",
          texto: "Entre no Meu INSS com CPF e senha do gov.br, pesquise \"Benefício por incapacidade\" e escolha \"Pedir Novo Benefício\". Se o sistema estiver fora do ar, ligue 135. O serviço é gratuito, e o andamento aparece em \"Consultar Pedidos\".",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          documentos: ["Documento de identificação (RG, CIN, CNH ou CTPS)", "CPF", "Laudo, relatório ou atestado, legível e sem rasuras"],
          fonte: SERVICO,
        },
        {
          titulo: "Pedir antes de completar 30 dias de afastamento",
          texto: "Se você pedir quando já está afastado há mais de 30 dias, o benefício passa a contar da data do pedido, e não do começo do afastamento. O direito continua; os dias anteriores ao pedido é que deixam de ser pagos.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          onde: MEU_INSS,
          fonte: { ...LEI("art. 60, § 1º"), nome: "Lei 8.213/1991, art. 60, § 1º, e Decreto 3.048/1999, art. 72, III" },
        },
        {
          titulo: "O que o atestado precisa ter",
          texto: "Pra análise pelo Atestmed, o INSS pede que o atestado tenha: sua identificação, o CID ou a descrição da doença, a data em que foi emitido, o tempo estimado de repouso ou afastamento, e a assinatura e a identificação do profissional, com o número de registro (CRM, CRO ou RMS). A assinatura pode ser eletrônica. O documento tem de estar legível e sem rasuras.",
          tipoPrazo: "regulamento",
          fonte: { ...INSS, nome: "INSS, página do auxílio, e gov.br, página do serviço" },
        },
        {
          titulo: "Atestmed: até quantos dias",
          texto: "A lei limita a 30 dias o benefício dado só pela análise do atestado, e deixa o governo ampliar esse limite por um tempo determinado. Em novembro de 2026, a página do INSS informa que, pelo Atestmed, o benefício dura até 90 dias. Acima do limite, a lei exige perícia, presencial ou por telemedicina.",
          tipoPrazo: "legal",
          fonte: { ...LEI("art. 60, §§ 11-F a 11-I"), nome: "Lei 8.213/1991, art. 60, §§ 11-F a 11-I, e página do INSS" },
        },
        {
          titulo: "Quando há perícia presencial",
          texto: "Segundo o INSS, a perícia presencial é exigida só em algumas situações previstas em lei. Mesmo no pedido pela internet, você pode ser chamado pra perícia durante a análise. Pra quem está internado, acamado ou com dificuldade séria de locomoção, a lei garante perícia no hospital ou em casa.",
          tipoPrazo: "sem_prazo",
          fonte: { ...INSS, nome: "INSS, página do auxílio, e Lei 8.213/1991, art. 101, § 5º" },
        },
      ],
    },
    {
      id: "prorrogar",
      curto: "Prorrogação",
      titulo: "Quando o benefício vai acabar",
      intro: "O benefício tem data pra acabar. Se você ainda não pode trabalhar, o pedido de prorrogação é feito antes do fim.",
      passos: [
        {
          titulo: "O benefício já vem com data de fim",
          texto: "Sempre que possível, a concessão já diz quanto tempo o benefício vai durar. Sem essa data, ele acaba 120 dias depois da concessão, a não ser que você peça prorrogação. A comunicação da concessão traz as informações pra pedir.",
          prazo: "120 dias",
          tipoPrazo: "legal",
          fonte: { ...LEI("art. 60, §§ 8º e 9º"), nome: "Lei 8.213/1991, art. 60, §§ 8º e 9º, e Decreto 3.048/1999, art. 78" },
        },
        {
          titulo: "Pedir prorrogação nos últimos 15 dias",
          texto: "Se você ainda está incapaz, a prorrogação é pedida nos últimos 15 dias antes do fim do benefício, pelo Meu INSS, em \"Benefício por Incapacidade\", ou pelo 135. É gratuito. Durante a análise, você pode ser chamado pra perícia.",
          prazo: "últimos 15 dias",
          tipoPrazo: "regulamento",
          onde: { nome: "gov.br, pedido de prorrogação", url: PRORROGACAO.url },
          documentos: ["Documento de identificação (RG, CIN, CNH ou CTPS)", "CPF"],
          fonte: { ...PRORROGACAO, nome: "gov.br, pedido de prorrogação, e Decreto 3.048/1999, art. 78, § 2º" },
        },
        {
          titulo: "O INSS pode chamar pra nova avaliação",
          texto: "Quem recebe o benefício pode ser convocado a qualquer momento pra uma nova avaliação. Quem não comparece ao exame pode ter o benefício suspenso. Pessoas com aids, Alzheimer, Parkinson ou esclerose lateral amiotrófica são dispensadas dessa reavaliação.",
          tipoPrazo: "legal",
          fonte: LEI("art. 60, §§ 10 e 15, e art. 101"),
        },
        {
          titulo: "Sem recuperação pra atividade de sempre",
          texto: "Se a perícia concluir que você não vai se recuperar pra sua atividade habitual, o caminho é a reabilitação profissional pra outra atividade, e o benefício continua até você ser considerado reabilitado.",
          tipoPrazo: "sem_prazo",
          fonte: DEC("art. 79"),
        },
      ],
    },
    {
      id: "negado",
      curto: "Foi negado",
      titulo: "Se o pedido foi negado",
      intro: "Dá pra contestar a decisão no próprio INSS, sem ir à Justiça. O prazo é curto.",
      passos: [
        {
          titulo: "Recorrer em até 30 dias",
          texto: "O recurso contra a decisão do INSS, inclusive a da perícia, é feito em até 30 dias contados do dia em que você ficou sabendo do resultado. Ele vai pra Junta de Recursos, a primeira instância do Conselho de Recursos da Previdência Social. No Meu INSS, procure \"Recurso ordinário\". É gratuito.",
          prazo: "30 dias",
          tipoPrazo: "regulamento",
          onde: { nome: "Meu INSS, \"Recurso ordinário\", ou telefone 135", url: RECURSO.url },
          documentos: ["Documento de identificação (RG, CIN, CNH ou CTPS)", "CPF", "Os motivos do recurso, por escrito", "Documentos que reforcem o pedido, se tiver"],
          fonte: { ...RECURSO, nome: "gov.br, Apresentar Recurso Ordinário, e Decreto 3.048/1999, art. 78, § 7º" },
        },
        {
          titulo: "Benefício cortado depois de reavaliação",
          texto: "Se o benefício foi cortado depois de uma convocação pra reavaliação, a lei também dá até 30 dias pra recorrer ao Conselho de Recursos. Se precisar de análise médica, ela é feita por outro perito, diferente do que negou.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: LEI("art. 60, § 11"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que separar",
    itens: [
      "Documento de identificação com foto (RG, CIN, CNH ou CTPS)",
      "CPF e senha do gov.br (nível bronze, prata ou ouro)",
      "Atestado, laudo ou relatório médico com sua identificação, CID ou descrição da doença, data, tempo de afastamento e assinatura com registro do profissional",
      "Comunicação da concessão, com a data de fim do benefício",
      "Resultado do pedido, se for recorrer",
      "Procuração ou termo de tutela, curatela ou guarda, se outra pessoa pedir por você",
    ],
  },
  cuidados: [
    { titulo: "Passou de 30 dias de afastamento", texto: "Pedir depois de 30 dias de afastamento não tira o direito, mas o benefício passa a contar só do dia do pedido." },
    { titulo: "Atestado sem um dos itens", texto: "O INSS lista o que o atestado precisa ter pro Atestmed. Confira antes de enviar: identificação, CID ou descrição da doença, data, tempo de repouso e assinatura com registro do profissional." },
    { titulo: "Prorrogação tem janela", texto: "A prorrogação é pedida nos últimos 15 dias antes do fim. Anote a data de fim que vem na comunicação do INSS." },
    { titulo: "Doença que já existia", texto: "Se a doença ou a lesão já existia quando você começou a contribuir, o benefício não é devido, a não ser que a incapacidade venha da piora dela." },
  ],
  faq: [
    { p: "Perícia do INSS: o que levar?", r: "A página do serviço pede documento de identificação (RG, CIN, CNH ou CTPS), CPF e laudo, relatório ou atestado legível e sem rasuras. Não achamos uma lista oficial só pro dia da perícia." },
    { p: "Auxílio-doença: quem tem direito?", r: "Quem é segurado do INSS e fica mais de 15 dias seguidos sem poder trabalhar, com carência de 12 contribuições. A carência não é exigida em acidente, em doença do trabalho e nas doenças da lista oficial." },
    { p: "Atestmed: como funciona?", r: "É o pedido do auxílio pela análise do atestado, sem perícia presencial. Você pede no Meu INSS e envia o atestado com identificação, CID ou descrição da doença, data, tempo de afastamento e assinatura com registro do profissional. Em novembro de 2026, a página do INSS informa que, por esse caminho, o benefício dura até 90 dias." },
    { p: "Auxílio-doença negado: o que fazer?", r: "Dá pra recorrer em até 30 dias contados do dia em que você soube da decisão, pelo Meu INSS, na opção \"Recurso ordinário\", ou pelo 135. O recurso vai pra Junta de Recursos do Conselho de Recursos da Previdência Social." },
    { p: "Como pedir a prorrogação do auxílio-doença?", r: "Pelo Meu INSS, em \"Benefício por Incapacidade\", ou pelo 135, nos últimos 15 dias antes do fim do benefício. Durante a análise, você pode ser chamado pra perícia." },
    { p: "Quem paga os primeiros 15 dias de afastamento?", r: "Pro empregado, a empresa, com o salário integral. O INSS paga a partir do 16º dia. Pros demais segurados, o INSS paga desde o início da incapacidade, se o afastamento passar de 15 dias." },
  ],
  ajuda: "Procure o telefone 135 ou uma agência do INSS se o pedido travar por dado errado ou por falta de documento. Procure a Defensoria Pública se não tem como pagar advogado, e um advogado se o recurso foi negado, se a empresa não pagou os 15 primeiros dias ou se a doença tem ligação com o trabalho. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os atestados, os laudos e a comunicação do INSS, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O texto das portarias do Atestmed de 2026 (Portarias Conjuntas MPS/INSS 13, 14, 43 e 54). Usamos a lei e a página do INSS; a ampliação pra 90 dias e o pedido de reanálise depois de uma negativa só conferimos por notícia e por terceiros.",
    "Se o limite de 90 dias do Atestmed é somado entre pedidos diferentes e até quando a ampliação vale.",
    "Se o empregado doméstico segue a regra dos 15 primeiros dias pagos pelo empregador.",
    "Uma lista oficial do que levar no dia da perícia presencial.",
    "O que acontece com quem falta à perícia marcada no primeiro pedido.",
    "O valor do benefício: a regra está na lei, mas o guia não calcula valor.",
  ],
  relacionados: ["como-dar-entrada-na-aposentadoria", "seguro-desemprego-quem-tem-direito", "bpc-loas-quem-tem-direito", "rescisao-o-que-receber-e-prazo"],
};
