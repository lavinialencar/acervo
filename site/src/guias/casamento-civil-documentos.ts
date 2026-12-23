// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/casamentoCivil.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-casamento-civil.md (normas lidas na fonte
// oficial em 29/11/2026: Constituição, Código Civil, Lei 6.015/1973, Lei 10.169/2000 no Planalto;
// Resolução CNJ 175/2013 no portal de atos do CNJ; tese do Tema 1.236 na página do STF).
// Duas diferenças entre o Código Civil e a Lei 6.015 (proclamas de 15 dias x certificado em até
// 5 dias; registro do religioso em 90 x 30 dias) aparecem como cuidado, sem escolher uma.
// Taxa de cartório muda por estado: nenhum valor em reais.
import type { GuiaSite } from "../data/tipos";
import { guiaCasamentoCivil as app } from "../../../app/src/data/guias/casamentoCivil";

const CARTORIO = { nome: "Cartório de Registro Civil" };

export const guia: GuiaSite = {
  slug: "casamento-civil-documentos",
  ordem: 18,
  categoria: "familia",
  app,
  pergunta: "Casamento civil: documentos necessários e como marcar",
  tituloSeo: "Casamento civil: documentos, testemunhas e prazos",
  descricao: "Documentos da habilitação, 2 testemunhas e certificado que vale 90 dias. Ponha a data em que ele saiu e veja até quando dá pra casar, e o regime de bens.",
  resumo: "Antes de casar no civil, os noivos passam pela habilitação no cartório. Aqui estão os documentos que a lei pede, as testemunhas, os prazos do certificado, o regime de bens e o caminho do casamento religioso com efeito civil.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "aliancas",
  tema: "casamento",
  linha: {
    titulo: "A linha do tempo, contada do dia em que saiu o certificado de habilitação",
    resumo: "A partir do certificado de habilitação",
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
      nome: "Quem pode casar",
      resumo: "Aos 16 e 17 anos, com autorização dos pais",
      titulo: "Quem pode casar",
      passos: [
        { de: "A partir de 16 anos, com autorização dos pais" },
        { de: "Impedimentos e causas suspensivas" },
        { de: "Casais do mesmo sexo" },
      ],
    },
    {
      id: "habilitacao",
      curto: "Habilitação",
      nome: "Marcar o casamento",
      resumo: "A habilitação e os prazos",
      titulo: "A habilitação no cartório",
      intro: "É o pedido pra casar. O cartório confere os documentos, publica o pedido e, se não houver impedimento, dá o certificado de habilitação.",
      passos: [
        { de: "Onde pedir", onde: { nome: "Cartório de Registro Civil do distrito de residência de um dos noivos" } },
        { de: "Os documentos que a lei pede" },
        { de: "Publicação e certificado em até 5 dias", onde: CARTORIO, prazo: "até 5 dias" },
        { de: "O certificado vale 90 dias", prazo: "90 dias" },
      ],
    },
    {
      id: "testemunhas",
      curto: "Testemunhas",
      resumo: "Quantas e em que momento",
      titulo: "Testemunhas",
      passos: [
        { de: "Duas testemunhas na habilitação" },
        { de: "Duas ou quatro na cerimônia" },
      ],
    },
    {
      id: "celebracao",
      curto: "Cerimônia",
      nome: "A cerimônia",
      resumo: "Dia, lugar, vídeo e procuração",
      titulo: "A cerimônia",
      passos: [
        { de: "Marcar dia, hora e lugar", onde: { nome: "Cartório de Registro Civil de sua escolha" } },
        { de: "Por videoconferência" },
        { de: "A cerimônia é gratuita" },
        { de: "Casar por procuração", prazo: "até 90 dias" },
      ],
    },
    {
      id: "bens",
      curto: "Regime de bens",
      resumo: "Sem escolha, vale a comunhão parcial",
      titulo: "Regime de bens e pacto antenupcial",
      intro: "O regime de bens é escolhido na habilitação e vale desde o dia do casamento.",
      passos: [
        { de: "Sem escolha, é comunhão parcial" },
        { de: "Outro regime: pacto antenupcial em escritura", onde: { nome: "Tabelionato de notas" } },
        { de: "Quando a separação de bens é obrigatória" },
        { de: "Mais de 70 anos: dá pra afastar a separação", onde: { nome: "Tabelionato de notas" } },
      ],
    },
    {
      id: "religioso",
      curto: "Religioso",
      nome: "Religioso com efeito civil",
      resumo: "O registro em 90 dias",
      titulo: "Casamento religioso com efeito civil",
      intro: "O casamento religioso vale como civil quando é registrado no cartório, com os mesmos requisitos. Registrado, ele produz efeito desde a data da cerimônia.",
      passos: [
        { de: "Com habilitação antes da cerimônia", onde: CARTORIO, prazo: "até 90 dias" },
        { de: "Sem habilitação antes: registrar depois", onde: CARTORIO },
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
    { p: "Quais os documentos necessários para casamento civil?", r: "Pela lei: certidão de nascimento de cada um, declaração de duas testemunhas, declaração de estado civil e endereço dos noivos e dos pais, autorização dos pais pra quem tem 16 ou 17 anos e, pra quem já foi casado, a certidão de óbito do cônjuge ou do registro do [divórcio](/guias/divorcio-extrajudicial). RG, CPF e comprovante de residência são pedidos de costume que a gente não conferiu em norma." },
    { p: "Quantas testemunhas precisa no casamento civil?", r: "Duas na habilitação e pelo menos duas na cerimônia, parentes ou não. São quatro na cerimônia em prédio particular e quando um dos noivos não sabe ou não pode escrever." },
    { p: "Como marcar casamento civil?", r: "Os noivos pedem a habilitação no registro civil do distrito onde um deles mora. Com o certificado, que sai em até 5 dias com os documentos em ordem, pedem o dia, a hora e o lugar em qualquer registro civil, dentro de 90 dias." },
    { p: "Casamento civil é de graça?", r: "A cerimônia é gratuita por lei. A habilitação, o registro e a primeira certidão são isentos pra quem se declara pobre. Fora disso, os valores são fixados por cada estado." },
    { p: "Quais os documentos para casamento religioso com efeito civil?", r: "Os mesmos da habilitação do casamento civil. Com a habilitação feita antes, o cartório dá uma certidão pro celebrante, e o termo da cerimônia é assinado por ele, pelos noivos e por duas testemunhas." },
    { p: "Dá pra casar no civil por videoconferência?", r: "Dá. Desde 2022, a lei permite a cerimônia por videoconferência, a pedido dos noivos, num sistema em que se veja que os dois casam por vontade livre." },
    { p: "Qual o regime de bens se a gente não escolher?", r: "Comunhão parcial. Pra outro regime, os noivos fazem pacto antenupcial por escritura pública antes do casamento." },
    { p: "Casamento civil dá quantos dias de folga no trabalho?", r: "Pela CLT, o empregado pode faltar até 3 dias seguidos, sem desconto no salário, por causa do casamento. O servidor público federal tem 8 dias seguidos." },
    { p: "O que o juiz pergunta no casamento civil?", r: "Pela lei, quem preside o ato ouve dos noivos que eles querem casar por livre e espontânea vontade e então declara o casamento, com uma fórmula escrita no Código Civil. Se um dos noivos recusar essa afirmação, disser que a vontade não é livre ou se mostrar arrependido, a cerimônia é suspensa na hora, e ele não pode voltar atrás no mesmo dia." },
    { p: "É obrigatório ter aliança pra casar no civil?", r: "O Código Civil não fala em aliança. Pra celebrar o casamento, ele pede a presença dos noivos, em pessoa ou por procurador especial, das testemunhas e do oficial do registro, e a afirmação de que casam por livre e espontânea vontade." },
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
