// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia do salário-maternidade, então todo
// passo é inline. Os fatos vêm de docs/pesquisa/guia-salario-maternidade.md (lidos na fonte oficial em
// 29/11/2026: Lei 8.213/1991, Lei 15.415/2026, Lei 15.371/2026 e Decreto 3.048/1999 no Planalto; decisão da
// ADI 2.110 no portal do STF; IN PRES/INSS 128/2022 e Portaria DIRBEN/INSS 991/2022 consolidadas no Portal IN
// do INSS; páginas do INSS e serviços do gov.br).
// Carência: a lei impressa ainda fala em 10 contribuições, mas o STF derrubou essa exigência e a norma do INSS
// em vigor não exige carência de nenhuma segurada. A decisão do STF entra como "sem_prazo", nunca como prazo
// da lei. Nenhum valor de benefício é calculado aqui, de propósito.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const L8213 = (art: string) => P(`Lei 8.213/1991, ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm");
const L15415 = P("Lei 8.213/1991, art. 73-A (Lei 15.415/2026)", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15415.htm");
const L15371 = P("Lei 8.213/1991, art. 71-B, e Lei 15.371/2026, arts. 8º e 14", "https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15371.htm");
const RPS97 = P("Decreto 3.048/1999, art. 97, parágrafo único (Decreto 10.410/2020), e Portaria DIRBEN/INSS 991/2022, arts. 444 e 460", "https://www.planalto.gov.br/ccivil_03/decreto/d3048.htm");
const STF = P("STF, ADI 2.110, decisão de 21/03/2024, e IN PRES/INSS 128/2022, art. 200, § 4º", "https://portal.stf.jus.br/processos/detalhe.asp?incidente=1795150");
const IN = (art: string) => P(`IN PRES/INSS 128/2022, ${art} (texto consolidado no Portal IN do INSS)`, "https://portalin.inss.gov.br/in/113");
const PORT = (art: string) => P(`Portaria DIRBEN/INSS 991/2022, ${art} (texto consolidado no Portal IN do INSS)`, "https://portalin.inss.gov.br/portaria991");
const INSS = P("INSS, página Salário-Maternidade (atualizada em 31/07/2025)", "https://www.gov.br/inss/pt-br/direitos-e-deveres/salario-maternidade/salario-maternidade");
const INSS_VALOR = P("INSS, página Valor do salário-maternidade", "https://www.gov.br/inss/pt-br/direitos-e-deveres/salario-maternidade/valor-do-salario-maternidade");
const GOV_URB = P("gov.br, serviço Solicitar Salário-Maternidade Urbano (modificado em 19/08/2026)", "https://www.gov.br/pt-br/servicos/solicitar-salario-maternidade-urbano");
const MEU_INSS = { nome: "Meu INSS (site ou app) ou telefone 135", url: "https://meu.inss.gov.br" };
const EMPRESA = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "salario-maternidade-quem-tem-direito",
  ordem: 44,
  categoria: "familia",
  pergunta: "Salário-maternidade: quem tem direito e como pedir",
  tituloSeo: "Salário-maternidade: quem tem direito, carência e prazo",
  descricao: "120 dias, pagos pela empresa ou pelo INSS. Desde abril de 2024, nenhuma segurada precisa de carência, só da qualidade de segurada. Pedido em até 5 anos.",
  resumo: "É o benefício de 120 dias de quem se afasta do trabalho por parto, adoção ou guarda pra adoção. A empresa paga a empregada com carteira; o INSS paga as demais. Desde 2024, por uma decisão do STF que o INSS aplica, nenhuma segurada precisa de carência. O valor aparece no Meu INSS: a gente não faz essa conta.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "berco",
  pressa: [
    { ancora: "direito", titulo: "Quem tem direito", sub: "empregada, MEI, autônoma, rural" },
    { ancora: "carencia", titulo: "Precisa de carência?", sub: "não, desde abril de 2024" },
    { ancora: "desempregada", titulo: "Estou desempregada", sub: "o período de graça" },
    { ancora: "pedir", titulo: "Como pedir", sub: "na empresa ou no Meu INSS" },
  ],
  linha: {
    titulo: "Contado da data do parto",
    rotuloData: "Quando foi ou vai ser o parto?",
    nota: "Os 120 dias contam do dia em que o benefício começa, que pode ser até 28 dias antes do parto. Se começou antes, o fim chega antes. Os 5 anos pra pedir contam do parto e aparecem sem data calculada. Nada sai do seu aparelho.",
    marcos: [
      { quando: "28 dias antes", titulo: "O mais cedo que o benefício pode começar, com atestado", tipoPrazo: "legal", ancora: "duracao" },
      { quando: "no parto", titulo: "Começo pra desempregada e pra quem não se afastou antes", tipoPrazo: "regulamento", ancora: "duracao" },
      { quando: "120 dias", dias: 120, titulo: "Fim, se o benefício começou no dia do parto", tipoPrazo: "legal", ancora: "duracao" },
      { quando: "5 anos", titulo: "Último prazo pra pedir no INSS, pela norma do INSS", tipoPrazo: "regulamento", ancora: "pedir" },
    ],
  },
  secoes: [
    {
      id: "direito",
      curto: "Quem tem direito",
      titulo: "Quem tem direito ao salário-maternidade",
      intro: "O salário-maternidade é um benefício da Previdência. Recebe quem é segurada (ou segurado) do INSS no dia do parto, da adoção ou da guarda pra adoção, e se afasta do trabalho.",
      passos: [
        {
          titulo: "120 dias, por parto, adoção ou guarda pra adoção",
          texto: "A lei garante 120 dias à segurada do INSS, com começo entre 28 dias antes do parto e o dia do parto. Também tem direito quem adota ou obtém guarda judicial pra fins de adoção de criança, seja homem ou mulher.",
          prazo: "120 dias",
          tipoPrazo: "legal",
          fonte: L8213("arts. 71 e 71-A"),
        },
        {
          titulo: "Quem pode pedir: cada tipo de segurada",
          texto: "A página do INSS lista: empregada, inclusive a empregada de MEI; empregada doméstica; trabalhadora avulsa; contribuinte individual, que trabalha por conta própria; facultativa; segurada especial, do trabalho rural; e a desempregada que ainda mantém a qualidade de segurada.",
          tipoPrazo: "sem_prazo",
          fonte: INSS,
        },
        {
          titulo: "Precisa se afastar do trabalho",
          texto: "O benefício depende de você se afastar do trabalho ou da atividade. Quem continua trabalhando pode ter o benefício suspenso.",
          tipoPrazo: "sem_prazo",
          fonte: L8213("art. 71-C"),
        },
        {
          titulo: "Mãe com menos de 16 anos também recebe",
          texto: "Pela norma do INSS, a mãe com menos de 16 anos recebe o salário-maternidade se cumprir os demais requisitos. A regra vem de uma ação civil pública.",
          tipoPrazo: "regulamento",
          fonte: PORT("art. 424-A"),
        },
      ],
    },
    {
      id: "carencia",
      curto: "Carência",
      titulo: "Precisa de carência? Não, desde abril de 2024",
      intro: "Carência é o número mínimo de contribuições pra ter um benefício. A lei ainda fala em 10 contribuições pra algumas seguradas, mas o STF derrubou essa exigência e o INSS deixou de cobrar.",
      passos: [
        {
          titulo: "Nenhuma segurada precisa de carência",
          texto: "A norma do INSS põe o salário-maternidade na lista do que independe de carência, pra todas as categorias. Vale pros pedidos feitos desde 5 de abril de 2024 e pros que esperavam análise nessa data, qualquer que seja a data do parto. A regra antiga, de 10 contribuições pra contribuinte individual, facultativa e segurada especial, foi revogada.",
          tipoPrazo: "regulamento",
          fonte: { ...IN("art. 195, VI, e art. 200, § 4º, pela IN PRES/INSS 188/2025"), nome: "IN PRES/INSS 128/2022, art. 195, VI, e art. 200, § 4º (IN PRES/INSS 188/2025), e Portaria DIRBEN/INSS 991/2022, art. 428" },
        },
        {
          titulo: "O que o STF decidiu",
          texto: "Em 21 de março de 2024, o Supremo declarou inconstitucional a carência que a lei exigia pro salário-maternidade, de 10 contribuições, no julgamento da ADI 2.110. É uma decisão de tribunal, não um prazo da lei. A norma do INSS conta o efeito a partir de 5 de abril de 2024, data em que a decisão foi publicada.",
          tipoPrazo: "sem_prazo",
          fonte: STF,
        },
        {
          titulo: "Ainda precisa ter a qualidade de segurada",
          texto: "Sem carência não quer dizer sem vínculo com o INSS. A página do INSS diz que a qualidade de segurada continua sendo comprovada. Quem parou de contribuir mantém essa qualidade por um tempo, o período de graça, explicado mais abaixo.",
          tipoPrazo: "sem_prazo",
          fonte: INSS,
        },
        {
          titulo: "A página de serviço do gov.br ainda fala em 10 meses",
          texto: "As páginas dos serviços de salário-maternidade urbano e rural no gov.br, modificadas em agosto de 2026, ainda pedem 10 meses de contribuição da contribuinte individual, da facultativa e da segurada especial. A norma do INSS em vigor diz que não se exige carência de nenhuma segurada.",
          tipoPrazo: "sem_prazo",
          fonte: { ...GOV_URB, nome: "gov.br, serviços de salário-maternidade urbano e rural (modificados em 19/08/2026), e Portaria DIRBEN/INSS 991/2022, art. 428" },
        },
        {
          titulo: "Pedido negado antes por falta de carência",
          texto: "A norma do INSS registra que os pedidos concluídos até 9 de julho de 2025 tiveram a carência exigida. Pros pedidos novos desde 5 de abril de 2024, a isenção vale qualquer que seja a data do parto, e o salário-maternidade pode ser pedido em até 5 anos do parto.",
          tipoPrazo: "regulamento",
          fonte: { ...PORT("art. 144-A"), nome: "Portaria DIRBEN/INSS 991/2022, arts. 144-A e 429, e IN PRES/INSS 128/2022, art. 200, § 4º" },
        },
      ],
    },
    {
      id: "quem-paga",
      curto: "Quem paga",
      titulo: "Quem paga: a empresa ou o INSS",
      passos: [
        {
          titulo: "Empregada com carteira: a empresa paga",
          texto: "A empresa paga o salário-maternidade da empregada e depois desconta das contribuições que deve ao INSS. O pedido é feito na própria empresa.",
          tipoPrazo: "sem_prazo",
          onde: EMPRESA,
          fonte: { ...L8213("art. 72, § 1º"), nome: "Lei 8.213/1991, art. 72, § 1º, e página Salário-Maternidade do INSS" },
        },
        {
          titulo: "O INSS paga direto às demais",
          texto: "O INSS paga direto à empregada doméstica, à trabalhadora avulsa, à empregada de MEI, à contribuinte individual, à facultativa, à segurada especial, a quem adota ou tem guarda pra adoção e a quem está no período de graça. Pela norma do INSS, também à empregada intermitente e à de jornada parcial que ganha abaixo do mínimo de contribuição.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          fonte: { ...L8213("arts. 71-A, § 1º, 72, § 3º, e 73"), nome: "Lei 8.213/1991, arts. 71-A, § 1º, 72, § 3º, e 73, e Portaria DIRBEN/INSS 991/2022, art. 427" },
        },
        {
          titulo: "O valor: a regra, sem a conta",
          texto: "Empregada e avulsa: a remuneração integral. Doméstica: o último salário de contribuição. Segurada especial: um salário mínimo; se ela contribui como facultativa, vale a regra seguinte. Contribuinte individual, facultativa e desempregada: um doze avos da soma dos 12 últimos salários de contribuição, num período de até 15 meses. Pra doméstica, segurada especial, contribuinte individual, facultativa e desempregada, a lei garante pelo menos um salário mínimo. O valor do seu benefício aparece no Meu INSS.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          fonte: { ...L8213("arts. 72 e 73"), nome: "Lei 8.213/1991, arts. 39, parágrafo único, 72 e 73, e página Valor do salário-maternidade do INSS" },
        },
        {
          titulo: "Tem 13º, pago com a última parcela",
          texto: "O salário-maternidade dá direito ao abono anual, o 13º do INSS. Pela norma do INSS, a parte do 13º referente ao período do benefício é paga junto com a última parcela.",
          tipoPrazo: "regulamento",
          fonte: PORT("arts. 534 e 537"),
        },
      ],
    },
    {
      id: "mei",
      curto: "MEI e autônoma",
      titulo: "MEI, autônoma e facultativa",
      passos: [
        {
          titulo: "A MEI é contribuinte individual",
          texto: "Pra norma do INSS, a dona de um MEI é segurada contribuinte individual. Ela pede o salário-maternidade direto no INSS e, desde abril de 2024, não precisa de carência.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          fonte: { ...IN("art. 90, XXXVIII"), nome: "IN PRES/INSS 128/2022, arts. 90, XXXVIII, e 195, VI" },
        },
        {
          titulo: "Empregada de um MEI pede no INSS, não na empresa",
          texto: "Quem trabalha com carteira pra um MEI pede o salário-maternidade direto no INSS. É a lei que manda o INSS pagar nesse caso.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          fonte: { ...L8213("art. 72, § 3º"), nome: "Lei 8.213/1991, art. 72, § 3º, e página Salário-Maternidade do INSS" },
        },
        {
          titulo: "Contribuição paga em atraso",
          texto: "Pra contribuinte individual, inclusive a MEI, e pra facultativa, a norma do INSS conta a contribuição paga em atraso pra manter a qualidade de segurada, desde que o pagamento seja feito antes do parto. Pra contribuinte individual, vale mesmo se a qualidade já tinha sido perdida; pra facultativa, não.",
          tipoPrazo: "regulamento",
          fonte: IN("art. 185, caput e §§ 1º e 2º"),
        },
      ],
    },
    {
      id: "desempregada",
      curto: "Desempregada",
      titulo: "Desempregada: o período de graça",
      intro: "Quem parou de trabalhar ou de contribuir continua segurada do INSS por um tempo. É o período de graça. Se o parto vem dentro dele, há direito ao salário-maternidade.",
      passos: [
        {
          titulo: "Até 12 meses depois de parar de contribuir",
          texto: "A lei mantém a qualidade de segurada por até 12 meses depois que as contribuições param. Vira 24 meses pra quem pagou mais de 120 contribuições sem perder a qualidade, e soma mais 12 meses pra quem comprova o desemprego. A norma do INSS aceita como prova o registro no Sine ou o seguro-desemprego recebido. Pra facultativa, o período é de 6 meses.",
          prazo: "até 12 meses",
          tipoPrazo: "legal",
          fonte: { ...L8213("art. 15"), nome: "Lei 8.213/1991, art. 15, II e VI, §§ 1º e 2º, e IN PRES/INSS 128/2022, art. 184, § 5º" },
        },
        {
          titulo: "O INSS paga, seja qual for o motivo da saída",
          texto: "No período de graça, o INSS paga direto, qualquer que seja o motivo do fim do contrato. Pela norma do INSS, isso vale pros pedidos feitos desde 1º de julho de 2020.",
          tipoPrazo: "regulamento",
          onde: MEU_INSS,
          fonte: RPS97,
        },
        {
          titulo: "Começa no dia do parto",
          texto: "Pra quem está no período de graça, o benefício começa no nascimento, não 28 dias antes. O pedido é no INSS, com a certidão de nascimento.",
          tipoPrazo: "regulamento",
          documentos: ["Certidão de nascimento da criança"],
          fonte: { ...IN("art. 358, I"), nome: "IN PRES/INSS 128/2022, art. 358, I, e página Salário-Maternidade do INSS" },
        },
      ],
    },
    {
      id: "adocao",
      curto: "Adoção",
      titulo: "Adoção e guarda pra adoção",
      passos: [
        {
          titulo: "120 dias, pagos pelo INSS",
          texto: "Quem adota ou obtém guarda judicial pra adoção recebe 120 dias, pagos direto pelo INSS. Pela norma do INSS, a criança tem até 12 anos incompletos, e o benefício começa no trânsito em julgado da adoção ou, na guarda, na data do termo ou da liminar.",
          prazo: "120 dias",
          tipoPrazo: "legal",
          onde: MEU_INSS,
          fonte: { ...L8213("art. 71-A, caput e § 1º"), nome: "Lei 8.213/1991, art. 71-A, caput e § 1º; IN PRES/INSS 128/2022, art. 358, II; Portaria DIRBEN/INSS 991/2022, art. 433" },
        },
        {
          titulo: "Um benefício só por adoção",
          texto: "Só um dos adotantes recebe, mesmo que haja mais de uma criança no mesmo processo. Ter a mãe biológica recebido o benefício no nascimento não impede o de quem adota.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L8213("art. 71-A, § 2º"), nome: "Lei 8.213/1991, art. 71-A, § 2º; Portaria DIRBEN/INSS 991/2022, art. 434; página Salário-Maternidade do INSS" },
        },
        {
          titulo: "O termo de guarda tem de dizer que é pra adoção",
          texto: "Pela norma do INSS, não há pagamento se o termo de guarda não diz que é pra fins de adoção, ou se só tem o nome do cônjuge ou companheiro. Se o termo foi tirado dos autos de adoção, a guarda vale como guarda pra adoção.",
          tipoPrazo: "regulamento",
          documentos: ["Termo de guarda com a indicação de que é pra adoção", "Ou a nova certidão de nascimento, emitida depois da decisão judicial"],
          fonte: PORT("art. 437"),
        },
      ],
    },
    {
      id: "duracao",
      curto: "Duração",
      titulo: "Quando o benefício dura mais, ou menos",
      passos: [
        {
          titulo: "Internação de mais de 2 semanas: 120 dias depois da alta",
          texto: "Se a mãe ou o bebê fica internado mais de 2 semanas por complicação ligada ao parto, o benefício vale durante a internação e por mais 120 dias depois da alta, descontado o que já foi recebido antes do parto.",
          prazo: "120 dias após a alta",
          tipoPrazo: "legal",
          fonte: L8213("art. 71, § 3º (Lei 15.222/2025)"),
        },
        {
          titulo: "Síndrome congênita do vírus Zika: mais 60 dias",
          texto: "No nascimento, na adoção ou na guarda de criança com deficiência permanente causada pela síndrome congênita associada ao vírus Zika, o benefício é prorrogado por 60 dias.",
          prazo: "mais 60 dias",
          tipoPrazo: "legal",
          fonte: L8213("art. 71, § 2º, e art. 71-A, § 3º (Lei 15.156/2025)"),
        },
        {
          titulo: "Mais 2 semanas, com atestado, em caso excepcional",
          texto: "Pela norma do INSS, o começo e o fim podem ser estendidos em até 2 semanas, com atestado médico avaliado pela perícia, quando há risco pra vida do bebê ou da mãe. No período de graça, só a extensão depois do fim.",
          prazo: "até 2 semanas",
          tipoPrazo: "regulamento",
          fonte: { ...IN("art. 358, §§ 2º e 3º"), nome: "IN PRES/INSS 128/2022, art. 358, §§ 2º e 3º, e Portaria DIRBEN/INSS 991/2022, art. 450" },
        },
        {
          titulo: "Aborto não criminoso: 2 semanas; natimorto: 120 dias",
          texto: "No aborto não criminoso, comprovado por atestado médico, são 2 semanas a partir da data do aborto. No caso de natimorto, são 120 dias.",
          prazo: "2 semanas ou 120 dias",
          tipoPrazo: "regulamento",
          fonte: { ...IN("art. 358, I e § 1º"), nome: "IN PRES/INSS 128/2022, art. 358, I e § 1º, e página Salário-Maternidade do INSS" },
        },
      ],
    },
    {
      id: "outros",
      curto: "Outros casos",
      titulo: "Gêmeos, dois empregos, auxílio-doença e falecimento",
      passos: [
        {
          titulo: "Gêmeos: um benefício; dois empregos: um por emprego",
          texto: "Na gravidez de mais de um bebê, o benefício é um só. Quem tem dois empregos ou atividades ao mesmo tempo recebe um salário-maternidade por emprego ou atividade.",
          tipoPrazo: "regulamento",
          fonte: IN("arts. 357, § 3º, e 361"),
        },
        {
          titulo: "Não junta com o auxílio por incapacidade",
          texto: "A lei não deixa receber salário-maternidade e auxílio-doença ao mesmo tempo. Pela norma do INSS, quem está no auxílio e pede o salário-maternidade tem o auxílio suspenso na véspera do começo do salário-maternidade. Se a incapacidade continuar depois, há nova perícia.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L8213("art. 124, IV"), nome: "Lei 8.213/1991, art. 124, IV, e IN PRES/INSS 128/2022, art. 341" },
        },
        {
          titulo: "Se a mãe, ou quem tinha o benefício, falecer",
          texto: "Até 31/12/2026, o benefício passa ao cônjuge ou companheiro que tenha a qualidade de segurado, pelo tempo que faltava, pago pelo INSS. Não vale se a criança falecer ou for abandonada. O pedido tem de ser feito até o último dia do benefício original. A partir de 1º/01/2027, a lei manda pagar à pessoa que assumir legalmente as responsabilidades pela criança.",
          prazo: "até o fim do benefício original",
          tipoPrazo: "legal",
          onde: MEU_INSS,
          fonte: L15371,
        },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      titulo: "Como pedir, o prazo e a resposta",
      passos: [
        {
          titulo: "Empregada de empresa: pede na empresa",
          texto: "A empregada pede na empresa, a partir de 28 dias antes do parto, com atestado médico, ou a partir do parto, com a certidão de nascimento ou de natimorto.",
          tipoPrazo: "sem_prazo",
          onde: EMPRESA,
          documentos: ["Atestado médico, se o afastamento começar antes do parto", "Certidão de nascimento ou de natimorto"],
          fonte: INSS,
        },
        {
          titulo: "As demais: no Meu INSS, pela internet",
          texto: "No Meu INSS, procure \"Salário-maternidade urbano\" ou, pra segurada especial, \"Salário-maternidade rural\", e siga as orientações. Precisa de conta gov.br. O pedido é gratuito e não precisa ir ao INSS, salvo se pedirem comprovação. A resposta aparece em \"Consultar pedidos\". Se o sistema estiver fora do ar, ligue 135.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          documentos: [
            "Documento com foto: RG, CIN, CNH ou carteira de trabalho",
            "CPF",
            "Atestado médico original específico pra gestante, se o afastamento começar até 28 dias antes do parto",
            "Guarda: termo de guarda dizendo que é pra fins de adoção",
            "Adoção: a nova certidão de nascimento, emitida depois da decisão judicial",
          ],
          fonte: { ...GOV_URB, nome: "gov.br, serviços Solicitar Salário-Maternidade Urbano e Rural (modificados em 19/08/2026)" },
        },
        {
          titulo: "Prazo pra pedir: até 5 anos do parto",
          texto: "Pela norma do INSS, o salário-maternidade pode ser pedido em até 5 anos do parto, da adoção ou da guarda. Uma medida provisória de 2019 chegou a criar um prazo de 180 dias, mas não virou lei, e a própria norma do INSS diz que ele não teve efeito. A exceção é o pedido do cônjuge quando a mãe falece, que tem prazo próprio.",
          prazo: "até 5 anos",
          tipoPrazo: "regulamento",
          onde: MEU_INSS,
          fonte: { ...IN("art. 357, § 5º"), nome: "IN PRES/INSS 128/2022, art. 357, § 5º, e Portaria DIRBEN/INSS 991/2022, art. 429" },
        },
        {
          titulo: "O INSS tem 30 dias pra conceder",
          texto: "Desde maio de 2026, quando o INSS paga direto, ele tem até 30 dias, contados do pedido, pra conceder. Se passar disso, o benefício é concedido de forma provisória e automática, e o INSS analisa depois. Confirmados os requisitos, vira definitivo; se não, para na hora. O que foi recebido no provisório não é devolvido, salvo má-fé comprovada.",
          prazo: "30 dias do pedido",
          tipoPrazo: "legal",
          fonte: L15415,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que separar pra pedir o salário-maternidade",
    itens: [
      "Documento com foto: RG, CIN, CNH ou carteira de trabalho",
      "CPF",
      "Certidão de nascimento da criança, ou de natimorto",
      "Atestado médico original específico pra gestante, se o afastamento começar antes do parto",
      "Adoção: a nova certidão de nascimento; guarda: o termo dizendo que é pra adoção",
      "Desempregada que precisa dos 12 meses a mais: registro no Sine ou comprovante do seguro-desemprego",
      "Conta gov.br, pra entrar no Meu INSS",
    ],
  },
  cuidados: [
    { titulo: "Página antiga ainda fala em 10 meses", texto: "As páginas de serviço do gov.br e a página do INSS da segurada especial ainda citam a carência de 10 meses. A norma do INSS em vigor diz que não se exige carência de nenhuma segurada nos pedidos desde 5 de abril de 2024." },
    { titulo: "Sem carência, mas com qualidade de segurada", texto: "A isenção é da carência, não do vínculo com o INSS. No parto, na adoção ou na guarda, é preciso ser segurada ou ainda estar no período de graça." },
    { titulo: "O valor está no Meu INSS", texto: "O INSS calcula pelo cadastro de contribuições, o CNIS. A gente mostra a regra e não faz a conta de ninguém." },
    { titulo: "O pedido é gratuito", texto: "O serviço do gov.br diz que o pedido é gratuito e feito pela internet." },
  ],
  faq: [
    { p: "Salário-maternidade: quem tem direito?", r: "Quem é segurada do INSS no parto, na adoção ou na guarda pra adoção: empregada, doméstica, avulsa, MEI, contribuinte individual, facultativa, segurada especial e a desempregada no período de graça. Homem que adota também." },
    { p: "Salário-maternidade precisa de carência?", r: "Não. Desde 5 de abril de 2024, depois da decisão do STF na ADI 2.110, a norma do INSS não exige carência de nenhuma segurada. Continua sendo preciso ter a qualidade de segurada." },
    { p: "Salário-maternidade para desempregada: tem direito?", r: "Tem, se o parto acontece no período de graça, em geral até 12 meses depois de parar de contribuir, com extensões previstas na lei. Quem paga é o INSS, qualquer que seja o motivo da saída do emprego." },
    { p: "Salário-maternidade MEI: como pedir?", r: "A dona do MEI é contribuinte individual e pede no Meu INSS, em \"Salário-maternidade urbano\". Não precisa de carência. A empregada de um MEI também pede direto no INSS." },
    { p: "Quem paga o salário-maternidade: a empresa ou o INSS?", r: "A empresa paga a empregada com carteira e desconta das contribuições. O INSS paga direto as demais: doméstica, avulsa, empregada de MEI, autônoma, facultativa, segurada especial, adoção e desempregada." },
    { p: "Qual o prazo para pedir o salário-maternidade?", r: "Pela norma do INSS, até 5 anos depois do parto, da adoção ou da guarda. O prazo de 180 dias de uma medida provisória de 2019 não virou lei e não vale." },
    { p: "Salário-maternidade demora quanto tempo para sair?", r: "Quando o INSS paga direto, a lei dá até 30 dias contados do pedido. Se passar, o benefício é concedido de forma provisória e automática, e o INSS confere os requisitos depois." },
  ],
  ajuda: "Pra dúvida sobre o pedido, ligue 135, do INSS, de segunda a sábado, das 7h às 22h. Se a empresa não pagar o salário-maternidade da empregada, procure o sindicato da categoria, a Defensoria Pública, se não tiver como pagar advogado, ou um advogado trabalhista. Se o INSS negar o benefício, a Defensoria Pública ou um advogado podem orientar. Este guia organiza as regras e aponta a norma. Ele não substitui o atendimento do INSS.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a certidão de nascimento, o atestado e os documentos que o INSS pede, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Como o INSS confere hoje a condição de segurada especial sem a carência: a lei ainda fala em 12 meses de atividade rural (art. 39, parágrafo único) e não lemos regra do INSS sobre isso.",
    "Se o INSS revê sozinho o pedido negado por falta de carência antes de 9 de julho de 2025, ou se é preciso pedir de novo.",
    "O texto da IN PRES/INSS 188/2025 no Diário Oficial: o link deu erro. Lemos as mudanças no texto consolidado da IN 128 no portal do INSS.",
    "Prazo e caminho do recurso contra a decisão do INSS.",
    "Se o salário-maternidade conta como renda no Bolsa Família.",
    "O que significa cada situação do pedido no Meu INSS, como \"em análise\" ou \"cessado\".",
    "Regras do servidor público, que tem regime próprio.",
  ],
  relacionados: ["direitos-da-gestante-e-pre-natal", "bebe-nasceu-registro-e-documentos", "licenca-paternidade-quantos-dias", "virei-autonomo-mei-e-carne-leao", "seguro-desemprego-quem-tem-direito"],
};
