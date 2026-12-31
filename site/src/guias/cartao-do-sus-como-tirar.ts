// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/cartaoSus.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de
// docs/pesquisa/guia-cartao-sus.md (lidos na fonte oficial em 29/11/2026: Lei 14.534/2023, Lei 13.460/2017 e
// Lei 13.445/2017 no Planalto; Portaria de Consolidação GM/MS nº 1/2017 compilada e Portarias GM/MS 2.236/2021,
// 12.263/2026 e 12.301/2026 na Saúde Legis do Ministério da Saúde; páginas do Meu SUS Digital, do WEB Atendimento
// SUS e notícias do Ministério da Saúde). Portaria é norma regulamentar, por isso as regras dela aparecem como regra do órgão.
import type { GuiaSite } from "../data/tipos";
import { guiaCartaoSus as app } from "../../../app/src/data/guias/cartaoSus";

const APP = { nome: "App Meu SUS Digital (ou meususdigital.saude.gov.br)", url: "https://meususdigital.saude.gov.br" };
const UNIDADE = { nome: "Unidade de saúde ou Secretaria Municipal de Saúde" };

export const guia: GuiaSite = {
  slug: "cartao-do-sus-como-tirar",
  ordem: 41,
  categoria: "documentos-e-golpe",
  app,
  pergunta: "Cartão do SUS: como tirar, ver no celular e imprimir",
  tituloSeo: "Cartão do SUS: 2ª via pelo CPF, como tirar e imprimir",
  descricao: "O CPF virou o número do cartão do SUS. A 2ª via digital sai no app Meu SUS Digital; o cartão novo e o impresso, na unidade de saúde. Passo a passo.",
  resumo: "O Cartão Nacional de Saúde, o cartão do SUS, passou a usar o CPF como número principal. A versão digital fica no app Meu SUS Digital. Cartão novo, correção de dado e cartão impresso são feitos na unidade de saúde.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "coracao",
  tema: "saude",
  secoes: [
    {
      id: "cpf",
      curto: "CPF",
      nome: "O número é o CPF?",
      resumo: "O que mudou no cartão",
      titulo: "O número do SUS é o CPF",
      passos: [
        { de: "A lei põe o CPF no cartão do SUS" },
        { de: "Nas regras do SUS, o CPF vem primeiro" },
        { de: "O cartão novo mostra nome e CPF" },
        { de: "No serviço público, o CPF basta" },
      ],
    },
    {
      id: "digital",
      curto: "No celular",
      nome: "Cartão no celular",
      resumo: "2ª via no Meu SUS Digital",
      titulo: "O cartão no celular (2ª via pelo CPF)",
      intro: "A 2ª via digital é a do app Meu SUS Digital, do Ministério da Saúde. Ele entra com a conta gov.br, que usa o CPF.",
      passos: [
        { de: "O cartão digital fica no Meu SUS Digital", onde: APP },
        { de: "Onde ver o número no app", onde: APP },
        { de: "O app não faz cartão novo" },
        { de: "Endereço e nome social se atualizam no app", onde: APP },
        { de: "Nome e data de nascimento se corrigem na Receita", onde: { nome: "Receita Federal, pros dados do CPF" } },
        { de: "Cartão de familiar no mesmo app", onde: APP },
      ],
    },
    {
      id: "presencial",
      curto: "Presencial",
      nome: "Tirar ou imprimir",
      resumo: "Na unidade de saúde",
      titulo: "Tirar o cartão novo ou imprimir",
      intro: "O cadastro é responsabilidade do município. Cartão novo, correção e impressão são presenciais.",
      passos: [
        { de: "Cartão novo: na unidade de saúde", onde: UNIDADE },
        { de: "Corrigir dados: documento com foto e comprovante", onde: UNIDADE },
        { de: "Cartão impresso: também na unidade", onde: UNIDADE },
        { de: "Quem cadastra é o município" },
        { de: "O endereço é o de casa" },
      ],
    },
    {
      id: "atendimento",
      curto: "Sem cartão",
      nome: "Estou sem o cartão",
      resumo: "O atendimento não para",
      titulo: "Sem o cartão, posso ser atendido?",
      intro: "A regra do Ministério da Saúde diz o que não pode impedir o atendimento. A identificação pode ser feita depois.",
      passos: [
        { de: "Sem o cartão, com outro documento" },
        { de: "Na urgência, nem o outro documento" },
        { de: "Sem certidão nem CPF: número provisório" },
        { de: "Quando não dá pra identificar a pessoa" },
      ],
    },
    {
      id: "estrangeiro",
      curto: "Estrangeiro",
      nome: "Estrangeiro ou sem CPF",
      resumo: "Migrante tem acesso à saúde pública",
      titulo: "Estrangeiro e quem não tem CPF",
      passos: [
        { de: "Migrante tem acesso à saúde pública" },
        { de: "Quem não usa CPF fica com o número do cartão" },
        { de: "Quem não mora no Brasil: o país de residência" },
      ],
    },
    {
      id: "bebe",
      curto: "Bebê",
      nome: "Bebê e criança",
      resumo: "O CPF na certidão e a caderneta no app",
      titulo: "Recém-nascido e criança",
      passos: [
        { de: "O CPF do bebê vai na certidão" },
        { de: "Antes do registro: número provisório" },
        { de: "A caderneta da criança no app", onde: APP },
      ],
    },
  ],
  checklist: {
    titulo: "O que levar na unidade de saúde",
    itens: [
      "Documento de identificação com foto",
      "Comprovante de endereço",
      "Número do CPF",
      "Número do cartão do SUS antigo, se tiver",
      "Pro bebê: certidão de nascimento, com o CPF",
      "Pro app: conta gov.br sua e, pra caderneta, a da criança",
    ],
  },
  cuidados: [
    { titulo: "O app não emite cartão novo", texto: "Pelo Meu SUS Digital você vê e mostra o cartão, mas cartão novo e correção de dado são feitos na unidade de saúde." },
    { titulo: "Dois números de cartão pode ser normal", texto: "Uma pessoa pode ter mais de um número por causa de atualização do cadastro. O Ministério diz que o que começa com 7 é o cadastro principal." },
    { titulo: "Sem cartão não é motivo pra negar atendimento", texto: "A regra do Ministério da Saúde diz que não ter ou não levar o cartão não impede o atendimento, e que na urgência não se exige nem outro documento." },
    { titulo: "Nome errado se corrige na Receita", texto: "Nome, nome da mãe e data de nascimento vêm do CPF. A correção desses dados é na Receita Federal, não na unidade de saúde." },
  ],
  faq: [
    { p: "Cartão do SUS: como tirar?", r: "Na unidade de saúde ou na Secretaria Municipal de Saúde, com documentos pessoais e comprovante de endereço. O cartão novo não sai pelo app. Hoje o número principal é o CPF." },
    { p: "Cartão do SUS: tem 2ª via pelo CPF?", r: "A 2ª via digital fica no app Meu SUS Digital, que entra com a conta gov.br, ligada ao CPF. O cartão novo mostra nome e CPF. A 2ª via impressa é feita na unidade de saúde." },
    { p: "Cartão SUS digital: onde fica?", r: "No app Meu SUS Digital, em Perfil, no ícone do cartão. O Ministério da Saúde diz que a versão digital vale o mesmo que a impressa em todo o Brasil." },
    { p: "Cartão do SUS: como imprimir?", r: "A impressão é feita presencialmente, num estabelecimento de saúde. O Ministério diz que não é preciso imprimir, porque o cartão fica no formato digital." },
    { p: "Cartão SUS: como consultar o número?", r: "No Meu SUS Digital, em Perfil, no ícone do cartão: virando o cartão aparecem a foto, o número e o QR Code. Se aparecerem dois números, o que começa com 7 é o principal." },
    { p: "Sem o cartão do SUS, posso ser atendido?", r: "Pela regra do Ministério da Saúde, sim: não ter o cartão, não levar ou não saber o número não impede o atendimento, se você se identificar com outro documento. Na urgência, nem isso é exigido." },
    { p: "Estrangeiro pode ter cartão do SUS?", r: "A Lei de Migração garante ao migrante acesso à saúde pública sem discriminação. Quem não tem CPF é identificado pelo número do cartão do SUS, o CNS." },
  ],
  ajuda: "Pra cartão novo, correção de dado e cartão impresso, procure a unidade de saúde ou a Secretaria Municipal de Saúde. Pra problema no app, o formulário Fale com o Meu SUS Digital, em Perfil. Pra dado do CPF, a Receita Federal. Se o atendimento for negado por falta do cartão, você pode procurar a Ouvidoria-Geral do SUS ou, se não tem como pagar advogado, a Defensoria Pública. Este guia organiza as regras e aponta a fonte. Ele não substitui o atendimento da unidade de saúde.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a foto do cartão do SUS e dos outros documentos da família. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Lista nacional fechada de documentos pro cartão novo: não achamos. O Ministério fala em documentos pessoais e comprovante de endereço.",
    "Se dá pra imprimir o cartão sozinho a partir do app: as páginas lidas não dizem.",
    "A notícia do Ministério da Saúde de 19/09/2025 sobre estrangeiros em trânsito sem CPF: na conferência de 11/12/2026 não achamos de novo o endereço dela. A de 16/09/2025, lida, fala só em estrangeiros, indígenas e ribeirinhos identificados pelo CNS.",
    "O prazo de 1 ano do cadastro temporário está numa notícia do Ministério de 2025, não nas portarias lidas.",
    "Nível da conta gov.br pra editar dados no app: uma página do Ministério fala em ouro; a do serviço no gov.br aceita bronze, prata ou ouro.",
    "Horário, agendamento e documentos que cada município pede pro cadastro.",
    "Se o turista tem a mesma garantia da Lei de Migração: a lei fala em migrante, e não lemos norma do SUS específica pra turista.",
  ],
  relacionados: ["bebe-nasceu-registro-e-documentos", "direitos-da-gestante-e-pre-natal", "nova-carteira-de-identidade-cin", "plano-de-saude-negou-cobertura", "perdi-meus-documentos"],
};
