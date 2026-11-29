// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de casamento, então todo
// passo é inline. Os fatos vêm de docs/pesquisa/guia-casamento-civil.md (normas lidas na fonte
// oficial em 29/11/2026: Constituição, Código Civil, Lei 6.015/1973, Lei 10.169/2000 no Planalto;
// Resolução CNJ 175/2013 no portal de atos do CNJ; tese do Tema 1.236 na página do STF).
// Duas diferenças entre o Código Civil e a Lei 6.015 (proclamas de 15 dias x certificado em até
// 5 dias; registro do religioso em 90 x 30 dias) aparecem como cuidado, sem escolher uma.
// Taxa de cartório muda por estado: nenhum valor em reais.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const CC = (art: string) => ({ nome: `Código Civil, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm", consultadoEm: D, status: "lido" as const });
const L6015 = (art: string) => ({ nome: `Lei 6.015/1973, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm", consultadoEm: D, status: "lido" as const });
const RES175 = { nome: "Resolução CNJ 175/2013, arts. 1º e 2º", url: "https://atos.cnj.jus.br/atos/detalhar/1754", consultadoEm: D, status: "lido" as const };
const STF1236 = { nome: "STF, tese do Tema 1.236 (página oficial de notícias, 01/02/2024)", url: "https://noticias.stf.jus.br/postsnoticias/separacao-de-bens-em-casamento-de-pessoas-acima-de-70-anos-nao-e-obrigatoria-decide-stf/", consultadoEm: D, status: "lido" as const };
const CARTORIO = { nome: "Cartório de Registro Civil" };

export const guia: GuiaSite = {
  slug: "casamento-civil-documentos",
  ordem: 18,
  categoria: "familia",
  pergunta: "Casamento civil: documentos necessários e como marcar",
  tituloSeo: "Casamento civil: documentos, testemunhas e prazos",
  descricao: "Documentos da habilitação, 2 testemunhas, certificado em até 5 dias e válido por 90, pacto antenupcial e religioso com efeito civil. Com a lei.",
  resumo: "Antes de casar no civil, os noivos passam pela habilitação no cartório. Aqui estão os documentos que a lei pede, as testemunhas, os prazos do certificado, o regime de bens e o caminho do casamento religioso com efeito civil.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "aliancas",
  pressa: [
    { ancora: "documentos", titulo: "Lista de documentos", sub: "pra marcar e imprimir" },
    { ancora: "testemunhas", titulo: "Testemunhas", sub: "quantas e em que momento" },
    { ancora: "habilitacao", titulo: "Marcar o casamento", sub: "a habilitação e os prazos" },
    { ancora: "religioso", titulo: "Religioso com efeito civil", sub: "o registro em 90 dias" },
  ],
  linha: {
    titulo: "A linha do tempo, contada do dia em que saiu o certificado de habilitação",
    rotuloData: "Quando saiu o certificado de habilitação?",
    nota: "Coloque a data e a gente mostra até quando o certificado vale. O registro do religioso conta do dia da cerimônia. Nada sai do seu aparelho.",
    marcos: [
      { quando: "antes", titulo: "Pedir a habilitação no cartório, com os documentos", tipoPrazo: "sem_prazo", ancora: "habilitacao" },
      { quando: "até 5 dias", titulo: "Publicação pela internet e certificado, com os documentos em ordem", tipoPrazo: "legal", ancora: "habilitacao" },
      { quando: "90 dias", dias: 90, titulo: "Fim da validade do certificado de habilitação", tipoPrazo: "legal", ancora: "habilitacao" },
      { quando: "90 dias da cerimônia", titulo: "Pedir o registro do casamento religioso", tipoPrazo: "legal", ancora: "religioso" },
    ],
  },
  secoes: [
    {
      id: "quem-pode",
      curto: "Quem pode",
      titulo: "Quem pode casar",
      passos: [
        {
          titulo: "A partir de 16 anos, com autorização dos pais",
          texto: "Com 16 ou 17 anos, o casamento depende da autorização dos dois pais ou dos responsáveis, que pode ser revogada até a cerimônia. Abaixo de 16 anos, a lei não permite em nenhum caso.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.517, 1.518 e 1.520"),
        },
        {
          titulo: "Impedimentos e causas suspensivas",
          texto: "Não podem casar, entre outros, parentes próximos e pessoas já casadas. Há também casos em que a lei diz que a pessoa não deve casar ainda, como o divorciado antes da partilha dos bens e o viúvo com filhos antes do inventário. Nesses dois casos, os noivos podem pedir ao juiz que a regra não se aplique, provando que ninguém sai prejudicado.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.521 e 1.523"),
        },
        {
          titulo: "Casais do mesmo sexo",
          texto: "O cartório não pode recusar a habilitação nem a celebração do casamento de pessoas do mesmo sexo. A norma do CNJ manda comunicar a recusa ao juiz corregedor.",
          tipoPrazo: "sem_prazo",
          fonte: RES175,
        },
      ],
    },
    {
      id: "habilitacao",
      curto: "Habilitação",
      titulo: "A habilitação no cartório",
      intro: "É o pedido pra casar. O cartório confere os documentos, publica o pedido e, se não houver impedimento, dá o certificado de habilitação.",
      passos: [
        {
          titulo: "Onde pedir",
          texto: "No cartório de registro civil do distrito onde mora um dos noivos. Desde 2022, a identificação e a entrega dos documentos podem ser feitas por meio eletrônico.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Cartório de Registro Civil do distrito de residência de um dos noivos" },
          fonte: L6015("art. 67, caput e § 4º-A"),
        },
        {
          titulo: "Os documentos que a lei pede",
          texto: "O pedido é assinado pelos dois noivos, ou por procurador, e o Ministério Público é ouvido. A lista do Código Civil é esta:",
          tipoPrazo: "sem_prazo",
          documentos: [
            "Certidão de nascimento ou documento equivalente",
            "Autorização dos pais ou responsáveis, pra quem tem 16 ou 17 anos",
            "Declaração de duas testemunhas maiores de idade",
            "Declaração do estado civil, do domicílio e da residência dos noivos e dos pais",
            "Se já foi casado: certidão de óbito do cônjuge, da sentença que anulou o casamento ou do registro do divórcio",
          ],
          fonte: CC("arts. 1.525 e 1.526"),
        },
        {
          titulo: "Publicação e certificado em até 5 dias",
          texto: "Com os documentos em ordem, o cartório publica a habilitação pela internet e tem até 5 dias pra dar o certificado. Em caso de urgência, os noivos podem pedir a dispensa da publicação, provando o motivo.",
          prazo: "até 5 dias",
          tipoPrazo: "legal",
          onde: CARTORIO,
          fonte: L6015("arts. 67, § 1º, e 69"),
        },
        {
          titulo: "O certificado vale 90 dias",
          texto: "A habilitação tem eficácia de 90 dias, contados do dia em que saiu o certificado. Passado esse prazo, ela perde a eficácia.",
          prazo: "90 dias",
          tipoPrazo: "legal",
          fonte: CC("art. 1.532"),
        },
      ],
    },
    {
      id: "testemunhas",
      curto: "Testemunhas",
      titulo: "Testemunhas",
      passos: [
        {
          titulo: "Duas testemunhas na habilitação",
          texto: "Duas pessoas maiores de idade, parentes ou não, declaram que conhecem os noivos e que não sabem de impedimento pro casamento.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.525, III"),
        },
        {
          titulo: "Duas ou quatro na cerimônia",
          texto: "A cerimônia é no cartório, de portas abertas, com pelo menos duas testemunhas, parentes ou não. Pode ser em outro prédio, se quem celebra concordar. A lei pede quatro testemunhas quando o casamento é em prédio particular e quando algum dos noivos não sabe ou não pode escrever.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.534"),
        },
      ],
    },
    {
      id: "celebracao",
      curto: "Cerimônia",
      titulo: "A cerimônia",
      passos: [
        {
          titulo: "Marcar dia, hora e lugar",
          texto: "Com o certificado, os noivos pedem o dia, a hora e o lugar, e o cartório marca. O casamento pode ser em qualquer cartório de registro civil, à escolha dos noivos, não só no da habilitação.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Cartório de Registro Civil de sua escolha" },
          fonte: L6015("art. 67, §§ 1º e 7º"),
        },
        {
          titulo: "Por videoconferência",
          texto: "A pedido dos noivos, a cerimônia pode ser feita por videoconferência, num sistema em que dê pra verificar que os dois casam por vontade livre.",
          tipoPrazo: "sem_prazo",
          fonte: L6015("art. 67, § 8º"),
        },
        {
          titulo: "A cerimônia é gratuita",
          texto: "A celebração do casamento civil é gratuita. Quem se declara pobre, sob as penas da lei, também não paga a habilitação, o registro e a primeira certidão. Os outros valores de cartório são fixados por cada estado.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.512, e Lei 10.169/2000, art. 1º"),
        },
        {
          titulo: "Casar por procuração",
          texto: "Um dos noivos pode ser representado por procurador, com procuração pública e poderes especiais. Ela vale por no máximo 90 dias e só pode ser revogada também por instrumento público.",
          prazo: "até 90 dias",
          tipoPrazo: "legal",
          fonte: CC("art. 1.542"),
        },
      ],
    },
    {
      id: "bens",
      curto: "Regime de bens",
      titulo: "Regime de bens e pacto antenupcial",
      intro: "O regime de bens é escolhido na habilitação e vale desde o dia do casamento.",
      passos: [
        {
          titulo: "Sem escolha, é comunhão parcial",
          texto: "Se os noivos não fizerem pacto, vale a comunhão parcial: em regra, os bens que chegam durante o casamento são dos dois, com as exceções da lei. O cartório tem o dever de explicar os regimes na habilitação.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.528, 1.640 e 1.658"),
        },
        {
          titulo: "Outro regime: pacto antenupcial em escritura",
          texto: "Pra qualquer outro regime, os noivos fazem um pacto antenupcial por escritura pública, num tabelionato de notas. Sem escritura, o pacto é nulo, e sem casamento depois ele não tem efeito. Pra valer perante terceiros, o pacto é registrado no Registro de Imóveis do domicílio do casal. Depois do casamento, mudar o regime depende de autorização do juiz, a pedido dos dois.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Tabelionato de notas" },
          fonte: CC("arts. 1.639, 1.640, 1.653 e 1.657"),
        },
        {
          titulo: "Quando a separação de bens é obrigatória",
          texto: "A lei impõe a separação de bens a quem casa sem respeitar uma causa suspensiva, a quem tem mais de 70 anos e a quem precisou de autorização do juiz pra casar.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.641"),
        },
        {
          titulo: "Mais de 70 anos: dá pra afastar a separação",
          texto: "Em 2024, o STF decidiu que a separação obrigatória de quem tem mais de 70 anos pode ser afastada, se o casal declarar isso em escritura pública. Pra quem já é casado, a mudança depende de autorização do juiz e vale só daí pra frente.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Tabelionato de notas" },
          fonte: STF1236,
        },
      ],
    },
    {
      id: "religioso",
      curto: "Religioso",
      titulo: "Casamento religioso com efeito civil",
      intro: "O casamento religioso vale como civil quando é registrado no cartório, com os mesmos requisitos. Registrado, ele produz efeito desde a data da cerimônia.",
      passos: [
        {
          titulo: "Com habilitação antes da cerimônia",
          texto: "Os noivos fazem a habilitação no cartório e pedem a certidão pra casar no religioso. O termo da cerimônia é assinado pelo celebrante, pelos noivos e por duas testemunhas. O registro é pedido em até 90 dias da cerimônia, pelo celebrante ou por qualquer interessado. Depois disso, é preciso nova habilitação.",
          prazo: "até 90 dias",
          tipoPrazo: "legal",
          onde: CARTORIO,
          fonte: CC("arts. 1.515 e 1.516, § 1º, e Lei 6.015/1973, arts. 71 a 73"),
        },
        {
          titulo: "Sem habilitação antes: registrar depois",
          texto: "O religioso feito sem a habilitação pode ganhar efeito civil a qualquer tempo, se o casal pedir o registro. Antes, o cartório faz a habilitação, com os mesmos documentos do casamento civil.",
          tipoPrazo: "sem_prazo",
          onde: CARTORIO,
          fonte: CC("art. 1.516, § 2º, e Lei 6.015/1973, art. 74"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que a lei pede na habilitação",
    itens: [
      "Certidão de nascimento de cada noivo, ou documento equivalente",
      "Se já foi casado: certidão de óbito do cônjuge, da sentença que anulou o casamento ou do registro do divórcio",
      "Autorização dos pais ou responsáveis, se algum noivo tem 16 ou 17 anos",
      "Declaração de duas testemunhas maiores de idade, parentes ou não",
      "Declaração do estado civil, do domicílio e da residência dos noivos e dos pais",
      "Pacto antenupcial em escritura pública, se o regime não for a comunhão parcial",
      "Procuração pública com poderes especiais, se alguém for casar por procurador",
      "Pro religioso: a certidão de habilitação, que fica com o celebrante",
    ],
  },
  cuidados: [
    { titulo: "O certificado perde a eficácia em 90 dias", texto: "A habilitação vale 90 dias a partir do dia em que saiu o certificado. Depois disso, ela perde a eficácia." },
    { titulo: "Proclamas: 15 dias no Código, até 5 na lei de 2022", texto: "O Código Civil ainda fala em edital por 15 dias. A Lei de Registros Públicos, desde 2022, fala em publicação pela internet e certificado em até 5 dias. Como cada cartório aplica os dois a gente não conferiu: pergunte no seu." },
    { titulo: "Religioso: 90 ou 30 dias pra registrar", texto: "O Código Civil, de 2002, dá 90 dias da cerimônia pra pedir o registro. A Lei de Registros Públicos, de 1973, ainda fala em 30. Os dois textos estão em vigor no site do Planalto. Confirme com o cartório que deu a certidão." },
    { titulo: "Divorciado antes da partilha", texto: "Quem casa antes da partilha do casamento anterior cai na separação obrigatória de bens, a não ser que o juiz afaste a causa suspensiva, com prova de que o ex-cônjuge não sai prejudicado." },
    { titulo: "Pacto só por escritura", texto: "Pacto antenupcial feito em papel particular é nulo. E ele só vale contra terceiros depois de registrado no Registro de Imóveis." },
  ],
  faq: [
    { p: "Quais os documentos necessários para casamento civil?", r: "Pela lei: certidão de nascimento de cada um, declaração de duas testemunhas, declaração de estado civil e endereço dos noivos e dos pais, autorização dos pais pra quem tem 16 ou 17 anos e, pra quem já foi casado, a certidão de óbito do cônjuge ou do registro do divórcio. RG, CPF e comprovante de residência são pedidos de costume que a gente não conferiu em norma." },
    { p: "Quantas testemunhas precisa no casamento civil?", r: "Duas na habilitação e pelo menos duas na cerimônia, parentes ou não. São quatro na cerimônia em prédio particular e quando um dos noivos não sabe ou não pode escrever." },
    { p: "Como marcar casamento civil?", r: "Os noivos pedem a habilitação no registro civil do distrito onde um deles mora. Com o certificado, que sai em até 5 dias com os documentos em ordem, pedem o dia, a hora e o lugar em qualquer registro civil, dentro de 90 dias." },
    { p: "Casamento civil é de graça?", r: "A cerimônia é gratuita por lei. A habilitação, o registro e a primeira certidão são isentos pra quem se declara pobre. Fora disso, os valores são fixados por cada estado." },
    { p: "Quais os documentos para casamento religioso com efeito civil?", r: "Os mesmos da habilitação do casamento civil. Com a habilitação feita antes, o cartório dá uma certidão pro celebrante, e o termo da cerimônia é assinado por ele, pelos noivos e por duas testemunhas." },
    { p: "Dá pra casar no civil por videoconferência?", r: "Dá. Desde 2022, a lei permite a cerimônia por videoconferência, a pedido dos noivos, num sistema em que se veja que os dois casam por vontade livre." },
    { p: "Qual o regime de bens se a gente não escolher?", r: "Comunhão parcial. Pra outro regime, os noivos fazem pacto antenupcial por escritura pública antes do casamento." },
  ],
  ajuda: "Procure o cartório de registro civil pra dúvidas sobre documentos, datas e valores. Pra escolher o regime de bens, fazer pacto antenupcial, ou se houver impedimento, causa suspensiva ou oposição ao casamento, procure um advogado, ou a Defensoria Pública se não tiver como pagar. Se o cartório recusar a habilitação de um casal do mesmo sexo, a norma do CNJ manda comunicar o juiz corregedor. Este guia organiza os passos e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O Acervo ainda não tem este guia. No app, você guarda no celular, sem conta, as certidões, o pacto antenupcial e a certidão de casamento, e ele avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "RG, CPF e comprovante de residência: pedidos de costume dos cartórios, fora da lista do Código Civil.",
    "O valor da habilitação e das certidões em cada estado.",
    "Como cada cartório aplica o edital de 15 dias do Código Civil e o certificado em até 5 dias da lei de 2022.",
    "Como cada cartório aplica o prazo do registro do religioso: 90 dias no Código Civil, 30 na Lei de Registros Públicos.",
    "Se a habilitação inteira pode ser feita sem ir ao cartório: o Código fala em pedido pessoal, e a lei de 2022 permite documentos por meio eletrônico.",
    "Regras de cada estado pra casamento fora do cartório, horário e taxa de deslocamento.",
    "O acórdão do STF sobre maiores de 70 anos: lemos a tese na página do tribunal.",
  ],
  relacionados: ["uniao-estavel-como-fazer", "segunda-via-de-certidao", "divorcio-extrajudicial"],
};
