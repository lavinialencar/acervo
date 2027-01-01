// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, passos inline. Os fatos seguem
// docs/pesquisa/guia-ipva-2027.md (consulta de 21/12/2026). Parte nacional: Constituição, art. 155, III e § 6º, e
// art. 158, III (cópia local do compilado do Planalto); Emenda Constitucional 137/2025 (Planalto); CTB, arts. 131,
// § 2º, 134, 230, V, e 256 (cópia local do compilado); Súmula 585 do STJ (Arquivo Cidadão do STJ). Parte estadual:
// o ato ou a notícia oficial de cada estado, lido na página oficial em 21/12/2026 (D) ou em 31/12/2026 (N). Número que
// só aparece em site de terceiro ficou de fora. Situação em 31/12/2026: 23 estados e o DF publicaram, 1 em parte (PA, só
// a primeira data) e 2 não achamos (RR e TO). Nenhum valor é calculado.
import type { GuiaSite } from "../data/tipos";
import { guiaIpva as app } from "../../../app/src/data/guias/ipva";

const N = "2026-12-31";

// Parte nacional

// Estados (fonte lida e página do IPVA)
const AC = "https://agencia.ac.gov.br/governo-do-acre-divulga-calendario-do-ipva-2027-com-desconto-de-10-para-pagamento-a-vista/";
const AP = "https://diofe.portal.ap.gov.br/portal/edicoes/download/10204/77";
const AM = "https://online.sefaz.am.gov.br/doe/toPdf.asp?idPublicacao=3274";
const PA = "http://www.ioepa.com.br/pages/2026/2026.12.17.DOE.pdf";
const RO = "https://ipva.sefin.ro.gov.br/";
const RR = "https://www.detran.rr.gov.br/";
const TO = "https://www.to.gov.br/sefaz";
const BA = "https://www.ba.gov.br/comunicacao/noticias/2026-12/386698/tabela-do-ipva-para-2027-mantem-super-desconto-de-15-para-quem-antecipar";
const CE = "https://www.ce.gov.br/sefaz/2026/12/18/ipva-2027-tera-reducao-media-de-44-no-ceara-descontos-podem-chegar-a-10/";
const AL = "https://diario.imprensaoficial.al.gov.br/apinova/api/editions/downloadPdf/52106";
const MS_SEFAZ = "https://www.sefaz.ms.gov.br/ipva/";
const ES_TABELA = "https://sefaz.es.gov.br/media/IPVA/tabela_ipva_2027-1.pdf";
const MA = "https://diariooficial.ma.gov.br/download.php?arq=EX20261210";
const PB = "https://www.sefaz.pb.gov.br/legislacao/43-portarias/400-portarias-2026/18215-portaria-n-00255-2026-sefaz";
const PE = "https://www.sefaz.pe.gov.br/Servicos/IPVA/Paginas/Calend%c3%a1rio-IPVA-2016.aspx";
const PI = "https://www.pi.gov.br/governo-do-piaui-divulga-calendario-de-pagamento-do-ipva-2027-com-descontos-de-ate-10-confira/";
const RN = "https://webdisk.diariooficial.rn.gov.br/Jornal/12026-12-23.pdf";
const SE = "https://www.se.gov.br/agencia/noticias/Finan%C3%A7as/sefaz_divulga_calendario_do_ipva_para_2027";
const DF = "https://dodf.df.gov.br/dodf/materia/visualizar?co_data=644954&p=portaria-n-832-de-19-de-novembro-de-2026";
const GO = "https://goias.gov.br/economia/wp-content/uploads/sites/45/2026/12/IN_231_2026_Calendario.pdf";
const MT = "https://www.iomat.mt.gov.br/portal/edicoes/download/19512";
const MS = "https://aacpdappls.net.ms.gov.br/appls/legislacao/serc/legato.nsf/fd8600de8a55c7fc04256b210079ce25/db1a8fb978f3a4e404258ec10069efe0?OpenDocument";
const ES = "https://sefaz.es.gov.br/ipva-2027-pagamento-comeca-em-abril-com-desconto-de-15-a-vista-e-parcelamento-em-ate-seis-vezes";
const MG = "https://www.fazenda.mg.gov.br/empresas/legislacao_tributaria/resolucoes/2026/rr6097_2026.html";
const RJ = "https://ipva2027.fazenda.rj.gov.br/";
const SP = "https://legislacao.fazenda.sp.gov.br/Paginas/Decreto-70960-de-2026.aspx";
const PR = "https://www.sefanet.pr.gov.br/dados/SEFADOCUMENTOS/101202601237.pdf";
const SC = "https://www.sef.sc.gov.br/noticias/fazenda-divulga-calendario-do-ipva-para-2027-em-santa-catarina";

export const guia: GuiaSite = {
  slug: "ipva-2027-calendario-por-estado",
  ordem: 69,
  categoria: "carro-e-transito",
  app,
  pergunta: "IPVA 2027: calendário, desconto e parcelas em cada estado",
  tituloSeo: "IPVA 2027: calendário, desconto e parcelas por estado",
  descricao: "Desconto da cota única, datas e parcelas do IPVA 2027 em cada estado e no DF, com a fonte oficial. Veja quem já publicou até 31/12/2026.",
  resumo: "Cada estado cobra o próprio IPVA e decide desconto, parcelas e datas. Até 31/12/2026, 24 estados e o Distrito Federal tinham publicado as regras de 2027. Os primeiros descontos a vencer são os do Pará (5 de janeiro, pras placas que terminam de 01 a 31), de São Paulo (de 11 a 22 de janeiro, conforme a placa), do Paraná (de 12 a 18), de Goiás (15) e do Rio de Janeiro (a partir do dia 19). Do Pará, só achamos a primeira data de carro e moto; de Roraima e do Tocantins, nada. Pela Constituição, carro com 20 anos ou mais de fabricação não paga.",
  publicadoEm: "2026-12-22",
  conferidoEm: N,
  desenho: "carro",
  tema: "dirigir",
  secoes: [
    {
      id: "como-funciona",
      curto: "Como funciona",
      nome: "Regras do país todo",
      resumo: "20 anos, licenciamento, venda",
      titulo: "Como o IPVA funciona no país todo",
      intro: "A Constituição e o Código de Trânsito dão as regras que valem em todo o Brasil. Desconto, parcelas, multa por atraso, isenções e calendário são da lei e dos atos de cada estado. Este guia não calcula o valor do imposto.",
      passos: [
        { de: "Quem cobra e pra onde vai o dinheiro" },
        { de: "A alíquota muda de estado pra estado" },
        { de: "Carro com 20 anos ou mais de fabricação não paga" },
        { de: "IPVA atrasado: o veículo não é licenciado" },
        { de: "Vendeu o carro: 60 dias pra comunicar a venda" },
        { de: "O IPVA depois da venda, segundo o STJ" },
      ],
    },
    {
      id: "estados",
      curto: "Os 27",
      nome: "Os 27 estados",
      resumo: "Quem já publicou o 2027",
      titulo: "IPVA 2027 nos 27 estados: quem já publicou",
      intro: "Situação em 31/12/2026. Publicou: lemos o ato, a página ou a notícia oficial do estado com as regras de 2027. Em parte: o ato saiu, mas não achamos todas as datas. Não achamos: a página oficial abriu e não tinha o calendário nem o desconto de 2027.",
      passos: [
        { de: "IPVA 2027 já saiu? A situação em 31/12/2026" },
      ],
    },
    {
      id: "norte",
      curto: "Norte",
      resumo: "AC, AP, AM, PA, RO, RR e TO",
      titulo: "Região Norte",
      intro: "Acre, Amapá, Amazonas, Pará, Rondônia, Roraima e Tocantins, em ordem alfabética. Amazonas e Pará têm dois passos, um pra cada fonte.",
      passos: [
        { de: "Acre: 10% à vista", onde: { nome: "Secretaria da Fazenda do Acre, legislação do IPVA", url: "https://sefaz.ac.gov.br/2021/?page_id=16937" } },
        { de: "Amapá: 20% até 15 de março", onde: { nome: "Secretaria da Fazenda do Amapá", url: "https://www.sefaz.ap.gov.br/" } },
        { de: "Amazonas: 10% ou 5%, conforme a data", onde: { nome: "Secretaria da Fazenda do Amazonas", url: "https://www.sefaz.am.gov.br/" } },
        { de: "Amazonas: moto isenta e Bom Condutor" },
        { de: "Pará: 5%, 10% ou 15%, conforme as multas", onde: { nome: "Secretaria da Fazenda do Pará (Sefa)", url: "https://www.sefa.pa.gov.br/" } },
        { de: "Pará: o primeiro desconto vai até 5 de janeiro" },
        { de: "Rondônia: 10% ou 5%, conforme a data", onde: { nome: "Sefin de Rondônia, IPVA", url: RO } },
        { de: "Roraima: não achamos até 31/12/2026", onde: { nome: "Detran de Roraima", url: RR } },
        { de: "Tocantins: não achamos até 31/12/2026", onde: { nome: "Secretaria da Fazenda do Tocantins", url: TO } },
      ],
    },
    {
      id: "nordeste",
      curto: "Nordeste",
      resumo: "AL, BA, CE, MA, PB, PE, PI, RN e SE",
      titulo: "Região Nordeste",
      intro: "Alagoas, Bahia, Ceará, Maranhão, Paraíba, Pernambuco, Piauí, Rio Grande do Norte e Sergipe, em ordem alfabética.",
      passos: [
        { de: "Alagoas: 5% até 29 de janeiro", onde: { nome: "Secretaria da Fazenda de Alagoas, IPVA", url: "https://www.sefaz.al.gov.br/ipva" } },
        { de: "Bahia: 15% até 12 de fevereiro", onde: { nome: "Secretaria da Fazenda da Bahia", url: "https://www.sefaz.ba.gov.br/" } },
        { de: "Ceará: 5% até 29 de janeiro", onde: { nome: "Secretaria da Fazenda do Ceará, notícias do IPVA", url: "https://www.ce.gov.br/sefaz/categoria/ipva/" } },
        { de: "Maranhão: 10% até 26 de fevereiro", onde: { nome: "Secretaria da Fazenda do Maranhão", url: "https://www.sefaz.ma.gov.br/" } },
        { de: "Paraíba: 10% na cota única", onde: { nome: "Secretaria da Fazenda da Paraíba, IPVA", url: "https://www.sefaz.pb.gov.br/cidadao/ipva" } },
        { de: "Pernambuco: 7% em fevereiro", onde: { nome: "Secretaria da Fazenda de Pernambuco, IPVA", url: "https://www.sefaz.pe.gov.br/Servicos/IPVA" } },
        { de: "Piauí: 10% até 29 de janeiro", onde: { nome: "Secretaria da Fazenda do Piauí", url: "https://portal.sefaz.pi.gov.br/" } },
        { de: "Rio Grande do Norte: 5%, de março a junho", onde: { nome: "Secretaria da Fazenda do Rio Grande do Norte, calendário do IPVA", url: "https://www.sefaz.rn.gov.br/postagem/ipva-calendario/" } },
        { de: "Sergipe: 10% até 31 de março", onde: { nome: "Secretaria da Fazenda de Sergipe", url: "https://www.sefaz.se.gov.br/SitePages/default.aspx" } },
      ],
    },
    {
      id: "centro-oeste",
      curto: "Centro-Oeste",
      resumo: "DF, GO, MT e MS",
      titulo: "Região Centro-Oeste",
      intro: "Distrito Federal, Goiás, Mato Grosso e Mato Grosso do Sul, em ordem alfabética. Goiás, Mato Grosso e Mato Grosso do Sul têm dois passos, um pra cada fonte.",
      passos: [
        { de: "Distrito Federal: 10% em fevereiro", onde: { nome: "Portaria 832/2026 no Diário Oficial do DF", url: DF } },
        { de: "Goiás: 8% na parcela única", onde: { nome: "Secretaria da Economia de Goiás, IPVA", url: "https://goias.gov.br/economia/ipva/" } },
        { de: "Goiás: calendário e parcelas" },
        { de: "Mato Grosso: 5% ou 3%, conforme a data", onde: { nome: "Secretaria da Fazenda de Mato Grosso", url: "https://www.sefaz.mt.gov.br/" } },
        { de: "Mato Grosso: desconto da Nota MT" },
        { de: "Mato Grosso do Sul: até 5 parcelas", onde: { nome: "Secretaria da Fazenda de Mato Grosso do Sul, IPVA", url: MS_SEFAZ } },
        { de: "Mato Grosso do Sul: agora só sai guia de parcela" },
      ],
    },
    {
      id: "sudeste",
      curto: "Sudeste",
      nome: "SP, RJ, MG e ES",
      resumo: "Desconto e parcelas",
      titulo: "Região Sudeste",
      intro: "Espírito Santo, Minas Gerais, Rio de Janeiro e São Paulo, em ordem alfabética.",
      passos: [
        { de: "Espírito Santo: 15% em abril", onde: { nome: "Secretaria da Fazenda do Espírito Santo, tabela do IPVA 2027", url: ES_TABELA } },
        { de: "Minas Gerais: 3% em fevereiro", onde: { nome: "Secretaria da Fazenda de Minas Gerais, IPVA", url: "https://www.fazenda.mg.gov.br/empresas/impostos/ipva/" } },
        { de: "Rio de Janeiro: 3% de 19/01 a 03/02", onde: { nome: "Secretaria da Fazenda do Rio de Janeiro, site do IPVA 2027", url: RJ } },
        { de: "São Paulo: 3% em janeiro", onde: { nome: "Secretaria da Fazenda de São Paulo, IPVA", url: "https://www.sfp.sp.gov.br/sefaz/servicos/ipva" } },
      ],
    },
    {
      id: "sul",
      curto: "Sul",
      resumo: "PR, RS e SC",
      titulo: "Região Sul",
      intro: "Paraná, Rio Grande do Sul e Santa Catarina, em ordem alfabética. O Rio Grande do Sul tem dois passos, um pros prazos e o desconto da cota única, outro pros descontos do Bom Motorista e do Bom Cidadão.",
      passos: [
        { de: "Paraná: 6% à vista em janeiro", onde: { nome: "Governo do Paraná, calendário do IPVA", url: "https://www.parana.pr.gov.br/servicos/Cidadao/IPVA/Consultar-calendario-de-vencimento-do-IPVA-4n3nyXNZ" } },
        { de: "Rio Grande do Sul: de 3% a 1%, conforme o mês", onde: { nome: "Receita Estadual do Rio Grande do Sul, IPVA", url: "https://atendimento.receita.rs.gov.br/ipvars" } },
        { de: "Rio Grande do Sul: Bom Motorista e Bom Cidadão" },
        { de: "Santa Catarina: sem desconto citado" },
      ],
    },
  ],
  checklist: {
    titulo: "O que conferir no seu caso",
    itens: [
      "O estado onde o veículo está registrado e o final da placa",
      "O ano de fabricação, no documento do veículo (CRLV)",
      "Se o IPVA e o licenciamento dos anos anteriores estão pagos",
      "Se o seu estado dá desconto de bom motorista ou de nota fiscal",
      "A guia emitida no site da Fazenda ou do Detran do seu estado",
      "Se vendeu o veículo, o comprovante da comunicação de venda",
    ],
  },
  cuidados: [
    { titulo: "Descontos que acabaram em dezembro de 2026", texto: "Em Mato Grosso do Sul, o desconto de 15% acabou em 28/12/2026. No Rio Grande do Sul, quem pagou até 30/12/2026 teve os 3% e ficou livre do reajuste anual da UPF, a unidade fiscal do estado; em 2027 seguem os descontos de 3%, 2% e 1%, conforme o mês." },
    { titulo: "Isenção pela idade do veículo", texto: "A Constituição tira o IPVA do veículo terrestre de passageiros, da caminhonete e do veículo misto com 20 anos ou mais de fabricação, fora ônibus, micro-ônibus, reboque e semirreboque. Alguns estados isentam antes, por regra própria: no Espírito Santo, em Mato Grosso do Sul e no Pará, com mais de 15 anos de fabricação, segundo o governo de cada um." },
    { titulo: "Link e boleto de cobrança", texto: "O Rio Grande do Sul e o Espírito Santo avisam, nas páginas oficiais citadas aqui, que não mandam boleto de IPVA ao contribuinte. O Rio Grande do Sul diz também que não manda link de cobrança." },
    { titulo: "Desconto não se soma igual em todo lugar", texto: "Em Goiás, por exemplo, quando há os benefícios listados na Instrução Normativa 1.652/2026, o desconto da cota única é calculado sobre o valor já reduzido por eles. O guia não calcula o valor do seu imposto." },
    { titulo: "Calendário que ainda pode sair", texto: "Em Roraima e no Tocantins, não achamos o calendário do IPVA 2027 até 31/12/2026. No Pará, só achamos a primeira data de carro e moto." },
  ],
  faq: [
    { p: "IPVA 2027: quando começa a pagar?", r: "Depende do estado. No Rio Grande do Sul, o pagamento começou em 16/12/2026. No Pará, ele abre em 2 de janeiro de 2027, e o desconto das placas que terminam de 01 a 31 vai só até o dia 5. Em São Paulo (de 11 a 22 de janeiro), no Paraná (de 12 a 18) e no Rio de Janeiro (de 19 de janeiro a 3 de fevereiro), o último dia da cota única com desconto muda com o final da placa. Em Goiás, ela vence em 15 de janeiro pra todos os finais. No Espírito Santo, o pagamento só começa em abril." },
    { p: "IPVA 2027 tem desconto?", r: "Nos estados que já publicaram, o maior desconto de cada um pra pagar de uma vez vai de 3% (São Paulo, Rio de Janeiro, Minas Gerais e Rio Grande do Sul) a 20% (Amapá), dentro do prazo de cada estado. Alguns estados têm outro desconto que se acumula, como o Bom Motorista no Rio Grande do Sul, a Nota MT em Mato Grosso e o Sua Nota Tem Valor no Ceará. Santa Catarina não citou desconto, e o de Mato Grosso do Sul acabou em 28/12/2026." },
    { p: "IPVA 2027 pode ser parcelado?", r: "Na maioria dos estados que já publicaram, sim: de 3 parcelas (como no Rio de Janeiro, em Minas Gerais, no Maranhão, na Paraíba, no Piauí e em Santa Catarina) a 10 (Alagoas e Pernambuco; em Goiás, 10 só pros finais 3 a 0). Sergipe cita só dividir no cartão de crédito, com acréscimos, e a página de Rondônia não fala em parcelas. Em geral a parcela não tem o desconto da cota única. No Amazonas, a primeira cota paga em dia tem 10% e a segunda, 5%; no Rio Grande do Sul, a parcela paga em dia mantém 3% em janeiro, 2% em fevereiro e 1% em março." },
  ],
  ajuda: "Pra valor, guia, isenção e desconto, procure a Secretaria da Fazenda ou o Detran do estado onde o veículo está registrado. Se o IPVA foi cobrado depois de uma venda comunicada, ou se a cobrança parece errada, procure a Defensoria Pública, que atende quem não pode pagar advogado, ou um advogado. Este guia organiza as regras e aponta o ato de cada estado. Ele não substitui esse atendimento.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, seus documentos. O app avisa o que vence.",
  naoVerificado: [
    "Amazonas: a isenção da moto de até 165 cilindradas, a do imposto de até R$ 420 e o Bom Condutor vêm da notícia oficial da Sefaz de 30/12/2026; não lemos as leis que ela cita.",
    "Ceará: não lemos o ato normativo de 2027; desconto, datas e parcelas vêm da notícia oficial da Sefaz de 18/12/2026.",
    "Mato Grosso: a portaria não deixa a cota ficar abaixo de 25% da UPF do estado, e o valor dessa UPF em 2027 não lemos.",
    "Pará: a Instrução Normativa 028/2026, com o calendário completo, não lemos. O site da Sefa não abriu em 31/12/2026, e a notícia do governo só traz a primeira data de carro e moto.",
    "Pernambuco: não achamos um decreto só pro calendário de 2027. As datas vêm da página da Sefaz, que cita o Decreto 55.937/2023.",
    "Rio de Janeiro: não lemos a Resolução 930 nem o Decreto 50.577; desconto, datas e parcelas vêm da notícia oficial da Fazenda, de 15/12/2026.",
    "Rio Grande do Norte: barco e aeronave usados têm datas próprias, no Anexo III da portaria, que o guia não traz.",
    "Rondônia: não achamos o ato com o calendário de 2027 nem regra de parcelas. As datas vêm da página do IPVA da Sefin.",
    "Roraima: calendário e desconto de 2027 não achamos até 31/12/2026.",
    "Tocantins: calendário e desconto de 2027 não achamos até 31/12/2026. O Diário Oficial do estado não abriu pra nós.",
    "Acre: não lemos a Portaria Sefaz 700/2026; desconto e datas vêm da notícia e do calendário oficial do governo.",
    "Bahia, Piauí e Sergipe: não lemos o ato normativo; os números vêm da notícia oficial do governo de cada estado.",
    "Distrito Federal: os 10% de desconto estão só na notícia da Agência Brasília, que liga por engano pra Portaria 828/2026 (de IPTU e TLP); a do IPVA é a 832/2026.",
    "Espírito Santo: não lemos o Decreto 6530-R/2026, e a página geral de IPVA da Sefaz, sem ano, ainda fala em 5% de desconto e 4 parcelas.",
    "Santa Catarina e Rio Grande do Sul: não achamos o ato normativo de 2027; os números vêm da notícia e do material oficial do governo. A tabela de Santa Catarina, em imagem, não traz o ano escrito.",
    "Quem paga o IPVA do ano da venda e se a lei do estado põe o ex-dono como responsável: não lemos as leis estaduais.",
    "Isenções, alíquotas e valor do imposto de cada estado: o guia não lista nem calcula.",
  ],
  relacionados: ["transferencia-de-veiculo-prazo", "como-recorrer-de-multa", "acidente-de-carro-o-que-fazer", "cnh-vencida-o-que-fazer", "mudei-de-endereco"],
};
