// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/passaporte.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-passaporte.md (lidos na fonte oficial em 29/11/2026:
// páginas da Polícia Federal no gov.br, Instrução Normativa DG/PF 173/2020 na página da PF, Decreto 5.978/2006
// e Código Eleitoral no Planalto). Os valores em reais são os da página oficial da PF naquela data.
// O decreto é norma regulamentar, por isso os prazos dele aparecem como regra do órgão.
import type { GuiaSite } from "../data/tipos";
import { guiaPassaporte as app } from "../../../app/src/data/guias/passaporte";

const SERVICO_URL = "https://www.gov.br/pt-br/servicos/obter-passaporte-comum-para-brasileiro";
const SERVICO = { nome: "gov.br, Obter passaporte (Polícia Federal)", url: SERVICO_URL };

export const guia: GuiaSite = {
  slug: "como-tirar-passaporte",
  ordem: 33,
  categoria: "documentos-e-golpe",
  app,
  pergunta: "Como tirar passaporte: passo a passo, documentos e valor",
  tituloSeo: "Como tirar passaporte: valor, documentos e agendamento",
  descricao: "Taxa de R$ 257,25, formulário pela internet e atendimento na Polícia Federal, com os documentos. Pronto em até 6 dias úteis e 90 dias pra buscar.",
  resumo: "Quem emite o passaporte no Brasil é a Polícia Federal. O pedido começa pela internet, com formulário, taxa e agendamento, mas o atendimento é sempre presencial, inclusive pra criança.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "passaporte",
  tema: "documentos",
  linha: {
    titulo: "Os prazos, do pagamento da taxa à entrega",
    resumo: "Do pagamento da taxa à entrega",
    rotuloData: "Quando você pagou a taxa?",
    nota: "A data calculada é só a da validade da taxa, que conta do pagamento. Os outros prazos contam do atendimento no posto. Nada sai do seu aparelho.",
    marcos: [
      { quando: "após compensar", titulo: "Pagamento compensado: já dá pra agendar", tipoPrazo: "sem_prazo", ancora: "taxa" },
      { quando: "6 dias úteis", titulo: "Passaporte pronto no posto, contados do atendimento", tipoPrazo: "regulamento", ancora: "passos" },
      { quando: "90 dias", titulo: "Não buscou: o passaporte é cancelado", tipoPrazo: "regulamento", ancora: "passos" },
      { quando: "5 anos", meses: 60, titulo: "Taxa paga e não usada deixa de valer", tipoPrazo: "regulamento", ancora: "taxa" },
    ],
  },
  secoes: [
    {
      id: "quem",
      curto: "Quem pode",
      nome: "Quem pode tirar",
      resumo: "Em dia com a eleição e o serviço militar",
      titulo: "Quem emite e quem pode tirar",
      passos: [
        { de: "Quem emite é a Polícia Federal", onde: SERVICO },
        { de: "Estar em dia com a eleição e o serviço militar" },
        { de: "Nome sujo e dívida com a Receita não impedem" },
      ],
    },
    {
      id: "passos",
      curto: "Passo a passo",
      nome: "Quero tirar agora",
      resumo: "Formulário, taxa e agendamento",
      titulo: "Passo a passo, do formulário à entrega",
      intro: "Quase tudo começa pela internet, mas ninguém tira passaporte sem ir à PF: o atendimento presencial é obrigatório pra todos, de qualquer idade, e não vale procuração.",
      passos: [
        { de: "Preencher o formulário", onde: SERVICO },
        { de: "Pagar a taxa e agendar o atendimento", onde: SERVICO },
        { de: "Ir ao posto com os documentos originais" },
        { de: "Quais documentos de identidade servem" },
        { de: "Buscar o passaporte em até 6 dias úteis", onde: SERVICO, prazo: "até 6 dias úteis" },
        { de: "Não buscou em 90 dias, é cancelado", prazo: "90 dias" },
      ],
    },
    {
      id: "taxa",
      curto: "Quanto custa",
      resumo: "A taxa e a urgência",
      titulo: "Quanto custa e como pagar",
      intro: "O valor é o mesmo em todo o país. Os números abaixo são os que a página da Polícia Federal mostrava em 29/11/2026.",
      passos: [
        { de: "Taxa comum: R$ 257,25" },
        { de: "Como pagar" },
        { de: "Urgência e emergência têm taxa extra", prazo: "até 72 horas úteis ou 24 horas" },
        { de: "A taxa paga vale por 5 anos", prazo: "5 anos do pagamento" },
      ],
    },
    {
      id: "crianca",
      curto: "Criança",
      nome: "É pra criança",
      resumo: "A autorização dos pais",
      titulo: "Passaporte de criança e adolescente",
      intro: "A criança vai ao atendimento em qualquer idade. O que muda é a autorização dos pais e, na entrega, quem precisa ir.",
      passos: [
        { de: "Precisa da autorização dos pais" },
        { de: "Um dos pais não pode ir" },
        { de: "Nenhum dos pais no atendimento" },
        { de: "A autorização vale por 1 ano", prazo: "menos de 1 ano" },
        { de: "A autorização de viagem pode vir impressa" },
        { de: "Foto, documento e entrega" },
      ],
    },
    {
      id: "validade",
      curto: "Validade",
      resumo: "10 anos pra adulto, sem renovação",
      titulo: "Validade e renovação",
      passos: [
        { de: "Adulto: 10 anos, sem prorrogação", prazo: "10 anos" },
        { de: "Criança: a validade depende da idade" },
        { de: "Não existe renovação" },
        { de: "Mercosul a turismo: a identidade serve" },
      ],
    },
    {
      id: "perdi",
      curto: "Perda ou roubo",
      resumo: "Avisar a PF e registrar a ocorrência",
      titulo: "Perdi o passaporte ou roubaram",
      intro: "Se outros documentos foram junto, como RG e CNH, veja também o guia de documentos perdidos.",
      passos: [
        { de: "Avisar a Polícia Federal logo", prazo: "imediato" },
        { de: "Roubo ou furto: ocorrência policial e taxa comum" },
        { de: "Perda: comunicação de ocorrência e taxa adicional" },
      ],
    },
  ],
  checklist: {
    titulo: "O que levar no atendimento",
    itens: [
      "Documento de identidade original (RG, CNH, carteira de trabalho, carteira de conselho ou passaporte antigo)",
      "CPF válido, que pode estar no RG ou na CNH",
      "Passaporte anterior, se ainda estiver válido",
      "Certidão de casamento ou de divórcio, se você mudou de nome",
      "Comprovante eleitoral (votação, justificativa ou multa paga), se o agendamento apontou pendência",
      "Documento militar, se o agendamento apontou pendência",
      "Criança: certidão ou identidade, autorização dos pais e foto 5x7 se tiver menos de 5 anos",
      "Ocorrência policial ou comunicação de ocorrência, se o passaporte válido foi roubado ou perdido",
    ],
  },
  cuidados: [
    { titulo: "Site falso cobra a taxa", texto: "A PF avisa que há anúncios patrocinados imitando o serviço. Na taxa verdadeira, o CNPJ do beneficiário começa com 00.394.494 e o nome é Ministério da Justiça ou Tesouro Nacional. Se for outro, a PF orienta juntar o comprovante, os prints e o endereço da página e procurar a Polícia Civil." },
    { titulo: "Não buscou em 90 dias, perde a taxa", texto: "Passaporte pronto e não retirado em 90 dias é cancelado, e a taxa paga se perde. A entrega é no mesmo posto do atendimento." },
    { titulo: "Não existe renovação", texto: "Passaporte vencido não se renova: é um pedido novo, com formulário, taxa e atendimento." },
    { titulo: "A autorização dos pais vence", texto: "Autorização ou procuração com mais de 1 ano não é aceita pra emitir o passaporte da criança." },
  ],
  faq: [
    { p: "Como tirar passaporte?", r: "Pelo serviço Obter passaporte, da Polícia Federal, no gov.br: preencher o formulário, pagar a taxa, agendar e ir ao posto com os documentos originais. A entrega é no mesmo posto, em até 6 dias úteis depois do atendimento." },
    { p: "Dá pra tirar passaporte online?", r: "Só em parte. Formulário, taxa e agendamento são pela internet, mas o atendimento presencial é obrigatório pra todo mundo, inclusive criança, e não vale procuração." },
    { p: "Como tirar passaporte de criança?", r: "Precisa da autorização expressa dos pais ou do responsável legal. Se os dois vão, assinam o formulário no atendimento. Se um falta, a assinatura dele precisa de firma reconhecida em cartório, ou ele faz procuração. A criança vai ao atendimento em qualquer idade." },
    { p: "Passaporte: qual o valor?", r: "A taxa comum é de R$ 257,25, segundo a página da Polícia Federal em 29/11/2026. Urgência e emergência têm taxa adicional de R$ 77,17. Por perda do passaporte ainda válido, a página indica total de R$ 514,50." },
    { p: "Como fazer o agendamento do passaporte na Polícia Federal?", r: "Depois que o pagamento compensa, no próprio serviço da PF no gov.br. No Pix, a compensação costuma sair em minutos; no boleto, o agendamento só abre 72 horas úteis depois. Cada CPF só pode ter 1 agendamento por vez." },
    { p: "Qual a validade do passaporte?", r: "10 anos pra maior de 18 anos. Pra criança, depende da idade: de 1 a 4 anos de validade até os 4 anos, e 5 anos dos 4 aos 18. O prazo não pode ser prorrogado." },
    { p: "Passaporte vencido dá pra renovar?", r: "Não. A Polícia Federal diz que não existe renovação nem revalidação no Brasil: é preciso pedir um passaporte novo." },
  ],
  ajuda: "Procure o posto da Polícia Federal onde você foi atendido pra dúvida sobre o seu pedido, e o Suporte do serviço no gov.br se o pagamento ou o agendamento travarem. A PF informa que não tem telefone pra passaporte. Se um processo na Justiça impede o passaporte, ou se os pais não concordam com o passaporte da criança, procure a Defensoria Pública ou um advogado. Se pagou a taxa num site falso, procure a Polícia Civil. Este guia organiza as regras e aponta a fonte. Ele não substitui o atendimento da PF.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o protocolo, o comprovante da taxa e a autorização dos pais. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O texto da Portaria 927/2015 do Ministério da Justiça, que fixa as taxas. Os valores do guia são os da página oficial da Polícia Federal em 29/11/2026.",
    "De que dia contam os 90 dias pra buscar o passaporte: nenhuma das fontes lidas diz.",
    "A autorização de viagem de criança ao exterior feita fora do passaporte, que segue outras normas.",
    "As regras do passaporte pedido no exterior, que são do Ministério das Relações Exteriores.",
  ],
  relacionados: ["perdi-meus-documentos", "alistamento-militar-prazo", "certidao-de-antecedentes-criminais", "titulo-de-eleitor-tirar-e-regularizar", "golpe-do-pix-o-que-fazer", "segunda-via-de-certidao", "bebe-nasceu-registro-e-documentos"],
};
