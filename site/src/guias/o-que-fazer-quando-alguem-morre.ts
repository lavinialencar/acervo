// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/pensaoMorteInventario.ts
// (reconferido na fonte em 18/11/2026). Os inline seguem docs/pesquisa/guia-pensao-morte-inventario.md.
// Tema de luto: texto sóbrio, sem frase de efeito, sem pressa forçada.
import type { GuiaSite } from "../data/tipos";
import { guiaPensaoMorteInventario as app } from "../../../app/src/data/guias/pensaoMorteInventario";

const L6015 = { nome: "Lei 6.015/1973, art. 78", url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm", consultadoEm: "2026-11-18", status: "lido" as const };
const MEU_INSS = { nome: "Meu INSS (site ou app) ou telefone 135", url: "https://meu.inss.gov.br" };

export const guia: GuiaSite = {
  slug: "o-que-fazer-quando-alguem-morre",
  ordem: 1,
  categoria: "perda-e-luto",
  app,
  pergunta: "O que fazer quando alguém da família morre",
  tituloSeo: "O que fazer quando alguém morre: prazos e passo a passo",
  descricao: "Registro do óbito, aviso ao INSS e ao banco, pensão por morte (90 ou 180 dias) e inventário (2 meses). Cada prazo com a lei e a data em que conferimos.",
  resumo: "Depois de uma perda, os prazos da lei que vêm primeiro são poucos: o registro do óbito no cartório, em até 24 horas; o pedido da pensão por morte, em até 90 dias pra ela ser paga desde o dia da morte (180 dias pro filho menor de 16); e a abertura do inventário, em até 2 meses. Aqui estão eles, em ordem, com o que levar e onde fazer.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "flor",
  tema: "luto",
  pressa: [
    { ancora: "primeiras-horas", titulo: "Acabou de acontecer", sub: "o registro do óbito" },
    { ancora: "pensao", titulo: "Pensão por morte", sub: "quem tem direito e o prazo" },
    { ancora: "inventario", titulo: "Inventário", sub: "em cartório ou na Justiça" },
    { ancora: "documentos", titulo: "Lista de documentos", sub: "pra marcar e imprimir" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir do dia do óbito",
    rotuloData: "Qual foi o dia do óbito?",
    nota: "Coloque a data e a gente mostra o dia exato de cada prazo. Nada sai do seu aparelho.",
    marcos: [
      { quando: "24 horas", dias: 1, titulo: "Registrar o óbito no cartório", tipoPrazo: "legal", ancora: "primeiras-horas" },
      { quando: "Primeiros dias", titulo: "Avisar o INSS e o banco", tipoPrazo: "pratica", ancora: "avisos" },
      { quando: "2 meses", meses: 2, titulo: "Abrir o inventário", tipoPrazo: "legal", ancora: "inventario" },
      { quando: "90 dias", dias: 90, titulo: "Pedir a pensão: cônjuge e maiores de 16", tipoPrazo: "legal", ancora: "pensao" },
      { quando: "180 dias", dias: 180, titulo: "Pedir a pensão: filho menor de 16", tipoPrazo: "legal", ancora: "pensao" },
      { quando: "12 meses", titulo: "Terminar o inventário, depois de aberto", tipoPrazo: "legal", ancora: "inventario" },
    ],
  },
  secoes: [
    {
      id: "primeiras-horas",
      curto: "Primeiras horas",
      titulo: "Nas primeiras horas",
      intro: "Quase sempre o hospital e a funerária já encaminham isto. Vale saber o prazo pro caso de a morte ter sido em casa ou numa situação fora do comum.",
      passos: [
        {
          titulo: "Registrar o óbito no cartório",
          texto: "A regra é registrar em até 24 horas. Se não der, pela distância ou outro motivo forte, o registro é feito depois, com a maior urgência, nos prazos do art. 50 da mesma lei: 15 dias, ou até 3 meses quando o cartório fica a mais de 30 km.",
          prazo: "24 horas",
          tipoPrazo: "legal",
          onde: { nome: "Cartório de Registro Civil do lugar onde a pessoa faleceu" },
          documentos: ["Declaração de óbito, dada pelo médico ou pelo IML", "RG e CPF de quem faleceu", "Certidão de nascimento ou de casamento de quem faleceu"],
          fonte: L6015,
        },
        {
          titulo: "Pegar a certidão de óbito",
          texto: "É o documento que todos os outros passos pedem. A primeira via sai no cartório que fez o registro. Depois, qualquer pessoa pode pedir segunda via em qualquer cartório, e também pela internet.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Registro Civil (pedido pela internet)", url: "https://registrocivil.org.br" },
          fonte: { nome: "Orientação da Arpen-SP e da Anoreg", url: "https://www.anoreg.org.br/site/atos-extrajudiciais/registro-civil/obito/", consultadoEm: "2026-10-05", status: "orientacao" },
        },
      ],
    },
    {
      id: "avisos",
      curto: "Avisos",
      titulo: "Avisar quem precisa saber",
      intro: "Não achamos lei que dê um prazo fixo pra avisar INSS, banco, plano de saúde ou empregador. A orientação de cada um é a mesma: o quanto antes, com a certidão de óbito em mãos.",
      passos: [
        {
          titulo: "Avisar o INSS",
          texto: "O cartório manda a informação pro INSS, mas não na hora. Se a pessoa recebia aposentadoria ou outro benefício, avise direto, pra suspender. Valor que cai na conta depois da morte pode ter que ser devolvido.",
          tipoPrazo: "pratica",
          prazo: "o quanto antes",
          onde: MEU_INSS,
          fonte: { nome: "Orientação do INSS, citada por terceiros", consultadoEm: "2026-10-05", status: "orientacao" },
        },
        {
          titulo: "Avisar o banco",
          texto: "Com a certidão de óbito, o banco bloqueia a conta. É uma proteção pros herdeiros: ninguém mexe no dinheiro até o inventário decidir a partilha.",
          tipoPrazo: "pratica",
          prazo: "o quanto antes",
          fonte: { nome: "Orientação dos bancos, citada por terceiros", consultadoEm: "2026-10-05", status: "orientacao" },
        },
      ],
    },
    {
      id: "pensao",
      curto: "Pensão",
      titulo: "Pensão por morte",
      intro: "É o benefício do INSS pra quem dependia da pessoa. O prazo não tira o direito: muda só desde quando a pensão é paga.",
      passos: [
        { de: "Quem tem direito à pensão por morte", texto: "Primeiro vêm cônjuge, companheiro ou companheira e filho não emancipado: menor de 21 anos, ou inválido, ou com deficiência. Só se não houver ninguém desse grupo a vez passa pros pais, e depois pros irmãos." },
        { de: "Pensão por morte não tem carência", titulo: "Não precisa de tempo mínimo de contribuição", texto: "Não existe um número mínimo de contribuições. Basta que a pessoa ainda fosse segurada do INSS no dia da morte." },
        { de: "Pedir a pensão: demais dependentes", titulo: "Pedir em até 90 dias: cônjuge e maiores de 16", prazo: "até 90 dias", onde: MEU_INSS, texto: "Pedindo em até 90 dias do óbito, a pensão é paga desde o dia da morte. Depois disso, ela é paga a partir do dia do pedido: o direito continua, só se perdem as parcelas do meio." },
        { de: "Pedir a pensão: filho menor de 16 anos", titulo: "Pedir em até 180 dias: filho menor de 16", prazo: "até 180 dias", onde: MEU_INSS, texto: "Pro filho com menos de 16 anos o prazo é maior: pedindo em até 180 dias, a pensão é paga desde o dia da morte." },
        { de: "Duração da pensão do cônjuge ou companheiro", titulo: "Quanto tempo dura a pensão do cônjuge", texto: "Se a pessoa tinha 18 contribuições e o casamento ou a união durava 2 anos ou mais, a duração depende da idade do cônjuge no dia do óbito. Pra óbitos desde 2021, vai de 3 anos, pra quem tinha menos de 22, até a vida toda, pra quem tinha 45 ou mais. Sem essas duas condições, dura 4 meses." },
      ],
    },
    {
      id: "inventario",
      curto: "Inventário",
      titulo: "Inventário",
      intro: "É o processo que lista os bens e as dívidas e divide o que fica entre os herdeiros. Pode ser em cartório, mais rápido, ou na Justiça.",
      passos: [
        { de: "Abrir o inventário", titulo: "Abrir em até 2 meses", prazo: "até 2 meses", texto: "O inventário precisa ser aberto em até 2 meses contados do óbito. O juiz pode prorrogar." },
        { de: "Inventário em cartório: a regra do CPC", titulo: "Cartório ou Justiça", texto: "Dá pra fazer em cartório quando todos os herdeiros são capazes e estão de acordo. Pela lei, testamento ou herdeiro incapaz levam pra Justiça, mas desde 2024 o CNJ permite cartório nesses casos, com condições (passo seguinte). Nos dois caminhos a família precisa de advogado ou de defensor público.", onde: { nome: "e-Notariado (inventário em cartório)", url: "https://www.notariado.org.br/e-notariado/" } },
        { de: "Exceções do CNJ: herdeiro menor e testamento", titulo: "Herdeiro menor ou testamento: quando o cartório aceita" },
        { de: "Concluir o inventário", titulo: "Terminar nos 12 meses seguintes", prazo: "12 meses", texto: "Depois de aberto, o inventário deve terminar nos 12 meses seguintes. O juiz também pode prorrogar esse prazo." },
        { de: "ITCMD: imposto estadual, sem valor calculado aqui", titulo: "O imposto da herança é do estado", texto: "O ITCMD é cobrado pelo estado, e cada um tem sua alíquota e seu prazo, até um teto nacional fixado pelo Senado. Atrasar o inventário pode gerar multa sobre esse imposto. A gente não calcula valor: confira na Secretaria da Fazenda do estado onde está o imóvel." },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "Certidão de óbito",
      "RG e CPF de quem faleceu e de cada herdeiro",
      "Certidão de casamento ou prova da união estável",
      "Certidão de nascimento dos filhos que dependiam da pessoa",
      "Carteira de trabalho e comprovantes de contribuição de quem faleceu",
      "Testamento, se houver",
      "Matrícula atualizada dos imóveis e documentos de carro, contas e investimentos",
      "Última declaração de Imposto de Renda de quem faleceu",
      "Dados bancários de quem vai receber a pensão",
    ],
  },
  cuidados: [
    { titulo: "Passou dos 90 dias? A pensão não se perde", texto: "Muita gente desiste achando que perdeu o prazo. O direito continua. O que muda é que a pensão passa a contar do dia do pedido." },
    { titulo: "Testamento muda o caminho", texto: "Com [testamento](/guias/como-fazer-testamento), o primeiro passo é sempre na Justiça: abrir e cumprir o testamento. Só depois, com autorização do juiz, a partilha pode ir pro cartório." },
    { titulo: "Benefício depositado depois da morte", texto: "Se a [aposentadoria](/guias/como-dar-entrada-na-aposentadoria) continuar caindo na conta, não use: pode ser cobrada de volta. Avise o INSS." },
    { titulo: "Imposto de herança não é igual em todo lugar", texto: "Alíquota e prazo do ITCMD mudam de estado pra estado. Desconfie de quem fala um valor sem saber onde estão os bens." },
  ],
  faq: [
    { p: "Pensão por morte é vitalícia?", r: "Só em alguns casos. Pro cônjuge ou companheiro, é vitalícia quando ele tinha 45 anos ou mais no dia do óbito (óbitos desde 2021), a pessoa tinha 18 contribuições e a união durava 2 anos ou mais. Abaixo dessa idade dura um tempo fixo, e sem as duas condições dura 4 meses." },
    { p: "Até que idade o filho tem direito à pensão?", r: "O filho entra como dependente até os 21 anos, se não for emancipado. Filho inválido ou com deficiência também tem direito, sem esse limite de idade." },
    { p: "Precisa ter contribuído muitos anos pra deixar pensão?", r: "Não. A [pensão por morte](/guias/pensao-por-morte-quem-tem-direito) não tem carência. Basta que a pessoa fosse segurada do INSS no dia da morte." },
    { p: "Perdi o prazo de 90 dias. E agora?", r: "Ainda dá pra pedir. A pensão passa a ser paga a partir do dia do pedido, e as parcelas entre a morte e o pedido ficam de fora." },
    { p: "Dá pra fazer o inventário em cartório?", r: "Dá, se todos os herdeiros forem capazes e estiverem de acordo. Desde 2024 o CNJ também permite com herdeiro menor (com o Ministério Público de acordo) e com testamento (com autorização do juiz). Mesmo no cartório, é obrigatório ter advogado ou defensor público." },
    { p: "O banco bloqueia a conta de quem morreu?", r: "Sim, quando é avisado com a certidão de óbito. O dinheiro fica parado até o inventário decidir quem recebe o quê." },
    { p: "Quanto custa o imposto da herança?", r: "Depende do estado. O ITCMD é estadual e cada estado tem sua tabela. Consulte a Secretaria da Fazenda do estado onde estão os bens." },
    { p: "Pensão por morte tem direito a décimo terceiro?", r: "Tem. A Lei 8.213 garante o abono anual a quem recebeu pensão por morte durante o ano, e ele é calculado como a gratificação de Natal dos trabalhadores, o 13º, com base no valor da pensão de dezembro." },
    { p: "Quando alguém morre, quem paga as dívidas?", r: "As dívidas de quem morreu são pagas com a herança. O herdeiro não responde por dívida maior do que a herança, e depois da partilha cada herdeiro responde só na proporção da parte que recebeu." },
    { p: "Quando alguém morre em casa, quem chamar?", r: "Quem dá a declaração de óbito é um médico. Pela portaria do Ministério da Saúde, na morte natural sem médico acompanhando a doença, ela é dada pelos médicos do Serviço de Verificação de Óbito (SVO), onde houver, e, onde não houver, pelo médico do serviço público de saúde mais próximo ou por qualquer médico da localidade. Na morte por causa externa, como acidente ou violência, a declaração é dos médicos do IML, onde houver." },
    { p: "Quantos dias de folga no trabalho quando morre alguém da família?", r: "Pela CLT, o empregado pode faltar até 2 dias seguidos, sem desconto no salário, quando morre o cônjuge, um ascendente (como pai, mãe e avós), um descendente (como filhos e netos), um irmão ou a pessoa que vive sob sua dependência econômica e está declarada na carteira de trabalho." },
    { p: "O CPF é cancelado quando a pessoa morre?", r: "Depois que o óbito é informado à Receita Federal, o CPF passa pra situação \"titular falecido\". A Receita orienta que essa informação seja apresentada numa unidade de atendimento dela, pelo atendimento por e-mail ou num Ponto de Atendimento Virtual." },
  ],
  ajuda: "Procure a Defensoria Pública se a família não tem como pagar advogado, e um advogado ou defensor sempre que houver briga entre herdeiros, testamento, herdeiro menor de idade ou dívida maior que os bens. Este guia organiza os passos e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, você marca a data do óbito e o app cria as pendências com o dia certo de cada prazo: pensão em 90 ou 180 dias, inventário em 2 meses. Os documentos ficam guardados no seu celular, sem conta e sem nuvem.",
  naoVerificado: [
    "Se existe prazo em lei, e não só orientação, pra avisar banco, plano de saúde ou empregador.",
    "A lista de documentos do INSS e do cartório: é a lista de costume, não conferimos uma norma que a fixe.",
    "Prazo e multa do ITCMD em cada estado.",
  ],
  relacionados: ["pensao-por-morte-quem-tem-direito", "inventario-extrajudicial", "perdi-meus-documentos"],
};
