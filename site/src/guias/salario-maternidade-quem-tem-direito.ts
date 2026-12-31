// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/salarioMaternidade.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-salario-maternidade.md (lidos na fonte oficial em
// 29/11/2026: Lei 8.213/1991, Lei 15.415/2026, Lei 15.371/2026 e Decreto 3.048/1999 no Planalto; decisão da
// ADI 2.110 no portal do STF; IN PRES/INSS 128/2022 e Portaria DIRBEN/INSS 991/2022 consolidadas no Portal IN
// do INSS; páginas do INSS e serviços do gov.br).
// Carência: a lei impressa ainda fala em 10 contribuições, mas o STF derrubou essa exigência e a norma do INSS
// em vigor não exige carência de nenhuma segurada. A decisão do STF entra como "sem_prazo", nunca como prazo
// da lei. Nenhum valor de benefício é calculado aqui, de propósito.
import type { GuiaSite } from "../data/tipos";
import { guiaSalarioMaternidade as app } from "../../../app/src/data/guias/salarioMaternidade";

const MEU_INSS = { nome: "Meu INSS (site ou app) ou telefone 135", url: "https://meu.inss.gov.br" };
const EMPRESA = { nome: "Setor de pessoal ou RH da empresa" };

export const guia: GuiaSite = {
  slug: "salario-maternidade-quem-tem-direito",
  ordem: 44,
  categoria: "familia",
  app,
  pergunta: "Salário-maternidade: quem tem direito e como pedir",
  tituloSeo: "Salário-maternidade: quem tem direito, carência e prazo",
  descricao: "120 dias, pagos pela empresa ou pelo INSS. Desde 2024, nenhuma segurada precisa de carência. Ponha a data do parto e veja os prazos do pedido.",
  resumo: "É o benefício de 120 dias de quem se afasta do trabalho por parto, adoção ou guarda pra adoção. A empresa paga a empregada com carteira; o INSS paga as demais. Desde 2024, por uma decisão do STF que o INSS aplica, nenhuma segurada precisa de carência. O valor aparece no Meu INSS: a gente não faz essa conta.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "berco",
  tema: "bebe",
  linha: {
    titulo: "Contado da data do parto",
    resumo: "A partir da data do parto",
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
      resumo: "Empregada, MEI, autônoma, rural",
      titulo: "Quem tem direito ao salário-maternidade",
      intro: "O salário-maternidade é um benefício da Previdência. Recebe quem é segurada (ou segurado) do INSS no dia do parto, da adoção ou da guarda pra adoção, e se afasta do trabalho.",
      passos: [
        { de: "120 dias, por parto, adoção ou guarda pra adoção", prazo: "120 dias" },
        { de: "Quem pode pedir: cada tipo de segurada" },
        { de: "Precisa se afastar do trabalho" },
        { de: "Mãe com menos de 16 anos também recebe" },
      ],
    },
    {
      id: "carencia",
      curto: "Carência",
      nome: "Precisa de carência?",
      resumo: "Não, desde abril de 2024",
      titulo: "Precisa de carência? Não, desde abril de 2024",
      intro: "Carência é o número mínimo de contribuições pra ter um benefício. A lei ainda fala em 10 contribuições pra algumas seguradas, mas o STF derrubou essa exigência e o INSS deixou de cobrar.",
      passos: [
        { de: "Nenhuma segurada precisa de carência" },
        { de: "O que o STF decidiu" },
        { de: "Ainda precisa ter a qualidade de segurada" },
        { de: "A página de serviço do gov.br ainda fala em 10 meses" },
        { de: "Pedido negado antes por falta de carência" },
      ],
    },
    {
      id: "quem-paga",
      curto: "Quem paga",
      resumo: "A empresa ou o INSS",
      titulo: "Quem paga: a empresa ou o INSS",
      passos: [
        { de: "Empregada com carteira: a empresa paga", onde: EMPRESA },
        { de: "O INSS paga direto às demais", onde: MEU_INSS },
        { de: "O valor: a regra, sem a conta", onde: MEU_INSS },
        { de: "Tem 13º, pago com a última parcela" },
      ],
    },
    {
      id: "mei",
      curto: "MEI e autônoma",
      resumo: "Contribuinte individual e facultativa",
      titulo: "MEI, autônoma e facultativa",
      passos: [
        { de: "A MEI é contribuinte individual", onde: MEU_INSS },
        { de: "Empregada de um MEI pede no INSS, não na empresa", onde: MEU_INSS },
        { de: "Contribuição paga em atraso" },
      ],
    },
    {
      id: "desempregada",
      curto: "Desempregada",
      nome: "Estou desempregada",
      resumo: "O período de graça",
      titulo: "Desempregada: o período de graça",
      intro: "Quem parou de trabalhar ou de contribuir continua segurada do INSS por um tempo. É o período de graça. Se o parto vem dentro dele, há direito ao salário-maternidade.",
      passos: [
        { de: "Até 12 meses depois de parar de contribuir", prazo: "até 12 meses" },
        { de: "O INSS paga, seja qual for o motivo da saída", onde: MEU_INSS },
        { de: "Começa no dia do parto" },
      ],
    },
    {
      id: "adocao",
      curto: "Adoção",
      nome: "Adoção e guarda",
      resumo: "120 dias, pagos pelo INSS",
      titulo: "Adoção e guarda pra adoção",
      passos: [
        { de: "120 dias, pagos pelo INSS", onde: MEU_INSS, prazo: "120 dias" },
        { de: "Um benefício só por adoção" },
        { de: "O termo de guarda tem de dizer que é pra adoção" },
      ],
    },
    {
      id: "duracao",
      curto: "Duração",
      nome: "Quando dura mais ou menos",
      resumo: "Internação, aborto e casos especiais",
      titulo: "Quando o benefício dura mais, ou menos",
      passos: [
        { de: "Internação de mais de 2 semanas: 120 dias depois da alta", prazo: "120 dias após a alta" },
        { de: "Síndrome congênita do vírus Zika: mais 60 dias", prazo: "mais 60 dias" },
        { de: "Mais 2 semanas, com atestado, em caso excepcional", prazo: "até 2 semanas" },
        { de: "Aborto não criminoso: 2 semanas; natimorto: 120 dias", prazo: "2 semanas ou 120 dias" },
      ],
    },
    {
      id: "outros",
      curto: "Outros casos",
      resumo: "Gêmeos, dois empregos e falecimento",
      titulo: "Gêmeos, dois empregos, auxílio-doença e falecimento",
      passos: [
        { de: "Gêmeos: um benefício; dois empregos: um por emprego" },
        { de: "Não junta com o auxílio por incapacidade" },
        { de: "Se a mãe, ou quem tinha o benefício, falecer", onde: MEU_INSS, prazo: "até o fim do benefício original" },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      resumo: "Na empresa ou no Meu INSS",
      titulo: "Como pedir, o prazo e a resposta",
      passos: [
        { de: "Empregada de empresa: pede na empresa", onde: EMPRESA },
        { de: "As demais: no Meu INSS, pela internet", onde: MEU_INSS },
        { de: "Prazo pra pedir: até 5 anos do parto", onde: MEU_INSS, prazo: "até 5 anos" },
        { de: "O INSS tem 30 dias pra conceder", prazo: "30 dias do pedido" },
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
    { titulo: "Sem carência, mas com qualidade de segurada", texto: "A isenção é da carência, não do vínculo com o INSS. No parto, na [adoção](/guias/adocao-como-adotar) ou na guarda, é preciso ser segurada ou ainda estar no período de graça." },
    { titulo: "O valor está no Meu INSS", texto: "O INSS calcula pelo cadastro de contribuições, o CNIS. A gente mostra a regra e não faz a conta de ninguém." },
    { titulo: "O pedido é gratuito", texto: "O serviço do gov.br diz que o pedido é gratuito e feito pela internet." },
  ],
  faq: [
    { p: "Salário-maternidade: quem tem direito?", r: "Quem é segurada do INSS no parto, na adoção ou na guarda pra adoção: empregada, doméstica, avulsa, [MEI](/guias/virei-autonomo-mei-e-carne-leao), contribuinte individual, facultativa, segurada especial e a desempregada no período de graça. Homem que adota também." },
    { p: "Salário-maternidade precisa de carência?", r: "Não. Desde 5 de abril de 2024, depois da decisão do STF na ADI 2.110, a norma do INSS não exige carência de nenhuma segurada. Continua sendo preciso ter a qualidade de segurada." },
    { p: "Salário-maternidade para desempregada: tem direito?", r: "Tem, se o parto acontece no período de graça, em geral até 12 meses depois de parar de contribuir, com extensões previstas na lei. Quem paga é o INSS, qualquer que seja o motivo da saída do emprego." },
    { p: "Salário-maternidade MEI: como pedir?", r: "A dona do MEI é contribuinte individual e pede no Meu INSS, em \"Salário-maternidade urbano\". Não precisa de carência. A empregada de um MEI também pede direto no INSS." },
    { p: "Quem paga o salário-maternidade: a empresa ou o INSS?", r: "A empresa paga a empregada com carteira e desconta das contribuições. O INSS paga direto as demais: doméstica, avulsa, empregada de MEI, autônoma, facultativa, segurada especial, adoção e desempregada." },
    { p: "Qual o prazo para pedir o salário-maternidade?", r: "Pela norma do INSS, até 5 anos depois do parto, da adoção ou da guarda. O prazo de 180 dias de uma medida provisória de 2019 não virou lei e não vale." },
    { p: "Salário-maternidade demora quanto tempo para sair?", r: "Quando o INSS paga direto, a lei dá até 30 dias contados do pedido. Se passar, o benefício é concedido de forma provisória e automática, e o INSS confere os requisitos depois." },
  ],
  ajuda: "Pra dúvida sobre o pedido, ligue 135, do INSS, de segunda a sábado, das 7h às 22h. Se a empresa não pagar o salário-maternidade da empregada, procure o sindicato da categoria, a Defensoria Pública, se não tiver como pagar advogado, ou um advogado trabalhista. Se o INSS negar o benefício, a Defensoria Pública ou um advogado podem orientar. Este guia organiza as regras e aponta a norma. Ele não substitui o atendimento do INSS.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a certidão de nascimento, o atestado e os documentos que o INSS pede. O app avisa o que vence, como a validade de um documento.",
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
