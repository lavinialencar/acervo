// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/mudancaEndereco.ts
// (reconferido na fonte em 18/11/2026). Os inline seguem docs/pesquisa/guia-mudanca-endereco.md:
// a exceção do servidor removido é [li na fonte]; CPF, INSS, MEI e o canal do TSE são [terceiro],
// por isso entram como orientação, sem prazo.
import type { GuiaSite } from "../data/tipos";
import { guiaMudancaEndereco as app } from "../../../app/src/data/guias/mudancaEndereco";

const CE = { nome: "Código Eleitoral (Lei 4.737/1965), art. 55, §2º", url: "http://www.planalto.gov.br/ccivil_03/leis/l4737.htm", consultadoEm: "2026-11-18", status: "lido" as const };

export const guia: GuiaSite = {
  slug: "mudei-de-endereco",
  ordem: 7,
  categoria: "casa",
  app,
  pergunta: "Mudei de endereço: quem preciso avisar e com que prazo",
  tituloSeo: "Mudei de endereço: carro, CNH, título de eleitor e CPF",
  descricao: "Carro: 30 dias no mesmo município, imediato se mudou de cidade. CNH sem prazo em dias na lei. Título: 3 meses no endereço e fecha 150 dias antes da eleição.",
  resumo: "Quase nada na mudança de endereço tem prazo em lei. O que tem é o carro e o título de eleitor. O resto é aviso que evita problema: notificação que vai pro endereço velho, carta que não chega.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-18",
  desenho: "casa",
  tema: "moradia",
  pressa: [
    { ancora: "carro", titulo: "Tenho carro", sub: "CRLV, CNH e multa" },
    { ancora: "titulo", titulo: "Título de eleitor", sub: "quando dá pra transferir" },
    { ancora: "avisos", titulo: "CPF, INSS e MEI", sub: "quem mais avisar" },
    { ancora: "documentos", titulo: "Lista de documentos", sub: "pra marcar e imprimir" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir do dia da mudança",
    rotuloData: "Quando você se mudou?",
    nota: "Coloque a data e a gente mostra o dia de cada prazo que conta da mudança. Nada sai do seu aparelho.",
    marcos: [
      { quando: "logo", titulo: "Mudou de cidade: pedir novo CRLV", tipoPrazo: "legal", ancora: "carro" },
      { quando: "30 dias", dias: 30, titulo: "Mesma cidade: avisar o endereço novo do carro", tipoPrazo: "legal", ancora: "carro" },
      { quando: "3 meses", meses: 3, titulo: "Já pode pedir a transferência do título", tipoPrazo: "legal", ancora: "titulo" },
      { quando: "150 dias antes", titulo: "Fecha o pedido de transferência do título antes da eleição", tipoPrazo: "legal", ancora: "titulo" },
    ],
  },
  secoes: [
    {
      id: "carro",
      curto: "Carro e CNH",
      titulo: "Carro e carteira de motorista",
      intro: "Atenção: o carro e a CNH não têm o mesmo prazo. A lei dá 30 dias só pro documento do carro, e só quando a mudança é dentro da mesma cidade.",
      passos: [
        {
          de: "Atualizar o CRLV, mesmo município",
          titulo: "Mudou dentro da mesma cidade: 30 dias pro carro",
          prazo: "30 dias",
          onde: { nome: "Detran do seu estado" },
          texto: "Se a mudança foi dentro do mesmo município, você tem 30 dias pra informar o endereço novo ao Detran. O documento do carro (CRLV) só muda no próximo licenciamento.",
        },
        {
          de: "Atualizar o CRLV, mudança de município",
          titulo: "Mudou de cidade: novo CRLV logo",
          prazo: "imediato",
          onde: { nome: "Detran do seu estado" },
          texto: "Se você foi pra outro município, o pedido de novo documento do carro deve ser feito logo. A lei não dá número de dias, diz que a providência é imediata.",
        },
        {
          de: "Risco de multa por cadastro desatualizado",
          titulo: "CNH: sem prazo em dias, mas com multa",
          texto: "Pra CNH, o Código de Trânsito não fixa número de dias. Mas deixar o cadastro do carro ou da habilitação desatualizado é infração leve, com multa de R$ 88,38.",
        },
        {
          de: "Notificação vale mesmo com endereço velho",
          titulo: "A notificação de multa vai pro endereço velho e vale",
          texto: "Se uma notificação de trânsito voltar porque o endereço está desatualizado, ela é considerada válida pra todos os efeitos. Manter o endereço em dia é o que evita isso.",
        },
      ],
    },
    {
      id: "titulo",
      curto: "Título",
      titulo: "Título de eleitor",
      intro: "Transferir o título só é preciso se você quer votar na cidade nova.",
      passos: [
        {
          de: "Transferir o título de eleitor",
          titulo: "Quando dá pra transferir o título",
          prazo: "fecha 150 dias antes da eleição",
          texto: "Precisa ter passado 1 ano da inscrição ou da última transferência, e você precisa morar há pelo menos 3 meses no endereço novo. O pedido não é recebido nos 150 dias antes de qualquer eleição.",
        },
        {
          titulo: "Servidor público removido não espera o prazo",
          texto: "Servidor público, civil ou militar, removido por necessidade do serviço, e a família dele, ficam dispensados do 1 ano e dos 3 meses.",
          tipoPrazo: "legal",
          fonte: CE,
        },
        {
          titulo: "Onde pedir",
          texto: "Segundo terceiros, o pedido sai pelo autoatendimento do eleitor, no site ou no app do TSE. Não conseguimos abrir as páginas do TSE pra confirmar.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "TSE, autoatendimento do eleitor", url: "https://www.tse.jus.br" },
          fonte: { nome: "Orientação do TSE, citada por terceiros", consultadoEm: "2026-11-18", status: "orientacao" },
        },
      ],
    },
    {
      id: "avisos",
      curto: "Outros avisos",
      titulo: "Quem mais avisar",
      intro: "Aqui não achamos prazo em dias. São avisos que evitam correspondência perdida e convocação que não chega.",
      passos: [
        {
          de: "Correios não reenviam sua correspondência",
          titulo: "Os Correios não mandam suas cartas pro endereço novo",
          texto: "Não achamos serviço dos Correios que redirecione a correspondência. A Caixa Postal é outra coisa: um endereço de retirada na agência. O jeito é avisar direto banco, Receita, INSS e assinaturas.",
        },
        {
          titulo: "CPF na Receita",
          texto: "Existe o dever de manter o CPF atualizado, endereço incluído, mas não achamos prazo em dias. Segundo terceiros, a atualização sai pelo e-CAC, pelo serviço Meu CPF no gov.br ou pela declaração do Imposto de Renda.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Receita Federal, Meu CPF (gov.br)" },
          fonte: { nome: "Orientação da Receita Federal, citada por terceiros", consultadoEm: "2026-11-18", status: "orientacao" },
        },
        {
          titulo: "INSS, se você recebe benefício",
          texto: "O INSS orienta manter o cadastro em dia, porque usa o endereço pra mandar convocação, como perícia e prova de vida. Não achamos prazo em dias nem a norma exata. A atualização é pelo Meu INSS ou pelo 135.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Meu INSS (site ou app) ou telefone 135", url: "https://meu.inss.gov.br" },
          fonte: { nome: "Orientação do INSS, citada por terceiros", consultadoEm: "2026-11-18", status: "orientacao" },
        },
        {
          titulo: "MEI",
          texto: "Segundo terceiros, o MEI muda o endereço de graça pelo Portal do Empreendedor, na área de quem já é MEI, e não há prazo formal pra isso. Não reconferimos na fonte oficial.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Portal do Empreendedor (gov.br)", url: "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor" },
          fonte: { nome: "Orientação citada por terceiros", consultadoEm: "2026-10-05", status: "orientacao" },
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter à mão",
    itens: [
      "Comprovante de residência novo",
      "CRLV do carro",
      "CNH",
      "Título de eleitor",
      "Lista de quem te manda correspondência: banco, Receita, INSS, assinaturas",
    ],
  },
  cuidados: [
    { titulo: "Carro e CNH não têm o mesmo prazo", texto: "Os 30 dias da lei são do documento do carro, na mudança dentro da mesma cidade. Pra CNH, a lei não fixa dias, mas a multa por cadastro desatualizado é a mesma." },
    { titulo: "Endereço velho não livra da multa", texto: "Notificação de trânsito devolvida por endereço desatualizado vale. Você pode perder o prazo de defesa sem ter visto o papel." },
    { titulo: "Título: 1 ano desde a última vez", texto: "Se você transferiu o título há menos de 1 ano, ainda não dá pra transferir de novo, salvo o servidor removido." },
    { titulo: "Correios não seguem você", texto: "Não conte com a correspondência indo sozinha pro endereço novo. Avise cada remetente." },
  ],
  faq: [
    { p: "Mudança de endereço no título de eleitor é obrigatória?", r: "Só se você quer votar na cidade nova. Pra transferir, precisa de 1 ano desde a inscrição ou a última transferência e de 3 meses morando no endereço novo." },
    { p: "Qual era o prazo pra transferir o título de eleitor em 2026?", r: "Pra eleição de 2026, o pedido fechou em 7 de maio de 2026, segundo fontes que repetem a resolução do TSE. Não conseguimos ler a resolução. A regra da lei é fechar 150 dias antes de cada eleição." },
    { p: "Dá pra transferir o título de eleitor online?", r: "Segundo terceiros, sim, pelo autoatendimento do eleitor no site ou no app do TSE. Não conseguimos abrir as páginas do TSE pra confirmar." },
    { p: "Qual o prazo pra mudar o endereço do carro?", r: "30 dias, se a mudança foi dentro do mesmo município. Se você mudou de cidade, o novo CRLV deve ser pedido logo, sem número de dias." },
    { p: "Qual o prazo pra mudar o endereço da CNH?", r: "O Código de Trânsito não fixa número de dias pra CNH. Mas deixar o cadastro desatualizado é infração leve, com multa de R$ 88,38." },
    { p: "Como fazer a mudança de endereço do MEI?", r: "Segundo terceiros, pelo Portal do Empreendedor, de graça, sem prazo formal. Não reconferimos na fonte oficial." },
    { p: "Os Correios mandam minhas cartas pro endereço novo?", r: "Não achamos esse serviço nas páginas oficiais dos Correios. A Caixa Postal é um endereço de retirada na agência, não redirecionamento." },
    { p: "Mudança de endereço da internet: tenho que pagar multa de fidelidade?", r: "No regulamento de consumidor da Anatel, em vigor desde 1º de setembro de 2025, a mudança de endereço aparece como item que o contrato tem que informar: o prazo e o procedimento. Não achamos ali regra própria sobre multa na mudança. A multa por sair antes do fim da fidelidade é proporcional ao tempo que falta, não pode passar do benefício recebido e é proibida quando a operadora descumpre obrigação do contrato ou da lei." },
    { p: "Mudança de endereço renova a fidelidade?", r: "O regulamento da Anatel proíbe a renovação automática de oferta com fidelidade e proíbe a operadora de pôr o consumidor em outra oferta sem autorização expressa dele. Pela decisão da Anatel no Acórdão 389, de 2024, a renovação vale quando o consumidor autoriza antes e de forma expressa. A fidelidade é de no máximo 12 meses, salvo pra empresa." },
    { p: "Mudança de endereço corta o Bolsa Família?", r: "O MDS manda atualizar o [Cadastro Único](/guias/cadastro-unico-como-fazer) sempre que houver mudança, e o endereço está na lista, além da atualização a cada 24 meses. Sem atualização, diz o ministério, os benefícios podem ser bloqueados, suspensos ou cancelados. A atualização é no posto do Cadastro Único da cidade." },
    { p: "Mudei de endereço e tenho arma registrada: o que fazer?", r: "Pra levar a arma ao endereço novo, o proprietário pede guia de tráfego à Polícia Federal, se a arma está no Sinarm, ou ao Comando do Exército, se está no Sigma. A guia só autoriza o transporte, com a arma desmuniciada e no percurso autorizado. O decreto manda quem tem porte comunicar a mudança de domicílio imediatamente ao órgão que expediu o porte." },
  ],
  ajuda: "Procure o Detran do seu estado pra dúvida sobre CRLV e CNH, o cartório eleitoral ou o TSE pro título, a Receita pro CPF e o INSS se você recebe benefício. Se uma multa chegou no endereço velho e o prazo passou, procure a Defensoria Pública ou um advogado. Este guia organiza os passos e aponta a lei. Ele não substitui o órgão de cada caso.",
  appTexto: "No Acervo, você marca o dia da mudança e o app cria a pendência dos 30 dias pra atualizar o endereço do carro, o prazo da mudança dentro da mesma cidade. Comprovante de residência, CNH, CRLV e título ficam guardados no seu celular, sem conta.",
  naoVerificado: [
    ...(app.naoVerificado ?? []),
    "A data exata de 2026 (7 de maio) na Resolução TSE 23.760/2026: o TSE recusou a leitura automatizada.",
    "Se o prazo de 100 dias do Código Eleitoral (art. 55, §1º, I) ainda vale ao lado dos 150 dias da Lei das Eleições.",
    "Se existe prazo de 30 dias pra CNH em norma do Detran ou do Contran.",
    "O canal de transferência do título no site e no app do TSE.",
  ],
  relacionados: ["como-recorrer-de-multa", "virei-autonomo-mei-e-carne-leao", "perdi-meus-documentos"],
};
