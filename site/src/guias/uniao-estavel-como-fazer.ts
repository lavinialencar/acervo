// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de união estável, então
// todo passo é inline. Os fatos vêm de docs/pesquisa/guia-uniao-estavel.md (normas lidas na fonte
// oficial em 29/11/2026: Código Civil, Lei 6.015/1973, CPC, Lei 8.935/1994, Lei 10.169/2000 no
// Planalto; Provimento CNJ 149/2023 no portal de atos do CNJ; tese do Tema 1.236 na página do STF).
// O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const CC = (art: string) => ({ nome: `Código Civil, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm", consultadoEm: D, status: "lido" as const });
const L6015 = (art: string) => ({ nome: `Lei 6.015/1973, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm", consultadoEm: D, status: "lido" as const });
const PROV = (art: string) => ({ nome: `Provimento CNJ 149/2023, ${art}`, url: "https://atos.cnj.jus.br/atos/detalhar/5243", consultadoEm: D, status: "lido" as const });
const CPC733 = { nome: "CPC (Lei 13.105/2015), art. 733", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm", consultadoEm: D, status: "lido" as const };
const L8935 = { nome: "Lei 8.935/1994, art. 8º", url: "https://www.planalto.gov.br/ccivil_03/leis/l8935.htm", consultadoEm: D, status: "lido" as const };
const STF1236 = { nome: "STF, tese do Tema 1.236 (página oficial de notícias, 01/02/2024)", url: "https://noticias.stf.jus.br/postsnoticias/separacao-de-bens-em-casamento-de-pessoas-acima-de-70-anos-nao-e-obrigatoria-decide-stf/", consultadoEm: D, status: "lido" as const };
const REGISTRO_CIVIL = { nome: "Cartório de Registro Civil de sua escolha" };

export const guia: GuiaSite = {
  slug: "uniao-estavel-como-fazer",
  ordem: 17,
  categoria: "familia",
  pergunta: "União estável: como fazer no cartório",
  tituloSeo: "União estável: como fazer no cartório e online",
  descricao: "Escritura no tabelionato ou termo no registro civil, registro no Livro E, comunhão parcial sem contrato e conversão em casamento. Com a norma.",
  resumo: "A união estável existe pelos fatos, sem papel. Formalizar e registrar é opcional, mas é o registro que dá efeito perante terceiros. Aqui estão os dois caminhos no cartório, o regime de bens, a conversão em casamento e o fim da união.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "aliancas",
  pressa: [
    { ancora: "formalizar", titulo: "Escritura ou termo", sub: "tabelionato ou registro civil" },
    { ancora: "bens", titulo: "Regime de bens", sub: "comunhão parcial sem contrato" },
    { ancora: "casamento", titulo: "Virar casamento", sub: "a conversão no registro civil" },
    { ancora: "documentos", titulo: "Lista de documentos", sub: "pra marcar e imprimir" },
  ],
  secoes: [
    {
      id: "o-que-e",
      curto: "O que é",
      titulo: "O que a lei chama de união estável",
      intro: "Não é preciso cartório pra união estável existir. O que conta são os fatos que o Código Civil descreve.",
      passos: [
        {
          titulo: "Convivência pública, contínua e duradoura",
          texto: "O Código Civil reconhece como família a união em que a convivência do casal é pública, contínua e duradoura, com o objetivo de constituir família. O artigo não fixa tempo mínimo de convivência.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.723"),
        },
        {
          titulo: "Quem não pode ter união estável",
          texto: "Valem os mesmos impedimentos do casamento, como parentesco próximo e pessoa casada. A exceção é a pessoa casada que já está separada de fato ou separada judicialmente: essa pode ter união estável. Quando há impedimento, a lei chama a relação de concubinato.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.723, § 1º, e 1.727"),
        },
        {
          titulo: "Vale pra casais do mesmo sexo",
          texto: "A norma do CNJ que regula o registro diz que ele vale pra união entre homem e mulher ou entre duas pessoas do mesmo sexo.",
          tipoPrazo: "sem_prazo",
          fonte: PROV("art. 537"),
        },
      ],
    },
    {
      id: "formalizar",
      curto: "Formalizar",
      titulo: "Como pôr no papel e registrar",
      intro: "Há dois caminhos no cartório, e os dois podem ir pro registro civil. Registrar é opcional.",
      passos: [
        {
          titulo: "Escritura pública no tabelionato de notas",
          texto: "O casal declara a união numa escritura pública. A escolha do tabelionato é livre, qualquer que seja o endereço do casal ou o lugar dos bens.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Tabelionato de notas de sua escolha" },
          fonte: L8935,
        },
        {
          titulo: "Termo declaratório no registro civil",
          texto: "Os dois declaram a união por escrito num cartório de registro civil à escolha do casal. O termo pode trazer o regime de bens escolhido e fica arquivado no cartório, que entrega uma certidão. Só pode haver um termo por casal: o cartório consulta a central nacional antes de fazer.",
          tipoPrazo: "sem_prazo",
          onde: REGISTRO_CIVIL,
          fonte: PROV("art. 538"),
        },
        {
          titulo: "Registrar no Livro E",
          texto: "A escritura ou o termo podem ser registrados no Livro E do registro civil da última residência do casal. O registro é opcional, e é ele que dá efeito à união perante terceiros. No caso do termo, o registro depende de pedido dos dois. Nele entram, entre outros dados, o estado civil, o CPF e a residência de cada um, o regime de bens e o nome que passam a usar.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Cartório de Registro Civil da última residência do casal" },
          fonte: PROV("arts. 537 a 539, e Lei 6.015/1973, art. 94-A"),
        },
        {
          titulo: "Pela internet, no e-Notariado",
          texto: "A norma do CNJ manda todo tabelionato oferecer atos pela internet, no e-Notariado, com videoconferência e assinatura digital, e permite outros atos por esse sistema além dos que ela cita. A escritura de união estável não aparece pelo nome. Se o termo do registro civil pode ser feito a distância, a norma não diz.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "e-Notariado", url: "https://www.e-notariado.org.br" },
          fonte: PROV("arts. 284, 286 e 309"),
        },
        {
          titulo: "Quanto custa",
          texto: "O valor é fixado por cada estado, então a gente não traz número. No termo do registro civil, enquanto o estado não tiver lei própria, a norma do CNJ fixa o valor em metade do cobrado pela habilitação de casamento.",
          tipoPrazo: "sem_prazo",
          fonte: PROV("art. 538, § 6º, e Lei 10.169/2000, art. 1º"),
        },
        {
          titulo: "Usar o sobrenome do companheiro",
          texto: "Com a união registrada no registro civil, cada um pode incluir o sobrenome do outro a qualquer momento. Se a união acabar, a volta ao nome de solteiro é feita pela averbação do fim da união no registro.",
          tipoPrazo: "sem_prazo",
          onde: REGISTRO_CIVIL,
          fonte: L6015("art. 57, §§ 2º e 3º-A"),
        },
      ],
    },
    {
      id: "bens",
      curto: "Bens",
      titulo: "Regime de bens",
      intro: "Quando o casal não escolhe, a lei escolhe.",
      passos: [
        {
          titulo: "Sem contrato escrito, vale a comunhão parcial",
          texto: "Se o casal não fizer contrato escrito dizendo outra coisa, aplica-se aos bens, no que couber, a comunhão parcial. Nesse regime, em regra, os bens que chegam durante a união são dos dois, com as exceções da lei.",
          tipoPrazo: "sem_prazo",
          fonte: CC("arts. 1.725 e 1.658"),
        },
        {
          titulo: "Mudar o regime depois, no registro civil",
          texto: "Com a união registrada, os dois podem pedir a mudança direto no registro civil, pessoalmente ou por procuração pública. O novo regime vale da averbação em diante e não volta pros bens de antes; só a comunhão universal alcança os bens que já existem. Se houver partilha de bens ou certidão positiva, é preciso advogado ou defensor público.",
          tipoPrazo: "sem_prazo",
          onde: REGISTRO_CIVIL,
          documentos: [
            "Certidões do distribuidor cível e de execução fiscal dos últimos 5 anos",
            "Certidões de protesto e da Justiça do Trabalho dos últimos 5 anos",
            "Certidão de interdições dos últimos 5 anos",
            "Proposta de partilha, ou declaração de que não há bens ou de que não querem partilhar agora",
          ],
          fonte: PROV("arts. 547 e 548"),
        },
        {
          titulo: "Mais de 70 anos",
          texto: "O Código Civil impõe a separação de bens no casamento de quem tem mais de 70 anos. Em 2024, o STF decidiu que, no casamento e na união estável, essa separação pode ser afastada se o casal declarar isso em escritura pública. Quem já vivia em união estável pode mudar o regime por escritura, com efeito só daí pra frente.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Tabelionato de notas" },
          fonte: STF1236,
        },
      ],
    },
    {
      id: "casamento",
      curto: "Casamento",
      titulo: "Converter em casamento",
      intro: "O Código Civil fala em pedido ao juiz. Desde 2022, a Lei de Registros Públicos permite pedir direto no registro civil.",
      passos: [
        {
          titulo: "Pedir no registro civil da residência",
          texto: "O casal faz o pedido no cartório de registro civil onde mora. O processo segue o da habilitação pro casamento, mas não tem cerimônia nem autorização do juiz. A data de início da união só entra no registro se tiver passado pela certificação eletrônica do cartório.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Cartório de Registro Civil da residência do casal" },
          fonte: L6015("art. 70-A"),
        },
        {
          titulo: "Por procuração: só pública e de até 30 dias",
          texto: "Se um dos dois for representado no pedido, a procuração tem que ser pública e ter prazo de no máximo 30 dias.",
          prazo: "até 30 dias",
          tipoPrazo: "legal",
          fonte: L6015("art. 70-A, § 2º"),
        },
        {
          titulo: "O regime de bens na conversão",
          texto: "Fica o regime que o casal tinha na união, a não ser que faça pacto antenupcial. Pra trocar de regime, o pacto é exigido. Pra comunhão parcial, basta uma declaração expressa dos dois.",
          tipoPrazo: "sem_prazo",
          fonte: PROV("art. 550"),
        },
      ],
    },
    {
      id: "fim",
      curto: "Fim da união",
      titulo: "Quando a união acaba",
      passos: [
        {
          titulo: "Escritura de dissolução, com advogado",
          texto: "Com acordo entre os dois, o fim da união pode ser feito por escritura pública no tabelionato, sem passar pelo juiz. O tabelião só faz a escritura com advogado ou defensor público acompanhando.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Tabelionato de notas de sua escolha" },
          fonte: CPC733,
        },
        {
          titulo: "Ou termo de dissolução no registro civil",
          texto: "O fim da união também pode ser declarado num termo no registro civil, com advogado ou defensor público. Não é preciso ter registrado a união antes pra registrar o fim.",
          tipoPrazo: "sem_prazo",
          onde: REGISTRO_CIVIL,
          fonte: PROV("arts. 537, § 3º, IV, e 544"),
        },
        {
          titulo: "Com filho menor ou gravidez",
          texto: "O Código de Processo Civil só fala do cartório quando não há gravidez nem filho incapaz. Desde agosto de 2025, a norma do CNJ permite o cartório nesses casos, desde que guarda, visitas e pensão alimentícia dos filhos já tenham sido resolvidas na Justiça.",
          tipoPrazo: "sem_prazo",
          fonte: PROV("art. 537, § 6º (redação do Provimento 202/2025)"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que o registro vai pedir",
    itens: [
      "Documento de identidade e CPF de cada um",
      "Certidão de nascimento de cada um",
      "Se já foi casado ou teve união registrada: a certidão com o fim registrado",
      "Certidão de óbito do cônjuge ou companheiro anterior, se for o caso",
      "Nome dos pais, profissão e endereço de cada um",
      "Certidões atualizadas (até 90 dias), quando o cartório pedir",
      "O regime de bens escolhido, se não for a comunhão parcial",
      "Advogado ou defensor público, se for o fim da união",
    ],
  },
  cuidados: [
    { titulo: "Registro de união estável não é casamento", texto: "Toda certidão do registro no Livro E traz o aviso de que ele não tem os efeitos da conversão em casamento. Pra virar casamento, é o pedido de conversão." },
    { titulo: "Casado e separado só de fato não registra", texto: "A lei admite a união estável de quem está separado de fato, mas o Livro E não aceita pessoa casada, ainda que separada de fato. Só com separação judicial ou em cartório, ou com sentença que declare a união." },
    { titulo: "Contrato particular não entra no registro", texto: "A norma do CNJ lista o que pode ir ao Livro E: sentença, escritura pública e termo do registro civil. Contrato particular feito no Brasil não está nessa lista." },
    { titulo: "A data de início precisa de prova", texto: "Sem sentença, sem certificação eletrônica e sem que a data seja a do próprio documento, o campo de início da união sai como 'não informado' no registro." },
  ],
  faq: [
    { p: "União estável: como fazer?", r: "Há dois caminhos no cartório: escritura pública em qualquer tabelionato de notas, ou termo declaratório num registro civil à escolha do casal. Os dois podem ser registrados no Livro E. Registrar é opcional." },
    { p: "União estável é feita em qual cartório?", r: "A escritura, no tabelionato de notas, de livre escolha. O termo, no registro civil que o casal escolher. O registro no Livro E é feito no registro civil da última residência do casal." },
    { p: "Dá pra fazer união estável online?", r: "A norma do CNJ manda todo tabelionato oferecer atos pela internet, no e-Notariado, e permite outros atos por esse sistema. Ela não cita a escritura de união estável pelo nome: pergunte ao tabelionato. Sobre o termo do registro civil a distância, a norma não diz." },
    { p: "Quanto custa fazer união estável?", r: "Depende do estado, que fixa as taxas dos cartórios. No termo do registro civil, sem lei estadual própria, o valor é metade do cobrado pela habilitação de casamento." },
    { p: "Qual a diferença entre união estável e casamento?", r: "As duas são família pra lei, e sem contrato as duas seguem a comunhão parcial. O registro da união no Livro E não tem os efeitos do casamento, e a certidão traz esse aviso. Pra mudar isso, o casal pode pedir a conversão no registro civil." },
    { p: "União estável é estado civil?", r: "As normas que lemos não dizem isso. No registro da união, a lei manda anotar o estado civil de cada um como um dado à parte. No tabelionato, a norma do CNJ pede o estado civil e a existência de união estável como dois itens separados." },
    { p: "Quanto tempo juntos pra ser união estável?", r: "O Código Civil não fixa tempo mínimo. Ele fala em convivência pública, contínua e duradoura, com o objetivo de constituir família." },
  ],
  ajuda: "Procure um advogado, ou a Defensoria Pública se não tiver como pagar, quando houver bens a dividir, filho menor, desacordo entre os dois ou dúvida sobre a data de início da união. No fim da união em cartório, advogado ou defensor é obrigatório. O tabelionato e o registro civil respondem sobre documentos e valores. Este guia organiza os passos e aponta a norma. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O Acervo ainda não tem este guia. No app, você guarda no celular, sem conta, a escritura ou o termo, a certidão do registro e os documentos de cada um, e ele avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se precisa morar junto e se a Justiça exige algum tempo mínimo: o Código não fixa, e não lemos decisões sobre isso.",
    "Se o termo declaratório no registro civil pode ser feito a distância.",
    "Qual tabelionato pode fazer a escritura de união estável pelo e-Notariado.",
    "O valor da escritura e do termo em cada estado.",
    "A lista de documentos que cada cartório pede na prática, além dos dados que a lei manda registrar.",
    "Herança, pensão por morte e plano de saúde do companheiro: não pesquisamos.",
    "O acórdão do STF sobre maiores de 70 anos: lemos a tese na página do tribunal.",
  ],
  relacionados: ["casamento-civil-documentos", "divorcio-extrajudicial"],
};
