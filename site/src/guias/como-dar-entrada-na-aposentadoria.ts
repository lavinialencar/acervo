// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/aposentadoria.ts
// (reconferido na fonte em 18/11/2026). Os inline seguem docs/pesquisa/guia-aposentadoria.md.
// Regra fixa: o guia nunca diz quando a pessoa pode se aposentar nem calcula valor.
// Ele mostra o que cada regra exige em tese e aponta o simulador oficial.
import type { GuiaSite } from "../data/tipos";
import { guiaAposentadoria as app } from "../../../app/src/data/guias/aposentadoria";

const MEU_INSS = { nome: "Meu INSS (site ou aplicativo)", url: "https://meu.inss.gov.br" };
const SIMULAR = { nome: "gov.br, \"Simular Aposentadoria\"", url: "https://www.gov.br/pt-br/servicos/simular-aposentadoria", consultadoEm: "2026-11-18", status: "lido" as const };
const EC103 = { nome: "EC 103/2019, arts. 17 e 20", url: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm", consultadoEm: "2026-11-18", status: "lido" as const };
const INSS_INCAPACIDADE = { nome: "gov.br/inss, \"Aposentadoria por incapacidade permanente\"", url: "https://www.gov.br/inss/pt-br/direitos-e-deveres/aposentadorias/aposentadoria-por-incapacidade-permanente", consultadoEm: "2026-11-18", status: "lido" as const };

export const guia: GuiaSite = {
  slug: "como-dar-entrada-na-aposentadoria",
  ordem: 10,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Como dar entrada na aposentadoria pelo Meu INSS",
  tituloSeo: "Como dar entrada na aposentadoria pelo Meu INSS",
  descricao: "O pedido é feito no Meu INSS, no site ou no app, e o primeiro pagamento tem prazo de 45 dias. O que cada aposentadoria exige pela lei e como simular.",
  resumo: "O pedido de aposentadoria é feito pelo Meu INSS, no site ou no aplicativo. Aqui está o caminho, o que cada tipo de aposentadoria exige pela lei e o que acontece depois do pedido. Quem diz se você já cumpre as regras é o simulador oficial.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "calendario",
  tema: "inss",
  secoes: [
    {
      id: "pedir",
      curto: "Pedir",
      nome: "Pedir pelo aplicativo",
      resumo: "Simular e pedir no Meu INSS",
      titulo: "Como dar entrada pelo Meu INSS",
      intro: "O caminho oficial começa pela simulação. Ela usa os dados que o INSS já tem de você e, no fim, leva ao pedido.",
      passos: [
        { de: "Simulador oficial, pra consultar o seu caso", titulo: "Simular a aposentadoria", onde: MEU_INSS, documentos: ["Documento de identificação com foto (RG, CIN, CNH ou CTPS)", "CPF"], texto: "O serviço \"Simular Aposentadoria\" usa os seus dados reais e diz quanto falta ou se você já cumpre os requisitos. É gratuito e pede conta gov.br. O resultado é só informativo: não garante o direito." },
        {
          titulo: "Fazer o pedido",
          texto: "No fim da simulação, o próprio serviço mostra as opções \"Pedir Aposentadoria\" ou \"Baixar PDF\". Funciona no site meu.inss.gov.br ou no aplicativo Meu INSS. A simulação deixa ajustar vínculos e a data de nascimento antes.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          fonte: SIMULAR,
        },
        {
          titulo: "Conferir o extrato do CNIS",
          texto: "O CNIS é a base onde o INSS registra seus vínculos de trabalho e contribuições. Segundo orientação de terceiros, a simulação e o pedido usam só o que está ali: vínculo que falta não entra na conta. Pra corrigir, a orientação citada é pedir \"Atualização de Vínculos e Remunerações\" e anexar documentos, como carteira de trabalho, holerites ou declaração da empresa.",
          tipoPrazo: "pratica",
          onde: MEU_INSS,
          fonte: { nome: "Orientação de terceiros, não reconferida em página oficial", consultadoEm: "2026-10-05", status: "orientacao" },
        },
      ],
    },
    {
      id: "regras",
      curto: "Regras",
      nome: "Por idade ou transição",
      resumo: "O que a lei exige",
      titulo: "O que cada aposentadoria exige",
      intro: "Estas são as regras em tese. Se você já cumpre alguma, só o simulador do INSS diz, com os seus dados.",
      passos: [
        { de: "Modalidades hoje no INSS", titulo: "Os tipos de aposentadoria do INSS", texto: "O INSS lista, entre outras: aposentadoria especial, por idade (rural e urbana), por idade da pessoa com deficiência, por incapacidade permanente e a aposentadoria programada." },
        { de: "Regra permanente, aposentadoria por idade", titulo: "Aposentadoria por idade", texto: "Mulher: 62 anos de idade e 15 anos de contribuição. Homem: 65 anos de idade e 15 anos de contribuição, se já contribuía até 13/11/2019, ou 20 anos, se começou depois. Pros dois existe ainda a carência, de 180 contribuições mensais." },
        { de: "Regras de transição, quem já contribuía antes da reforma de 2019", titulo: "Regras de transição: pontos e idade mínima", texto: "Pra quem já contribuía antes da reforma de 2019 e tem 30 anos de contribuição (mulher) ou 35 (homem). Por pontos, a soma de idade e tempo de contribuição em 2027 é de 94 pra mulher e 104 pra homem. Por idade mínima, em 2027 são 60 anos pra mulher e 65 pra homem. Em 2026: 93 e 103 pontos, ou 59 anos e 6 meses e 64 anos e 6 meses. Os pontos sobem todo 1º de janeiro, até 100 e 105. A idade da mulher sobe 6 meses por ano, até 62; a do homem chega ao limite, 65, em 2027. Pro professor que comprova só tempo de magistério na educação infantil, no fundamental e no médio, são 25 anos de contribuição (mulher) ou 30 (homem), com pontos e idade também menores." },
        {
          titulo: "Regras de transição: pedágio de 50% e de 100%",
          texto: "O pedágio de 50% vale só pra quem, em 13/11/2019, já tinha mais de 28 anos (mulher) ou 33 anos (homem) de contribuição: completa 30 ou 35 anos e mais metade do tempo que faltava naquela data, sem idade mínima. O de 100% pede 57 anos (mulher) ou 60 anos (homem), 30 ou 35 anos de contribuição e um período adicional de pedágio, contado sobre o tempo que faltava em 13/11/2019.",
          tipoPrazo: "legal",
          fonte: EC103,
        },
      ],
    },
    {
      id: "incapacidade",
      curto: "Incapacidade",
      nome: "Incapacidade permanente",
      resumo: "Perícia e carência",
      titulo: "Aposentadoria por incapacidade permanente",
      intro: "É a antiga aposentadoria por invalidez. Ela não depende de idade: depende de perícia.",
      passos: [
        { de: "Aposentadoria por incapacidade permanente", titulo: "O que a lei exige", texto: "Incapacidade total e permanente pra trabalhar, sem possibilidade de reabilitação, atestada por perícia do INSS. A carência é de 12 contribuições, e não é exigida em caso de acidente ou de doença profissional ou do trabalho." },
        {
          titulo: "Quem já tinha a doença antes de contribuir",
          texto: "Quem começa a contribuir já com a doença ou lesão que causaria a incapacidade não tem direito ao benefício. A exceção é quando a incapacidade vem de piora da doença depois disso.",
          tipoPrazo: "sem_prazo",
          fonte: INSS_INCAPACIDADE,
        },
        {
          titulo: "Adicional de 25% pra quem precisa de ajuda",
          texto: "Quem precisa da ajuda permanente de outra pessoa tem direito a um acréscimo de 25%. O pedido é feito no Meu INSS, no serviço \"Solicitação de Acréscimo de 25%\", e passa por nova perícia. A gente não calcula o valor.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          fonte: INSS_INCAPACIDADE,
        },
      ],
    },
    {
      id: "depois",
      curto: "Depois do pedido",
      resumo: "O prazo do INSS e o primeiro pagamento",
      titulo: "Depois do pedido",
      passos: [
        { de: "Prazo do INSS pra decidir, regra geral", titulo: "Quanto tempo o INSS tem pra decidir", prazo: "30 dias, mais 30", texto: "A lei geral do processo administrativo dá 30 dias pra decidir depois de concluída a análise do processo, com mais 30 se houver justificativa. Não achamos, na parte lida da lei do INSS, um prazo próprio por tipo de aposentadoria." },
        { de: "Prazo de pagamento do primeiro benefício", titulo: "Primeiro pagamento em até 45 dias", prazo: "até 45 dias", texto: "Aprovado o pedido, o primeiro pagamento sai em até 45 dias da entrega dos documentos. Esse é o prazo de pagar, não o de decidir." },
      ],
    },
  ],
  checklist: {
    titulo: "O que costumam pedir",
    itens: [
      "Documento de identificação com foto (RG, CIN, CNH ou CTPS)",
      "CPF",
      "Extrato do CNIS, tirado no Meu INSS",
      "Carteira de trabalho e carnês de contribuição, se houver",
      "Certidão de nascimento ou de casamento",
      "Comprovante de residência",
      "Laudo médico, pra aposentadoria por incapacidade permanente",
      "Procuração, se outra pessoa fizer o pedido por você",
    ],
  },
  cuidados: [
    { titulo: "Simulação não garante o direito", texto: "A própria página do INSS avisa: o resultado é só informativo. Quem decide é a análise do pedido." },
    { titulo: "Os números da transição mudam todo ano", texto: "Os pontos e a idade mínima da mulher ainda sobem todo 1º de janeiro, até o limite. Conteúdo de outro ano pode estar com número velho." },
    { titulo: "Carência não é a mesma coisa que tempo de contribuição", texto: "A carência é de 180 contribuições pros dois. Na aposentadoria por idade, quem já contribuía até 13/11/2019 precisa de 15 anos de contribuição, homem ou mulher. O homem que começou a contribuir depois dessa data precisa de 20 anos." },
    { titulo: "45 dias é o prazo de pagar, não de responder", texto: "O prazo de 45 dias da lei do INSS é pro primeiro pagamento e conta da data em que você entregou os documentos necessários, não da aprovação. Não é o prazo pra decidir se aprova." },
  ],
  faq: [
    { p: "Como dar entrada na aposentadoria pelo Meu INSS?", r: "Entre no Meu INSS com a conta gov.br e use \"Simular Aposentadoria\". No fim da simulação aparece a opção \"Pedir Aposentadoria\". O serviço é gratuito." },
    { p: "Como dar entrada na aposentadoria por idade?", r: "Pelo mesmo caminho, no Meu INSS. Pra mulher, a regra pede 62 anos de idade e 15 de contribuição. Pra homem, 65 de idade e 15 de contribuição, se já contribuía até 13/11/2019, ou 20, se começou depois. Se você já cumpre, o simulador diz." },
    { p: "Dá pra pedir a aposentadoria pelo aplicativo?", r: "Dá. A simulação e o pedido funcionam no site meu.inss.gov.br ou no aplicativo Meu INSS." },
    { p: "O que é aposentadoria por incapacidade permanente?", r: "É a antiga aposentadoria por invalidez. Exige incapacidade total e permanente, atestada por perícia, e 12 contribuições de carência, que não é exigida em caso de acidente ou doença profissional." },
    { p: "Quanto tempo o INSS demora pra responder?", r: "A regra geral da lei de processo administrativo é de 30 dias depois de concluída a análise, prorrogáveis por mais 30. Não achamos prazo próprio por tipo de aposentadoria na parte lida da lei do INSS." },
    { p: "Quantas contribuições precisa pra se aposentar por idade?", r: "A carência é de 180 contribuições mensais. O tempo mínimo de contribuição é de 15 anos pra mulher e pro homem que já contribuía até 13/11/2019, e de 20 anos pro homem que começou a contribuir depois dessa data." },
    { p: "Quanto vou receber de aposentadoria?", r: "O Acervo não calcula valor. O simulador do Meu INSS usa os seus dados e mostra a sua situação." },
    { p: "Posso dar entrada na aposentadoria e continuar trabalhando?", r: "Na aposentadoria por idade, pode: se você pede sem sair do emprego, a lei diz que o benefício conta da data do pedido. Depois de aposentado, o trabalho não dá direito a outro benefício do INSS, salvo salário-família e reabilitação profissional, quando empregado. A aposentadoria especial é cancelada se a pessoa continua na atividade com agente nocivo, e a por incapacidade permanente, se ela volta a trabalhar por vontade própria." },
    { p: "Dá pra pedir a aposentadoria antes de completar a idade?", r: "Em algumas regras, sim. O pedágio de 50%, regra de transição da reforma de 2019 pra quem, na data da reforma, já tinha mais de 33 anos de contribuição (homem) ou 28 (mulher), não pede idade mínima, e a pessoa com deficiência pode se aposentar só pelo tempo de contribuição, de 20 a 33 anos conforme o grau da deficiência e o sexo. A idade é menor pro trabalhador rural, 60 anos o homem e 55 a mulher, e pro professor da educação infantil e dos ensinos fundamental e médio, 5 anos a menos." },
    { p: "Recebo BPC. Posso dar entrada na aposentadoria?", r: "Pode pedir, se cumprir as regras da aposentadoria. Mas a lei não deixa receber o [BPC](/guias/bpc-loas-quem-tem-direito) junto com outro benefício da seguridade social, como a aposentadoria: as exceções que ela lista são assistência médica, pensão especial indenizatória e algumas transferências de renda." },
    { p: "Precisa de advogado pra dar entrada na aposentadoria?", r: "Não é obrigatório. O pedido pode ser feito pela própria pessoa no Meu INSS. Em nota publicada pela Agência Gov em 31/10/2025, o INSS informa que todos os seus serviços são gratuitos e podem ser feitos diretamente pelo segurado, sem intermediários." },
    { p: "Como fica a aposentadoria de quem é MEI?", r: "Pela Lei 8.212, a contribuição de 5% do [MEI](/guias/virei-autonomo-mei-e-carne-leao) é a da opção que exclui a aposentadoria por tempo de contribuição. Pra contar esse tempo nessa aposentadoria, a lei manda complementar a diferença até 20%, com juros." },
  ],
  ajuda: "Procure o INSS, pelo Meu INSS, pra dúvida sobre o seu pedido. Se o pedido for negado, se falta vínculo no CNIS que você não consegue corrigir, ou se a perícia da incapacidade for contestada, procure a Defensoria Pública, se não puder pagar, ou um advogado de direito previdenciário. Este guia organiza as regras e aponta a lei. Ele não diz quando você pode se aposentar.",
  appTexto: "No Acervo, este guia fica pra consulta e você guarda no celular, sem conta, os documentos do pedido: RG, CPF, extrato do CNIS e laudos. O app nunca calcula quando você pode se aposentar nem o valor.",
  naoVerificado: [
    "A lista de documentos pra dar entrada: é a lista de costume, sem uma página oficial única que a fixe.",
    "O que o laudo médico da incapacidade precisa ter (CID, assinatura e outros).",
    "A lista de doenças que dispensam carência na aposentadoria por incapacidade: a lei diz que ela existe, mas não achamos a lista.",
    "Prazos de 90, 45 ou 60 dias pro INSS decidir por tipo de benefício, citados por terceiros.",
    "O prazo pro INSS corrigir vínculo no CNIS. Existe um prazo de 180 dias pro INSS informar os vínculos, mas não está confirmado que seja o mesmo procedimento.",
    "Telefone 135 e atendimento presencial: horários e agendamento não reconferidos.",
  ],
  relacionados: ["virei-autonomo-mei-e-carne-leao", "revisao-da-aposentadoria-prazo", "calendario-inss-2027-pagamento"],
};
