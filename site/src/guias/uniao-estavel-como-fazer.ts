// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/uniaoEstavel.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-uniao-estavel.md (normas lidas na fonte
// oficial em 29/11/2026: Código Civil, Lei 6.015/1973, CPC, Lei 8.935/1994, Lei 10.169/2000 no
// Planalto; Provimento CNJ 149/2023 no portal de atos do CNJ; tese do Tema 1.236 na página do STF).
// O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaUniaoEstavel as app } from "../../../app/src/data/guias/uniaoEstavel";

const REGISTRO_CIVIL = { nome: "Cartório de Registro Civil de sua escolha" };

export const guia: GuiaSite = {
  slug: "uniao-estavel-como-fazer",
  ordem: 17,
  categoria: "familia",
  app,
  pergunta: "União estável: como fazer no cartório",
  tituloSeo: "União estável: como fazer no cartório e online",
  descricao: "Por escritura no tabelionato ou termo no registro civil, e o registro vale perante terceiros. O regime de bens, a conversão em casamento e o fim da união.",
  resumo: "A união estável existe pelos fatos, sem papel. Formalizar e registrar é opcional, mas é o registro que dá efeito perante terceiros. Aqui estão os dois caminhos no cartório, o regime de bens, a conversão em casamento e o fim da união.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "aliancas",
  tema: "casamento",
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
        { de: "Convivência pública, contínua e duradoura" },
        { de: "Quem não pode ter união estável" },
        { de: "Vale pra casais do mesmo sexo" },
      ],
    },
    {
      id: "formalizar",
      curto: "Formalizar",
      titulo: "Como pôr no papel e registrar",
      intro: "Há dois caminhos no cartório, e os dois podem ir pro registro civil. Registrar é opcional.",
      passos: [
        { de: "Escritura pública no tabelionato de notas", onde: { nome: "Tabelionato de notas de sua escolha" } },
        { de: "Termo declaratório no registro civil", onde: REGISTRO_CIVIL },
        { de: "Registrar no Livro E", onde: { nome: "Cartório de Registro Civil da última residência do casal" } },
        { de: "Pela internet, no e-Notariado", onde: { nome: "e-Notariado", url: "https://www.notariado.org.br/e-notariado/" } },
        { de: "Quanto custa" },
        { de: "Usar o sobrenome do companheiro", onde: REGISTRO_CIVIL },
      ],
    },
    {
      id: "bens",
      curto: "Bens",
      titulo: "Regime de bens",
      intro: "Quando o casal não escolhe, a lei escolhe.",
      passos: [
        { de: "Sem contrato escrito, vale a comunhão parcial" },
        { de: "Mudar o regime depois, no registro civil", onde: REGISTRO_CIVIL },
        { de: "Mais de 70 anos", onde: { nome: "Tabelionato de notas" } },
      ],
    },
    {
      id: "casamento",
      curto: "Casamento",
      titulo: "Converter em casamento",
      intro: "O Código Civil fala em pedido ao juiz. Desde 2022, a Lei de Registros Públicos permite pedir direto no registro civil.",
      passos: [
        { de: "Pedir no registro civil da residência", onde: { nome: "Cartório de Registro Civil da residência do casal" } },
        { de: "Por procuração: só pública e de até 30 dias", prazo: "até 30 dias" },
        { de: "O regime de bens na conversão" },
      ],
    },
    {
      id: "fim",
      curto: "Fim da união",
      titulo: "Quando a união acaba",
      passos: [
        { de: "Escritura de dissolução, com advogado", onde: { nome: "Tabelionato de notas de sua escolha" } },
        { de: "Ou termo de dissolução no registro civil", onde: REGISTRO_CIVIL },
        { de: "Com filho menor ou gravidez" },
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
    { p: "Pode fazer união estável com separação total de bens?", r: "Pode. O Código Civil só aplica a comunhão parcial à união estável quando não há contrato escrito entre os companheiros. A norma do CNJ permite pôr a escolha do regime de bens no termo feito no registro civil, como nos outros títulos." },
    { p: "União estável dá direito a folga no trabalho?", r: "A CLT dá até 3 dias seguidos de folga, sem desconto no salário, \"em virtude de casamento\", e a lei dos servidores federais dá 8 dias seguidos \"em razão de casamento\". Nenhum dos dois artigos cita a união estável. Decisões da Justiça sobre isso a gente não leu." },
    { p: "Dá pra fazer união estável com data retroativa?", r: "O registro só mostra a data de início se ela vier de decisão judicial, da certificação eletrônica do cartório, ou de escritura ou termo feitos no próprio dia em que a união começou, com declaração do casal. Na certificação eletrônica, no registro civil, o casal prova a data por qualquer meio admitido, e o cartório entrevista os dois e as testemunhas, se houver. Fora disso, o campo da data sai como \"não informado\"." },
    { p: "Precisa de testemunha pra fazer união estável?", r: "Na norma do CNJ, o termo do registro civil é a declaração por escrito dos dois companheiros, e testemunha só aparece na certificação eletrônica das datas. Na escritura, o Código Civil exige duas testemunhas só quando alguém não é conhecido do tabelião nem consegue se identificar por documento." },
    { p: "Como comprovar união estável pra receber pensão por morte?", r: "Pro INSS, a lei pede início de prova material da união, da época dos fatos e produzida no máximo 24 meses antes do óbito. Só testemunha não basta, salvo motivo de força maior ou caso fortuito, na forma do regulamento." },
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
