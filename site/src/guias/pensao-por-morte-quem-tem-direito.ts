// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/pensaoPorMorte.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de
// docs/pesquisa/guia-pensao-por-morte.md (lidos na fonte oficial em 29/11/2026: Lei 8.213/1991, Lei 15.108/2025,
// Emenda Constitucional 103/2019 e Decreto 3.048/1999 no Planalto; notícia do STF sobre a ADI 7051; IN PRES/INSS
// 128/2022 e Portaria DIRBEN/INSS 991/2022 consolidadas no Portal IN do INSS; páginas do INSS e serviços do gov.br).
// A tabela de duração pela idade é a da Portaria ME 424/2020, lida na IN 128 e na página do INSS, pra óbitos
// desde 1º/01/2021. A regra das cotas aparece como regra: nenhum valor nem cota de ninguém é calculado aqui.
import type { GuiaSite } from "../data/tipos";
import { guiaPensaoPorMorte as app } from "../../../app/src/data/guias/pensaoPorMorte";

const MEU_INSS = { nome: "Meu INSS (site ou app) ou telefone 135", url: "https://meu.inss.gov.br" };

export const guia: GuiaSite = {
  slug: "pensao-por-morte-quem-tem-direito",
  ordem: 45,
  categoria: "perda-e-luto",
  app,
  pergunta: "Pensão por morte: quem tem direito e por quanto tempo",
  tituloSeo: "Pensão por morte: quem tem direito, prazo e duração",
  descricao: "Pedida em até 90 dias do óbito, ou 180 pro filho menor de 16, a pensão conta desde a morte. Ponha a data do óbito e veja o prazo e quanto tempo dura.",
  resumo: "É o benefício do INSS pra quem dependia de quem morreu. Pro filho, em regra, vai até os 21 anos. Pro cônjuge, dura 4 meses se faltavam 18 contribuições ou 2 anos de união; fora isso, depende da idade no dia do óbito e é vitalícia a partir dos 45 anos, pra óbitos desde 2021. Não exige carência, mas a pessoa precisava ser segurada no dia da morte. O valor aparece no Meu INSS: a gente não faz essa conta.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "flor",
  tema: "luto",
  pressa: [
    { ancora: "quem", titulo: "Quem tem direito", sub: "a ordem das classes" },
    { ancora: "prazo", titulo: "Prazo pra pedir", sub: "90 ou 180 dias" },
    { ancora: "duracao", titulo: "Quanto tempo dura", sub: "a tabela pela idade" },
    { ancora: "uniao", titulo: "União estável", sub: "como provar" },
  ],
  linha: {
    titulo: "Contado da data do óbito",
    rotuloData: "Quando foi o óbito?",
    nota: "Os 90 e os 180 dias decidem desde quando a pensão é paga: depois deles o direito continua, mas a pensão conta do dia do pedido. Os 4 meses valem só pro cônjuge nos casos da lei. Nada sai do seu aparelho.",
    marcos: [
      { quando: "90 dias", dias: 90, titulo: "Pedir pra receber desde o óbito: todos, menos o filho menor de 16", tipoPrazo: "legal", ancora: "prazo" },
      { quando: "4 meses", meses: 4, titulo: "Fim da pensão do cônjuge, se faltavam 18 contribuições ou 2 anos de união", tipoPrazo: "legal", ancora: "duracao" },
      { quando: "180 dias", dias: 180, titulo: "Pedir pra receber desde o óbito: filho menor de 16", tipoPrazo: "legal", ancora: "prazo" },
    ],
  },
  secoes: [
    {
      id: "quem",
      curto: "Quem tem direito",
      titulo: "Quem tem direito e em que ordem",
      intro: "A lei divide os dependentes em três classes. Havendo alguém numa classe, as classes seguintes ficam de fora. Dentro da mesma classe, todos dividem em partes iguais.",
      passos: [
        { de: "1ª classe: cônjuge, companheiro e filhos" },
        { de: "2ª classe: os pais, se não houver ninguém da 1ª" },
        { de: "3ª classe: irmãos, se não houver pais" },
        { de: "Enteado, menor tutelado e menor sob guarda" },
        { de: "Ex-cônjuge que recebia pensão alimentícia" },
        { de: "Quem perde o direito" },
      ],
    },
    {
      id: "requisitos",
      curto: "Quem morreu",
      titulo: "O que se exige de quem morreu",
      passos: [
        { de: "Não exige carência" },
        { de: "Precisava ser segurada no dia da morte" },
        { de: "Já tinha direito a se aposentar" },
        { de: "Vale a lei da data da morte" },
      ],
    },
    {
      id: "prazo",
      curto: "Prazo",
      titulo: "Prazo pra pedir e desde quando a pensão é paga",
      intro: "O prazo não tira o direito. Ele decide desde quando a pensão é paga.",
      passos: [
        { de: "Até 90 dias: a pensão conta do dia do óbito", onde: MEU_INSS, prazo: "até 90 dias" },
        { de: "Filho menor de 16: até 180 dias", onde: MEU_INSS, prazo: "até 180 dias" },
        { de: "Depois do prazo: conta do dia do pedido" },
        { de: "Filho que nasce depois da morte" },
        { de: "Outro dependente aparece depois" },
        { de: "Morte presumida e desaparecimento", prazo: "6 meses de ausência" },
      ],
    },
    {
      id: "duracao",
      curto: "Duração",
      titulo: "Quanto tempo dura a pensão",
      intro: "Pro filho e o irmão, até os 21 anos. Pro cônjuge ou companheiro, depende das contribuições, do tempo de casamento ou união e da idade no dia do óbito.",
      passos: [
        { de: "Filho e irmão: até os 21 anos", prazo: "até 21 anos" },
        { de: "Cônjuge: 4 meses, se faltavam 18 contribuições ou 2 anos de união", prazo: "4 meses" },
        { de: "Morte por acidente: vale a tabela pela idade" },
        { de: "A tabela pela idade, pra óbitos desde 2021" },
        { de: "Óbito até 31/12/2020: a tabela antiga da lei" },
        { de: "Cônjuge inválido ou com deficiência" },
        { de: "Casar de novo" },
      ],
    },
    {
      id: "cotas",
      curto: "Cotas",
      titulo: "As cotas: a regra do valor, sem a conta",
      intro: "A gente não calcula a pensão de ninguém. O valor aparece no Meu INSS. Esta é a regra da Emenda Constitucional 103, pra óbitos desde 14 de novembro de 2019.",
      passos: [
        { de: "Cota familiar de 50%, mais 10 pontos por dependente", onde: MEU_INSS },
        { de: "A cota que acaba não passa pros outros" },
        { de: "Com dependente inválido ou com deficiência: 100%" },
        { de: "Não fica abaixo de um salário mínimo" },
        { de: "O STF manteve essa regra" },
        { de: "Tem 13º" },
      ],
    },
    {
      id: "acumular",
      curto: "Acumular",
      titulo: "Pensão junto com aposentadoria ou outra pensão",
      passos: [
        { de: "Duas pensões de cônjuge no mesmo regime: não" },
        { de: "Pensão com aposentadoria: pode, com redução no outro benefício" },
        { de: "Direito de antes da reforma de 2019" },
        { de: "Pensão do cônjuge com pensão de filho: pode" },
        { de: "Pensão com seguro-desemprego: pode" },
      ],
    },
    {
      id: "uniao",
      curto: "União estável",
      titulo: "União estável: como provar",
      passos: [
        { de: "Companheiro tem o mesmo lugar do cônjuge" },
        { de: "Prova em documento, não só testemunha", prazo: "até 24 meses antes do óbito" },
        { de: "Pra tabela pela idade, prova de 2 anos de união" },
        { de: "Os documentos que servem de prova" },
        { de: "União de mesmo sexo" },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      titulo: "Como pedir a pensão",
      passos: [
        { de: "No Meu INSS, pela internet", onde: MEU_INSS },
        { de: "Segurado especial: trabalhador rural e pescador artesanal" },
        { de: "Certidão de que ninguém recebe pensão", onde: MEU_INSS },
      ],
    },
  ],
  checklist: {
    titulo: "O que separar pra pedir a pensão",
    itens: [
      "Certidão de óbito, ou a decisão da morte presumida",
      "Documento com foto da pessoa que morreu e de cada dependente: RG, CIN, CNH ou carteira de trabalho",
      "Certidão de casamento, ou pelo menos dois documentos que provem a união estável",
      "Certidão de nascimento dos filhos",
      "Pais e irmãos: documentos que provem a dependência econômica",
      "Se o INSS pedir: carteira de trabalho, carnês e outros comprovantes de contribuição de quem morreu",
      "Representante: procuração ou termo de tutela, curatela ou guarda",
      "Morte por acidente de trabalho: a página do INSS manda ver a Comunicação de Acidente de Trabalho (CAT)",
    ],
  },
  cuidados: [
    { titulo: "Passou dos 90 dias? O direito continua", texto: "O prazo muda só desde quando a pensão é paga. Depois dele, a pensão conta do dia do pedido." },
    { titulo: "A tabela de idades mudou em 2021", texto: "Pra óbitos desde 1º/01/2021, a pensão do cônjuge é vitalícia a partir de 45 anos, com 18 contribuições e 2 anos de união. Textos antigos ainda falam em 44." },
    { titulo: "Menor sob guarda: lei e Emenda dizem coisas diferentes", texto: "A lei, desde março de 2025, inclui o menor sob guarda judicial. A Emenda Constitucional 103 e a página do INSS falam só em enteado e menor tutelado." },
    { titulo: "O valor está no Meu INSS", texto: "O INSS calcula pelo cadastro de contribuições. A gente mostra a regra das cotas e não faz a conta de ninguém." },
  ],
  faq: [
    { p: "Pensão por morte: quem tem direito?", r: "Primeiro cônjuge, companheiro e filho menor de 21 anos, ou inválido, ou com deficiência. Sem ninguém desse grupo, os pais, e depois os irmãos, que precisam provar a dependência econômica." },
    { p: "Qual o prazo para pedir pensão por morte?", r: "Pedindo em até 90 dias do óbito, ou 180 dias pro filho menor de 16, a pensão é paga desde o dia da morte. Depois disso o direito continua, mas a pensão conta do dia do pedido." },
    { p: "Quando a pensão por morte é vitalícia?", r: "Pro cônjuge ou companheiro, em óbitos desde 2021, quando ele tinha 45 anos ou mais no dia da morte, a pessoa tinha 18 contribuições e a união durava 2 anos ou mais. Se a morte foi por acidente ou doença do trabalho, basta a idade. Abaixo dos 45, dura um prazo fixo pela idade." },
    { p: "Pensão por morte: o filho recebe até quantos anos?", r: "Até os 21 anos, se não for emancipado. Filho inválido ou com deficiência intelectual, mental ou grave recebe enquanto durar a condição." },
    { p: "Pode acumular pensão por morte e aposentadoria?", r: "Pode. Recebe-se inteiro o benefício mais vantajoso e uma parte do outro, por faixas de salário mínimo da Emenda Constitucional 103. A regra não vale pra quem já tinha os dois direitos antes de 13/11/2019." },
    { p: "Quanto tempo de união estável tem direito a pensão por morte?", r: "Com menos de 2 anos de união, ou menos de 18 contribuições, a pensão do companheiro dura 4 meses, salvo morte por acidente ou doença do trabalho. Com 2 anos ou mais, vale a tabela pela idade. A união precisa de prova em documento." },
    { p: "Quem recebe pensão por morte pode casar novamente?", r: "A lista de causas de fim da pensão, na lei e na norma do INSS, não inclui novo casamento. O que a lei proíbe é receber duas pensões de cônjuge do INSS ao mesmo tempo." },
  ],
  ajuda: "Pra dúvida sobre o pedido, ligue 135, do INSS, de segunda a sábado, das 7h às 22h. Se o INSS negar a pensão, ou se a união estável ou a dependência precisar ser reconhecida na Justiça, procure a Defensoria Pública, se não tiver como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui o atendimento do INSS.",
  appTexto: "Este guia é só do site. No app Acervo, o guia de quando morre um familiar cria, a partir da data do óbito, as pendências dos 90 e dos 180 dias pra pedir a pensão, e guarda no celular, sem conta, a certidão de óbito e os outros documentos.",
  naoVerificado: [
    "Como o INSS aplica a lei de 2025 ao menor sob guarda judicial, diante da Emenda Constitucional 103: não achamos norma do INSS sobre isso.",
    "O texto da Portaria ME 424/2020 no Diário Oficial: lemos a tabela na norma e na página do INSS, que citam a portaria. Também não achamos portaria mais nova com outras idades, o que não prova que não exista.",
    "Se os 180 dias do filho nascido depois do óbito contam do óbito ou do nascimento.",
    "A página do serviço de pensão por morte rural no gov.br: não abrimos.",
    "Prazo e caminho do recurso contra a decisão do INSS, e quanto tempo o INSS leva pra decidir: o gov.br diz \"não estimado ainda\".",
    "Pensão de servidor público e de militar, que têm regras próprias.",
    "Se a pensão por morte conta como renda no Bolsa Família ou no BPC.",
  ],
  relacionados: ["o-que-fazer-quando-alguem-morre", "revisao-da-aposentadoria-prazo", "inventario-extrajudicial", "uniao-estavel-como-fazer", "como-dar-entrada-na-aposentadoria", "salario-maternidade-quem-tem-direito"],
};
