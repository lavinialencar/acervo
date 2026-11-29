// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Este guia ainda não existe no app: todos os passos são inline e
// seguem docs/pesquisa/guia-divorcio-extrajudicial.md (consulta de 29/11/2026), só itens marcados
// [li na fonte]: CPC arts. 731 e 733, EC 66/2010, Código Civil arts. 1.571 e 1.581, Lei 6.015 art. 57,
// Resolução CNJ 35/2007 com a redação da 571/2024, Provimento CNJ 149/2023 e a página do e-Notariado.
// Sem valor de emolumento: a tabela muda por estado.
import type { GuiaSite } from "../data/tipos";

const LIDO = { consultadoEm: "2026-11-29", status: "lido" as const };
const CPC = (art: string) => ({ nome: `CPC (Lei 13.105/2015), ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm", ...LIDO });
const RES35 = (art: string) => ({ nome: `Resolução CNJ 35/2007, ${art}, com a redação da Resolução 571/2024`, url: "https://atos.cnj.jus.br/atos/detalhar/179", ...LIDO });
const CC = (art: string) => ({ nome: `Código Civil, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm", ...LIDO });
const PROV149 = (art: string) => ({ nome: `Provimento CNJ 149/2023, ${art}`, url: "https://atos.cnj.jus.br/atos/detalhar/5243", ...LIDO });
const TABELIONATO = { nome: "Tabelionato de notas, à escolha do casal" };
const E_NOTARIADO = { nome: "e-Notariado (divórcio online)", url: "https://www.notariado.org.br/e-notariado/" };

export const guia: GuiaSite = {
  slug: "divorcio-extrajudicial",
  ordem: 19,
  categoria: "familia",
  pergunta: "Divórcio extrajudicial: como fazer o divórcio em cartório",
  tituloSeo: "Divórcio extrajudicial: requisitos, documentos e online",
  descricao: "Divórcio em cartório sem tempo mínimo de casamento, com acordo e advogado, filho menor só com guarda e pensão resolvidas na Justiça, e online. Com a norma.",
  resumo: "Quando o casal está de acordo, o divórcio pode ser feito em cartório, sem juiz e sem tempo mínimo de casamento. Aqui estão as condições, o que levar, como ficam os bens e o nome, e como fazer pela internet.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
  pressa: [
    { ancora: "quem-pode", titulo: "Dá pra fazer em cartório?", sub: "acordo, gravidez e advogado" },
    { ancora: "filhos", titulo: "Tenho filho menor", sub: "o que mudou em 2024" },
    { ancora: "online", titulo: "Divórcio online", sub: "pelo e-Notariado" },
    { ancora: "documentos", titulo: "Lista de documentos", sub: "pra marcar e imprimir" },
  ],
  secoes: [
    {
      id: "quem-pode",
      curto: "Quem pode",
      titulo: "Quem pode se divorciar em cartório",
      intro: "Divórcio extrajudicial é o feito por escritura pública num tabelionato de notas, sem processo na Justiça. A lei só permite quando as condições abaixo estão presentes.",
      passos: [
        {
          titulo: "Não existe tempo mínimo de casamento",
          texto: "Desde 2010, a Constituição diz apenas que o casamento civil pode ser dissolvido pelo divórcio. Não é preciso estar casado há um tempo mínimo nem estar separado antes.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Constituição, art. 226, § 6º, na redação da Emenda Constitucional 66/2010", url: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc66.htm", ...LIDO },
        },
        {
          titulo: "Os dois precisam estar de acordo",
          texto: "Em cartório, só o divórcio consensual. A escritura traz o que o casal combinou, como a divisão dos bens comuns e a pensão entre os dois. Sem acordo, a lei não prevê o cartório.",
          tipoPrazo: "sem_prazo",
          fonte: CPC("arts. 731 e 733"),
        },
        {
          titulo: "Com gravidez, não dá em cartório",
          texto: "A lei só permite a escritura quando não há nascituro, ou seja, quando a mulher não está grávida. No cartório, o casal declara que ela não está grávida, ou que não sabe dessa condição.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CPC("art. 733"), nome: "CPC (Lei 13.105/2015), art. 733, e Resolução CNJ 35/2007, art. 34, § 1º" },
        },
        {
          titulo: "Advogado ou defensor público é obrigatório",
          texto: "O tabelião só faz a escritura com advogado ou defensor público acompanhando o casal, e o nome e o registro na OAB ficam na escritura. O cartório não pode indicar advogado. Se o casal não tem como pagar, o tabelião deve indicar a Defensoria Pública ou, onde não houver, a OAB.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CPC("art. 733, § 2º"), nome: "CPC (Lei 13.105/2015), art. 733, § 2º, e Resolução CNJ 35/2007, arts. 8º e 9º" },
        },
      ],
    },
    {
      id: "filhos",
      curto: "Filhos",
      titulo: "Filhos menores ou incapazes",
      intro: "O CPC fala em não haver filhos incapazes. Desde agosto de 2024, a resolução do CNJ que organiza o divórcio em cartório abriu uma possibilidade, com uma condição.",
      passos: [
        {
          titulo: "Declarar os filhos no cartório",
          texto: "No dia da escritura, o casal declara se tem filhos em comum. Se tiver, informa os nomes, as datas de nascimento e se algum é menor ou incapaz.",
          tipoPrazo: "sem_prazo",
          fonte: RES35("art. 34"),
        },
        {
          titulo: "Com filho menor: guarda, convivência e pensão resolvidas antes, na Justiça",
          texto: "Com filho menor ou incapaz, o divórcio pode ser feito em cartório desde que guarda, visitas e pensão já tenham sido resolvidas antes por decisão judicial. Isso precisa ser comprovado e fica escrito na escritura. Na dúvida sobre o interesse da criança, o tabelião leva a questão ao juiz que decidiu.",
          tipoPrazo: "sem_prazo",
          fonte: RES35("art. 34, §§ 2º e 3º"),
        },
      ],
    },
    {
      id: "passo-a-passo",
      curto: "Passo a passo",
      titulo: "Passo a passo",
      passos: [
        {
          titulo: "Reunir os documentos",
          texto: "A lista da resolução do CNJ está mais abaixo: certidão de casamento, documentos dos dois, pacto antenupcial, documentos dos filhos e dos bens, quando houver.",
          tipoPrazo: "sem_prazo",
          fonte: RES35("art. 33"),
        },
        {
          titulo: "Escolher o tabelionato de notas",
          texto: "A escolha do tabelião é livre. As regras de competência do CPC não se aplicam a esse ato. Se já existe um processo de divórcio na Justiça, dá pra pedir a suspensão por 30 dias, ou desistir dele, pra fazer em cartório.",
          tipoPrazo: "sem_prazo",
          onde: TABELIONATO,
          fonte: RES35("arts. 1º e 2º"),
        },
        {
          titulo: "Ir pessoalmente ou mandar um procurador",
          texto: "Não é obrigatório ir pessoalmente. Cada um pode ser representado por procurador, com procuração feita em cartório, com poderes especiais, as cláusulas essenciais do divórcio e validade de 30 dias.",
          prazo: "procuração vale 30 dias",
          tipoPrazo: "regulamento",
          fonte: RES35("art. 36"),
        },
        {
          titulo: "Assinar a escritura",
          texto: "A escritura não depende de juiz. Ela serve pra registrar o divórcio, pra transferir imóveis e outros bens e pra fazer as transferências em banco, Detran e Junta Comercial.",
          tipoPrazo: "sem_prazo",
          onde: TABELIONATO,
          fonte: { ...CPC("art. 733, § 1º"), nome: "CPC (Lei 13.105/2015), art. 733, § 1º, e Resolução CNJ 35/2007, art. 3º" },
        },
        {
          titulo: "Averbar o divórcio no cartório do casamento",
          texto: "Com o traslado da escritura em mãos, leve-o ao Cartório de Registro Civil onde está o registro do casamento, pra averbação. Não precisa de juiz nem de Ministério Público. A própria escritura registra que o casal foi orientado a fazer isso.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Cartório de Registro Civil onde o casamento foi registrado" },
          fonte: RES35("arts. 40 e 43"),
        },
      ],
    },
    {
      id: "bens-e-nome",
      curto: "Bens e nome",
      titulo: "Bens, pensão e nome",
      passos: [
        {
          titulo: "Dá pra se divorciar sem dividir os bens agora",
          texto: "A lei permite o divórcio sem partilha anterior dos bens. A divisão pode ficar pra depois.",
          tipoPrazo: "sem_prazo",
          fonte: CC("art. 1.581"),
        },
        {
          titulo: "Partilha na escritura: o que é de cada um",
          texto: "Se a partilha for feita na escritura, ela separa o que é só de cada um do que é do casal, conforme o regime de bens. Se um fica com mais do que a sua metade, ou recebe um bem que era só do outro, o imposto sobre a parte transferida tem que ser pago antes. A gente não calcula esse imposto.",
          tipoPrazo: "sem_prazo",
          fonte: RES35("arts. 37 e 38"),
        },
        {
          titulo: "A pensão combinada pode ser mudada depois",
          texto: "Se os dois concordarem, uma nova escritura pode corrigir as cláusulas de pensão combinadas no divórcio.",
          tipoPrazo: "sem_prazo",
          fonte: RES35("art. 44"),
        },
        {
          titulo: "Manter ou não o sobrenome de casado",
          texto: "Quem se divorcia pode manter o nome de casado. A exceção é a conversão de separação judicial em divórcio, quando a sentença da separação disser o contrário. Se o nome mudar por causa do divórcio, o cartório que averba anota a mudança também na certidão de nascimento.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CC("art. 1.571, § 2º"), nome: "Código Civil, art. 1.571, § 2º, e Resolução CNJ 35/2007, art. 41" },
        },
        {
          titulo: "Tirar o sobrenome do ex depois, sem juiz",
          texto: "Depois do divórcio, dá pra pedir direto no Cartório de Registro Civil a exclusão do sobrenome do ex-cônjuge, sem autorização judicial. Pra esse pedido, a norma do CNJ considera atualizada a certidão emitida há até 90 dias.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Cartório de Registro Civil" },
          fonte: { nome: "Lei 6.015/1973, art. 57, III, e Provimento CNJ 149/2023, art. 515-I, § 3º", url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm", ...LIDO },
        },
      ],
    },
    {
      id: "online",
      curto: "Online",
      titulo: "Divórcio online",
      intro: "A escritura também pode ser feita pela internet, com o mesmo valor da presencial.",
      passos: [
        {
          titulo: "Pela plataforma e-Notariado, com videoconferência",
          texto: "Todo tabelionato de notas do país tem que oferecer atos eletrônicos. O divórcio online é feito pela plataforma e-Notariado: o tabelião conduz uma videoconferência gravada, confere a identidade e a vontade dos dois, e todos assinam digitalmente.",
          tipoPrazo: "sem_prazo",
          onde: E_NOTARIADO,
          fonte: PROV149("arts. 284, 286, 287 e 309"),
        },
        {
          titulo: "O certificado digital do e-Notariado é gratuito",
          texto: "Pra assinar, serve o certificado digital ICP-Brasil, o mesmo do Imposto de Renda, ou o certificado do e-Notariado. Esse é emitido de graça, num cartório de notas credenciado ou por videoconferência, e vale 2 anos.",
          tipoPrazo: "sem_prazo",
          onde: E_NOTARIADO,
          fonte: { nome: "Provimento CNJ 149/2023, art. 292, § 4º, e página do e-Notariado (Colégio Notarial do Brasil)", url: "https://www.notariado.org.br/e-notariado/", ...LIDO },
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que o cartório vai pedir",
    itens: [
      "Certidão de casamento",
      "Documento de identidade oficial e CPF dos dois",
      "Pacto antenupcial, se houver",
      "Certidão de nascimento ou documento de identidade dos filhos, se houver",
      "Decisão da Justiça sobre guarda, visitas e pensão dos filhos menores ou incapazes, se houver",
      "Certidão dos imóveis, se houver",
      "Documentos que provem de quem são os outros bens, como carro, contas e investimentos",
      "Comprovante do imposto, se a partilha for desigual ou um bem de um passar pro outro",
      "Procuração feita em cartório, com validade de 30 dias, se alguém for representado",
    ],
  },
  cuidados: [
    { titulo: "Filho menor não impede, mas não dispensa a Justiça", texto: "Desde 2024 dá pra fazer em cartório com filho menor, desde que guarda, visitas e pensão já tenham sido decididas pelo juiz. Sem isso, o tabelião não faz a escritura." },
    { titulo: "A escritura de divórcio não é sigilosa", texto: "A resolução do CNJ diz que não há sigilo na escritura de divórcio. Se for preciso mostrar só uma parte, o casal pode pedir ao tabelião uma certidão por quesitos, só com os bens e obrigações que quiser mostrar." },
    { titulo: "O tabelião pode recusar", texto: "Se houver sinal de que um dos dois sai prejudicado, ou dúvida sobre a vontade de algum deles, o tabelião pode se negar a fazer a escritura, explicando por escrito." },
    { titulo: "Sem averbação, o registro não muda", texto: "Assinar a escritura não basta pro registro do casamento: o traslado precisa ser levado ao Cartório de Registro Civil onde o casamento foi registrado." },
    { titulo: "União estável segue as mesmas regras", texto: "O fim de uma união estável de comum acordo também pode ser feito por escritura, com as mesmas regras do divórcio, no que couber." },
  ],
  faq: [
    { p: "Divórcio extrajudicial com filho menor pode?", r: "Pode, desde 2024, se guarda, visitas e pensão do filho menor ou incapaz já tiverem sido resolvidas antes na Justiça. Isso é comprovado e fica escrito na escritura." },
    { p: "Divórcio extrajudicial precisa de advogado?", r: "Precisa. A lei exige advogado ou defensor público. O cartório não pode indicar advogado e, se o casal não tem como pagar, deve indicar a Defensoria Pública ou a OAB." },
    { p: "Qual o valor do divórcio extrajudicial?", r: "O valor do cartório muda de estado pra estado, e a gente não conferiu as tabelas. A resolução do CNJ proíbe fixar esse valor como percentual do negócio feito na escritura. Quem declara que não pode pagar fica isento dos emolumentos da escritura, mesmo com advogado." },
    { p: "Dá pra fazer divórcio extrajudicial online?", r: "Dá, pela plataforma e-Notariado, com videoconferência gravada com o tabelião e assinatura digital. O certificado digital do e-Notariado é emitido de graça." },
    { p: "Como funciona o divórcio extrajudicial com partilha de bens?", r: "A escritura separa o que é de cada um e o que é do casal. Se alguém fica com mais do que a sua metade, o imposto sobre a parte transferida é pago antes. A partilha também pode ficar pra depois do divórcio." },
    { p: "Precisa estar casado há quanto tempo pra se divorciar?", r: "Nenhum tempo. Desde a Emenda Constitucional 66, de 2010, não se exige tempo de casamento nem separação anterior." },
    { p: "Depois do divórcio volto a usar o nome de solteira?", r: "Só se quiser. A lei permite manter o nome de casado. E dá pra tirar o sobrenome do ex depois, direto no Cartório de Registro Civil, sem juiz." },
  ],
  ajuda: "Advogado ou defensor público é obrigatório no divórcio em cartório, e é quem cuida do caso. Se não tiver como pagar, procure a Defensoria Pública: o próprio tabelião deve indicar a Defensoria ou, onde não houver, a OAB. Sem acordo entre os dois, com gravidez ou com filho menor sem guarda e pensão decididas, o caminho é a Justiça, e aí também é com advogado ou defensor. Este guia organiza os passos e aponta a norma. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a escritura, a certidão de casamento e os outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Valor do cartório e da averbação em cada estado, e honorários de advogado.",
    "Se um advogado só pode atender o casal: o CPC atual não diz.",
    "Qual tabelionato pode fazer o divórcio online: a norma do CNJ fala em circunscrição territorial, mas não achamos a regra própria do divórcio.",
    "Se a gratuidade da escritura vale também pra averbação no registro civil.",
    "Prazo pra averbar o divórcio no registro civil.",
    "Se o tabelionato pode pedir certidão de casamento atualizada: a resolução fala só em certidão de casamento.",
    "Como fazer em cartório a partilha deixada pra depois do divórcio.",
    "Qual imposto incide na partilha desigual e com que alíquota.",
    "O site da plataforma e-notariado.org.br recusou a leitura automática; lemos a página do Colégio Notarial que o apresenta.",
  ],
  relacionados: ["segunda-via-de-certidao", "uniao-estavel-como-fazer", "casamento-civil-documentos", "inventario-extrajudicial"],
};
