// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Todos os passos vêm de app/src/data/guias/multa.ts, que segue
// docs/pesquisa/hub-vida-adulta-guias-2.md, seção 5 (CTB e Resolução Contran 918/2022, lidos em 05/10/2026).
// Não há passo inline: o que a pesquisa não cobre (negativação, canal de cada órgão) ficou em naoVerificado.
// 29/11/2026: segunda instância corrigida (CTB art. 289: multa da União vai a colegiado especial de JARI, não ao CETRAN)
// e parcelamento lido na Resolução Contran 918/2022; perguntas novas em docs/pesquisa/perguntas/como-recorrer-de-multa.md.
import type { GuiaSite } from "../data/tipos";
import { guiaMulta as app } from "../../../app/src/data/guias/multa";

export const guia: GuiaSite = {
  slug: "como-recorrer-de-multa",
  ordem: 6,
  categoria: "carro-e-transito",
  app,
  pergunta: "Como recorrer de multa de trânsito",
  tituloSeo: "Como recorrer de multa de trânsito e os prazos",
  descricao: "Defesa e indicação do condutor em 30 dias da notificação, recurso à JARI sem pagar antes. Ponha a data da notificação e veja o dia de cada prazo.",
  resumo: "A multa passa por duas notificações e até duas instâncias de recurso. Cada etapa tem um prazo, e quase todos estão escritos na própria notificação. Aqui está a ordem, com a lei de cada um.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "carro",
  tema: "dirigir",
  pressa: [
    { ancora: "autuacao", titulo: "Chegou a primeira notificação", sub: "defesa prévia e condutor" },
    { ancora: "recurso", titulo: "Já veio a multa", sub: "recurso à JARI e à segunda instância" },
    { ancora: "penalidade", titulo: "Quero pagar", sub: "o desconto e o vencimento" },
    { ancora: "linha", titulo: "Prazos", sub: "do primeiro ao último" },
  ],
  linha: {
    titulo: "A linha do tempo, a partir da Notificação da Autuação",
    rotuloData: "Quando chegou a Notificação da Autuação?",
    nota: "Os prazos de defesa, recurso e pagamento estão impressos em cada notificação. Confira sempre a data que está no papel. Nada sai do seu aparelho.",
    marcos: [
      { quando: "30 dias", dias: 30, titulo: "Indicar quem dirigia", tipoPrazo: "legal", ancora: "autuacao" },
      { quando: "data da NA", titulo: "Apresentar a defesa prévia", tipoPrazo: "legal", ancora: "autuacao" },
      { quando: "data da NP", titulo: "Recorrer à JARI ou pagar com 20% de desconto", tipoPrazo: "legal", ancora: "recurso" },
      { quando: "30 dias da JARI", titulo: "Recorrer à segunda instância", tipoPrazo: "legal", ancora: "recurso" },
    ],
  },
  secoes: [
    {
      id: "autuacao",
      curto: "1ª notificação",
      titulo: "A primeira notificação: a autuação",
      intro: "A Notificação da Autuação (NA) avisa que houve uma infração. Ainda não é a cobrança. É nesta fase que você indica quem dirigia e apresenta a defesa prévia.",
      passos: [
        {
          de: "Notificação da Autuação (NA)",
          titulo: "Chegou a Notificação da Autuação",
          texto: "O órgão tem 30 dias, contados do auto de infração, pra expedir a NA. Se não expedir, o processo é arquivado. A NA traz o prazo pra defesa, que é de no mínimo 30 dias. Se ela voltar porque seu endereço está desatualizado, continua valendo. A notificação eletrônica vale 30 dias depois do envio.",
        },
        {
          de: "Indicar o condutor",
          titulo: "Indicar quem dirigia",
          prazo: "30 dias",
          texto: "Se não era você ao volante, há 30 dias contados da NA pra indicar o condutor. Quando o carro é de empresa e ela não indica quem dirigia, recebe uma segunda multa, de 2 vezes o valor da original, e a original continua valendo.",
        },
        {
          de: "Defesa prévia",
          titulo: "Apresentar a defesa prévia",
          prazo: "o prazo da NA",
          texto: "A defesa prévia vai no mesmo prazo escrito na NA, de no mínimo 30 dias. A lei não exige documento do órgão que autuou pra você apresentar a defesa.",
        },
      ],
    },
    {
      id: "penalidade",
      curto: "2ª notificação",
      titulo: "A segunda notificação: a penalidade",
      intro: "A Notificação da Penalidade (NP) é a multa de fato. Ela traz o valor, a data pra pagar e a data pra recorrer.",
      passos: [
        {
          de: "Notificação da Penalidade (NP)",
          titulo: "Chegou a Notificação da Penalidade",
          texto: "O órgão tem até 180 dias da infração pra mandar a NP, ou 360 dias se você apresentou defesa. Passado esse prazo, perde o direito de aplicar a multa. A NP traz a data final pra recorrer e pra pagar, sempre com no mínimo 30 dias.",
        },
        {
          de: "Valor a pagar",
          titulo: "Quanto se paga e o desconto",
          texto: "Pagando até o vencimento da NP, você paga 80% do valor. O desconto de 40% é só pra quem aderiu ao SNE antes da NA e não apresentou defesa nem recurso. Depois do vencimento, entra Selic mais 1%. A gente não calcula o valor da sua multa.",
        },
      ],
    },
    {
      id: "recurso",
      curto: "Recurso",
      titulo: "Recorrer da multa",
      intro: "São duas instâncias: primeiro a JARI, depois o CETRAN, ou um colegiado especial de JARI se a multa é de órgão da União, como a PRF. Recorrer não obriga a pagar antes.",
      passos: [
        {
          de: "Recurso à JARI",
          titulo: "Recurso à JARI",
          prazo: "a data da NP",
          texto: "O recurso vai no prazo escrito na NP. Enquanto ele não é julgado, a multa fica suspensa, então dá pra recorrer sem pagar. A JARI tem até 24 meses pra julgar. Se você pagou e depois ganhou, o valor volta corrigido.",
        },
        {
          de: "Recurso à segunda instância",
          titulo: "Recurso à segunda instância",
          prazo: "30 dias",
          texto: "Se a JARI negar, há 30 dias contados da decisão dela pra recorrer. Multa de órgão estadual ou municipal, como o Detran, o DER e a prefeitura, vai ao CETRAN do estado. Multa de órgão da União, como a PRF e o DNIT, vai a um colegiado especial de presidentes de JARI. A segunda instância tem até 24 meses pra julgar; se não julgar nesse prazo, o órgão perde o direito de punir.",
        },
      ],
    },
    {
      id: "pontos",
      curto: "Pontos",
      titulo: "Pontos na carteira",
      passos: [
        {
          de: "Pontuação na CNH",
          titulo: "Quantos pontos suspendem a CNH",
          texto: "Cada infração vale 7, 5, 4 ou 3 pontos. A CNH é suspensa ao somar, em 12 meses, 20 pontos com duas ou mais gravíssimas, 30 pontos com uma gravíssima, ou 40 pontos sem nenhuma gravíssima. A suspensão só vem depois de um processo em que você pode se defender.",
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Notificação da Autuação (NA), com a data",
      "Notificação da Penalidade (NP), com a data",
      "Formulário de indicação de condutor",
      "Protocolo da defesa prévia e de cada recurso",
      "Comprovante de pagamento",
      "Comprovante de adesão ao SNE, se tiver",
      "Comunicação de venda do veículo, se for o caso",
      "Extrato da pontuação na CNH",
    ],
  },
  cuidados: [
    { titulo: "Endereço velho não livra da notificação", texto: "Notificação devolvida porque o endereço está desatualizado vale do mesmo jeito. O prazo corre mesmo que o papel não chegue em você." },
    { titulo: "Recorrer não exige pagar antes", texto: "O recurso à JARI suspende a multa. Se você preferir pagar e recorrer, e ganhar, o valor volta corrigido." },
    { titulo: "O desconto de 40% tem condição", texto: "Ele vale só pra quem aderiu ao SNE antes da NA e não apresentou defesa nem recurso. A regra geral é pagar 80% até o vencimento." },
    { titulo: "Cada prazo conta de uma data diferente", texto: "A defesa conta da NA, o recurso à JARI está na NP, e o recurso à segunda instância conta da decisão da JARI. Anote a data de cada papel." },
  ],
  faq: [
    { p: "Como recorrer de multa online?", r: "O prazo e o caminho estão na própria notificação. O canal muda conforme o órgão que autuou, e a gente não conferiu o de cada um. Pela lei, a defesa não exige documento do órgão autuador." },
    { p: "Multa de trânsito prescreve?", r: "Há prazos que fazem o processo cair: sem NA em 30 dias do auto, ele é arquivado; sem NP em 180 dias da infração, ou 360 se houve defesa, o órgão perde o direito de multar; e se a segunda instância não julgar em 24 meses, perde o direito de punir. O prazo de prescrição dos pontos nós não confirmamos." },
    { p: "Preciso pagar a multa pra recorrer?", r: "Não. O recurso à JARI suspende a multa. Se pagou e ganhou, o valor volta corrigido." },
    { p: "Multa de trânsito pode parcelar?", r: "Pode, no cartão de crédito, quando o órgão que multou autoriza: pela Resolução Contran 918/2022, o parcelamento é facultativo pro órgão, os encargos ficam com quem parcela, e multa inscrita em dívida ativa fica de fora. Pelo SNE não dá pra parcelar. Pagando até o vencimento da NP, você paga 80% do valor; depois do vencimento, entra Selic mais 1%." },
    { p: "Multa de trânsito suja o nome?", r: "Não conferimos se multa de trânsito vencida vai pra cadastro de inadimplentes. Consulte o órgão que aplicou a multa." },
    { p: "Como recorrer multa Detran PA?", r: "Os prazos deste guia vêm do Código de Trânsito, que é lei federal. O canal de defesa e recurso do Detran-PA nós não conferimos: veja o que está escrito na notificação ou no site do órgão que autuou." },
    { p: "Quantos pontos suspendem a CNH?", r: "Em 12 meses: 20 pontos com duas ou mais gravíssimas, 30 com uma gravíssima, ou 40 sem nenhuma. A suspensão exige processo com direito de defesa." },
    { p: "Multa da PRF, do DER ou da prefeitura: quem julga o recurso?", r: "Na primeira instância, quem julga é a JARI do órgão que aplicou a multa. Na segunda, multa de órgão da União, como a PRF e o DNIT, vai pra um colegiado especial de presidentes de JARI, e multa de órgão estadual ou municipal, como o DER e o órgão de trânsito da prefeitura, vai pro CETRAN do estado (no Distrito Federal, o CONTRANDIFE). Se a infração foi num lugar diferente de onde o carro é licenciado, o recurso pode ser entregue no órgão de trânsito da sua residência, que o envia ao órgão que multou." },
    { p: "Dá pra recorrer de multa pelo SNE, o Sistema de Notificação Eletrônica?", r: "A resolução do Contran que criou o SNE manda os órgãos de trânsito receberem por ele a defesa prévia, os recursos e a indicação do condutor. Pra usar, o dono do carro ou o condutor precisa aderir ao SNE antes. Fora do SNE, a defesa e o recurso podem ser protocolados pela internet quando o órgão que multou oferece esse canal." },
    { p: "Perdi o prazo pra recorrer da multa. E agora?", r: "Defesa ou recurso entregue fora do prazo não é conhecido, ou seja, não chega a ser analisado, pela resolução do Contran que padroniza esses pedidos. O Código de Trânsito diz ainda que o recurso fora do prazo não suspende a multa, e a resolução das multas manda cobrar juros desde o vencimento da Notificação da Penalidade nesse caso." },
    { p: "Dá pra recorrer da multa por recusar o bafômetro?", r: "Dá. A multa segue o mesmo caminho das outras: defesa prévia, JARI e segunda instância. Recusar o teste é infração gravíssima, com multa multiplicada por 10 e suspensão do direito de dirigir por 12 meses, e a suspensão só é aplicada em processo administrativo, com amplo direito de defesa." },
    { p: "Multa do exame toxicológico vencido: o que diz a lei?", r: "Quem tem CNH C, D ou E e menos de 70 anos refaz o exame toxicológico a cada 2 anos e 6 meses. Deixar de fazer, passados 30 dias do vencimento desse prazo, é infração gravíssima com multa multiplicada por 5, e quem aplica essa multa é o Detran do estado onde a CNH está registrada. Por isso a defesa e o recurso vão pra esse órgão e pra JARI dele." },
  ],
  ajuda: "Procure o órgão que aplicou a multa pra tirar dúvida sobre canal e prazo do seu caso. Procure a Defensoria Pública se não tem como pagar advogado, e um advogado se a CNH estiver perto de ser suspensa ou se houver processo na Justiça. Este guia organiza os passos e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, você guarda no celular, sem conta, a NA, a NP, os protocolos e o comprovante de pagamento. Os prazos da multa contam das datas impressas em cada notificação, por isso este guia fica pra consulta e o app não cria pendência sozinho.",
  naoVerificado: [
    ...(app.naoVerificado ?? []),
    "Se multa de trânsito vencida pode ir pra cadastro de inadimplentes.",
    "O canal online de defesa e recurso de cada órgão, Detran-PA incluído.",
  ],
  relacionados: ["mudei-de-endereco", "perdi-meus-documentos", "ipva-2027-calendario-por-estado"],
};
