// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/carteiraTrabalhoDigital.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de
// docs/pesquisa/guia-carteira-trabalho-digital.md (lidos na fonte oficial em 29/11/2026: serviço "Obter a
// Carteira de Trabalho" no gov.br; perguntas frequentes da Carteira de Trabalho Digital e página de
// Aprendizagem Profissional do Ministério do Trabalho; NR-7 no PDF oficial do MTE; CLT, Constituição e
// Lei 7.998/1990 no Planalto, com os arts. 428 a 433 da CLT lidos nas leis que deram a redação atual).
// Nenhum salário é calculado aqui, de propósito. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";
import { guiaCarteiraTrabalhoDigital as app } from "../../../app/src/data/guias/carteiraTrabalhoDigital";

const OBTER = { nome: "gov.br, Obter a Carteira de Trabalho, ou app Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho" };
const ATEND_GOVBR = { nome: "Formulário de atendimento do gov.br", url: "https://atendimento.servicos.gov.br/" };

export const guia: GuiaSite = {
  slug: "carteira-de-trabalho-digital-primeiro-emprego",
  ordem: 31,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Carteira de trabalho digital: como fazer, entrar e usar no primeiro emprego",
  tituloSeo: "Carteira de trabalho digital: como fazer e entrar",
  descricao: "Já existe pra quem tem CPF: basta entrar com a conta gov.br. No 1º emprego, a empresa tem 5 dias úteis pra registrar, e o contrato aparece em 48 horas.",
  resumo: "A carteira de trabalho agora é digital e já existe pra quem tem CPF: é só entrar com a conta gov.br. No primeiro emprego, basta informar o CPF, e a empresa tem prazo pra registrar o contrato.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "pasta",
  tema: "emprego",
  linha: {
    titulo: "A linha do tempo, a partir do primeiro dia de trabalho",
    resumo: "Do exame ao registro na carteira",
    rotuloData: "Qual é o seu primeiro dia de trabalho?",
    nota: "Os prazos aparecem sem data calculada: um conta em dias úteis e o último conta do dia em que a empresa fez o registro. Nada sai do seu aparelho.",
    marcos: [
      { quando: "antes de começar", titulo: "Fazer o exame admissional", tipoPrazo: "regulamento", ancora: "admissao" },
      { quando: "antes de começar", titulo: "Empresa envia a admissão ao eSocial", tipoPrazo: "regulamento", ancora: "admissao" },
      { quando: "5 dias úteis", titulo: "Prazo da lei pra empresa registrar", tipoPrazo: "legal", ancora: "admissao" },
      { quando: "48 horas", titulo: "O contrato aparece na sua carteira, contadas do registro", tipoPrazo: "legal", ancora: "admissao" },
    ],
  },
  secoes: [
    {
      id: "fazer",
      curto: "Como fazer",
      nome: "Como fazer e entrar",
      resumo: "App ou site, com a conta gov.br",
      titulo: "Como fazer e como entrar",
      intro: "A carteira de trabalho é obrigatória pra qualquer emprego e hoje é emitida de preferência em meio eletrônico. Não é preciso ir a lugar nenhum pra tirar.",
      passos: [
        { de: "Ela já existe pra quem tem CPF" },
        { de: "Entrar pelo app ou pelo site, com a conta gov.br", onde: OBTER },
        { de: "Dois níveis de acesso" },
        { de: "Nunca trabalhou registrado? Aparecem só seus dados" },
      ],
    },
    {
      id: "nao-entra",
      curto: "Não entra",
      nome: "Não consigo entrar",
      resumo: "Senha, código e e-mail",
      titulo: "Quando a carteira digital não entra",
      intro: "Quase sempre o problema está na conta gov.br, não na carteira. O Ministério do Trabalho responde cada caso assim:",
      passos: [
        { de: "Não consegue criar a senha" },
        { de: "E-mail ou telefone que você não reconhece", onde: ATEND_GOVBR },
        { de: "O código de verificação não chega" },
        { de: "Nome ou data de nascimento errados" },
        { de: "Dado errado no contrato" },
      ],
    },
    {
      id: "identidade",
      curto: "É identidade?",
      nome: "Serve de identidade?",
      resumo: "Não, mas comprova o emprego",
      titulo: "Serve como documento de identificação?",
      passos: [
        { de: "Não serve como identidade" },
        { de: "Vale pra comprovar o emprego" },
        { de: "A carteira de papel continua valendo" },
      ],
    },
    {
      id: "admissao",
      curto: "Admissão",
      nome: "Comecei a trabalhar",
      resumo: "Prazo do registro e exame",
      titulo: "No primeiro emprego: a admissão",
      passos: [
        { de: "Pra carteira, basta o CPF" },
        { de: "A empresa envia a admissão antes de você começar", prazo: "antes do primeiro dia" },
        { de: "A lei dá 5 dias úteis pra registrar", prazo: "5 dias úteis" },
        { de: "Você vê o registro em até 48 horas", prazo: "48 horas" },
        { de: "Exame admissional antes de começar, pago pela empresa", prazo: "antes de começar" },
        { de: "Empresa que se recusa a registrar" },
        { de: "Contrato de primeiro emprego: um tipo novo", prazo: "de 6 a 24 meses" },
      ],
    },
    {
      id: "aprendiz",
      curto: "Jovem aprendiz",
      resumo: "Idade, contrato e jornada",
      titulo: "Jovem aprendiz",
      intro: "Aprendiz é um contrato de trabalho especial, com curso de formação junto. A Constituição proíbe qualquer trabalho antes dos 16 anos, salvo como aprendiz, a partir dos 14.",
      passos: [
        { de: "De 14 a 24 anos, inscrito num curso" },
        { de: "Contrato escrito, por até 2 anos", prazo: "até 2 anos" },
        { de: "Carteira registrada e escola" },
        { de: "Salário mínimo hora e até 6 horas por dia", prazo: "até 6 horas por dia" },
        { de: "Empresas têm cota de aprendizes" },
        { de: "Onde ver os cursos", onde: { nome: "Ministério do Trabalho, Aprendizagem Profissional", url: "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/aprendizagem-profissional" } },
      ],
    },
    {
      id: "seguro",
      curto: "Seguro-desemprego",
      resumo: "No primeiro pedido, 12 meses nos últimos 18",
      titulo: "Primeiro emprego e seguro-desemprego",
      passos: [
        { de: "No primeiro pedido, 12 meses nos últimos 18" },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "CPF",
      "Conta gov.br, nível bronze, prata ou ouro",
      "App Carteira de Trabalho Digital no celular, ou acesso pelo site do gov.br",
      "Carteira de trabalho de papel, se você já teve uma",
      "ASO do exame admissional",
      "Aprendiz: comprovante de matrícula e frequência na escola, se não concluiu o ensino médio",
      "Aprendiz: inscrição no programa de aprendizagem",
    ],
  },
  cuidados: [
    { titulo: "Não é identidade", texto: "O Ministério do Trabalho diz que a carteira digital não é aceita como documento de identificação. Pra se identificar, ela não serve." },
    { titulo: "O registro aparece em 48 horas", texto: "Depois que a empresa registra, o contrato aparece na carteira em até 48 horas. Se algo não bater com o combinado, você pode pedir a correção à empresa." },
    { titulo: "O código vem pelo app gov.br", texto: "O código da verificação em duas etapas não chega por SMS. Ele aparece no app gov.br." },
    { titulo: "A carteira de papel continua valendo", texto: "A carteira de papel continua servindo pra comprovar os empregos de antes da carteira digital." },
  ],
  faq: [
    { p: "Carteira de trabalho digital: como fazer?", r: "Ela já existe pra quem tem CPF. Baixe o app Carteira de Trabalho Digital ou entre no serviço \"Obter a Carteira de Trabalho\" do gov.br, com o CPF e uma conta gov.br. É gratuito." },
    { p: "Carteira de trabalho digital: como entrar?", r: "Com a conta gov.br, nível bronze, prata ou ouro, pelo app ou pelo site. Pra ver salários e todo o histórico, responda cinco perguntas e acerte quatro, ou faça a validação facial no app gov.br." },
    { p: "Carteira de trabalho digital não entra. E agora?", r: "Dá pra validar a conta pelo app gov.br, por banco credenciado ou certificado digital. O código de verificação chega pelo app gov.br, não por SMS. E-mail ou telefone que não são seus se corrigem no formulário de atendimento do gov.br. Dúvidas: Central 158." },
    { p: "Carteira de trabalho digital serve como documento de identificação?", r: "Não. O Ministério do Trabalho diz que ela não é aceita pra identificação civil. Ela vale pra comprovar o vínculo de trabalho." },
    { p: "Quanto tempo a empresa tem pra assinar a carteira?", r: "A CLT dá 5 dias úteis. O Ministério do Trabalho diz que, no eSocial, a admissão é enviada antes do início do trabalho. Você vê o registro em até 48 horas." },
    { p: "Primeiro emprego: como ser jovem aprendiz?", r: "Ter de 14 a 24 anos (pessoa com deficiência não tem idade máxima) e estar inscrito num curso de aprendizagem. O contrato é escrito, dura até 2 anos e a jornada é de até 6 horas por dia." },
    { p: "Primeiro emprego tem direito a seguro-desemprego?", r: "Só se cumprir o tempo: no primeiro pedido, salário em pelo menos 12 dos 18 meses antes da dispensa sem justa causa. As outras regras estão no guia do [seguro-desemprego](/guias/seguro-desemprego-quem-tem-direito)." },
  ],
  ajuda: "Procure a Central 158 ou o formulário do Ministério do Trabalho se não conseguir usar a carteira, e o atendimento do gov.br se o problema for na conta. Se a empresa não registra o contrato, a CLT permite reclamar pessoalmente ou pelo sindicato. Procure a Defensoria Pública se não tem como pagar advogado, e um advogado ou o sindicato se o vínculo está sendo discutido. Este guia organiza as regras e aponta a fonte. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o contrato, o ASO e os outros documentos do emprego. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "A Portaria MTP 671/2021, norma da carteira digital e do eSocial citada pelo gov.br.",
    "O Manual de Orientação do eSocial, com os prazos exatos de envio da admissão.",
    "Uma lista oficial dos documentos que a empresa pode pedir na admissão: não achamos.",
    "A multa da empresa que não registra o empregado.",
    "As regras da Portaria MTE 3.872/2023 e do Decreto 9.579/2018 sobre os programas de aprendizagem.",
    "Se o aprendiz dispensado tem direito ao seguro-desemprego.",
    "Estágio, que tem lei própria.",
  ],
  relacionados: ["contrato-de-experiencia-prazo-e-direitos", "seguro-desemprego-quem-tem-direito", "certidao-de-antecedentes-criminais", "ferias-clt-regras-e-prazos", "rescisao-o-que-receber-e-prazo", "fgts-quando-posso-sacar", "diploma-digital-e-consulta-no-emec", "imposto-de-renda-quem-precisa-declarar"],
};
