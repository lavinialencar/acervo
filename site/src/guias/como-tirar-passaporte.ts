// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de passaporte, então todo passo
// é inline. Os fatos vêm de docs/pesquisa/guia-passaporte.md (lidos na fonte oficial em 29/11/2026:
// páginas da Polícia Federal no gov.br, Instrução Normativa DG/PF 173/2020 na página da PF, Decreto 5.978/2006
// e Código Eleitoral no Planalto). Os valores em reais são os da página oficial da PF naquela data.
// O decreto é norma regulamentar, por isso os prazos dele aparecem como regra do órgão.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const SERVICO_URL = "https://www.gov.br/pt-br/servicos/obter-passaporte-comum-para-brasileiro";
const PF = { nome: "Polícia Federal, serviço Obter passaporte (gov.br)", url: SERVICO_URL, consultadoEm: D, status: "lido" as const };
const DOCS = { nome: "Polícia Federal, Documentação necessária do passaporte", url: "https://www.gov.br/pf/pt-br/assuntos/passaporte/documentacao/lista-brasileiro", consultadoEm: D, status: "lido" as const };
const FAQ = { nome: "Polícia Federal, Dúvidas frequentes do passaporte", url: "https://www.gov.br/pf/pt-br/assuntos/passaporte/duvidas", consultadoEm: D, status: "lido" as const };
const IN = (art: string) => ({ nome: `Instrução Normativa DG/PF 173/2020, ${art}`, url: "https://www.gov.br/pf/pt-br/assuntos/passaporte/legislacao/instrucao-normativa-173", consultadoEm: D, status: "lido" as const });
const DEC = (art: string) => ({ nome: `Decreto 5.978/2006, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/decreto/d5978.htm", consultadoEm: D, status: "lido" as const });
const SERVICO = { nome: "gov.br, Obter passaporte (Polícia Federal)", url: SERVICO_URL };

export const guia: GuiaSite = {
  slug: "como-tirar-passaporte",
  ordem: 33,
  categoria: "documentos-e-golpe",
  pergunta: "Como tirar passaporte: passo a passo, documentos e valor",
  tituloSeo: "Como tirar passaporte: valor, documentos e agendamento",
  descricao: "Formulário, taxa de R$ 257,25 e atendimento presencial na Polícia Federal. Entrega em até 6 dias úteis e cancelamento se não buscar em 90 dias.",
  resumo: "Quem emite o passaporte no Brasil é a Polícia Federal. O pedido começa pela internet, com formulário, taxa e agendamento, mas o atendimento é sempre presencial, inclusive pra criança.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "passaporte",
  pressa: [
    { ancora: "passos", titulo: "Quero tirar agora", sub: "formulário, taxa e agendamento" },
    { ancora: "crianca", titulo: "É pra criança", sub: "a autorização dos pais" },
    { ancora: "taxa", titulo: "Quanto custa", sub: "a taxa e a urgência" },
    { ancora: "documentos", titulo: "Lista de documentos", sub: "pra marcar e imprimir" },
  ],
  linha: {
    titulo: "Os prazos, do pagamento da taxa à entrega",
    rotuloData: "Quando você pagou a taxa?",
    nota: "A data calculada é só a da validade da taxa, que conta do pagamento. Os outros prazos contam do atendimento no posto. Nada sai do seu aparelho.",
    marcos: [
      { quando: "depois de compensar", titulo: "Pagamento compensado: já dá pra agendar", tipoPrazo: "sem_prazo", ancora: "taxa" },
      { quando: "6 dias úteis", titulo: "Passaporte pronto no posto, contados do atendimento", tipoPrazo: "regulamento", ancora: "passos" },
      { quando: "90 dias", titulo: "Não buscou: o passaporte é cancelado", tipoPrazo: "regulamento", ancora: "passos" },
      { quando: "5 anos", meses: 60, titulo: "Taxa paga e não usada deixa de valer", tipoPrazo: "regulamento", ancora: "taxa" },
    ],
  },
  secoes: [
    {
      id: "quem",
      curto: "Quem pode",
      titulo: "Quem emite e quem pode tirar",
      passos: [
        {
          titulo: "Quem emite é a Polícia Federal",
          texto: "No Brasil, o passaporte comum é pedido à Polícia Federal, pelo serviço Obter passaporte, no gov.br. A PF diz que esse é o único site oficial pro pedido e que não é preciso pagar assessoria. Fora do país, o pedido é com o Ministério das Relações Exteriores.",
          tipoPrazo: "sem_prazo",
          onde: SERVICO,
          fonte: { ...PF, nome: "Polícia Federal, serviço Obter passaporte e Dúvidas frequentes (gov.br)" },
        },
        {
          titulo: "Estar em dia com a eleição e o serviço militar",
          texto: "Quem tinha entre 18 e 70 anos na última eleição precisa ter votado, justificado ou pago a multa, nos dois turnos se houve. Quem fez 18 anos depois da eleição precisa ter tirado o título. Homem que faz de 19 a 45 anos no ano precisa estar em dia com o serviço militar. A PF confere isso sozinha nas bases do TSE e do Serviço Militar, e a pendência aparece já no agendamento. Menor de 18 anos e quem não é alfabetizado ficam dispensados da parte eleitoral.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("art. 20"), nome: "Decreto 5.978/2006, art. 20, IN DG/PF 173/2020, art. 15, e Polícia Federal, Documentação necessária" },
        },
        {
          titulo: "Nome sujo e dívida com a Receita não impedem",
          texto: "Segundo a PF, negativação no Serasa ou pendência com a Receita Federal não impedem o passaporte, porque nenhuma lei prevê isso. Processo na Justiça pode impedir, se houver ordem de impedimento ou restrição. Se você responde a processo e não sabe se há restrição, a PF orienta consultar a Vara do processo.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ,
        },
      ],
    },
    {
      id: "passos",
      curto: "Passo a passo",
      titulo: "Passo a passo, do formulário à entrega",
      intro: "Quase tudo começa pela internet, mas ninguém tira passaporte sem ir à PF: o atendimento presencial é obrigatório pra todos, de qualquer idade, e não vale procuração.",
      passos: [
        {
          titulo: "Preencher o formulário",
          texto: "O formulário fica no serviço Obter passaporte, no gov.br, e gera o protocolo e a taxa. Tudo o que você informar é conferido depois com os documentos. A PF avisa que campo em branco atrasa a entrega e que informação falsa pode ser crime de falsidade ideológica.",
          tipoPrazo: "sem_prazo",
          onde: SERVICO,
          fonte: PF,
        },
        {
          titulo: "Pagar a taxa e agendar o atendimento",
          texto: "Depois que o pagamento compensa, você agenda no mesmo serviço. O passaporte pronto fica no mesmo posto do atendimento, então a escolha do posto vale pras duas idas. Cada CPF só pode ter 1 agendamento por vez: pra marcar outro, é preciso cancelar o anterior.",
          tipoPrazo: "sem_prazo",
          onde: SERVICO,
          fonte: { ...PF, nome: "Polícia Federal, serviço Obter passaporte e Dúvidas frequentes (gov.br)" },
        },
        {
          titulo: "Ir ao posto com os documentos originais",
          texto: "No dia marcado, você leva os documentos em via original: cópia não é aceita, nem autenticada. O atendente confere tudo, colhe as digitais e a foto e informa a data de entrega. Os originais são devolvidos depois da conferência.",
          tipoPrazo: "sem_prazo",
          documentos: ["Documento de identidade original", "CPF válido", "Passaporte anterior, se ainda estiver válido", "Certidão de casamento ou divórcio, se mudou de nome"],
          fonte: { ...DEC("art. 21"), nome: "Decreto 5.978/2006, art. 21, e Polícia Federal, Documentação necessária" },
        },
        {
          titulo: "Quais documentos de identidade servem",
          texto: "Servem RG de qualquer estado, CNH mesmo vencida (se tiver o local de nascimento), passaporte brasileiro antigo, carteira de trabalho, carteira de conselho profissional e identidade digital com validação por QR Code. Boletim de ocorrência e protocolo de pedido de RG não servem. O documento precisa ter nome completo, data e cidade de nascimento e nome dos pais. O CPF tem de estar válido, inclusive o de criança: CPF suspenso ou cancelado impede o passaporte.",
          tipoPrazo: "sem_prazo",
          fonte: DOCS,
        },
        {
          titulo: "Buscar o passaporte em até 6 dias úteis",
          texto: "O passaporte é entregue no posto em até 6 dias úteis depois do atendimento, com conferência das digitais. A página do serviço fala em 6 a 10 dias úteis em geral. O andamento pode ser acompanhado no próprio serviço.",
          prazo: "até 6 dias úteis",
          tipoPrazo: "regulamento",
          onde: SERVICO,
          fonte: IN("art. 52"),
        },
        {
          titulo: "Não buscou em 90 dias, é cancelado",
          texto: "Passaporte pronto e não retirado em 90 dias é cancelado. A página da PF diz que a taxa paga se perde.",
          prazo: "90 dias",
          tipoPrazo: "regulamento",
          fonte: { ...DEC("art. 29"), nome: "Decreto 5.978/2006, art. 29, e serviço Obter passaporte" },
        },
      ],
    },
    {
      id: "taxa",
      curto: "Quanto custa",
      titulo: "Quanto custa e como pagar",
      intro: "O valor é o mesmo em todo o país. Os números abaixo são os que a página da Polícia Federal mostrava em 29/11/2026.",
      passos: [
        {
          titulo: "Taxa comum: R$ 257,25",
          texto: "É a taxa de qualquer pedido de passaporte comum, segundo a página da PF em 29/11/2026. As taxas são fixadas em tabela aprovada pelos Ministérios da Justiça e das Relações Exteriores.",
          tipoPrazo: "sem_prazo",
          fonte: { ...PF, nome: "Polícia Federal, serviço Obter passaporte (gov.br), e Decreto 5.978/2006, art. 30" },
        },
        {
          titulo: "Como pagar",
          texto: "O pagamento é pelo PagTesouro: Pix, cartão, carteira digital ou boleto. No Pix, a página do serviço diz que a compensação é imediata; as Dúvidas frequentes falam em poucos minutos, podendo chegar a 24 horas úteis conforme o banco. No boleto, o agendamento só abre 72 horas úteis depois da data do pagamento. No cartão de crédito, a PF informa uma taxa extra de R$ 7,69 à vista. Transferência bancária não é reconhecida.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ,
        },
        {
          titulo: "Urgência e emergência têm taxa extra",
          texto: "Quem comprova com documento que não pode esperar o prazo normal pode ter passaporte de urgência, entregue em até 72 horas úteis, ou de emergência, entregue em até 24 horas e válido por 1 ano. Os dois têm taxa adicional de R$ 77,17, gerada no atendimento. A PF avisa que o de emergência não é aceito por todos os países. Todas as capitais têm posto que emite.",
          prazo: "até 72 horas úteis ou 24 horas",
          tipoPrazo: "regulamento",
          fonte: { ...FAQ, nome: "Polícia Federal, Dúvidas frequentes do passaporte, e IN DG/PF 173/2020, art. 60" },
        },
        {
          titulo: "A taxa paga vale por 5 anos",
          texto: "Se você pagou e não usou, a taxa ainda serve por 5 anos a contar do pagamento. Depois disso, ela não vale mais e também não pode ser devolvida.",
          prazo: "5 anos do pagamento",
          tipoPrazo: "regulamento",
          fonte: FAQ,
        },
      ],
    },
    {
      id: "crianca",
      curto: "Criança",
      titulo: "Passaporte de criança e adolescente",
      intro: "A criança vai ao atendimento em qualquer idade. O que muda é a autorização dos pais e, na entrega, quem precisa ir.",
      passos: [
        {
          titulo: "Precisa da autorização dos pais",
          texto: "Pra menor de 18 anos, o decreto proíbe emitir passaporte sem autorização expressa dos dois pais ou do responsável legal. Basta um quando o outro morreu ou perdeu o poder familiar, comprovado por certidão ou decisão judicial, ou quando só um está na certidão. Se os pais não concordam, o passaporte só sai com decisão judicial. Menor emancipado não precisa de autorização, se comprovar a emancipação por certidão ou outro documento aceito pela PF. Escritura sozinha não serve.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DEC("art. 27"), nome: "Decreto 5.978/2006, art. 27, e Polícia Federal, Documentação necessária" },
        },
        {
          titulo: "Um dos pais não pode ir",
          texto: "Se os dois vão, assinam no atendimento o Formulário Simples, preenchido em casa. Se um não pode ir, a assinatura dele no formulário precisa de firma reconhecida em cartório, ou ele faz procuração pública, ou particular com firma reconhecida. Documento do pai ou da mãe ausente não substitui o reconhecimento de firma, e assinatura digital, mesmo pelo gov.br, também não.",
          tipoPrazo: "sem_prazo",
          fonte: { ...DOCS, nome: "Polícia Federal, Documentação necessária e Dúvidas frequentes" },
        },
        {
          titulo: "Nenhum dos pais no atendimento",
          texto: "De 16 a 18 anos, o adolescente pode ir sem os pais, com o formulário assinado por eles e com as firmas reconhecidas. Em qualquer idade, os pais podem fazer procuração pública pra um adulto, que acompanha a criança no atendimento.",
          tipoPrazo: "sem_prazo",
          fonte: { ...IN("arts. 22 a 24"), nome: "IN DG/PF 173/2020, arts. 22 a 24, e Polícia Federal, Documentação necessária" },
        },
        {
          titulo: "A autorização vale por 1 ano",
          texto: "A autorização ou a procuração só é aceita se foi feita, ou teve a firma reconhecida, há menos de 1 ano.",
          prazo: "menos de 1 ano",
          tipoPrazo: "regulamento",
          fonte: IN("art. 30"),
        },
        {
          titulo: "A autorização de viagem pode vir impressa",
          texto: "No formulário, os pais escolhem o tipo. O Tipo 1 imprime no passaporte a autorização pra viajar com os dois ou com um deles. O Tipo 2 permite também viajar desacompanhado. O Tipo 3 não imprime autorização, e aí a viagem sem os dois pais pede uma autorização à parte. Depois do atendimento, mudar o tipo só com passaporte novo.",
          tipoPrazo: "sem_prazo",
          fonte: DOCS,
        },
        {
          titulo: "Foto, documento e entrega",
          texto: "Menor de 5 anos leva uma foto 5x7 recente, com fundo branco, e mesmo assim precisa ir ao atendimento. Menor de 12 anos pode usar a certidão de nascimento como documento de identidade. Na entrega, menor de 12 não precisa ir: o passaporte sai pro responsável, com o documento original da criança. De 12 a 16 anos, vai com um responsável.",
          tipoPrazo: "sem_prazo",
          documentos: ["Certidão de nascimento ou identidade da criança", "CPF da criança", "Autorização dos pais", "Documento de identidade de quem acompanha", "Foto 5x7 com fundo branco, se tiver menos de 5 anos"],
          fonte: { ...DOCS, nome: "Polícia Federal, Documentação necessária e serviço Obter passaporte" },
        },
      ],
    },
    {
      id: "validade",
      curto: "Validade",
      titulo: "Validade e renovação",
      passos: [
        {
          titulo: "Adulto: 10 anos, sem prorrogação",
          texto: "O passaporte comum vale no máximo 10 anos, e esse prazo não pode ser prorrogado.",
          prazo: "10 anos",
          tipoPrazo: "regulamento",
          fonte: DEC("art. 38, I"),
        },
        {
          titulo: "Criança: a validade depende da idade",
          texto: "Até 1 ano incompleto, vale 1 ano. De 1 a 2 anos, vale 2 anos. De 2 a 3, 3 anos. De 3 a 4, 4 anos. De 4 a 18 anos incompletos, 5 anos.",
          tipoPrazo: "regulamento",
          fonte: IN("art. 61, § 2º"),
        },
        {
          titulo: "Não existe renovação",
          texto: "A PF diz que no Brasil não há previsão de renovar nem revalidar passaporte. Venceu, o caminho é pedir um novo, com os mesmos passos.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ,
        },
        {
          titulo: "Mercosul a turismo: a identidade serve",
          texto: "Em viagem a turismo pra países do Mercosul, a PF diz que o passaporte é dispensado com carteira de identidade emitida há menos de 10 anos e com foto que ainda identifique. CNH, carteira de conselho e certidão não servem. Pra trabalho, estudo ou moradia, é preciso passaporte.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ,
        },
      ],
    },
    {
      id: "perdi",
      curto: "Perda ou roubo",
      titulo: "Perdi o passaporte ou roubaram",
      intro: "Se outros documentos foram junto, como RG e CNH, veja também o guia de documentos perdidos.",
      passos: [
        {
          titulo: "Avisar a Polícia Federal logo",
          texto: "O decreto diz que o titular comunica imediatamente à autoridade que emite a perda, o furto, o roubo ou a destruição do passaporte, e também se ele for encontrado depois.",
          prazo: "imediato",
          tipoPrazo: "regulamento",
          fonte: DEC("art. 33"),
        },
        {
          titulo: "Roubo ou furto: ocorrência policial e taxa comum",
          texto: "Se o passaporte ainda válido foi roubado ou furtado, você leva ao atendimento a ocorrência ou a certidão policial que cite o roubo ou o furto. Nesse caso, só a taxa comum é cobrada.",
          tipoPrazo: "sem_prazo",
          documentos: ["Ocorrência ou certidão policial que cite o roubo ou furto"],
          fonte: DOCS,
        },
        {
          titulo: "Perda: comunicação de ocorrência e taxa adicional",
          texto: "Se o passaporte ainda válido foi perdido, destruído ou ficou retido com embaixada ou empresa, não precisa ir à Polícia Civil: você preenche e imprime a comunicação de ocorrência da PF e entrega no atendimento. Aí há taxa adicional, e a página da PF indica total de R$ 514,50, pela Portaria 927/2015 do Ministério da Justiça. Quem mora em região com calamidade pública decretada pelo Congresso paga só a taxa comum.",
          tipoPrazo: "sem_prazo",
          documentos: ["Comunicação de ocorrência, preenchida e impressa"],
          fonte: { ...DOCS, nome: "Polícia Federal, Documentação necessária, e IN DG/PF 173/2020, art. 19" },
        },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o protocolo, o comprovante da taxa e a autorização dos pais, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O texto da Portaria 927/2015 do Ministério da Justiça, que fixa as taxas. Os valores do guia são os da página oficial da Polícia Federal em 29/11/2026.",
    "De que dia contam os 90 dias pra buscar o passaporte: nenhuma das fontes lidas diz.",
    "A autorização de viagem de criança ao exterior feita fora do passaporte, que segue outras normas.",
    "As regras do passaporte pedido no exterior, que são do Ministério das Relações Exteriores.",
  ],
  relacionados: ["perdi-meus-documentos", "titulo-de-eleitor-tirar-e-regularizar", "golpe-do-pix-o-que-fazer", "segunda-via-de-certidao", "bebe-nasceu-registro-e-documentos"],
};
