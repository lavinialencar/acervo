// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, todo passo inline. Os fatos vêm de
// docs/pesquisa/guia-compra-arrependimento-defeito.md (lidos na fonte oficial em 29/11/2026: Código de Defesa
// do Consumidor no Planalto e no texto atualizado da Câmara, Decreto 7.962/2013 e Lei 9.099/1995 no Planalto,
// cartilha da Senacon de novembro de 2026, página do Ministério da Justiça e página do consumidor.gov.br).
// Nenhum valor é calculado aqui. O que a pesquisa marcou como não verificado ficou em naoVerificado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CDC = (art: string) => P(`Código de Defesa do Consumidor (Lei 8.078/1990), ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm");
const CDC_CAMARA = (art: string) => P(`Código de Defesa do Consumidor (Lei 8.078/1990), ${art} (texto atualizado da Câmara dos Deputados)`, "https://www2.camara.leg.br/legin/fed/lei/1990/lei-8078-11-setembro-1990-365086-normaatualizada-pl.html");
const DEC = (art: string) => P(`Decreto 7.962/2013 (comércio eletrônico), ${art}`, "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm");
const SENACON = P("Senacon (Ministério da Justiça), cartilha Black Friday nas compras on-line, novembro de 2026", "https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/cartilha-black-friday-nas-compras-on-line.pdf");
const MJ_TROCA = P("Ministério da Justiça (DPDC), página sobre troca e arrependimento, atualizada em 25/10/2026", "https://www.gov.br/mj/pt-br/assuntos/noticias/direitos-a-troca-de-produtos-e-de-arrependimento-comecam-na-escolha-do-fornecedor");
const CONSUMIDOR_GOV = P("consumidor.gov.br (Senacon), página Conheça o Consumidor.gov.br", "https://www.consumidor.gov.br/pages/conteudo/publico/1");
const JEC = P("Lei 9.099/1995, art. 3º, I, e art. 9º", "https://www.planalto.gov.br/ccivil_03/leis/l9099.htm");
const LOJA = { nome: "Atendimento da loja ou do fabricante" };

export const guia: GuiaSite = {
  slug: "compra-arrependimento-e-produto-com-defeito",
  ordem: 47,
  categoria: "consumo",
  pergunta: "Direito de arrependimento e produto com defeito: os prazos do Código do Consumidor",
  tituloSeo: "Direito de arrependimento e produto com defeito: prazos",
  descricao: "7 dias pra desistir da compra feita fora da loja. 30 ou 90 dias pra reclamar de defeito, até 30 dias pro conserto e onde reclamar.",
  resumo: "Na compra fora da loja, como pela internet ou por telefone, o Código de Defesa do Consumidor dá 7 dias pra desistir, sem dar motivo. Se o produto veio com defeito, o prazo pra reclamar é de 30 dias, no não durável, ou 90, no durável. O fornecedor tem até 30 dias pra consertar, e depois a escolha é sua.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "sacola",
  pressa: [
    { ancora: "arrependimento", titulo: "Me arrependi", sub: "7 dias, compra fora da loja" },
    { ancora: "defeito", titulo: "Veio com defeito", sub: "30 ou 90 dias pra reclamar" },
    { ancora: "conserto", titulo: "Mandei consertar", sub: "até 30 dias, depois você escolhe" },
    { ancora: "reclamar", titulo: "Onde reclamar", sub: "loja, consumidor.gov.br, Procon" },
  ],
  linha: {
    titulo: "Contado do dia em que você recebeu o produto",
    rotuloData: "Quando você recebeu o produto?",
    nota: "Os 7 dias contam da assinatura ou do recebimento; na compra de produto pela internet, a Senacon diz que a referência é o recebimento. Os 30 e os 90 dias valem pro defeito aparente e contam da entrega. No defeito oculto, o prazo começa quando o defeito aparece, e estas datas não valem. Reclamar ao fornecedor, de forma comprovada, impede o prazo de acabar até a resposta negativa. Nada sai do seu aparelho.",
    marcos: [
      { quando: "7 dias", dias: 7, titulo: "Fim do prazo pra desistir da compra feita fora da loja", tipoPrazo: "legal", ancora: "arrependimento" },
      { quando: "30 dias", dias: 30, titulo: "Fim do prazo pra reclamar de defeito aparente em produto não durável", tipoPrazo: "legal", ancora: "defeito" },
      { quando: "90 dias", dias: 90, titulo: "Fim do prazo pra reclamar de defeito aparente em produto durável", tipoPrazo: "legal", ancora: "defeito" },
    ],
  },
  secoes: [
    {
      id: "arrependimento",
      curto: "7 dias",
      titulo: "Comprei fora da loja e me arrependi: 7 dias",
      intro: "O direito de arrependimento vale pra compra feita fora do estabelecimento comercial: pela internet, por telefone ou em casa.",
      passos: [
        {
          titulo: "7 dias pra desistir",
          texto: "O CDC deixa você desistir do contrato em até 7 dias, contados da assinatura ou do recebimento do produto ou serviço, quando a compra acontece fora do estabelecimento comercial, especialmente por telefone ou em domicílio. O decreto do comércio eletrônico aplica esse direito às compras pela internet. Na compra de produto pela internet, a Senacon diz que a referência é o recebimento.",
          prazo: "7 dias",
          tipoPrazo: "legal",
          fonte: { ...CDC("art. 49, caput"), nome: "Código de Defesa do Consumidor, art. 49, Decreto 7.962/2013, art. 1º, III, e cartilha da Senacon de novembro de 2026" },
        },
        {
          titulo: "Sem dar motivo, mesmo sem defeito",
          texto: "A Senacon diz que não é preciso justificar e que o direito vale mesmo se o produto não tem defeito. Você pode abrir a embalagem e examinar o produto; isso, por si só, não acaba com o direito. A mesma cartilha orienta preservar o item e os acessórios e não usar o produto além do necessário pra avaliar.",
          tipoPrazo: "sem_prazo",
          fonte: SENACON,
        },
        {
          titulo: "O dinheiro volta na hora, com correção",
          texto: "Se você desiste, o que pagou, a qualquer título, durante o prazo é devolvido de imediato e com correção monetária.",
          prazo: "de imediato",
          tipoPrazo: "legal",
          fonte: CDC("art. 49, parágrafo único"),
        },
        {
          titulo: "Frete de ida devolvido, sem pagar o de volta",
          texto: "Pela Senacon, na devolução da compra inteira, você recebe de volta o valor do produto e do frete de envio e não paga o frete de retorno. Você também não é obrigado a aceitar crédito pra compra futura no lugar do reembolso.",
          tipoPrazo: "sem_prazo",
          fonte: SENACON,
        },
        {
          titulo: "Como desistir: pelo mesmo canal da compra",
          texto: "Na compra pela internet, a loja tem de mostrar com clareza como desistir. Você pode usar a mesma ferramenta em que comprou, sem perder outros meios. A loja tem de mandar na hora a confirmação de que recebeu a desistência.",
          tipoPrazo: "regulamento",
          onde: LOJA,
          fonte: DEC("art. 5º, caput, §§ 1º e 4º"),
        },
        {
          titulo: "No cartão, quem avisa o banco é a loja",
          texto: "A loja comunica na hora o banco ou a administradora do cartão, pra compra não entrar na fatura ou pra ser estornada, se já entrou. A desistência desfaz também os contratos acessórios, sem custo pra você.",
          tipoPrazo: "regulamento",
          fonte: DEC("art. 5º, §§ 2º e 3º"),
        },
        {
          titulo: "Loja física: o CDC não dá os 7 dias",
          texto: "A Senacon diz que o direito de arrependimento não vale pra compra feita em loja física. Uma página do Ministério da Justiça diz que a troca sem defeito não está prevista no CDC e que a loja não é obrigada a ter política de troca. Algumas lojas têm política própria.",
          tipoPrazo: "sem_prazo",
          fonte: { ...MJ_TROCA, nome: "Cartilha da Senacon de novembro de 2026 e página do Ministério da Justiça (DPDC) sobre troca e arrependimento" },
        },
      ],
    },
    {
      id: "defeito",
      curto: "Defeito",
      titulo: "Veio com defeito: o prazo pra reclamar",
      intro: "O prazo do CDC é pra reclamar do defeito ao fornecedor. Ele muda se o produto é durável ou não, e se o defeito é aparente ou oculto.",
      passos: [
        {
          titulo: "30 dias: produto ou serviço não durável",
          texto: "Pra defeito aparente ou fácil de ver, o direito de reclamar acaba em 30 dias no produto não durável e no serviço não durável. A Senacon dá como exemplo de não durável os alimentos.",
          prazo: "30 dias",
          tipoPrazo: "legal",
          fonte: CDC("art. 26, I"),
        },
        {
          titulo: "90 dias: produto ou serviço durável",
          texto: "No produto durável e no serviço durável, o prazo é de 90 dias. A Senacon dá como exemplo eletrodomésticos, eletrônicos e móveis.",
          prazo: "90 dias",
          tipoPrazo: "legal",
          fonte: CDC("art. 26, II"),
        },
        {
          titulo: "Defeito aparente: conta da entrega",
          texto: "O prazo começa na entrega efetiva do produto ou no fim da execução do serviço.",
          tipoPrazo: "legal",
          fonte: CDC("art. 26, § 1º"),
        },
        {
          titulo: "Defeito oculto: conta de quando aparece",
          texto: "Se o defeito estava escondido e só apareceu depois, o prazo começa no momento em que ele fica evidente.",
          tipoPrazo: "legal",
          fonte: CDC("art. 26, § 3º"),
        },
        {
          titulo: "Reclamar com o fornecedor segura o prazo",
          texto: "A reclamação que você comprovadamente faz ao fornecedor impede o prazo de acabar até a resposta negativa, que tem de ser clara. A Senacon orienta registrar a reclamação e guardar o comprovante.",
          tipoPrazo: "legal",
          onde: LOJA,
          fonte: CDC("art. 26, § 2º, I"),
        },
        {
          titulo: "Quem responde: quem fabrica e quem vende",
          texto: "O CDC diz que os fornecedores do produto respondem solidariamente, ou seja, juntos, pelo defeito. Fornecedor, na lei, inclui quem produz, monta, importa, distribui ou vende.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CDC_CAMARA("arts. 3º e 18, caput"), nome: "Código de Defesa do Consumidor, arts. 3º e 18, caput (Planalto e texto atualizado da Câmara)" },
        },
      ],
    },
    {
      id: "conserto",
      curto: "Conserto",
      titulo: "Os 30 dias do conserto e o que você escolhe depois",
      passos: [
        {
          titulo: "O fornecedor tem até 30 dias pra consertar",
          texto: "O defeito tem de ser resolvido em no máximo 30 dias. A Senacon orienta pedir comprovante com a data e a descrição do problema quando o produto vai pro conserto.",
          prazo: "até 30 dias",
          tipoPrazo: "legal",
          onde: LOJA,
          fonte: CDC("art. 18, § 1º"),
        },
        {
          titulo: "Não consertou: troca, dinheiro de volta ou desconto",
          texto: "Passados os 30 dias sem solução, você escolhe: a troca por outro produto da mesma espécie, em perfeitas condições; a devolução imediata do valor pago, com correção, sem prejuízo de perdas e danos; ou o abatimento proporcional do preço.",
          tipoPrazo: "sem_prazo",
          fonte: CDC("art. 18, § 1º, I a III"),
        },
        {
          titulo: "O prazo só muda por acordo: de 7 a 180 dias",
          texto: "A loja e você podem combinar um prazo menor ou maior que 30 dias, nunca abaixo de 7 nem acima de 180. Em contrato de adesão, essa cláusula tem de ser combinada em separado, com a sua concordância expressa.",
          prazo: "de 7 a 180 dias",
          tipoPrazo: "legal",
          fonte: CDC("art. 18, § 2º"),
        },
        {
          titulo: "Produto essencial ou defeito grave: escolha na hora",
          texto: "Você pode fazer a escolha sem esperar o conserto quando, pela extensão do defeito, trocar as peças puder comprometer a qualidade ou as características do produto, diminuir o valor dele, ou quando se tratar de produto essencial.",
          tipoPrazo: "sem_prazo",
          fonte: CDC("art. 18, § 3º"),
        },
        {
          titulo: "Não há o mesmo produto pra troca",
          texto: "Se você escolheu a troca e ela não é possível, pode haver troca por outro de espécie, marca ou modelo diferente, pagando ou recebendo a diferença de preço. As outras duas escolhas continuam valendo.",
          tipoPrazo: "sem_prazo",
          fonte: CDC_CAMARA("art. 18, § 4º"),
        },
        {
          titulo: "Defeito nos 7 dias da compra pela internet",
          texto: "A Senacon diz que, na compra fora da loja, se o problema aparece nos 7 dias depois do recebimento, você pode usar o direito de arrependimento, sem esperar o conserto.",
          tipoPrazo: "sem_prazo",
          fonte: SENACON,
        },
        {
          titulo: "Serviço com defeito: refazer, devolver ou abater",
          texto: "Se o defeito é num serviço, você escolhe entre refazer o serviço sem custo, quando cabível, a devolução imediata do valor pago, com correção, ou o abatimento proporcional do preço.",
          tipoPrazo: "sem_prazo",
          fonte: CDC_CAMARA("art. 20, caput"),
        },
      ],
    },
    {
      id: "garantia",
      curto: "Garantia",
      titulo: "Garantia da lei e garantia do fabricante",
      passos: [
        {
          titulo: "A garantia da lei não depende de papel",
          texto: "A garantia legal de que o produto ou serviço funciona como deve não depende de termo escrito, e o contrato não pode tirar essa responsabilidade do fornecedor.",
          tipoPrazo: "sem_prazo",
          fonte: CDC("art. 24"),
        },
        {
          titulo: "A garantia do fabricante complementa a da lei",
          texto: "A garantia contratual, a que vem no termo da loja ou do fabricante, é complementar à legal. A Senacon diz que, sem ela, os direitos do CDC continuam valendo.",
          tipoPrazo: "sem_prazo",
          fonte: CDC("art. 50, caput"),
        },
        {
          titulo: "O que o termo de garantia tem de dizer",
          texto: "O termo tem de explicar em que consiste a garantia, a forma, o prazo e o lugar pra usar, e o que fica por conta do consumidor. Ele é entregue preenchido no ato da compra, com o manual de instrução, de instalação e de uso.",
          tipoPrazo: "sem_prazo",
          documentos: ["Termo de garantia preenchido", "Manual de instrução, instalação e uso"],
          fonte: CDC("art. 50, parágrafo único"),
        },
      ],
    },
    {
      id: "reclamar",
      curto: "Onde reclamar",
      titulo: "Onde reclamar",
      intro: "A cartilha da Senacon diz que, se o problema não se resolveu com a loja, os canais de defesa do consumidor podem ajudar.",
      passos: [
        {
          titulo: "Na compra pela internet, a loja responde em até 5 dias",
          texto: "No comércio eletrônico, a loja tem de manter atendimento eletrônico pra dúvida, reclamação, suspensão ou cancelamento, e responder ao consumidor em até 5 dias.",
          prazo: "até 5 dias",
          tipoPrazo: "regulamento",
          onde: LOJA,
          fonte: DEC("art. 4º, V e parágrafo único"),
        },
        {
          titulo: "consumidor.gov.br: a empresa responde em até 10 dias",
          texto: "É um serviço público e gratuito, mantido pelo Estado e monitorado pela Senacon. A empresa tem até 10 dias pra responder, e você tem até 20 dias pra avaliar a resposta. Só dá pra reclamar de empresa cadastrada no site, e precisa de conta gov.br nível prata ou ouro. Ele não substitui os órgãos de defesa do consumidor, como o Procon.",
          prazo: "até 10 dias",
          tipoPrazo: "regulamento",
          onde: { nome: "consumidor.gov.br", url: "https://www.consumidor.gov.br" },
          fonte: CONSUMIDOR_GOV,
        },
        {
          titulo: "Procon da sua cidade ou do estado",
          texto: "Os Procons estão nos estados e em muitos municípios. Pela Senacon, eles dão orientação gratuita, recebem reclamações, ajudam a buscar solução com a empresa e fiscalizam. Como registrar e quais documentos levar, cada Procon informa nos seus canais oficiais.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Procon da sua cidade ou do seu estado" },
          fonte: { ...SENACON, nome: "Cartilha da Senacon de novembro de 2026 e Código de Defesa do Consumidor, art. 105" },
        },
        {
          titulo: "Juizado Especial Cível: sem advogado até 20 salários mínimos",
          texto: "O Juizado Especial Cível julga causas de até 40 salários mínimos. Até 20 salários mínimos, você pode ir pessoalmente, com ou sem advogado; acima disso, o advogado é obrigatório.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Juizado Especial Cível da sua cidade" },
          fonte: JEC,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Nota fiscal ou comprovante da compra",
      "A data em que você recebeu o produto",
      "A confirmação da desistência mandada pela loja",
      "Protocolo, e-mail ou mensagem da reclamação, com a data (a lei fala em reclamação comprovada)",
      "Comprovante de entrega pro conserto, com a data e o problema descrito (orientação da Senacon)",
      "Termo de garantia e manual",
    ],
  },
  cuidados: [
    { titulo: "Loja física não tem os 7 dias", texto: "O direito de arrependimento é da compra fora do estabelecimento comercial. Na loja física, a troca sem defeito depende da política da loja." },
    { titulo: "Durável ou não durável", texto: "O CDC não define. A Senacon dá exemplos: eletrodomésticos, eletrônicos e móveis são duráveis; alimentos, não duráveis." },
    { titulo: "Reclamação comprovada", texto: "O que impede o prazo de acabar é a reclamação comprovadamente feita ao fornecedor, até a resposta negativa. A Senacon orienta registrar a reclamação e guardar o comprovante." },
    { titulo: "O site de reclamação não é sanção", texto: "O consumidor.gov.br diz que, se a reclamação não for resolvida ali, não há medida ou sanção direta contra a empresa. Procon e Juizado continuam à disposição." },
  ],
  faq: [
    { p: "Direito de arrependimento: quantos dias?", r: "7 dias, na compra feita fora do estabelecimento comercial, como pela internet ou por telefone, contados da assinatura ou do recebimento. Na compra de produto pela internet, a Senacon diz que conta do recebimento." },
    { p: "Direito de arrependimento vale em loja física?", r: "Não pelo CDC. A Senacon diz que o direito de arrependimento não vale pra compra em loja física. Algumas lojas têm política própria de troca, que não é obrigatória." },
    { p: "Produto com defeito: qual o prazo para reclamar?", r: "30 dias pra produto não durável e 90 pra durável, contados da entrega quando o defeito é aparente. No defeito oculto, o prazo começa quando ele aparece." },
    { p: "Produto com defeito: a loja tem quantos dias para resolver?", r: "Até 30 dias. Se não resolver, você escolhe entre a troca, o dinheiro de volta com correção ou o desconto no preço. O prazo só muda por acordo, entre 7 e 180 dias." },
    { p: "A loja é obrigada a trocar produto com defeito?", r: "Se o defeito não é resolvido em 30 dias, o CDC deixa você exigir a troca por outro igual em perfeitas condições, o dinheiro de volta ou o abatimento do preço. No produto essencial, a escolha pode ser na hora." },
    { p: "Direito de arrependimento: o frete volta?", r: "A Senacon diz que, na devolução da compra inteira, você recebe de volta o valor do produto e do frete de envio e não paga o frete de retorno." },
    { p: "Produto com defeito depois de 90 dias: ainda dá pra reclamar?", r: "Se o defeito estava oculto, o prazo começa quando ele aparece. A garantia do fabricante complementa a da lei. A gente não verificou como os dois prazos se somam." },
  ],
  ajuda: "Pela Senacon, os canais de defesa do consumidor entram quando a loja não resolve: o consumidor.gov.br, o Procon da sua cidade ou do estado e o Juizado Especial Cível. Se o valor é alto ou o caso é complicado, procure a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a nota fiscal, o termo de garantia e os protocolos de reclamação, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "De quando contam os 30 dias do conserto: o CDC não diz.",
    "Como a garantia do fabricante se soma ao prazo da lei.",
    "Exceções ao direito de arrependimento, como produto personalizado, perecível ou conteúdo digital, e as regras próprias de passagem aérea, academia, banco, empréstimo e imóvel.",
    "Compra em marketplace: se a plataforma responde junto com o vendedor.",
    "Prazo pra pedir indenização por dano causado pelo produto (CDC, art. 27): não lemos pra este guia.",
    "O que conta como produto essencial: o CDC não lista.",
    "Prazo de resposta de cada Procon.",
    "O teto do Juizado em reais: muda com o salário mínimo de cada ano.",
  ],
  relacionados: ["como-cancelar-plano-ou-assinatura", "golpe-do-pix-o-que-fazer", "nome-sujo-negativacao-e-prazo", "plano-de-saude-negou-cobertura"],
};
