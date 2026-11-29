// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, todo passo inline. Os fatos vêm de
// docs/pesquisa/guia-carteira-trabalho-digital.md (lidos na fonte oficial em 29/11/2026: serviço "Obter a
// Carteira de Trabalho" no gov.br; perguntas frequentes da Carteira de Trabalho Digital e página de
// Aprendizagem Profissional do Ministério do Trabalho; NR-7 no PDF oficial do MTE; CLT, Constituição e
// Lei 7.998/1990 no Planalto, com os arts. 428 a 433 da CLT lidos nas leis que deram a redação atual).
// Nenhum salário é calculado aqui, de propósito. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const URL_CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm";
const CLT = (art: string) => ({ nome: `CLT, ${art}`, url: URL_CLT, consultadoEm: D, status: "lido" as const });
const FAQ = (n: string) => ({ nome: `Ministério do Trabalho, perguntas frequentes da Carteira de Trabalho Digital, ${n}`, url: "https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/carteira-de-trabalho/perguntas-frequentes-carteira-de-trabalho-digital/", consultadoEm: D, status: "lido" as const });
const SERVICO = { nome: "gov.br, Obter a Carteira de Trabalho", url: "https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho", consultadoEm: D, status: "lido" as const };
const NR7 = (item: string) => ({ nome: `NR-7, ${item}`, url: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-07-atualizada-2022-1.pdf", consultadoEm: D, status: "lido" as const });
const APRENDIZ = (art: string, url: string) => ({ nome: `CLT, ${art}`, url, consultadoEm: D, status: "lido" as const });
const L11180 = "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11180.htm";
const L11788 = "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11788.htm";
const L10097 = "https://www.planalto.gov.br/ccivil_03/leis/l10097.htm";
const MTE_APRENDIZ = { nome: "Ministério do Trabalho, Aprendizagem Profissional", url: "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/aprendizagem-profissional", consultadoEm: D, status: "lido" as const };
const OBTER = { nome: "gov.br, Obter a Carteira de Trabalho, ou app Carteira de Trabalho Digital", url: "https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho" };
const ATEND_GOVBR = { nome: "Formulário de atendimento do gov.br", url: "https://atendimento.servicos.gov.br/" };

export const guia: GuiaSite = {
  slug: "carteira-de-trabalho-digital-primeiro-emprego",
  ordem: 31,
  categoria: "trabalho-e-renda",
  pergunta: "Carteira de trabalho digital: como fazer, entrar e usar no primeiro emprego",
  tituloSeo: "Carteira de trabalho digital: como fazer e entrar",
  descricao: "Como entrar na carteira digital com a conta gov.br, o prazo de 5 dias úteis pra empresa registrar, o exame admissional e as regras do jovem aprendiz.",
  resumo: "A carteira de trabalho agora é digital e já existe pra quem tem CPF: é só entrar com a conta gov.br. No primeiro emprego, basta informar o CPF, e a empresa tem prazo pra registrar o contrato.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "pasta",
  pressa: [
    { ancora: "fazer", titulo: "Como fazer e entrar", sub: "app ou site, com a conta gov.br" },
    { ancora: "nao-entra", titulo: "Não consigo entrar", sub: "senha, código e e-mail" },
    { ancora: "admissao", titulo: "Comecei a trabalhar", sub: "prazo do registro e exame" },
    { ancora: "aprendiz", titulo: "Jovem aprendiz", sub: "idade, contrato e jornada" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir do primeiro dia de trabalho",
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
      titulo: "Como fazer e como entrar",
      intro: "A carteira de trabalho é obrigatória pra qualquer emprego e hoje é emitida de preferência em meio eletrônico. Não é preciso ir a lugar nenhum pra tirar.",
      passos: [
        {
          titulo: "Ela já existe pra quem tem CPF",
          texto: "A Carteira de Trabalho Digital já está emitida pra todo brasileiro ou estrangeiro que tem CPF. Falta só habilitar, pelo app ou pelo site. O número dela é o próprio CPF.",
          tipoPrazo: "sem_prazo",
          fonte: { ...FAQ("nº 8 e 21"), nome: "Ministério do Trabalho, perguntas frequentes nº 8 e 21, e CLT, arts. 14 e 16" },
        },
        {
          titulo: "Entrar pelo app ou pelo site, com a conta gov.br",
          texto: "Você precisa do CPF e de uma conta gov.br, nível bronze, prata ou ouro. Baixe o app Carteira de Trabalho Digital (Android ou iOS) ou entre pelo site, no serviço \"Obter a Carteira de Trabalho\", clique em obter e depois em solicitar. O atendimento é imediato e gratuito.",
          tipoPrazo: "sem_prazo",
          onde: OBTER,
          documentos: ["CPF", "Conta gov.br (bronze, prata ou ouro)"],
          fonte: { ...SERVICO, nome: "gov.br, Obter a Carteira de Trabalho, e perguntas frequentes do Ministério do Trabalho, nº 24" },
        },
        {
          titulo: "Dois níveis de acesso",
          texto: "No primeiro acesso, aparecem seus dados pessoais e as três últimas ocorrências do último emprego. Pra ver salários e toda a vida de trabalho, você responde cinco perguntas e precisa acertar quatro, ou faz a validação facial no app gov.br. Banco credenciado e certificado digital também servem.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ("nº 27"),
        },
        {
          titulo: "Nunca trabalhou registrado? Aparecem só seus dados",
          texto: "Quem nunca teve carteira assinada também entra. Nesse caso, a carteira mostra só seus dados pessoais. Ela mostra vínculos de empregado e de empregado doméstico; o resto das contribuições fica no Meu INSS.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ("nº 22, 30 e 31"),
        },
      ],
    },
    {
      id: "nao-entra",
      curto: "Não entra",
      titulo: "Quando a carteira digital não entra",
      intro: "Quase sempre o problema está na conta gov.br, não na carteira. O Ministério do Trabalho responde cada caso assim:",
      passos: [
        {
          titulo: "Não consegue criar a senha",
          texto: "Dá pra fazer a validação pelo app gov.br, por um banco credenciado, pelo internet banking de um banco credenciado ou por certificado digital, tudo na plataforma de acesso do gov.br.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ("nº 4"),
        },
        {
          titulo: "E-mail ou telefone que você não reconhece",
          texto: "Se a conta gov.br já tem um e-mail ou telefone que não são seus, peça a alteração no formulário de atendimento do gov.br. A equipe do gov.br analisa o pedido.",
          tipoPrazo: "sem_prazo",
          onde: ATEND_GOVBR,
          fonte: FAQ("nº 5"),
        },
        {
          titulo: "O código de verificação não chega",
          texto: "O código da verificação em duas etapas chega pelo app gov.br, não por SMS. Por isso o Ministério do Trabalho pede que o app gov.br fique instalado. Se continuar sem chegar, há um formulário do gov.br pra desativar a verificação.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ("nº 6"),
        },
        {
          titulo: "Nome ou data de nascimento errados",
          texto: "Os dados pessoais vêm do CPF. A correção é pedida na Receita Federal e no INSS, pelo Meu INSS, em \"Atualização de Dados Cadastrais\". Depois a carteira atualiza sozinha.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ("nº 32"),
        },
        {
          titulo: "Dado errado no contrato",
          texto: "Se o erro é de contrato depois de setembro de 2019, o Ministério do Trabalho orienta avisar a empresa e pedir a correção. Ela corrige pelo eSocial.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ("nº 7 e 11"),
        },
      ],
    },
    {
      id: "identidade",
      curto: "É identidade?",
      titulo: "Serve como documento de identificação?",
      passos: [
        {
          titulo: "Não serve como identidade",
          texto: "O Ministério do Trabalho diz que a Carteira de Trabalho Digital não é aceita como documento de identificação civil.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ("nº 17 e 18"),
        },
        {
          titulo: "Vale pra comprovar o emprego",
          texto: "Ela vale como documento pra acompanhar e comprovar o vínculo de trabalho. Pela CLT, o registro eletrônico feito pela empresa equivale à antiga anotação na carteira de papel.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CLT("art. 29, § 7º"), nome: "CLT, art. 29, § 7º, e perguntas frequentes do Ministério do Trabalho, nº 17" },
        },
        {
          titulo: "A carteira de papel continua valendo",
          texto: "O Ministério do Trabalho orienta guardar a carteira de papel: ela continua comprovando os empregos anteriores à carteira digital.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ("nº 2 e 19"),
        },
      ],
    },
    {
      id: "admissao",
      curto: "Admissão",
      titulo: "No primeiro emprego: a admissão",
      passos: [
        {
          titulo: "Pra carteira, basta o CPF",
          texto: "Informar o CPF à empresa vale como apresentar a carteira de trabalho. A empresa não precisa dar recibo. Os outros documentos da admissão, cada empresa pede os seus.",
          tipoPrazo: "sem_prazo",
          documentos: ["CPF"],
          fonte: { ...CLT("art. 29, § 6º"), nome: "CLT, art. 29, § 6º, e perguntas frequentes do Ministério do Trabalho, nº 1" },
        },
        {
          titulo: "A empresa envia a admissão antes de você começar",
          texto: "O Ministério do Trabalho diz que a empresa envia a admissão ao eSocial antes do início do trabalho. Sem todos os dados, ela pode mandar uma admissão preliminar e completar depois. Esse envio vale como assinar a carteira.",
          prazo: "antes do primeiro dia",
          tipoPrazo: "regulamento",
          fonte: FAQ("nº 10"),
        },
        {
          titulo: "A lei dá 5 dias úteis pra registrar",
          texto: "A CLT dá à empresa 5 dias úteis pra anotar na carteira a data de admissão, o salário e as condições especiais, se houver.",
          prazo: "5 dias úteis",
          tipoPrazo: "legal",
          fonte: CLT("art. 29, caput"),
        },
        {
          titulo: "Você vê o registro em até 48 horas",
          texto: "A lei garante que você veja na carteira o que a empresa registrou em até 48 horas depois do registro. Se algo não bater com o combinado, você pode pedir à empresa que corrija.",
          prazo: "48 horas",
          tipoPrazo: "legal",
          fonte: { ...CLT("art. 29, § 8º"), nome: "CLT, art. 29, § 8º, e perguntas frequentes do Ministério do Trabalho, nº 9" },
        },
        {
          titulo: "Exame admissional antes de começar, pago pela empresa",
          texto: "O exame médico na admissão é obrigatório e por conta da empresa. A NR-7 diz que ele é feito antes de você assumir as atividades. No fim, o médico emite o ASO, o atestado de saúde ocupacional, que diz se você está apto pra função. Você tem direito a receber o ASO, em papel se pedir.",
          prazo: "antes de começar",
          tipoPrazo: "regulamento",
          documentos: ["ASO (Atestado de Saúde Ocupacional)"],
          fonte: { ...NR7("itens 7.5.8, I, e 7.5.19"), nome: "CLT, art. 168, I, e NR-7, itens 7.5.8, I, e 7.5.19" },
        },
        {
          titulo: "Empresa que se recusa a registrar",
          texto: "É proibido a empresa fazer anotação que desabone você na carteira. Se ela se recusar a fazer as anotações, a CLT permite reclamar pessoalmente ou pelo sindicato, \"perante a Delegacia Regional ou órgão autorizado\".",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 29, § 4º, e art. 36"),
        },
      ],
    },
    {
      id: "aprendiz",
      curto: "Jovem aprendiz",
      titulo: "Jovem aprendiz",
      intro: "Aprendiz é um contrato de trabalho especial, com curso de formação junto. A Constituição proíbe qualquer trabalho antes dos 16 anos, salvo como aprendiz, a partir dos 14.",
      passos: [
        {
          titulo: "De 14 a 24 anos, inscrito num curso",
          texto: "O contrato de aprendizagem é pra quem tem mais de 14 e menos de 24 anos e está inscrito num programa de aprendizagem. Pra pessoa com deficiência, não há idade máxima.",
          tipoPrazo: "legal",
          fonte: { ...APRENDIZ("art. 428, caput e § 5º (redação da Lei 11.180/2005)", L11180), nome: "CLT, art. 428, caput e § 5º (Lei 11.180/2005), e Constituição, art. 7º, XXXIII" },
        },
        {
          titulo: "Contrato escrito, por até 2 anos",
          texto: "O contrato é escrito e tem prazo. Não pode passar de 2 anos, salvo pro aprendiz com deficiência. Ele também termina quando o aprendiz completa 24 anos.",
          prazo: "até 2 anos",
          tipoPrazo: "legal",
          fonte: { ...APRENDIZ("art. 428, § 3º (redação da Lei 11.788/2008)", L11788), nome: "CLT, art. 428, § 3º (Lei 11.788/2008), e art. 433 (Lei 11.180/2005)" },
        },
        {
          titulo: "Carteira registrada e escola",
          texto: "O contrato só vale com registro na carteira, inscrição no programa de aprendizagem e matrícula e frequência na escola, pra quem não terminou o ensino médio. Onde não há ensino médio, pode contratar sem escola, se o aprendiz já terminou o ensino fundamental.",
          tipoPrazo: "sem_prazo",
          documentos: ["Comprovante de matrícula e frequência na escola, se não concluiu o ensino médio", "Inscrição no programa de aprendizagem"],
          fonte: APRENDIZ("art. 428, §§ 1º e 7º (redação da Lei 11.788/2008)", L11788),
        },
        {
          titulo: "Salário mínimo hora e até 6 horas por dia",
          texto: "O aprendiz recebe pelo menos o salário mínimo hora, salvo condição melhor. A jornada é de até 6 horas por dia, sem hora extra nem compensação. Pode chegar a 8 horas pra quem já terminou o ensino fundamental, se as horas de aula teórica entrarem nessa conta.",
          prazo: "até 6 horas por dia",
          tipoPrazo: "legal",
          fonte: { ...APRENDIZ("art. 432 (redação da Lei 10.097/2000)", L10097), nome: "CLT, art. 428, § 2º (Lei 13.420/2017), e art. 432 (Lei 10.097/2000)" },
        },
        {
          titulo: "Empresas têm cota de aprendizes",
          texto: "A CLT obriga os estabelecimentos a contratar aprendizes entre 5% e 15% dos trabalhadores cujas funções pedem formação profissional.",
          tipoPrazo: "sem_prazo",
          fonte: APRENDIZ("art. 429 (redação da Lei 10.097/2000)", L10097),
        },
        {
          titulo: "Onde ver os cursos",
          texto: "O Ministério do Trabalho mantém o Cadastro Nacional de Aprendizagem Profissional, com as entidades habilitadas e os cursos autorizados em cada lugar. Empresas de grande e médio porte podem contratar como aprendiz quem está matriculado num curso de aprendizagem profissional.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Ministério do Trabalho, Aprendizagem Profissional", url: "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/aprendizagem-profissional" },
          fonte: MTE_APRENDIZ,
        },
      ],
    },
    {
      id: "seguro",
      curto: "Seguro-desemprego",
      titulo: "Primeiro emprego e seguro-desemprego",
      passos: [
        {
          titulo: "No primeiro pedido, 12 meses nos últimos 18",
          texto: "Pra pedir o seguro-desemprego pela primeira vez, é preciso ter recebido salário em pelo menos 12 dos 18 meses antes da dispensa. As outras regras estão no guia do seguro-desemprego.",
          tipoPrazo: "legal",
          fonte: { nome: "Lei 7.998/1990, art. 3º, I, a", url: "https://www.planalto.gov.br/ccivil_03/leis/l7998.htm", consultadoEm: D, status: "lido" },
        },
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
    { p: "Primeiro emprego tem direito a seguro-desemprego?", r: "Só se cumprir o tempo: no primeiro pedido, salário em pelo menos 12 dos 18 meses antes da dispensa sem justa causa. As outras regras estão no guia do seguro-desemprego." },
  ],
  ajuda: "Procure a Central 158 ou o formulário do Ministério do Trabalho se não conseguir usar a carteira, e o atendimento do gov.br se o problema for na conta. Se a empresa não registra o contrato, a CLT permite reclamar pessoalmente ou pelo sindicato. Procure a Defensoria Pública se não tem como pagar advogado, e um advogado ou o sindicato se o vínculo está sendo discutido. Este guia organiza as regras e aponta a fonte. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o contrato, o ASO e os outros documentos do emprego, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "A Portaria MTP 671/2021, norma da carteira digital e do eSocial citada pelo gov.br.",
    "O Manual de Orientação do eSocial, com os prazos exatos de envio da admissão.",
    "Uma lista oficial dos documentos que a empresa pode pedir na admissão: não achamos.",
    "A multa da empresa que não registra o empregado.",
    "As regras da Portaria MTE 3.872/2023 e do Decreto 9.579/2018 sobre os programas de aprendizagem.",
    "Se o aprendiz dispensado tem direito ao seguro-desemprego.",
    "Estágio, que tem lei própria.",
  ],
  relacionados: ["seguro-desemprego-quem-tem-direito", "rescisao-o-que-receber-e-prazo", "fgts-quando-posso-sacar", "imposto-de-renda-quem-precisa-declarar", "perdi-meus-documentos"],
};
