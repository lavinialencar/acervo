// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/marcaSociedade.ts
// (reconferido na fonte em 18/11/2026). Os inline seguem docs/pesquisa/guia-marca-e-sociedade.md:
// exame de mérito, concessão, recurso e Coletor Nacional são [li na fonte]; busca prévia, classe,
// pedido e a diferença entre marca, nome empresarial e domínio são [terceiro], por isso entram como orientação.
// O MEI fica no guia virei-autonomo-mei-e-carne-leao. Valor de taxa do INPI só nas perguntas frequentes, com a data da tabela.
// 29/11/2026: concessão sem taxa (notícia do INPI; Portaria INPI/PR 10/2025), desconto e pedido sem advogado (Lei 9.279/1996, art. 216)
// lidos na fonte; pesquisa em docs/pesquisa/perguntas/como-registrar-marca-no-inpi.md.
// O art. 195 da Lei 9.279/1996 não tipifica o uso indevido do "®": o guia não diz que é crime.
import type { GuiaSite } from "../data/tipos";
import { guiaMarcaSociedade as app } from "../../../app/src/data/guias/marcaSociedade";

const INPI_GUIA = { nome: "INPI, Guia Básico do Pedido de Marca", url: "https://www.gov.br/inpi/pt-br/servicos/marcas/arquivos/guia-basico/Guiabsicodemarcas.pdf", consultadoEm: "2026-11-18", status: "lido" as const };
const TERCEIROS = { nome: "Orientação de terceiros, sem norma do INPI lida", consultadoEm: "2026-10-05", status: "orientacao" as const };
const CNPJ_GOV = { nome: "gov.br, Inscrever ou atualizar CNPJ", url: "https://www.gov.br/pt-br/servicos/inscrever-ou-atualizar-cadastro-nacional-de-pessoas-juridicas", consultadoEm: "2026-11-18", status: "lido" as const };
const INPI = { nome: "INPI, pelo site do órgão" };
const INPI_CONCESSAO = { nome: "INPI, notícia \"INPI reitera informação sobre isenção do pagamento da taxa de concessão em marcas\"", url: "https://www.gov.br/inpi/pt-br/central-de-conteudo/noticias/inpi-reitera-informacao-sobre-isencao-do-pagamento-da-taxa-de-concessao-em-marcas", consultadoEm: "2026-11-29", status: "lido" as const };

export const guia: GuiaSite = {
  slug: "como-registrar-marca-no-inpi",
  ordem: 13,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Como registrar marca no INPI, passo a passo",
  tituloSeo: "Como registrar marca no INPI: passo a passo e prazos",
  descricao: "Oposição em 60 dias da publicação, recurso em 60 e registro que vale 10 anos. Ponha a data da publicação na Revista do INPI e veja cada prazo.",
  resumo: "O pedido de marca passa por exame, publicação e decisão do INPI, e cada etapa tem um prazo pra responder. Aqui está a ordem, com a fonte de cada prazo, e o que muda se você também vai abrir uma empresa.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-18",
  desenho: "documento",
  tema: "imposto",
  linha: {
    titulo: "A linha do tempo, a partir da publicação do pedido na Revista do INPI",
    resumo: "A partir da publicação na Revista do INPI",
    rotuloData: "Quando o pedido saiu na Revista da Propriedade Industrial?",
    nota: "Só o prazo de oposição conta da publicação. Os outros dependem de uma exigência, de uma oposição, da decisão ou da concessão, por isso aparecem sem dia calculado. Nada sai do seu aparelho.",
    marcos: [
      { quando: "5 dias", titulo: "Cumprir a exigência formal, se houver", tipoPrazo: "regulamento", ancora: "exame" },
      { quando: "60 dias", dias: 60, titulo: "Termina o prazo de oposição de terceiros", tipoPrazo: "regulamento", ancora: "exame" },
      { quando: "60 dias", titulo: "Responder a oposição ou a exigência de mérito, se houver", tipoPrazo: "regulamento", ancora: "exame" },
      { quando: "60 dias, se for negado", titulo: "Recorrer, se o pedido for negado", tipoPrazo: "regulamento", ancora: "exame" },
      { quando: "10 anos da concessão", titulo: "O registro vence: renovar no último ano", tipoPrazo: "legal", ancora: "renovacao" },
      { quando: "6 meses depois", titulo: "Último prazo pra renovar depois do vencimento, com taxa adicional", tipoPrazo: "legal", ancora: "renovacao" },
    ],
  },
  secoes: [
    {
      id: "pedido",
      curto: "O pedido",
      nome: "Quero registrar",
      resumo: "Busca, classe e pedido",
      titulo: "Antes e durante o pedido",
      intro: "Estas três primeiras etapas vêm de orientação de terceiros: não lemos uma norma do INPI que as descreva. A partir do exame, os prazos estão no guia publicado pelo próprio INPI.",
      passos: [
        {
          titulo: "Pesquisar se a marca já existe",
          texto: "Antes de pedir, dá pra pesquisar na base pública do INPI se já existe marca igual ou parecida na mesma classe. Não é obrigatório. Quem orienta sobre o tema costuma chamar essa busca de etapa mais importante.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Busca do INPI", url: "https://busca.inpi.gov.br" },
          fonte: TERCEIROS,
        },
        {
          titulo: "Escolher a classe da marca",
          texto: "O Brasil segue a Classificação de Nice, com 45 classes: 34 de produto e 11 de serviço. A marca vale no país todo, mas só na classe pedida. É a classe que define em que ramo ela fica protegida.",
          tipoPrazo: "sem_prazo",
          fonte: TERCEIROS,
        },
        {
          titulo: "Fazer o pedido e pagar a taxa",
          texto: "O pedido é feito num formulário on-line do INPI, com o pagamento de uma taxa, que o INPI chama de retribuição. Guarde o comprovante. O valor está na tabela de retribuições do INPI (veja as perguntas no fim deste guia).",
          tipoPrazo: "sem_prazo",
          onde: INPI,
          fonte: TERCEIROS,
        },
      ],
    },
    {
      id: "exame",
      curto: "Exame",
      nome: "Meu pedido já está no INPI",
      resumo: "Exigência, oposição e decisão",
      titulo: "Depois do pedido: exame, publicação e decisão",
      intro: "Os prazos desta parte estão no Guia Básico do Pedido de Marca, publicado pelo INPI. São prazos do procedimento do INPI. Não achamos um prazo oficial pra o pedido inteiro terminar.",
      passos: [
        {
          de: "Exigência formal do INPI",
          titulo: "Se faltar algo: 5 dias pra cumprir a exigência formal",
          prazo: "5 dias",
          texto: "Primeiro o INPI confere se o pedido está completo. Se faltar algo, ele publica uma exigência formal. São 5 dias pra cumprir. Sem resposta, o pedido é considerado inexistente.",
        },
        {
          de: "Publicação e oposição de terceiro",
          titulo: "Publicação na Revista e 60 dias pra oposição",
          prazo: "60 dias",
          onde: { nome: "Revista da Propriedade Industrial (RPI), no site do INPI" },
          texto: "O pedido é publicado na Revista da Propriedade Industrial, a RPI. A partir da publicação, outras pessoas têm 60 dias pra contestar, o que se chama oposição. Se alguém se opuser, você tem outros 60 dias pra responder.",
        },
        {
          titulo: "Exame de mérito: 60 dias pra responder uma exigência",
          texto: "Depois o INPI analisa se a marca pode ser registrada. Se ele fizer uma exigência nessa fase, o prazo pra responder também é de 60 dias. Sem resposta, o pedido é arquivado.",
          prazo: "60 dias",
          tipoPrazo: "regulamento",
          fonte: INPI_GUIA,
        },
        {
          titulo: "Marca aprovada: a concessão sai sozinha",
          texto: "Se o pedido for deferido, a concessão do registro sai sozinha. Segundo o INPI, pros pedidos deferidos a partir da Revista nº 2.842, de 24/06/2025, não existe mais taxa de concessão: a concessão ocorre automaticamente depois do deferimento.",
          tipoPrazo: "sem_prazo",
          fonte: INPI_CONCESSAO,
        },
        {
          titulo: "Pedido negado: 60 dias pra recorrer",
          texto: "Se o INPI indeferir o pedido, cabe recurso em 60 dias.",
          prazo: "60 dias",
          tipoPrazo: "regulamento",
          fonte: INPI_GUIA,
        },
      ],
    },
    {
      id: "renovacao",
      curto: "Validade",
      nome: "Já tenho a marca",
      resumo: "Validade e renovação",
      titulo: "Depois de concedida: validade e renovação",
      intro: "Estes prazos estão na própria Lei de Propriedade Industrial, a Lei 9.279/1996.",
      passos: [
        {
          de: "Validade do registro de marca",
          titulo: "A marca vale 10 anos",
          prazo: "10 anos",
          texto: "O registro vale 10 anos, contados da concessão. Dá pra prorrogar por períodos iguais, sem limite de vezes.",
        },
        {
          de: "Renovar antes de vencer, ou nos 6 meses de graça",
          titulo: "Renovar no último ano, ou nos 6 meses seguintes",
          prazo: "último ano de vigência",
          onde: INPI,
          texto: "O pedido de renovação é feito durante o último ano dos 10. Se esse prazo passar, ainda dá pra pedir nos 6 meses seguintes ao vencimento, pagando uma taxa adicional.",
        },
      ],
    },
    {
      id: "simbolo",
      curto: "® e TM",
      nome: "Os símbolos ® e TM",
      resumo: "Usar o ® antes do registro sair",
      titulo: "O símbolo ® e o TM",
      passos: [
        {
          de: "Usar \"®\" sem registro concedido",
          titulo: "Usar ® antes do registro sair",
          texto: "Nem a lei nem as fontes que lemos obrigam a usar ® ou TM. A Lei de Propriedade Industrial não tem um artigo que torne crime usar ® sem ter o registro concedido. A leitura mais defensável, só em tese, é a de publicidade enganosa pelo Código de Defesa do Consumidor, porque o símbolo comunica uma proteção que ainda não existe. Essa aplicação ao ® não foi conferida.",
        },
      ],
    },
    {
      id: "empresa",
      curto: "Empresa",
      nome: "Vai abrir empresa também",
      resumo: "Nome na Junta não protege a marca",
      titulo: "Se você também vai abrir uma empresa",
      intro: "Marca, nome da empresa e domínio do site são três registros diferentes, em lugares diferentes. Um não substitui o outro. Se a empresa for MEI, veja o guia do autônomo e do MEI.",
      passos: [
        {
          titulo: "Nome na Junta e domínio não protegem a marca",
          texto: "A marca é registrada no INPI e vale no país todo, na classe pedida. O nome da empresa fica na Junta Comercial do estado e, em regra, vale só no estado. O domínio é registrado no Registro.br e protege só o endereço do site. Ter o nome aprovado na Junta não garante usar esse nome como marca.",
          tipoPrazo: "sem_prazo",
          fonte: { ...TERCEIROS, nome: "Orientação de terceiros, sem artigo de lei conferido" },
        },
        {
          titulo: "O CNPJ começa pelo Coletor Nacional da Redesim",
          texto: "O pedido de CNPJ começa pelo Documento Básico de Entrada, o DBE, gerado no Coletor Nacional da Redesim. Segundo a página oficial, todas as Juntas Comerciais estão integradas à Redesim: a própria Junta faz o cadastro no CNPJ junto com o registro da empresa. O MEI tem caminho próprio, pelo Portal do Empreendedor.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "gov.br, inscrição no CNPJ", url: CNPJ_GOV.url },
          fonte: CNPJ_GOV,
        },
        {
          de: "Junta Comercial decidir registro de LTDA",
          titulo: "A Junta tem 2 dias úteis pra decidir a LTDA",
          prazo: "2 dias úteis",
          onde: { nome: "Junta Comercial do seu estado" },
          texto: "Com o pedido completo, a Junta Comercial tem 2 dias úteis pra decidir o registro de uma sociedade limitada. Sociedade anônima e fusão ou incorporação têm prazo próprio, de 5 dias úteis. Esse prazo é só da decisão da Junta: não inclui a consulta de viabilidade, o CNPJ na Receita nem o alvará da prefeitura.",
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Comprovante do pedido de marca no INPI",
      "Comprovante de cada taxa paga: pedido e renovação",
      "Certificado do registro, quando a marca for concedida",
      "Se abrir empresa: consulta de viabilidade do nome empresarial",
      "Se abrir empresa: contrato social",
    ],
  },
  cuidados: [
    { titulo: "A exigência formal tem só 5 dias", texto: "É o prazo mais curto do processo. Sem resposta, o pedido é considerado inexistente." },
    { titulo: "A concessão não tem mais taxa", texto: "Pros pedidos deferidos a partir de 24/06/2025, o INPI não cobra taxa de concessão, e a guia desse pagamento nem existe mais no sistema dele." },
    { titulo: "Passou do último ano? Ainda há 6 meses", texto: "Perdeu o prazo de renovação, dá pra pedir nos 6 meses seguintes ao vencimento, com taxa adicional." },
    { titulo: "Nome aprovado na Junta não é marca", texto: "O registro na Junta Comercial e o domínio do site não dão a proteção da marca. A marca é registrada só no INPI." },
  ],
  faq: [
    { p: "Como registrar marca no INPI passo a passo?", r: "Segundo orientação de terceiros: busca prévia na base do INPI, escolha da classe e pedido on-line com pagamento da taxa. Pelo guia do INPI, depois vêm o exame formal, a publicação na Revista com 60 dias pra oposição, o exame de mérito e a decisão. Aprovada, a concessão sai sozinha, sem taxa." },
    { p: "Como registrar marca no INPI sozinho?", r: "Dá. A Lei 9.279/1996 diz que os atos são praticados pelas partes ou por seus procuradores; procurador só é obrigatório pra quem mora no exterior. O pedido é feito num formulário on-line do INPI, e os prazos de cada etapa estão no Guia Básico do Pedido de Marca, do próprio INPI." },
    { p: "Como registrar marca grátis?", r: "Só quem tem direito à isenção: pela Portaria INPI/PR 10/2025, pessoa física de baixa renda com registro no [CadÚnico](/guias/cadastro-unico-como-fazer) e pessoa com deficiência têm 100% de desconto no pedido de registro. A concessão não tem mais taxa pra ninguém. Pros demais, o pedido tem taxa, com 50% de desconto pra pessoa física, [MEI](/guias/virei-autonomo-mei-e-carne-leao), microempresa e empresa de pequeno porte." },
    { p: "Como registrar marca e logotipo?", r: "Não conferimos as regras de cada forma de marca, como só o nome, só o desenho ou os dois juntos. As etapas e os prazos deste guia são os do pedido de marca no INPI em geral." },
    { p: "Quanto tempo demora pra registrar uma marca?", r: "Não achamos um prazo oficial pra o pedido inteiro, nem um número oficial e atual do tempo médio de análise. O que tem prazo são as etapas: 60 dias de oposição depois da publicação, 60 dias pra responder oposição ou exigência e 60 dias pra recorrer." },
    { p: "Quanto tempo vale o registro de marca?", r: "10 anos, contados da concessão, e dá pra renovar sem limite de vezes. A renovação é pedida no último ano. Se passar, ainda há 6 meses, com taxa adicional." },
    { p: "Posso usar ® antes do registro sair?", r: "A Lei de Propriedade Industrial não tem artigo que torne crime usar ® sem registro concedido. Em tese, pode ser lido como publicidade enganosa pelo Código de Defesa do Consumidor, mas essa aplicação não foi conferida. Nem a lei nem as fontes que lemos obrigam a usar ® ou TM." },
    { p: "Quanto custa registrar marca no INPI?", r: "Pela tabela de retribuições do INPI, o pedido de registro custa R$ 880,00 por classe com especificação pré-aprovada, ou R$ 1.720,00 por classe com especificação de livre preenchimento, valores em vigor desde 20 de setembro de 2025. Na mesma tabela, a retribuição da concessão (primeiro decênio de vigência e certificado) está em R$ 0,00. Com o desconto de 50%, a mesma tabela traz R$ 440,00 e R$ 860,00 por classe." },
    { p: "Pessoa física pode registrar marca no INPI, ou precisa de CNPJ?", r: "Pode, sem CNPJ. A Lei de Propriedade Industrial diz que pessoas físicas ou jurídicas podem pedir registro de marca. Quem é de direito privado, pessoa física ou empresa, só pode pedir marca ligada à atividade que exerce de fato e de forma lícita, e declara isso no próprio pedido." },
    { p: "Pessoa física ou MEI tem desconto pra registrar marca?", r: "Tem. Pela portaria do INPI que publicou a tabela atual, pessoa física, MEI, microempresa e empresa de pequeno porte têm 50% de desconto em serviços específicos, como o pedido de registro; pra pessoa física, há uma condição pra quem tem participação em empresa do mesmo ramo da marca. Pessoa física de baixa renda com registro no CadÚnico e pessoa com deficiência com registro na Referência da Pessoa com Deficiência do Governo Federal têm 100% de desconto no pedido de registro." },
  ],
  ajuda: "Procure o próprio INPI pra dúvida sobre o andamento do pedido e as taxas, e a Junta Comercial do seu estado pra abrir empresa. Se houver oposição, exigência de mérito, pedido negado ou alguém usando marca parecida, um advogado pode olhar o seu caso. Este guia organiza as etapas e aponta a fonte. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta e você guarda no celular, sem conta, o comprovante do pedido no INPI e, se abrir empresa, o contrato social. Os prazos contam de publicações e decisões do INPI, então o app não cria pendência sozinho.",
  naoVerificado: [
    "O tempo médio de análise de um pedido de marca hoje: não achamos um número oficial e atual do INPI.",
    "Se a proteção da marca vale desde a data do pedido, antes do registro sair.",
    "As regras pra registrar só o nome, só o logotipo ou os dois juntos.",
    "O que acontece com a marca depois dos 6 meses de graça sem renovação: terceiros citam o art. 142 da Lei 9.279/1996, que não conferimos.",
    "Se existe regra brasileira sobre o uso do símbolo TM.",
    "A lista oficial de documentos pra abrir LTDA em cada Junta Comercial.",
  ],
  relacionados: ["virei-autonomo-mei-e-carne-leao", "declaracao-anual-do-mei-dasn-simei"],
};
