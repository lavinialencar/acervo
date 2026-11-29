// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, todo passo inline. Os fatos vêm de
// docs/pesquisa/guia-licenca-paternidade.md (normas lidas na fonte oficial em 29/11/2026: Lei 15.371/2026,
// Lei 11.770/2008, CLT art. 473 pela Lei 14.457/2022, Lei 8.112/1990 e Decreto 8.737/2016 no Planalto;
// ADCT art. 10 no texto atualizado da Câmara dos Deputados; tutorial do SouGov no gov.br).
// O valor do salário-paternidade não é calculado aqui, de propósito. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const L15371 = (art: string) => ({ nome: `Lei 15.371/2026, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15371.htm", consultadoEm: D, status: "lido" as const });
const L11770 = (art: string) => ({ nome: `Lei 11.770/2008, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11770.htm", consultadoEm: D, status: "lido" as const });
const ADCT = { nome: "Constituição, ADCT, art. 10, § 1º", url: "https://www2.camara.leg.br/legin/fed/conadc/1988/constituicao.adct-1988-5-outubro-1988-322234-normaatualizada-pl.html", consultadoEm: D, status: "lido" as const };
const CLT473 = { nome: "CLT, art. 473, caput (Decreto-Lei 229/1967) e III (Lei 14.457/2022)", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14457.htm", consultadoEm: D, status: "lido" as const };
const L8112 = { nome: "Lei 8.112/1990, art. 208", url: "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm", consultadoEm: D, status: "lido" as const };
const DEC = (art: string) => ({ nome: `Decreto 8.737/2016, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/decreto/d8737.htm", consultadoEm: D, status: "lido" as const });
const SOUGOV = { nome: "Ministério da Gestão, tutorial \"Como solicitar licença paternidade\" (SouGov)", url: "https://www.gov.br/servicoscompartilhados/pt-br/servicos/catalogo-de-servicos/tutorial-como-solicitar-licenca-paternidade.pdf", consultadoEm: D, status: "lido" as const };
const RH = { nome: "Setor de pessoal ou RH da empresa" };
const SOUGOV_ONDE = { nome: "SouGov.br (site ou app), menu Solicitações", url: "https://sougov.sigepe.gov.br/sougov" };

export const guia: GuiaSite = {
  slug: "licenca-paternidade-quantos-dias",
  ordem: 32,
  categoria: "familia",
  pergunta: "Licença-paternidade: quantos dias, em 2026 e a partir de 2027",
  tituloSeo: "Licença-paternidade: quantos dias em 2026 e 2027",
  descricao: "Até 31/12/2026, 5 dias. Pela Lei 15.371: 10 dias em 2027, 15 em 2028 e 20 em 2029, se a meta fiscal for cumprida. Empresa Cidadã soma 15 dias.",
  resumo: "Até o fim de 2026, a licença-paternidade é de 5 dias. Uma lei de 2026 aumenta a licença aos poucos a partir de 1º de janeiro de 2027 e cria o salário-paternidade. Servidor federal tem regra própria.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "berco",
  pressa: [
    { ancora: "hoje", titulo: "Quantos dias hoje", sub: "5 dias até 31/12/2026" },
    { ancora: "2027", titulo: "O que muda em 2027", sub: "10, 15 e 20 dias" },
    { ancora: "empresa-cidada", titulo: "Mais 15 dias", sub: "na empresa do Empresa Cidadã" },
    { ancora: "servidor", titulo: "Servidor público", sub: "a regra do servidor federal" },
  ],
  linha: {
    titulo: "Pela lei nova (a partir de 2027), a partir da data provável do parto",
    rotuloData: "Qual é a data provável do parto?",
    nota: "Estes prazos valem a partir de 1º de janeiro de 2027 e aparecem sem data calculada: o aviso conta pra trás e a estabilidade conta do fim da licença. Nada sai do seu aparelho.",
    marcos: [
      { quando: "30 dias antes", titulo: "Avisar a empresa, com o atestado da data provável", tipoPrazo: "legal", ancora: "aviso" },
      { quando: "no nascimento", titulo: "A licença começa a contar", tipoPrazo: "legal", ancora: "2027" },
      { quando: "10 dias", titulo: "Fim da licença em 2027 (15 em 2028)", tipoPrazo: "legal", ancora: "2027" },
      { quando: "1 mês após", titulo: "Fim da proteção contra dispensa, contado do fim da licença", tipoPrazo: "legal", ancora: "aviso" },
    ],
  },
  secoes: [
    {
      id: "hoje",
      curto: "Hoje",
      titulo: "Hoje: 5 dias, até 31/12/2026",
      intro: "Enquanto a lei nova não começa a valer, vale a regra da Constituição, com a contagem da CLT.",
      passos: [
        {
          titulo: "São 5 dias, pela Constituição",
          texto: "A Constituição diz que a licença-paternidade é fixada em lei. Até essa lei existir, uma regra provisória dela fixa o prazo em cinco dias. Essa regra vale até 31/12/2026.",
          prazo: "5 dias",
          tipoPrazo: "legal",
          fonte: ADCT,
        },
        {
          titulo: "Na CLT, 5 dias consecutivos",
          texto: "Pro empregado com carteira, a CLT diz que ele pode faltar sem prejuízo do salário por 5 dias consecutivos, em caso de nascimento de filho, adoção ou guarda compartilhada. Consecutivos quer dizer seguidos. A lei não fala em dias úteis.",
          prazo: "5 dias seguidos",
          tipoPrazo: "legal",
          fonte: CLT473,
        },
        {
          titulo: "Criança com deficiência ligada ao vírus Zika: 20 dias",
          texto: "No nascimento ou na adoção de criança com deficiência permanente causada pela síndrome congênita ligada ao vírus Zika, a CLT amplia esses dias pra 20. A regra está em vigor desde julho de 2025.",
          prazo: "20 dias",
          tipoPrazo: "legal",
          fonte: { nome: "CLT, art. 473, § 2º (Lei 15.156/2025)", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15156.htm", consultadoEm: D, status: "lido" as const },
        },
      ],
    },
    {
      id: "empresa-cidada",
      curto: "Empresa Cidadã",
      titulo: "Empresa Cidadã: mais 15 dias",
      intro: "O Empresa Cidadã é um programa ao qual a empresa adere se quiser. O RH da empresa sabe dizer se ela aderiu.",
      passos: [
        {
          titulo: "Mais 15 dias, além dos 5",
          texto: "Na empresa que aderiu ao programa, a licença-paternidade ganha mais 15 dias, além dos 5 da Constituição. Vale também pra quem adota ou obtém guarda judicial pra adoção de criança.",
          prazo: "+15 dias",
          tipoPrazo: "legal",
          onde: RH,
          fonte: L11770("art. 1º, II e § 2º"),
        },
        {
          titulo: "Pedir em até 2 dias úteis depois do parto",
          texto: "Os 15 dias são garantidos se você pedir no prazo de 2 dias úteis depois do parto e comprovar que participou de programa ou atividade de orientação sobre paternidade responsável.",
          prazo: "2 dias úteis após o parto",
          tipoPrazo: "legal",
          onde: RH,
          documentos: ["Comprovante de participação em programa ou atividade de orientação sobre paternidade responsável"],
          fonte: L11770("art. 1º, § 1º, II"),
        },
        {
          titulo: "Durante a prorrogação, sem outro trabalho pago",
          texto: "Nos 15 dias extras, você não pode ter nenhuma atividade remunerada, e a criança fica sob seus cuidados. Quem descumpre perde o direito à prorrogação.",
          tipoPrazo: "sem_prazo",
          fonte: L11770("art. 4º"),
        },
        {
          titulo: "Em 2027, os 15 dias continuam",
          texto: "A lei nova reescreve a regra do programa: os 15 dias passam a ser somados ao período obrigatório fixado em lei, e não mais aos 5 dias. A lei nova não mexe no prazo de 2 dias úteis pra pedir.",
          tipoPrazo: "legal",
          fonte: L15371("art. 10"),
        },
      ],
    },
    {
      id: "2027",
      curto: "2027",
      titulo: "O que muda a partir de 1º/01/2027",
      intro: "A Lei 15.371 foi assinada em 31/03/2026 e começa a valer em 1º de janeiro de 2027. Ela vale pro empregado com carteira e cria o salário-paternidade na Previdência.",
      passos: [
        {
          titulo: "10 dias em 2027, 15 em 2028 e 20 em 2029",
          texto: "A duração total da licença passa a ser de 10 dias a partir de 1º/01/2027, de 15 dias a partir de 1º/01/2028 e de 20 dias a partir de 1º/01/2029.",
          prazo: "10, 15 ou 20 dias",
          tipoPrazo: "legal",
          fonte: L15371("arts. 11 e 14"),
        },
        {
          titulo: "Os 20 dias dependem da meta fiscal",
          texto: "Os 20 dias só valem se for cumprida a meta fiscal da lei de diretrizes orçamentárias que a própria lei aponta. Se não for, os 20 dias só começam no segundo ano seguinte àquele em que a meta for cumprida.",
          tipoPrazo: "legal",
          fonte: L15371("art. 11, §§ 1º e 2º"),
        },
        {
          titulo: "Vale pra nascimento, adoção e guarda pra adoção",
          texto: "A licença é do empregado, no nascimento de filho, na adoção ou na guarda judicial pra adoção de criança ou adolescente, sem perder o emprego nem o salário. Também vale no parto antecipado e quando a mãe morre.",
          tipoPrazo: "sem_prazo",
          fonte: L15371("art. 2º, caput e § 6º"),
        },
        {
          titulo: "Conta do dia do nascimento",
          texto: "A licença conta da data do nascimento, da adoção ou da guarda. Se a mãe ou o bebê ficar internado por causa do parto, a licença é prorrogada pelo tempo da internação e volta a correr na última alta.",
          tipoPrazo: "legal",
          fonte: { ...L15371("art. 2º, § 1º"), nome: "Lei 15.371/2026, art. 2º, § 1º, e CLT, art. 392, § 8º (redação da Lei 15.371)" },
        },
        {
          titulo: "Criança com deficiência: mais 1/3",
          texto: "No nascimento ou na adoção de criança ou adolescente com deficiência, o período da licença aumenta 1/3.",
          tipoPrazo: "legal",
          fonte: L15371("art. 12"),
        },
        {
          titulo: "Sem a mãe no registro, vale a licença-maternidade",
          texto: "Quando a mãe não consta no registro de nascimento, ou quando só o pai adota ou obtém a guarda pra adoção, a licença-paternidade fica igual à licença-maternidade, na duração e na estabilidade.",
          tipoPrazo: "legal",
          fonte: { ...L15371("art. 6º"), nome: "CLT, art. 392-D (redação da Lei 15.371/2026)" },
        },
      ],
    },
    {
      id: "aviso",
      curto: "Aviso e estabilidade",
      titulo: "Aviso à empresa e estabilidade (a partir de 2027)",
      passos: [
        {
          titulo: "Avisar a empresa 30 dias antes",
          texto: "Você comunica à empresa o período da licença com pelo menos 30 dias de antecedência, junto com atestado médico da data provável do parto. Na adoção, vai a certidão da Vara da Infância com a previsão do termo de guarda. Depois, você entrega a certidão de nascimento ou o termo de guarda.",
          prazo: "30 dias antes",
          tipoPrazo: "legal",
          onde: RH,
          documentos: ["Atestado médico com a data provável do parto", "Na adoção: certidão da Vara da Infância e da Juventude", "Depois: certidão de nascimento ou termo judicial de guarda"],
          fonte: L15371("art. 3º"),
        },
        {
          titulo: "Parto antes da hora: afastamento na hora",
          texto: "Se o parto for antecipado, o afastamento é imediato. Você avisa a empresa o quanto antes e entrega o documento depois.",
          tipoPrazo: "legal",
          fonte: L15371("art. 3º, § 2º"),
        },
        {
          titulo: "Sem dispensa até 1 mês depois da licença",
          texto: "A empresa não pode dispensar sem justa causa do início da licença até 1 mês depois do fim dela. Se o contrato for encerrado depois do aviso e antes de a licença começar, impedindo a licença, a lei manda indenizar em dobro esse período.",
          prazo: "até 1 mês após o fim",
          tipoPrazo: "legal",
          fonte: L15371("art. 4º"),
        },
        {
          titulo: "Férias logo depois da licença",
          texto: "Você pode emendar as férias no fim da licença, se avisar com pelo menos 30 dias antes da data esperada do parto ou do termo de guarda. No parto antecipado, esse aviso é dispensado.",
          prazo: "30 dias antes",
          tipoPrazo: "legal",
          fonte: { ...L15371("art. 6º"), nome: "CLT, art. 134, §§ 4º e 5º (redação da Lei 15.371/2026)" },
        },
        {
          titulo: "Na licença, sem trabalho pago e cuidando da criança",
          texto: "Durante o afastamento, você não pode ter atividade remunerada e participa dos cuidados e da convivência com a criança. A lei prevê suspender ou negar a licença em caso de violência doméstica ou abandono, nos termos de um regulamento.",
          tipoPrazo: "sem_prazo",
          fonte: L15371("art. 2º, §§ 2º e 3º"),
        },
      ],
    },
    {
      id: "pagamento",
      curto: "Quem paga",
      titulo: "Quem paga: o salário-paternidade (a partir de 2027)",
      intro: "A lei nova cria o salário-paternidade na Previdência Social. A gente não calcula o valor.",
      passos: [
        {
          titulo: "Empregado com carteira: a empresa paga",
          texto: "Pro empregado, o salário-paternidade é igual à remuneração integral, proporcional aos dias. A empresa paga e depois é reembolsada, nos termos de um regulamento.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L15371("art. 8º"), nome: "Lei 8.213/1991, art. 73-D (incluído pela Lei 15.371/2026)" },
        },
        {
          titulo: "Doméstico, avulso e outros segurados: a Previdência paga",
          texto: "Pro empregado doméstico, o avulso, o empregado de MEI e os demais segurados, como o contribuinte individual e o facultativo, a Previdência paga direto.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L15371("art. 8º"), nome: "Lei 8.213/1991, arts. 73-D, § 3º, e 73-E (incluídos pela Lei 15.371/2026)" },
        },
        {
          titulo: "Pago com a certidão e com o afastamento",
          texto: "O pagamento depende da certidão de nascimento, do termo de adoção ou do termo de guarda, nos termos de um regulamento, e de você se afastar do trabalho. Pode ser recebido junto com o salário-maternidade pela mesma criança.",
          tipoPrazo: "sem_prazo",
          documentos: ["Certidão de nascimento, termo de adoção ou termo de guarda judicial"],
          fonte: { ...L15371("art. 8º"), nome: "Lei 8.213/1991, arts. 73-A, 73-C e 73-F (incluídos pela Lei 15.371/2026)" },
        },
      ],
    },
    {
      id: "servidor",
      curto: "Servidor",
      titulo: "Servidor público federal",
      intro: "Servidor federal segue a Lei 8.112. A lei nova não altera a Lei 8.112. Servidor estadual e municipal segue o estatuto do seu ente, que a gente não conferiu.",
      passos: [
        {
          titulo: "5 dias consecutivos",
          texto: "Pelo nascimento ou pela adoção de filho, o servidor federal tem licença-paternidade de 5 dias consecutivos.",
          prazo: "5 dias seguidos",
          tipoPrazo: "legal",
          fonte: L8112,
        },
        {
          titulo: "Mais 15 dias, pedidos em 2 dias úteis",
          texto: "A prorrogação de 15 dias é dada ao servidor que pedir no prazo de 2 dias úteis depois do nascimento ou da adoção. Ela começa no dia seguinte ao fim dos 5 dias. Na adoção, vale pra criança de até 12 anos incompletos. Durante a prorrogação, sem atividade remunerada.",
          prazo: "2 dias úteis após o nascimento",
          tipoPrazo: "regulamento",
          fonte: DEC("arts. 2º e 3º"),
        },
        {
          titulo: "O pedido é no SouGov",
          texto: "No SouGov.br, em Solicitações, \"Licença Gestante / Paternidade / Adotante\", você informa a data do nascimento e o app já marca a prorrogação de 15 dias. Anexe a certidão de nascimento ou o aviso de nascimento.",
          tipoPrazo: "sem_prazo",
          onde: SOUGOV_ONDE,
          documentos: ["Certidão de nascimento ou aviso de nascimento"],
          fonte: SOUGOV,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que vão te pedir",
    itens: [
      "Certidão de nascimento do bebê",
      "Na adoção: registro de adoção ou termo judicial de guarda",
      "No Empresa Cidadã: o pedido dos 15 dias em até 2 dias úteis depois do parto",
      "No Empresa Cidadã: comprovante de programa ou atividade sobre paternidade responsável",
      "A partir de 2027: atestado médico com a data provável do parto, pra avisar a empresa 30 dias antes",
      "Servidor federal: certidão ou aviso de nascimento, anexados no SouGov.br",
    ],
  },
  cuidados: [
    { titulo: "O prazo do Empresa Cidadã é curto", texto: "Os 15 dias extras dependem de pedir em até 2 dias úteis depois do parto. O servidor federal tem o mesmo prazo pra pedir a prorrogação." },
    { titulo: "A virada é em 1º/01/2027", texto: "A lei nova começa a valer em 1º de janeiro de 2027. A gente não conferiu como fica a licença de quem tem filho no fim de 2026." },
    { titulo: "Os 20 dias de 2029 não são garantidos", texto: "Eles dependem do cumprimento de uma meta fiscal. Se a meta não for cumprida, os 20 dias ficam pra depois." },
    { titulo: "Licença é pra ficar com a criança", texto: "Na prorrogação do Empresa Cidadã, na do servidor federal e, a partir de 2027, na própria licença, a lei proíbe outro trabalho pago. Na prorrogação, descumprir faz perder o direito." },
  ],
  faq: [
    { p: "Licença-paternidade: quantos dias?", r: "Até 31/12/2026, 5 dias. A partir de 1º/01/2027, 10 dias; a partir de 2028, 15; a partir de 2029, 20, se a meta fiscal for cumprida. Na empresa do Empresa Cidadã, somam-se 15 dias." },
    { p: "Licença-paternidade 2027: quantos dias?", r: "10 dias, a partir de 1º de janeiro de 2027, pela Lei 15.371/2026." },
    { p: "Licença-paternidade começa a contar a partir de quando?", r: "Hoje, a lei fala em 5 dias consecutivos e não diz o dia de início. A partir de 2027, a Lei 15.371 diz que conta da data do nascimento, da adoção ou da guarda, e prorroga se a mãe ou o bebê ficar internado." },
    { p: "Licença-paternidade: são 5 dias úteis ou corridos? Conta sábado e domingo?", r: "A CLT e a Lei 8.112 falam em 5 dias consecutivos, ou seja, seguidos. Nenhuma das duas fala em dias úteis. Os dias úteis aparecem só no prazo de 2 dias pra pedir os 15 dias extras. Não achamos norma sobre feriado." },
    { p: "Licença-paternidade CLT: quem paga?", r: "Hoje, a CLT diz que o empregado falta os 5 dias sem prejuízo do salário. A partir de 2027, há o salário-paternidade: pro empregado, a empresa paga e depois é reembolsada; pro doméstico e outros segurados, a Previdência paga direto." },
    { p: "Licença-paternidade de servidor público: quantos dias?", r: "O servidor federal tem 5 dias consecutivos, mais 15 se pedir em até 2 dias úteis depois do nascimento ou da adoção. Servidor estadual e municipal segue o estatuto do seu ente." },
    { p: "Quem adota tem licença-paternidade?", r: "Tem. Hoje a CLT inclui adoção e guarda compartilhada nos 5 dias. A partir de 2027, a lei nova vale pra adoção e guarda judicial pra adoção. O Empresa Cidadã também vale na adoção." },
  ],
  ajuda: "Pergunte no RH se a empresa aderiu ao Empresa Cidadã. Servidor fala com a área de gestão de pessoas do seu órgão. Se a licença for negada ou houver dispensa no período de proteção, procure o sindicato, a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No app Acervo, a licença-paternidade aparece no guia do nascimento, pra consulta. O app guarda no celular, sem conta, a certidão de nascimento e os outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Como a regra dos 20 dias pela síndrome do vírus Zika (CLT, art. 473, § 2º) convive com a lei nova a partir de 2027.",
    "Como fica a licença de quem tem filho no fim de 2026 e continua de licença em 2027: a lei não diz.",
    "Decreto que regulamente a Lei 15.371/2026: não achamos até 29/11/2026, o que não prova que não exista.",
    "Página do INSS sobre o salário-paternidade e a carência exigida: não achamos nem lemos.",
    "Se a contagem dos 5 dias exclui feriado ou começa no primeiro dia útil: não achamos norma sobre isso.",
    "Se os servidores federais terão 10, 15 e 20 dias: a Lei 15.371 não altera a Lei 8.112.",
    "Licença de servidor estadual e municipal.",
    "Qual é o ano da meta fiscal que a lei chama de \"segundo ano\".",
  ],
  relacionados: ["bebe-nasceu-registro-e-documentos", "direitos-da-gestante-e-pre-natal", "segunda-via-de-certidao", "rescisao-o-que-receber-e-prazo", "carteira-de-trabalho-digital-primeiro-emprego"],
};
