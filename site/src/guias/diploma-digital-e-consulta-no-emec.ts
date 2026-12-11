// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/diplomaDigitalEmec.ts
// (reconferido na fonte em 18/11/2026). Os inline seguem docs/pesquisa/guia-diploma-digital-emec.md:
// QR Code, irregularidade da instituição, IGC, CI, Revalida e Carolina Bori são [li na fonte];
// a anulação do diploma de papel (reportagem da CNN Brasil) e o passo a passo do e-MEC são [terceiro],
// por isso entram como orientação. O e-MEC e a Carolina Bori bloquearam a leitura (Cloudflare).
// A obrigação vale só pro Sistema Federal de Ensino, e é da instituição, não de quem se formou.
import type { GuiaSite } from "../data/tipos";
import { guiaDiplomaDigitalEmec as app } from "../../../app/src/data/guias/diplomaDigitalEmec";

const P554 = { url: "https://abmes.org.br/arquivos/legislacoes/Portaria-mec-070-2025-01-24.pdf", consultadoEm: "2026-11-18", status: "lido" as const };
const RES2 = { nome: "Resolução CNE/CES nº 2/2024", url: "https://abmes.org.br/arquivos/legislacoes/Resolucao-cne-ces-002-2024-12-19.pdf", consultadoEm: "2026-11-18", status: "lido" as const };
const EMEC = { nome: "Cadastro e-MEC", url: "https://emec.mec.gov.br" };
const INSTITUICAO = { nome: "Site da sua instituição de ensino" };

export const guia: GuiaSite = {
  slug: "diploma-digital-e-consulta-no-emec",
  ordem: 14,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Diploma digital: como baixar, validar e consultar o curso no e-MEC",
  tituloSeo: "Diploma digital: como validar e consultar curso no e-MEC",
  descricao: "Desde 1º/07/2025, o diploma de graduação do Sistema Federal de Ensino é digital. Como baixar, validar o arquivo e consultar o curso no e-MEC.",
  resumo: "As instituições do Sistema Federal de Ensino têm que emitir o diploma de graduação em formato digital desde 1º/07/2025. Aqui está o que ele é, onde baixar, como conferir e como saber se o curso é reconhecido pelo MEC.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-11",
  desenho: "diploma",
  tema: "documentos",
  pressa: [
    { ancora: "o-que-e", titulo: "O que é o diploma digital", sub: "PDF, XML e quem é obrigado" },
    { ancora: "baixar", titulo: "Quero o meu diploma", sub: "onde baixar e como validar" },
    { ancora: "emec", titulo: "Consultar curso no e-MEC", sub: "reconhecimento, IGC e CI" },
    { ancora: "estrangeiro", titulo: "Diploma de fora", sub: "revalidação no Brasil" },
  ],
  secoes: [
    {
      id: "o-que-e",
      curto: "O que é",
      titulo: "O que é o diploma digital e quem é obrigado a emitir",
      intro: "A regra está numa portaria do MEC, a Portaria 554/2019, com a redação dada pela Portaria 70/2025. A obrigação é da instituição de ensino, não de quem se formou.",
      passos: [
        {
          de: "O que é o diploma digital",
          titulo: "Dois arquivos: um PDF e um XML assinado",
          texto: "O diploma digital é emitido e guardado só em meio digital. Ele tem dois arquivos: a RVDD, um PDF que é a parte visual, e um XML assinado com certificado digital ICP-Brasil e carimbo de tempo. Na Residência em Saúde, o documento é um certificado de conclusão digital.",
        },
        {
          de: "Obrigatório só pro Sistema Federal de Ensino",
          titulo: "Obrigatório só no Sistema Federal de Ensino",
          prazo: "graduação: desde 1º/07/2025",
          texto: "A obrigação é da instituição emitir, não de quem se formou. Vale pras instituições do Sistema Federal de Ensino: as universidades federais e as particulares reguladas pelo MEC. Na graduação, desde 1º/07/2025. No mestrado, no doutorado e na Residência em Saúde, a Portaria MEC 929/2025 adiou a data de 2/01/2026: o prazo passou a ser de até 180 dias depois que o MEC publicar a atualização técnica do padrão do diploma digital.",
        },
        {
          titulo: "Se a instituição não cumprir, a falha é dela",
          texto: "Pela portaria, a instituição do Sistema Federal que não cumprir o prazo comete irregularidade administrativa e fica sujeita a penalidade, pelo art. 72 do Decreto 9.235/2017. O prazo é pra instituição emitir. Não é um prazo pra quem já se formou.",
          tipoPrazo: "regulamento",
          fonte: { ...P554, nome: "Portaria MEC nº 70/2025, art. 14" },
        },
      ],
    },
    {
      id: "baixar",
      curto: "Baixar e validar",
      titulo: "Como pegar e conferir o seu diploma",
      passos: [
        {
          de: "Como acessar o seu diploma digital",
          titulo: "Baixar na sua instituição, não no MEC",
          onde: INSTITUICAO,
          texto: "Não existe um portal único do MEC pra baixar diploma. Quem entrega é a própria instituição, numa área de acesso restrito do site dela, onde você baixa o PDF e o XML.",
        },
        {
          titulo: "Quem recebe o diploma confere pelo QR Code",
          texto: "O PDF do diploma traz um QR Code e um código de validação. Eles levam ao ambiente da instituição que emitiu o diploma. A instituição também precisa ter, no próprio site, um lugar pra consultar esse código. É assim que um empregador, por exemplo, confere o diploma.",
          tipoPrazo: "regulamento",
          onde: INSTITUICAO,
          fonte: { ...P554, nome: "Portaria MEC nº 70/2025, que altera a Portaria MEC nº 554/2019" },
        },
        {
          de: "Verificador oficial do diploma digital",
          titulo: "O verificador do MEC só confere o arquivo",
          onde: { nome: "Verificador de Diploma Digital do MEC", url: "https://verificadordiplomadigital.mec.gov.br/diploma" },
          texto: "O MEC tem um verificador on-line, mas ele só checa se a estrutura do arquivo XML segue o padrão. Ele não confirma se o diploma é verdadeiro. Pra isso, o caminho é o link da instituição, que aparece no Cadastro e-MEC, na aba Acervo Acadêmico.",
        },
      ],
    },
    {
      id: "papel",
      curto: "Diploma de papel",
      titulo: "E o diploma de papel?",
      passos: [
        {
          de: "Diploma de papel antigo continua válido",
          titulo: "O diploma de papel continua valendo",
          texto: "Não existe prazo nem obrigação de trocar o diploma de papel emitido antes da data de corte. A portaria não tem regra que invalide diploma já emitido. Se você nunca pedir o digital, o de papel segue valendo.",
        },
        {
          titulo: "Pedir o digital costuma anular o de papel",
          texto: "Quem quer a versão digital pede uma segunda via à própria instituição. Pelo relato de três universidades a uma reportagem (Unifesp, UFRGS e UFRJ), esse pedido normalmente anula o diploma de papel e emite o digital no lugar. Não é uma cópia a mais. Confira com a sua instituição como ela faz.",
          tipoPrazo: "sem_prazo",
          onde: INSTITUICAO,
          fonte: { nome: "CNN Brasil, reportagem com relato de universidades (não é norma)", url: "https://www.cnnbrasil.com.br/educacao/apos-mudanca-do-mec-entenda-como-diploma-digital-pode-ser-solicitado/", consultadoEm: "2026-11-18", status: "orientacao" },
        },
      ],
    },
    {
      id: "emec",
      curto: "e-MEC",
      titulo: "Como saber se o curso é reconhecido pelo MEC",
      intro: "O site do e-MEC bloqueou a nossa leitura, com verificação antirrobô, nas duas vezes em que tentamos. O caminho abaixo vem de orientação de terceiros. O que é o IGC e o CI, nós lemos em fonte oficial.",
      passos: [
        {
          titulo: "Consultar a instituição ou o curso no e-MEC",
          texto: "Segundo orientação de terceiros, no e-MEC você usa a Consulta Avançada e escolhe buscar por instituição ou por curso de graduação. Preenche nome ou sigla, estado e cidade, marca a situação Ativa e digita o código de verificação. No detalhe aparece o ato do curso: autorização, reconhecimento ou renovação de reconhecimento. Não conferimos a tela, então siga o que o site mostrar.",
          tipoPrazo: "sem_prazo",
          onde: EMEC,
          fonte: { nome: "Orientação de terceiros, site do e-MEC não lido (bloqueio antirrobô)", consultadoEm: "2026-10-05", status: "orientacao" },
        },
        {
          titulo: "IGC: a nota geral da instituição, de 1 a 5",
          texto: "O IGC é uma média das notas dos cursos de graduação, o CPC, e dos conceitos da Capes do mestrado e do doutorado, ponderada pelo número de matrículas. O resultado vira uma faixa de 1 a 5. Lemos a metodologia na nota técnica do Inep sobre o IGC de 2019.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Inep, Nota Técnica nº 59/2020/CGCQES/DAES (metodologia do IGC)", url: "https://abmes.org.br/arquivos/documentos/nota-tecnica-igc-2019.pdf", consultadoEm: "2026-11-18", status: "lido" },
        },
        {
          titulo: "CI: a nota da avaliação feita na instituição",
          texto: "A Lei do Sinaes prevê que a instituição faça uma autoavaliação e passe por uma avaliação externa no próprio local. O resultado sai em conceitos numa escala de cinco níveis. A sigla CI e a tabela do que cada nota quer dizer não aparecem no texto da lei, e não conferimos a norma que as define.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Lei 10.861/2004 (Lei do Sinaes), art. 3º, §§2º e 3º", url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l10.861.htm", consultadoEm: "2026-11-18", status: "lido" },
        },
      ],
    },
    {
      id: "estrangeiro",
      curto: "Diploma de fora",
      titulo: "Diploma de outro país",
      passos: [
        {
          de: "Revalidação de diploma estrangeiro",
          titulo: "Graduação de fora: revalidar numa universidade pública",
          texto: "O diploma de graduação de uma universidade de fora precisa ser revalidado por uma universidade pública brasileira que tenha curso equivalente. Mestrado e doutorado de fora seguem uma norma própria, mais recente.",
        },
        {
          titulo: "Medicina também pede o Revalida",
          texto: "Desde 2/01/2025, uma única resolução trata da revalidação da graduação e do reconhecimento de mestrado e doutorado feitos fora. Ela tem um capítulo só pra Medicina: além da revalidação na universidade, é preciso passar no Revalida, da Lei 13.959/2019.",
          tipoPrazo: "regulamento",
          fonte: RES2,
        },
        {
          titulo: "A Plataforma Carolina Bori",
          texto: "A mesma resolução cita a Plataforma Carolina Bori: é por ela que você comprova que não tem pedido igual em outra universidade. Não conseguimos abrir a plataforma, então cadastro, documentos e custo, confira lá.",
          tipoPrazo: "regulamento",
          onde: { nome: "Plataforma Carolina Bori", url: "https://carolinabori.mec.gov.br/" },
          fonte: RES2,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "O PDF do diploma digital (RVDD)",
      "O arquivo XML assinado, junto com o PDF",
      "O código de validação que vem no diploma",
      "O diploma de papel, se você tem um",
    ],
  },
  cuidados: [
    { titulo: "O verificador do MEC não prova que o diploma é verdadeiro", texto: "Ele só confere a estrutura do XML. Quem confirma o diploma é a instituição, pelo QR Code ou pelo código de validação." },
    { titulo: "Pedir o digital pode cancelar o de papel", texto: "Pelo relato de universidades a uma reportagem, a segunda via digital costuma substituir o diploma de papel. Não é uma cópia a mais." },
    { titulo: "Universidade estadual pode ter regra própria", texto: "A obrigação da portaria é das instituições do Sistema Federal de Ensino. Universidades estaduais e municipais podem ter sistema de ensino próprio." },
    { titulo: "Guarde os dois arquivos", texto: "O PDF é a parte visual. A validade vem da assinatura digital do XML." },
  ],
  faq: [
    { p: "Onde consultar o diploma digital no MEC?", r: "Não existe um portal único do MEC pra baixar ou consultar diploma. Ele fica na área restrita do site da sua instituição. O MEC tem um verificador, mas ele só confere se o XML segue o padrão, não se o diploma é verdadeiro." },
    { p: "O que é o XML do diploma digital?", r: "É o arquivo assinado com certificado digital ICP-Brasil e carimbo de tempo. É essa assinatura que dá validade ao diploma. O PDF, chamado RVDD, é a parte visual." },
    { p: "Como validar diploma digital?", r: "Pelo QR Code ou pelo código de validação que estão no PDF. Eles levam ao ambiente da instituição que emitiu o diploma. O verificador do MEC confere só a estrutura do XML." },
    { p: "Como consultar curso no e-MEC?", r: "Segundo orientação de terceiros, pela Consulta Avançada do e-MEC, buscando por instituição ou por curso de graduação. O detalhe mostra se o curso tem autorização, reconhecimento ou renovação de reconhecimento. O site bloqueou a nossa leitura, então não conferimos a tela." },
    { p: "Toda faculdade é obrigada a emitir diploma digital?", r: "A obrigação é das instituições do Sistema Federal de Ensino: universidades federais e particulares reguladas pelo MEC. Na graduação, desde 1º/07/2025. No mestrado, no doutorado e na Residência em Saúde, a Portaria MEC 929/2025 adiou a data de 2/01/2026: o prazo passou a ser de até 180 dias depois que o MEC publicar a atualização técnica do padrão do diploma digital. Estaduais e municipais podem ter sistema próprio." },
    { p: "Meu diploma de papel perdeu a validade?", r: "Não. A portaria do diploma digital não invalida diploma de papel já emitido e não dá prazo pra trocar." },
    { p: "Pedir o diploma digital cancela o de papel?", r: "Pelo relato de três universidades a uma reportagem, normalmente sim: a instituição anula o de papel e emite o digital no lugar. Não conferimos uma norma sobre isso." },
    { p: "Diploma digital precisa ser autenticado em cartório?", r: "Na portaria do MEC sobre o diploma digital não achamos exigência de autenticar em cartório. A validade jurídica dele vem da assinatura digital com certificado ICP-Brasil e carimbo de tempo, e quem recebe o diploma confere pelo código de validação ou pelo QR Code, que levam ao XML assinado." },
    { p: "Pode imprimir o diploma digital?", r: "A portaria do MEC trata o PDF, a representação visual, como a imagem que você usa pra exibir, compartilhar e guardar o diploma, e diz que ele não substitui o XML assinado. A impressão decorativa, em papel ou acabamento especial, é o único caso em que a instituição pode cobrar taxa: a emissão e o registro da primeira via são gratuitos." },
    { p: "Diploma digital tem a mesma validade do físico? Vale pra concurso?", r: "Pela portaria do MEC, a validade jurídica do diploma digital vem da assinatura digital ICP-Brasil, e ele segue a mesma legislação federal que regula a emissão e o registro do diploma. Regra própria de concurso nós não conferimos: veja o que pede o edital." },
    { p: "Quanto tempo demora pra emitir o diploma digital?", r: "Na graduação do Sistema Federal de Ensino, a instituição tem até 60 dias, contados da colação de grau, pra expedir o diploma, e o registro tem outro prazo de até 60 dias (se quem registra é outra instituição, há ainda até 15 dias pra enviar o diploma a ela). Cada um desses prazos pode ser prorrogado uma vez, por igual período, com justificativa da instituição. A portaria do diploma digital manda aplicar a ele a mesma legislação federal que regula a emissão e o registro do diploma." },
    { p: "Como saber se meu diploma está no Diário Oficial?", r: "A instituição publica no Diário Oficial da União, em até 30 dias do registro (ou de quando recebe o diploma registrado, se outra instituição registrou), um extrato que traz no mínimo a quantidade de diplomas registrados, o intervalo dos números de registro e o site da instituição onde dá pra consultar a lista. Nesse site fica o banco de consulta pública, com o nome do formado, os seis dígitos centrais do CPF, o número e a data do registro e a data da publicação no Diário Oficial, que a instituição tem 30 dias pra incluir depois do registro." },
  ],
  ajuda: "Procure a própria instituição de ensino pra baixar o diploma, pedir a versão digital ou tirar dúvida sobre um código de validação. Pra revalidar diploma de fora, o pedido é feito numa universidade pública brasileira. Se a instituição não entregar o diploma ou houver problema com ele, a Defensoria Pública, se você não pode pagar advogado, ou um advogado podem olhar o seu caso. Este guia organiza as regras e aponta a fonte. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta e você guarda no celular, sem conta, os arquivos do diploma digital e o diploma de papel, se tiver. Aqui não há prazo que conte de uma data sua, então o app não cria pendência sozinho.",
  naoVerificado: [
    "O passo a passo exato da Consulta Avançada do e-MEC e se o site é público e sem login: a página bloqueou a nossa leitura com verificação antirrobô.",
    "A tabela do que cada nota do CI quer dizer: a Lei do Sinaes fala só na escala de cinco níveis.",
    "Se existe um trâmite oficial pra trocar diploma de papel por digital e se toda instituição aceita o pedido.",
    "Se universidades estaduais e municipais seguem a mesma regra do diploma digital.",
    "Cadastro, documentos e custo da Plataforma Carolina Bori: a página bloqueou a nossa leitura.",
    "Se existe norma do CNE pra especialização (pós lato sensu) feita fora do país.",
    "O FAQ do MEC sobre diploma digital: caiu num captcha de imagem e não foi lido.",
    "Se o MEC já publicou o ato técnico que altera os Anexos I, II e III da Instrução Normativa SESU 1/2020, que dispara os 180 dias da pós-graduação: em 11/12/2026 a busca do Diário Oficial estava em manutenção e as páginas do MEC caíram em captcha.",
    "O texto do verificador de diploma do MEC: em 11/12/2026 a página bloqueou a nossa leitura.",
  ],
  relacionados: ["perdi-meus-documentos", "segunda-via-de-certidao"],
};
