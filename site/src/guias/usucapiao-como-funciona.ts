// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de usucapião, então todo passo é
// inline. Os fatos vêm de docs/pesquisa/guia-usucapiao.md (lidos na fonte oficial em 29/11/2026: Código Civil,
// Constituição, Lei 6.015/1973, Estatuto da Cidade e CPC no Planalto; Código Nacional de Normas do CNJ,
// Provimento 149/2023, arts. 398 a 423, no site do CNJ). O Provimento 65/2017 está revogado e não é citado como regra.
// O guia mostra a regra de cada tipo e não diz se alguém tem direito: isso é o cartório ou o juiz que decidem.
// Nenhum valor de emolumento é calculado aqui.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CC = (art: string) => P(`Código Civil, ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm");
const CF = (art: string) => P(`Constituição, ${art}`, "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm");
const LRP = (par: string) => P(`Lei 6.015/1973 (Registros Públicos), art. 216-A${par}`, "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm");
const EC = (art: string) => P(`Lei 10.257/2001 (Estatuto da Cidade), ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10257.htm");
const CPC = (art: string) => P(`Código de Processo Civil, ${art}`, "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm");
const CNN = (art: string) => P(`CNJ, Código Nacional de Normas (Provimento 149/2023), ${art}`, "https://atos.cnj.jus.br/atos/detalhar/5243");
const REGISTRO = { nome: "Cartório de registro de imóveis da região do imóvel" };
const NOTAS = { nome: "Tabelionato de notas do município do imóvel" };

export const guia: GuiaSite = {
  slug: "usucapiao-como-funciona",
  ordem: 50,
  categoria: "casa",
  pergunta: "Usucapião: como funciona, quais os prazos e requisitos",
  tituloSeo: "Usucapião: prazos de cada tipo, cartório e documentos",
  descricao: "Usucapião de imóvel: 15, 10, 5 ou 2 anos de posse, conforme o tipo. Como pedir no cartório ou na Justiça, os documentos e os prazos de 15 dias.",
  resumo: "Usucapião é o jeito de virar dono de um imóvel, ou de uma coisa como um carro, pela posse longa, contínua e sem oposição, como se fosse seu. A lei tem vários tipos, com prazos de 2 a 15 anos. O pedido pode ser feito no cartório de registro de imóveis, com advogado ou defensor público, ou na Justiça. O guia mostra a regra; quem decide cada caso é o cartório ou o juiz.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "casa",
  pressa: [
    { ancora: "tipos", titulo: "Quantos anos de posse", sub: "de 2 a 15, conforme o tipo" },
    { ancora: "cartorio", titulo: "No cartório", sub: "com advogado ou defensor público" },
    { ancora: "documentos", titulo: "Documentos", sub: "ata notarial, planta e certidões" },
    { ancora: "concordar", titulo: "Quem precisa concordar", sub: "prazos de 15 dias" },
  ],
  linha: {
    titulo: "No cartório: as etapas do pedido",
    nota: "Cada prazo de 15 dias conta da notificação ou da publicação do edital daquela etapa, e não de uma data só. Por isso não há data calculada. O tempo de posse de cada tipo está na seção dos tipos.",
    marcos: [
      { quando: "antes", titulo: "Ata notarial no tabelionato do município do imóvel", tipoPrazo: "sem_prazo", ancora: "cartorio" },
      { quando: "no pedido", titulo: "Pedido no registro de imóveis, com advogado ou defensor", tipoPrazo: "sem_prazo", ancora: "cartorio" },
      { quando: "15 dias", titulo: "Donos e vizinhos que não assinaram a planta respondem", tipoPrazo: "legal", ancora: "concordar" },
      { quando: "15 dias", titulo: "União, estado e município respondem", tipoPrazo: "legal", ancora: "concordar" },
      { quando: "15 dias", titulo: "Edital: qualquer interessado pode se opor", tipoPrazo: "legal", ancora: "concordar" },
      { quando: "no fim", titulo: "Sem oposição e com tudo em ordem: registro", tipoPrazo: "regulamento", ancora: "resultado" },
    ],
  },
  secoes: [
    {
      id: "tipos",
      curto: "Tipos e prazos",
      titulo: "Os tipos de usucapião e o tempo de posse de cada um",
      intro: "Os tipos de usucapião de imóvel pedem posse sem interrupção e sem oposição, e a maioria fala em ter o imóvel como seu. O que muda é o tempo e as condições. O guia mostra a regra: quem diz se ela vale no seu caso é o cartório ou o juiz.",
      passos: [
        {
          titulo: "Extraordinária: 15 anos, ou 10 se mora ou produz no imóvel",
          texto: "Quem tem a posse de um imóvel como sua por 15 anos, sem interrupção nem oposição, pode virar dono, mesmo sem documento e sem boa-fé. O prazo cai pra 10 anos se a pessoa mora no imóvel ou fez nele obras ou serviços de caráter produtivo.",
          prazo: "15 ou 10 anos",
          tipoPrazo: "legal",
          fonte: CC("art. 1.238"),
        },
        {
          titulo: "Ordinária: 10 anos com justo título e boa-fé",
          texto: "Quem tem justo título e boa-fé e fica com a posse por 10 anos, de forma contínua e sem contestação, também pode virar dono. São 5 anos se o imóvel foi comprado pagando, com base no registro do cartório, o registro foi cancelado depois, e quem tem a posse mora ali ou investiu no imóvel. A lei não define justo título; pro pedido no cartório, o CNJ dá exemplos como compromisso ou recibo de compra e venda, cessão de direitos e partilha.",
          prazo: "10 ou 5 anos",
          tipoPrazo: "legal",
          fonte: { ...CC("art. 1.242"), nome: "Código Civil, art. 1.242, e CNJ, Código Nacional de Normas (Provimento 149/2023), art. 410, § 1º" },
        },
        {
          titulo: "Especial urbana: 5 anos, área de até 250 m², pra morar",
          texto: "Quem tem como sua área ou casa urbana de até 250 m², por 5 anos, sem interrupção nem oposição, e mora ali com a família, pode virar dono, desde que não seja dono de outro imóvel, urbano ou rural. Esse direito só é reconhecido uma vez pra mesma pessoa. O título sai no nome do homem, da mulher ou dos dois, seja qual for o estado civil.",
          prazo: "5 anos",
          tipoPrazo: "legal",
          fonte: { ...CF("art. 183"), nome: "Constituição, art. 183; Código Civil, art. 1.240; Estatuto da Cidade, art. 9º" },
        },
        {
          titulo: "Especial rural: 5 anos, até 50 hectares, morando e produzindo",
          texto: "Quem não é dono de imóvel rural nem urbano e tem como sua, por 5 anos, sem interrupção nem oposição, área de terra no campo de até 50 hectares, morando nela e tornando a terra produtiva com seu trabalho ou o da família, pode virar dono.",
          prazo: "5 anos",
          tipoPrazo: "legal",
          fonte: { ...CF("art. 191"), nome: "Constituição, art. 191, e Código Civil, art. 1.239" },
        },
        {
          titulo: "Familiar: 2 anos, quando o ex abandonou o lar",
          texto: "Quem divide a propriedade de um imóvel urbano de até 250 m² com o ex-cônjuge ou ex-companheiro que abandonou o lar, e fica 2 anos com a posse direta e só sua, morando ali, sem interrupção nem oposição, pode ficar com o imóvel inteiro. Vale pra quem não é dono de outro imóvel, e só uma vez.",
          prazo: "2 anos",
          tipoPrazo: "legal",
          fonte: CC("art. 1.240-A (Lei 12.424/2011)"),
        },
        {
          titulo: "Coletiva: núcleo urbano informal há mais de 5 anos",
          texto: "Em núcleo urbano informal sem oposição há mais de 5 anos, em que a área total dividida pelo número de moradores dá menos de 250 m² por pessoa, a usucapião pode ser coletiva, se ninguém ali for dono de outro imóvel. Ela é declarada pelo juiz, que dá a cada um fração igual do terreno, salvo acordo escrito entre eles.",
          prazo: "mais de 5 anos",
          tipoPrazo: "legal",
          fonte: EC("art. 10 (redação da Lei 13.465/2017)"),
        },
        {
          titulo: "Dá pra somar o tempo de quem estava antes",
          texto: "Quem tem a posse pode somar a dos que estavam antes, se todas forem contínuas e pacíficas e, na ordinária, com justo título e boa-fé. Na especial urbana, o herdeiro legítimo que já morava no imóvel quando o antecessor morreu continua a posse dele.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CC("art. 1.243"), nome: "Código Civil, art. 1.243, e Estatuto da Cidade, art. 9º, § 3º" },
        },
        {
          titulo: "Imóvel público não se adquire por usucapião",
          texto: "A Constituição e o Código Civil dizem que imóvel público não é adquirido por usucapião. O cartório também não aceita o pedido de bem público.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CF("art. 183, § 3º"), nome: "Constituição, arts. 183, § 3º, e 191, parágrafo único; Código Civil, art. 102; Código Nacional de Normas do CNJ, art. 399, § 4º" },
        },
      ],
    },
    {
      id: "movel",
      curto: "Carro e móveis",
      titulo: "Usucapião de carro e de outras coisas móveis",
      passos: [
        {
          titulo: "3 anos com justo título e boa-fé, ou 5 anos sem",
          texto: "Quem tem uma coisa móvel, como um carro, como sua, de forma contínua e sem contestação, vira dono em 3 anos se tiver justo título e boa-fé, ou em 5 anos sem título nem boa-fé. Também dá pra somar a posse de quem estava antes.",
          prazo: "3 ou 5 anos",
          tipoPrazo: "legal",
          fonte: CC("arts. 1.260 a 1.262"),
        },
      ],
    },
    {
      id: "cartorio",
      curto: "No cartório",
      titulo: "Usucapião no cartório (extrajudicial)",
      intro: "A Lei de Registros Públicos permite pedir a usucapião direto no cartório de registro de imóveis, sem processo na Justiça. As regras de como o cartório faz isso estão no Código Nacional de Normas do CNJ, de 2023, que substituiu o Provimento 65/2017.",
      passos: [
        {
          titulo: "O pedido vai pro registro de imóveis da região do imóvel",
          texto: "O pedido é feito no cartório de registro de imóveis da área onde fica o imóvel, ou a maior parte dele. A Justiça continua sendo uma opção: a lei diz que o cartório é admitido sem prejuízo da via judicial.",
          tipoPrazo: "sem_prazo",
          onde: REGISTRO,
          fonte: { ...LRP(", caput"), nome: "Lei 6.015/1973, art. 216-A, caput, e Código Nacional de Normas do CNJ, art. 399" },
        },
        {
          titulo: "Com advogado ou defensor público",
          texto: "A lei diz que quem pede é representado por advogado. O Código de Normas do CNJ aceita também o defensor público, com uma declaração de quem pede passando a ele essa representação.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CNN("arts. 399 e 401, VI e VII"), nome: "Lei 6.015/1973, art. 216-A, caput, e Código Nacional de Normas do CNJ, arts. 399 e 401, VI e VII" },
        },
        {
          titulo: "Começa pela ata notarial no tabelionato",
          texto: "A ata notarial é feita no tabelionato de notas do município do imóvel. O tabelião registra o tempo e o jeito da posse, pode ir ao imóvel e ouvir testemunhas, e não pode se basear só no que diz quem pede. Ele avisa que declaração falsa é crime. A ata não prova que você é dono: serve só pra instruir o pedido no registro de imóveis.",
          tipoPrazo: "regulamento",
          onde: NOTAS,
          fonte: CNN("art. 402"),
        },
        {
          titulo: "Dá pra trocar a Justiça pelo cartório",
          texto: "Quem já tem processo na Justiça pode pedir, a qualquer momento, a suspensão por 30 dias ou desistir do processo pra usar o cartório. As provas do processo podem ser aproveitadas.",
          prazo: "30 dias",
          tipoPrazo: "regulamento",
          fonte: CNN("art. 399, §§ 2º e 3º"),
        },
        {
          titulo: "Custos: tabela do estado, e o cartório não exige ITBI",
          texto: "Os emolumentos seguem a tabela de cada estado. Sem lei estadual própria, o CNJ manda cobrar a ata pelo valor venal do imóvel e, no registro, metade da tabela pelo processamento e outra metade se o pedido for aceito. Notificações, editais e certidões são cobrados à parte, adiantados por quem pede. Pra registrar a usucapião, o cartório não exige o ITBI, porque o CNJ a trata como aquisição originária.",
          tipoPrazo: "regulamento",
          fonte: CNN("arts. 421 e 423"),
        },
      ],
    },
    {
      id: "concordar",
      curto: "Quem concorda",
      titulo: "Quem precisa concordar e os prazos de 15 dias",
      intro: "No cartório, quem tem direito registrado sobre o imóvel ou sobre os vizinhos é chamado a dizer se concorda. Cada prazo conta da notificação ou do edital.",
      passos: [
        {
          titulo: "Donos e vizinhos: 15 dias, e o silêncio vale como sim",
          texto: "Quem tem direito registrado na matrícula do imóvel ou dos vizinhos e não assinou a planta é notificado pelo cartório, pessoalmente ou por carta com aviso de recebimento, pra dizer em 15 dias se concorda. Se não responder, a lei considera que concordou. Os cônjuges e companheiros também são notificados.",
          prazo: "15 dias",
          tipoPrazo: "legal",
          fonte: { ...LRP(", § 2º (Lei 13.465/2017)"), nome: "Lei 6.015/1973, art. 216-A, § 2º (Lei 13.465/2017), e Código Nacional de Normas do CNJ, art. 407" },
        },
        {
          titulo: "Apartamento em condomínio: basta o síndico",
          texto: "Se o imóvel é unidade de condomínio regularmente constituído, com a construção averbada, basta a anuência do síndico. Também basta notificar o síndico quando o vizinho é um condomínio.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LRP(", §§ 11 e 12"), nome: "Lei 6.015/1973, art. 216-A, §§ 11 e 12, e Código Nacional de Normas do CNJ, art. 403" },
        },
        {
          titulo: "Ninguém achado: edital duas vezes",
          texto: "Se a pessoa não é encontrada, o cartório publica edital em jornal local duas vezes, com prazo de 15 dias cada. O silêncio também vale como concordância.",
          prazo: "15 dias cada",
          tipoPrazo: "legal",
          fonte: { ...LRP(", § 13"), nome: "Lei 6.015/1973, art. 216-A, § 13, e Código Nacional de Normas do CNJ, art. 408" },
        },
        {
          titulo: "Dono registrado que morreu: assinam os herdeiros",
          texto: "Se o titular registrado morreu, os herdeiros podem assinar a planta e o memorial, apresentando escritura pública declaratória de únicos herdeiros, com nomeação do inventariante.",
          tipoPrazo: "regulamento",
          fonte: CNN("art. 409"),
        },
        {
          titulo: "Com contrato ou recibo, pode dispensar a notificação",
          texto: "O consentimento é considerado dado, sem notificação, quando quem pede mostra justo título ou documento da relação com o dono registrado, com prova de que pagou e certidão do distribuidor cível de até 30 dias sem ação sobre o imóvel. O cartório analisa esses papéis.",
          tipoPrazo: "regulamento",
          fonte: CNN("art. 410"),
        },
        {
          titulo: "União, estado e município: 15 dias",
          texto: "O cartório avisa União, estado, Distrito Federal e município pra se manifestarem em 15 dias. Se não responderem, o pedido segue. Se algum deles se opuser, o pedido sai do cartório e vai pro juiz.",
          prazo: "15 dias",
          tipoPrazo: "legal",
          fonte: { ...LRP(", § 3º"), nome: "Lei 6.015/1973, art. 216-A, § 3º, e Código Nacional de Normas do CNJ, art. 412" },
        },
        {
          titulo: "Edital pra qualquer interessado: 15 dias",
          texto: "O cartório expede um edital, publicado por quem pede e às custas dele, pra que qualquer interessado possa se manifestar em 15 dias. Pode ser em meio eletrônico, se o tribunal do estado tiver regulamentado.",
          prazo: "15 dias",
          tipoPrazo: "legal",
          fonte: { ...LRP(", §§ 4º e 14"), nome: "Lei 6.015/1973, art. 216-A, §§ 4º e 14, e Código Nacional de Normas do CNJ, art. 413" },
        },
      ],
    },
    {
      id: "resultado",
      curto: "Resultado",
      titulo: "Oposição, recusa e o registro",
      passos: [
        {
          titulo: "Alguém se opôs: tentativa de acordo, e sem acordo vai pro juiz",
          texto: "Com oposição justificada, o cartório tenta conciliação ou mediação. Sem acordo, o pedido segue pro juiz da comarca do imóvel, e quem pede adapta o pedido ao processo judicial. Oposição sem justificativa não é aceita pelo cartório.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LRP(", § 10 (Lei 14.382/2022)"), nome: "Lei 6.015/1973, art. 216-A, § 10 (Lei 14.382/2022), e Código Nacional de Normas do CNJ, art. 415" },
        },
        {
          titulo: "Faltou prova da posse: justificação no próprio cartório",
          texto: "Se faltam documentos da posse, ela pode ser provada num procedimento de justificação administrativa no próprio cartório.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LRP(", § 15"), nome: "Lei 6.015/1973, art. 216-A, § 15, e Código Nacional de Normas do CNJ, art. 414, § 1º" },
        },
        {
          titulo: "O cartório recusou: 15 dias pra contestar, e a Justiça segue aberta",
          texto: "Se a documentação não fica em ordem, o cartório recusa o pedido em nota fundamentada. Quem pede pode contestar a recusa em 15 dias no próprio cartório. A recusa não impede a ação de usucapião na Justiça.",
          prazo: "15 dias",
          tipoPrazo: "regulamento",
          fonte: { ...CNN("art. 414, §§ 2º, 3º e 5º"), nome: "Código Nacional de Normas do CNJ, art. 414, §§ 2º, 3º e 5º, e Lei 6.015/1973, art. 216-A, § 9º" },
        },
        {
          titulo: "Tudo em ordem: registro e matrícula",
          texto: "Sem oposição e com a documentação em ordem, o cartório registra a usucapião. Em regra, abre uma matrícula nova; se o pedido é do imóvel matriculado inteiro, o registro vai na matrícula que já existe. Imóvel construído não precisa de habite-se pra isso.",
          tipoPrazo: "regulamento",
          onde: REGISTRO,
          fonte: CNN("arts. 417 e 419"),
        },
        {
          titulo: "Gravame na matrícula continua",
          texto: "Ônus ou gravame na matrícula não impede a usucapião no cartório, mas o registro não apaga restrições administrativas nem gravames judiciais. O cancelamento é pedido a quem deu a ordem.",
          tipoPrazo: "regulamento",
          fonte: CNN("arts. 411 e 418"),
        },
      ],
    },
    {
      id: "justica",
      curto: "Na Justiça",
      titulo: "Usucapião na Justiça",
      passos: [
        {
          titulo: "O juiz declara, e a sentença vai pro registro",
          texto: "Quem tem a posse pode pedir ao juiz que declare a propriedade por usucapião. A sentença serve de título pra registrar no cartório de registro de imóveis.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.238 e 1.241"),
        },
        {
          titulo: "Vizinhos citados pessoalmente e edital",
          texto: "Na ação de usucapião de imóvel, os vizinhos de divisa são citados pessoalmente, salvo quando o imóvel é unidade de condomínio. A ação também tem edital publicado.",
          tipoPrazo: "sem_prazo",
          fonte: CPC("arts. 246, § 3º, e 259, I"),
        },
        {
          titulo: "Especial urbana: justiça gratuita e Ministério Público",
          texto: "Na ação de usucapião especial urbana, quem pede tem os benefícios da justiça gratuita, inclusive no cartório de registro de imóveis, e o Ministério Público participa. Podem pedir o possuidor, os possuidores juntos ou a associação de moradores autorizada por eles.",
          tipoPrazo: "sem_prazo",
          fonte: EC("art. 12"),
        },
        {
          titulo: "Pode ser alegada como defesa",
          texto: "A usucapião especial urbana pode ser alegada como defesa num processo contra quem tem a posse. Se o juiz reconhecer, a sentença serve de título pro registro. Enquanto corre a ação de usucapião especial urbana, outras ações de posse ou de propriedade sobre o imóvel que forem propostas ficam suspensas.",
          tipoPrazo: "sem_prazo",
          fonte: EC("arts. 11 e 13"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que juntar no pedido no cartório",
    itens: [
      "Ata notarial feita no tabelionato de notas do município do imóvel",
      "Planta e memorial descritivo assinados por profissional habilitado, com ART ou RRT (dispensados em unidade de condomínio ou loteamento regular)",
      "Justo título ou documentos da posse, como contrato, recibos e comprovantes de IPTU e taxas",
      "Certidões negativas da Justiça Estadual e da Justiça Federal do local do imóvel, de até 30 dias, em nome de quem pede, do dono registrado, dos possuidores anteriores e dos cônjuges",
      "Procuração ao advogado, ou declaração passando a representação ao defensor público",
      "Certidão de que o imóvel é urbano ou rural, de até 30 dias",
      "Imóvel rural: georreferenciamento quando a lei exige, CAR, CCIR quitado e certificação do Incra",
    ],
  },
  cuidados: [
    { titulo: "Ata notarial não é escritura", texto: "O CNJ manda o tabelião escrever na ata que ela não confirma nem estabelece propriedade. Ela só instrui o pedido no registro de imóveis." },
    { titulo: "Declaração falsa é crime", texto: "O tabelião, na ata notarial, e o registrador, quando analisa contrato ou recibo no lugar da notificação, avisam que declaração falsa configura crime de falsidade." },
    { titulo: "Provimento 65 foi revogado", texto: "Textos antigos citam o Provimento 65/2017 do CNJ. Ele foi revogado: desde 2023 a regra está no Código Nacional de Normas (Provimento 149/2023), arts. 398 a 423." },
    { titulo: "O guia não diz se você tem direito", texto: "Posse como sua, sem oposição, e o tempo de cada tipo são avaliados caso a caso pelo cartório ou pelo juiz." },
  ],
  faq: [
    { p: "Usucapião: quantos anos?", r: "Depende do tipo. Extraordinária: 15 anos, ou 10 se mora ou produz no imóvel. Ordinária, com justo título e boa-fé: 10, ou 5 num caso especial. Especial urbana e rural: 5. Familiar: 2. Coisa móvel, como carro: 3 ou 5 anos." },
    { p: "Usucapião pode ser feito em cartório?", r: "Sim. A Lei de Registros Públicos, art. 216-A, permite o pedido direto no cartório de registro de imóveis da região do imóvel. Se alguém se opõe e não há acordo, o caso vai pro juiz." },
    { p: "Usucapião extrajudicial precisa de advogado?", r: "Sim. A lei diz que quem pede é representado por advogado, e o Código Nacional de Normas do CNJ aceita também o defensor público." },
    { p: "Usucapião paga ITBI?", r: "Pra registrar a usucapião, o cartório não exige o ITBI: a regra do CNJ diz que é aquisição originária. Lei municipal de cada cidade não foi lida pra este guia." },
    { p: "Usucapião: pode ter outro imóvel?", r: "Na especial urbana, na rural e na familiar, a lei exige não ser dono de outro imóvel, urbano ou rural. Os artigos da extraordinária e da ordinária no Código Civil não trazem essa condição." },
    { p: "Usucapião familiar: qual o prazo?", r: "2 anos de posse direta e só sua, morando no imóvel urbano de até 250 m² que você divide com o ex que abandonou o lar, sem ser dono de outro imóvel. Só uma vez." },
    { p: "Usucapião de bem público pode?", r: "Não. A Constituição e o Código Civil dizem que imóvel público não é adquirido por usucapião." },
  ],
  ajuda: "Pra pedir no cartório, é preciso advogado ou defensor público. Quem não pode pagar advogado pode procurar a Defensoria Pública. Dúvidas sobre documentos e custos, o cartório de registro de imóveis da região do imóvel informa. Este guia organiza as regras e aponta a norma; quem decide se a usucapião vale no seu caso é o cartório ou o juiz.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os papéis que contam a história da posse, como contratos, recibos e comprovantes de IPTU, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se quem paga aluguel, quem mora de favor ou o herdeiro que ficou na casa tem posse como sua: é questão de cada caso, decidida pelo cartório ou pelo juiz. Não lemos decisão de tribunal pra este guia.",
    "Usucapião entre herdeiros e de imóvel de herança: lemos só o art. 9º, § 3º, do Estatuto da Cidade e o art. 409 do Código de Normas do CNJ.",
    "Quanto tempo leva o pedido no cartório ou na Justiça: não há prazo total na lei nem no CNJ, só os prazos de 15 dias de cada etapa.",
    "Rito da ação na Justiça depois do CPC de 2015 (o Estatuto da Cidade fala em rito sumário): não lemos o artigo do CPC sobre isso.",
    "Tabela de emolumentos de cada estado e se há lei estadual própria pra usucapião: não lidas.",
    "Se a prefeitura cobra ITBI fora do cartório: o CNJ só diz que o registrador não exige. Lei municipal não lida.",
    "Causas que suspendem ou interrompem o prazo: o Código Civil manda usar as da prescrição, que não lemos pra este guia.",
    "Usucapião de carro no Detran: lemos a regra do Código Civil, não o procedimento do Detran.",
  ],
  relacionados: ["aluguel-direitos-do-inquilino", "inventario-extrajudicial", "divorcio-extrajudicial", "financiamento-e-consorcio-de-imovel", "o-que-fazer-quando-alguem-morre"],
};
