// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, todo passo inline. Os fatos vêm de
// docs/pesquisa/guia-cartao-sus.md (lidos na fonte oficial em 29/11/2026: Lei 14.534/2023, Lei 13.460/2017 e
// Lei 13.445/2017 no Planalto; Portaria de Consolidação GM/MS nº 1/2017 compilada e Portarias GM/MS 2.236/2021,
// 12.263/2026 e 12.301/2026 na Saúde Legis do Ministério da Saúde; páginas do Meu SUS Digital, do WEB Atendimento
// SUS e notícias do Ministério da Saúde). Portaria é norma regulamentar, por isso as regras dela aparecem como regra do órgão.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const PRC_URL = "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2017/prc0001_03_10_2017.html";
const PRC = (art: string) => ({ nome: `Portaria de Consolidação GM/MS nº 1/2017, ${art}`, url: PRC_URL, consultadoEm: D, status: "lido" as const });
const P12263 = { nome: "Portaria GM/MS nº 12.263/2026 (muda a Portaria de Consolidação nº 1/2017)", url: "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2026/prt12263_05_10_2026.html", consultadoEm: D, status: "lido" as const };
const L14534 = (art: string) => ({ nome: `Lei 14.534/2023, ${art}`, url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14534.htm", consultadoEm: D, status: "lido" as const });
const L13460 = { nome: "Lei 13.460/2017, art. 10-A, § 1º (redação da Lei 14.534/2023)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm", consultadoEm: D, status: "lido" as const };
const L13445 = { nome: "Lei 13.445/2017 (Lei de Migração), art. 4º, VIII", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13445.htm", consultadoEm: D, status: "lido" as const };
const FAQ_URL = "https://www.gov.br/saude/pt-br/composicao/seidigi/meususdigital/perguntas-e-respostas/cidadao";
const FAQ = (n: string) => ({ nome: `Ministério da Saúde, Meu SUS Digital, Perguntas e Respostas, ${n}`, url: FAQ_URL, consultadoEm: D, status: "lido" as const });
const WEBAT = { nome: "Ministério da Saúde, WEB Atendimento SUS, perguntas frequentes do CADSUS", url: "https://webatendimento.saude.gov.br/faq/cadsus", consultadoEm: D, status: "lido" as const };
const NOT_0925 = { nome: "Ministério da Saúde, notícia \"Novo Cartão Nacional de Saúde com CPF: como funciona na prática\" (19/09/2025)", url: "https://www.gov.br/saude/pt-br/assuntos/noticias/2025/setembro/novo-cartao-nacional-de-saude-com-cpf-como-funciona-na-pratica", consultadoEm: D, status: "lido" as const };
const NOT_0916 = { nome: "Ministério da Saúde, notícia \"Ministério da Saúde começa a emitir Cartão SUS com base no CPF\" (16/09/2025)", url: "https://www.gov.br/saude/pt-br/assuntos/noticias/2025/setembro/ministerio-da-saude-comeca-a-emitir-cartao-sus-com-base-no-cpf", consultadoEm: D, status: "lido" as const };
const SERV = { nome: "gov.br, serviço Atualizar informações cadastrais do cidadão no SUS", url: "https://www.gov.br/pt-br/servicos/atualizar-informacoes-cadastrais-do-cidadao-no-sus", consultadoEm: D, status: "lido" as const };
const CADERNETA = { nome: "Ministério da Saúde, Caderneta Digital da Criança, Perguntas Frequentes", url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-crianca/caderneta-digital-da-crianca/perguntas-frequentes/como-faco-para-cadastrar-uma", consultadoEm: D, status: "lido" as const };
const APP = { nome: "App Meu SUS Digital (ou meususdigital.saude.gov.br)", url: "https://meususdigital.saude.gov.br" };
const UNIDADE = { nome: "Unidade de saúde ou Secretaria Municipal de Saúde" };

export const guia: GuiaSite = {
  slug: "cartao-do-sus-como-tirar",
  ordem: 41,
  categoria: "documentos-e-golpe",
  pergunta: "Cartão do SUS: como tirar, ver no celular e imprimir",
  tituloSeo: "Cartão do SUS: como tirar, 2ª via pelo CPF e app",
  descricao: "O CPF agora é o número principal do cartão do SUS. A versão digital fica no app Meu SUS Digital; o cartão novo e o impresso saem na unidade de saúde.",
  resumo: "O Cartão Nacional de Saúde, o cartão do SUS, passou a usar o CPF como número principal. A versão digital fica no app Meu SUS Digital. Cartão novo, correção de dado e cartão impresso são feitos na unidade de saúde.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "coracao",
  pressa: [
    { ancora: "cpf", titulo: "O número é o CPF?", sub: "o que mudou no cartão" },
    { ancora: "digital", titulo: "Cartão no celular", sub: "2ª via no Meu SUS Digital" },
    { ancora: "presencial", titulo: "Tirar ou imprimir", sub: "na unidade de saúde" },
    { ancora: "atendimento", titulo: "Estou sem o cartão", sub: "o atendimento não para" },
  ],
  secoes: [
    {
      id: "cpf",
      curto: "CPF",
      titulo: "O número do SUS é o CPF",
      passos: [
        {
          titulo: "A lei põe o CPF no cartão do SUS",
          texto: "A lei fez do CPF o número único e suficiente pra identificar o cidadão nos serviços públicos. O CPF tem que constar do Cartão Nacional de Saúde, e documentos novos usam o CPF como número.",
          tipoPrazo: "sem_prazo",
          fonte: L14534("art. 1º, caput, § 1º, VII, e § 2º"),
        },
        {
          titulo: "Nas regras do SUS, o CPF vem primeiro",
          texto: "No SUS, a pessoa é identificada por um número nacional, que é de preferência o CPF. O número antigo do cartão, o CNS, fica como identificador secundário e histórico, e deve ser ligado ao CPF, sem perder o seu histórico de atendimento.",
          tipoPrazo: "sem_prazo",
          fonte: { ...PRC("art. 257"), nome: "Portaria de Consolidação GM/MS nº 1/2017, art. 257, e Anexo XLII (redação da Portaria GM/MS nº 12.263/2026)" },
        },
        {
          titulo: "O cartão novo mostra nome e CPF",
          texto: "Desde setembro de 2025, o Ministério da Saúde emite o cartão do SUS com o nome e o CPF, que passa a ser o número principal. O Ministério diz que não é preciso imprimir, porque o cartão fica no formato digital.",
          tipoPrazo: "sem_prazo",
          fonte: { ...NOT_0916, nome: "Ministério da Saúde, notícias de 16/09/2025 e 19/09/2025 sobre o Cartão SUS com CPF" },
        },
        {
          titulo: "No serviço público, o CPF basta",
          texto: "A lei manda os cadastros e formulários de serviço público terem um campo obrigatório pro CPF, que é suficiente pra identificar a pessoa. A lei proíbe exigir outro número pra esse fim.",
          tipoPrazo: "sem_prazo",
          fonte: L13460,
        },
      ],
    },
    {
      id: "digital",
      curto: "No celular",
      titulo: "O cartão no celular (2ª via pelo CPF)",
      intro: "A 2ª via digital é a do app Meu SUS Digital, do Ministério da Saúde. Ele entra com a conta gov.br, que usa o CPF.",
      passos: [
        {
          titulo: "O cartão digital fica no Meu SUS Digital",
          texto: "O Meu SUS Digital serve pra apresentar o cartão do SUS no formato digital. O Ministério diz que essa versão vale o mesmo que a impressa, em todos os estabelecimentos de saúde do Brasil. O acesso é com a conta gov.br, pelo app ou pelo site.",
          tipoPrazo: "sem_prazo",
          onde: APP,
          fonte: { ...FAQ("respostas 1 e 12"), nome: "Ministério da Saúde, Meu SUS Digital, respostas 1 e 12, e WEB Atendimento SUS" },
        },
        {
          titulo: "Onde ver o número no app",
          texto: "No Meu SUS Digital, entre em Perfil e toque no ícone do cartão. Virando o cartão na tela, aparecem a sua foto, o número do cartão e o QR Code de identificação.",
          tipoPrazo: "sem_prazo",
          onde: APP,
          fonte: FAQ("resposta 10"),
        },
        {
          titulo: "O app não faz cartão novo",
          texto: "Não dá pra emitir um cartão do SUS novo pelo Meu SUS Digital. O app também não cria número novo: ele mostra o que já está no cadastro.",
          tipoPrazo: "sem_prazo",
          fonte: FAQ("respostas 9 e 11"),
        },
        {
          titulo: "Endereço e nome social se atualizam no app",
          texto: "Pelo app dá pra atualizar alguns dados, como endereço, nome social e raça ou cor, em Perfil, Editar perfil. O Ministério da Saúde diz que essa edição é pra quem tem conta gov.br nível ouro. O serviço é gratuito.",
          tipoPrazo: "sem_prazo",
          onde: APP,
          fonte: { ...WEBAT, nome: "Ministério da Saúde, WEB Atendimento SUS, e gov.br, serviço Atualizar informações cadastrais do cidadão no SUS" },
        },
        {
          titulo: "Nome e data de nascimento se corrigem na Receita",
          texto: "Os dados que vêm do CPF, como nome, nome da mãe, data de nascimento, sexo e local de nascimento, são corrigidos numa unidade da Receita Federal. Os outros dados do cadastro são corrigidos num estabelecimento de saúde.",
          tipoPrazo: "sem_prazo",
          onde: { nome: "Receita Federal, pros dados do CPF" },
          fonte: WEBAT,
        },
        {
          titulo: "Cartão de familiar no mesmo app",
          texto: "Dá pra ver informações de um familiar em Perfil, Gerenciar Contas, Adicionar uma nova conta. O familiar precisa ter conta gov.br, estar cadastrado no Meu SUS Digital e ter número do cartão do SUS.",
          tipoPrazo: "sem_prazo",
          onde: APP,
          fonte: FAQ("resposta 7"),
        },
      ],
    },
    {
      id: "presencial",
      curto: "Presencial",
      titulo: "Tirar o cartão novo ou imprimir",
      intro: "O cadastro é responsabilidade do município. Cartão novo, correção e impressão são presenciais.",
      passos: [
        {
          titulo: "Cartão novo: na unidade de saúde",
          texto: "O cartão novo e as mudanças no cadastro são feitos presencialmente. O Ministério orienta procurar a Secretaria de Saúde do seu município ou o estabelecimento de saúde mais perto de casa, com documentos pessoais e comprovante de endereço.",
          tipoPrazo: "sem_prazo",
          onde: UNIDADE,
          documentos: ["Documentos pessoais", "Comprovante de endereço"],
          fonte: { ...WEBAT, nome: "Ministério da Saúde, WEB Atendimento SUS, e Meu SUS Digital, resposta 9" },
        },
        {
          titulo: "Corrigir dados: documento com foto e comprovante",
          texto: "Pra pedir correção ou exclusão de dados, o Ministério pede um documento de identificação com foto, comprovante de residência e o número do cartão do SUS.",
          tipoPrazo: "sem_prazo",
          onde: UNIDADE,
          documentos: ["Documento de identificação com foto", "Comprovante de residência", "Número do cartão do SUS"],
          fonte: FAQ("resposta 4"),
        },
        {
          titulo: "Cartão impresso: também na unidade",
          texto: "Se você quer o cartão impresso, a impressão é feita presencialmente, num estabelecimento de saúde.",
          tipoPrazo: "sem_prazo",
          onde: UNIDADE,
          fonte: FAQ("resposta 12"),
        },
        {
          titulo: "Quem cadastra é o município",
          texto: "O cadastro e a atualização são responsabilidade do município e do Distrito Federal. Podem ser feitos em estabelecimento de saúde público ou privado, em casa ou em outro local que a Secretaria de Saúde definir, de preferência pela atenção primária, como a UBS.",
          tipoPrazo: "sem_prazo",
          fonte: PRC("arts. 268 e 269"),
        },
        {
          titulo: "O endereço é o de casa",
          texto: "No cadastro vai o endereço onde você mora de forma permanente, mesmo que esteja em outra cidade no dia. Isso não vale pra quem, por vulnerabilidade, mudança constante ou falta de documento, não tem endereço fixo.",
          tipoPrazo: "sem_prazo",
          fonte: { ...PRC("art. 272"), nome: "Portaria de Consolidação GM/MS nº 1/2017, art. 272 (§ 1º na redação da Portaria GM/MS nº 12.263/2026)" },
        },
      ],
    },
    {
      id: "atendimento",
      curto: "Sem cartão",
      titulo: "Sem o cartão, posso ser atendido?",
      intro: "A regra do Ministério da Saúde diz o que não pode impedir o atendimento. A identificação pode ser feita depois.",
      passos: [
        {
          titulo: "Sem o cartão, com outro documento",
          texto: "Não ter CPF ou cartão do SUS, não levar o documento com esses números, não saber o número, ou o sistema não conseguir cadastrar ou consultar: nada disso impede o atendimento em qualquer estabelecimento de saúde, desde que a pessoa se identifique com outro documento válido. O cadastro pode ser feito depois do atendimento.",
          tipoPrazo: "sem_prazo",
          fonte: { ...PRC("art. 265"), nome: "Portaria de Consolidação GM/MS nº 1/2017, art. 265 (inciso I na redação da Portaria GM/MS nº 12.263/2026)" },
        },
        {
          titulo: "Na urgência, nem o outro documento",
          texto: "A própria regra faz uma ressalva pras situações de urgência nessa exigência de outro documento. O Ministério diz que, na emergência, pacientes sem documento continuam sendo atendidos, com registro no sistema.",
          tipoPrazo: "sem_prazo",
          fonte: { ...PRC("art. 265, I"), nome: "Portaria de Consolidação GM/MS nº 1/2017, art. 265, I, e notícia do Ministério da Saúde de 19/09/2025" },
        },
        {
          titulo: "Sem certidão nem CPF: número provisório",
          texto: "Se a pessoa não tem registro de nascimento nem CPF na hora do atendimento, o acesso tem que ser garantido com um identificador provisório no cadastro do SUS. Não ter documento nem endereço fixo não pode ser barreira pra ser atendido. O Ministério diz que esse cadastro temporário vale por até 1 ano e que depois é preciso incluir o CPF.",
          tipoPrazo: "sem_prazo",
          fonte: { ...P12263, nome: "Portaria de Consolidação GM/MS nº 1/2017, art. 257, §§ 1º e 5º (redação da Portaria GM/MS nº 12.263/2026), e notícia do Ministério da Saúde de 16/09/2025" },
        },
        {
          titulo: "Quando não dá pra identificar a pessoa",
          texto: "Se não for possível identificar a pessoa, a identificação é dispensada. A regra cita acidentado grave, pessoa com transtorno mental, em condição clínica ou neurológica grave, ou em situação de vulnerabilidade social. O registro leva o ano estimado de nascimento, o sexo e o endereço do estabelecimento.",
          tipoPrazo: "sem_prazo",
          fonte: { ...PRC("art. 258"), nome: "Portaria de Consolidação GM/MS nº 1/2017, art. 258 (inciso IV na redação da Portaria GM/MS nº 12.263/2026)" },
        },
      ],
    },
    {
      id: "estrangeiro",
      curto: "Estrangeiro",
      titulo: "Estrangeiro e quem não tem CPF",
      passos: [
        {
          titulo: "Migrante tem acesso à saúde pública",
          texto: "A Lei de Migração garante ao migrante acesso a serviços públicos de saúde, nos termos da lei, sem discriminação pela nacionalidade nem pela situação migratória.",
          tipoPrazo: "sem_prazo",
          fonte: L13445,
        },
        {
          titulo: "Quem não usa CPF fica com o número do cartão",
          texto: "Sem CPF, a pessoa é identificada pelo número do cartão do SUS, o CNS. O Ministério diz que estrangeiros, indígenas e ribeirinhos que não usam CPF continuam identificados pelo CNS, e que estrangeiros em trânsito podem ter cadastro sem CPF, justificado no sistema.",
          tipoPrazo: "sem_prazo",
          fonte: { ...PRC("art. 257, § 2º"), nome: "Portaria de Consolidação GM/MS nº 1/2017, art. 257, § 2º, e notícias do Ministério da Saúde de 16 e 19/09/2025" },
        },
        {
          titulo: "Quem não mora no Brasil: o país de residência",
          texto: "Pro estrangeiro que não mora no Brasil, e pro brasileiro que mora fora, o cadastro registra o país de residência e, se possível, o endereço e o contato de onde a pessoa está hospedada.",
          tipoPrazo: "sem_prazo",
          fonte: PRC("art. 272, § 2º"),
        },
      ],
    },
    {
      id: "bebe",
      curto: "Bebê",
      titulo: "Recém-nascido e criança",
      passos: [
        {
          titulo: "O CPF do bebê vai na certidão",
          texto: "A lei manda o número do CPF constar da certidão de nascimento. O Ministério da Saúde diz que, com o CPF no cadastro, a mãe pode levar só o CPF do filho pra vacinar.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L14534("art. 1º, § 1º, I"), nome: "Lei 14.534/2023, art. 1º, § 1º, I, e notícia do Ministério da Saúde de 16/09/2025" },
        },
        {
          titulo: "Antes do registro: número provisório",
          texto: "Enquanto não há registro de nascimento nem CPF, o cadastro do SUS gera um identificador provisório ou o número do cartão do SUS. O cadastro também guarda o número da Declaração de Nascido Vivo, quando houver.",
          tipoPrazo: "sem_prazo",
          fonte: { ...P12263, nome: "Portaria de Consolidação GM/MS nº 1/2017, arts. 257, § 1º, e 259, II, e Anexo XLII, art. 3º (redação da Portaria GM/MS nº 12.263/2026)" },
        },
        {
          titulo: "A caderneta da criança no app",
          texto: "Pra ver a Caderneta da Criança no Meu SUS Digital, a criança precisa de conta gov.br, criada pelo responsável legal. Depois, o responsável entra no app, vai em Miniapps, Caderneta da Criança, Adicionar nova criança, aceita o termo e informa o CPF e a senha gov.br da criança. Mais de um responsável pode vincular a mesma criança.",
          tipoPrazo: "sem_prazo",
          onde: APP,
          fonte: CADERNETA,
        },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a foto do cartão do SUS e dos outros documentos da família, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Lista nacional fechada de documentos pro cartão novo: não achamos. O Ministério fala em documentos pessoais e comprovante de endereço.",
    "Se dá pra imprimir o cartão sozinho a partir do app: as páginas lidas não dizem.",
    "O prazo de 1 ano do cadastro temporário está numa notícia do Ministério de 2025, não nas portarias lidas.",
    "Nível da conta gov.br pra editar dados no app: uma página do Ministério fala em ouro; a do serviço no gov.br aceita bronze, prata ou ouro.",
    "Horário, agendamento e documentos que cada município pede pro cadastro.",
    "Se o turista tem a mesma garantia da Lei de Migração: a lei fala em migrante, e não lemos norma do SUS específica pra turista.",
  ],
  relacionados: ["bebe-nasceu-registro-e-documentos", "direitos-da-gestante-e-pre-natal", "nova-carteira-de-identidade-cin", "plano-de-saude-negou-cobertura", "perdi-meus-documentos"],
};
