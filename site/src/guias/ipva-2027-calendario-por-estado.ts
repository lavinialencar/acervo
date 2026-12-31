// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, passos inline. Os fatos seguem
// docs/pesquisa/guia-ipva-2027.md (consulta de 21/12/2026). Parte nacional: Constituição, art. 155, III e § 6º, e
// art. 158, III (cópia local do compilado do Planalto); Emenda Constitucional 137/2025 (Planalto); CTB, arts. 131,
// § 2º, 134, 230, V, e 256 (cópia local do compilado); Súmula 585 do STJ (Arquivo Cidadão do STJ). Parte estadual:
// o ato ou a notícia oficial de cada estado, lido na página oficial em 21/12/2026 (D) ou em 31/12/2026 (N). Número que
// só aparece em site de terceiro ficou de fora. Situação em 31/12/2026: 23 estados e o DF publicaram, 1 em parte (PA, só
// a primeira data) e 2 não achamos (RR e TO). Nenhum valor é calculado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-12-21";
const N = "2026-12-31";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const G = (nome: string, url: string) => ({ nome, url, consultadoEm: N, status: "lido" as const });

// Parte nacional
const URL_CF = "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm";
const URL_EC137 = "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc137.htm";
const URL_CTB = "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm";
const URL_STJ = "https://arquivocidadao.stj.jus.br/index.php/sumula-585";

// Estados (fonte lida e página do IPVA)
const AC = "https://agencia.ac.gov.br/governo-do-acre-divulga-calendario-do-ipva-2027-com-desconto-de-10-para-pagamento-a-vista/";
const AP = "https://diofe.portal.ap.gov.br/portal/edicoes/download/10204/77";
const AM = "https://online.sefaz.am.gov.br/doe/toPdf.asp?idPublicacao=3274";
const AM_NOTICIA = "https://www.sefaz.am.gov.br/noticias/33693";
const PA = "http://www.ioepa.com.br/pages/2026/2026.12.17.DOE.pdf";
const PA_NOTICIA = "https://agenciapara.com.br/noticia/81289/sefa-publica-tabela-e-calendario-do-ipva-2027-com-percentuais-de-desconto";
const RO = "https://ipva.sefin.ro.gov.br/";
const RR = "https://www.detran.rr.gov.br/";
const TO = "https://www.to.gov.br/sefaz";
const BA = "https://www.ba.gov.br/comunicacao/noticias/2026-12/386698/tabela-do-ipva-para-2027-mantem-super-desconto-de-15-para-quem-antecipar";
const CE = "https://www.ce.gov.br/sefaz/2026/12/18/ipva-2027-tera-reducao-media-de-44-no-ceara-descontos-podem-chegar-a-10/";
const AL = "https://diario.imprensaoficial.al.gov.br/apinova/api/editions/downloadPdf/52106";
const DF_NOTICIA = "https://agenciabrasilia.df.gov.br/w/sai-o-calendario-de-pagamentos-do-iptu-e-do-ipva";
const MS_SEFAZ = "https://www.sefaz.ms.gov.br/ipva/";
const ES_TABELA = "https://sefaz.es.gov.br/media/IPVA/tabela_ipva_2027-1.pdf";
const GO_1652 = "https://goias.gov.br/economia/wp-content/uploads/sites/45/2026/12/IN_1652_2026_Desconto.pdf";
const MA = "https://diariooficial.ma.gov.br/download.php?arq=EX20261210";
const PB = "https://www.sefaz.pb.gov.br/legislacao/43-portarias/400-portarias-2026/18215-portaria-n-00255-2026-sefaz";
const PE = "https://www.sefaz.pe.gov.br/Servicos/IPVA/Paginas/Calend%c3%a1rio-IPVA-2016.aspx";
const PI = "https://www.pi.gov.br/governo-do-piaui-divulga-calendario-de-pagamento-do-ipva-2027-com-descontos-de-ate-10-confira/";
const RN = "https://webdisk.diariooficial.rn.gov.br/Jornal/12026-12-23.pdf";
const SE = "https://www.se.gov.br/agencia/noticias/Finan%C3%A7as/sefaz_divulga_calendario_do_ipva_para_2027";
const DF = "https://dodf.df.gov.br/dodf/materia/visualizar?co_data=644954&p=portaria-n-832-de-19-de-novembro-de-2026";
const GO = "https://goias.gov.br/economia/wp-content/uploads/sites/45/2026/12/IN_231_2026_Calendario.pdf";
const MT = "https://www.iomat.mt.gov.br/portal/edicoes/download/19512";
const MT_NOTICIA = "https://www5.sefaz.mt.gov.br/w/ipva-2027-poder%C3%A1-ser-pago-com-desconto-ou-parcelado-em-at%C3%A9-oito-vezes";
const MS = "https://aacpdappls.net.ms.gov.br/appls/legislacao/serc/legato.nsf/fd8600de8a55c7fc04256b210079ce25/db1a8fb978f3a4e404258ec10069efe0?OpenDocument";
const ES = "https://sefaz.es.gov.br/ipva-2027-pagamento-comeca-em-abril-com-desconto-de-15-a-vista-e-parcelamento-em-ate-seis-vezes";
const MG = "https://www.fazenda.mg.gov.br/empresas/legislacao_tributaria/resolucoes/2026/rr6097_2026.html";
const RJ = "https://ipva2027.fazenda.rj.gov.br/";
const RJ_NOTICIA = "https://portal.fazenda.rj.gov.br/noticias/governo-do-estado-publica-calendario-de-pagamento-do-ipva-2027/";
const SP = "https://legislacao.fazenda.sp.gov.br/Paginas/Decreto-70960-de-2026.aspx";
const PR = "https://www.sefanet.pr.gov.br/dados/SEFADOCUMENTOS/101202601237.pdf";
const RS_CALENDARIO = "https://atendimento.receita.rs.gov.br/ipva-seu-calendario";
const RS_DESCONTOS = "https://atendimento.receita.rs.gov.br/ipva-economize-no-ipva";
const SC = "https://www.sef.sc.gov.br/noticias/fazenda-divulga-calendario-do-ipva-para-2027-em-santa-catarina";

export const guia: GuiaSite = {
  slug: "ipva-2027-calendario-por-estado",
  ordem: 69,
  categoria: "carro-e-transito",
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
        {
          titulo: "Quem cobra e pra onde vai o dinheiro",
          texto: "Pela Constituição, quem cobra o imposto sobre a propriedade de veículos automotores, o IPVA, são os estados e o Distrito Federal. Metade do que o estado arrecada com o IPVA dos veículos licenciados numa cidade fica com essa cidade.",
          tipoPrazo: "sem_prazo",
          fonte: F("Constituição, art. 155, III, e art. 158, III", URL_CF),
        },
        {
          titulo: "A alíquota muda de estado pra estado",
          texto: "O Senado fixa as alíquotas mínimas do IPVA. Cada estado pode ter alíquotas diferentes conforme o tipo, o valor, o uso e o impacto ambiental do veículo. O imposto vale pra veículos de terra, de água e do ar, com exceções na própria Constituição, como tratores e máquinas agrícolas, aeronaves agrícolas e barcos de quem pratica pesca industrial, artesanal, científica ou de subsistência.",
          tipoPrazo: "sem_prazo",
          fonte: F("Constituição, art. 155, § 6º, I a III", URL_CF),
        },
        {
          titulo: "Carro com 20 anos ou mais de fabricação não paga",
          texto: "Desde a Emenda Constitucional 137/2025, em vigor desde dezembro de 2025, não paga IPVA o veículo terrestre de passageiros, a caminhonete e o veículo misto com 20 anos ou mais de fabricação. Micro-ônibus, ônibus, reboque e semirreboque ficam de fora dessa regra.",
          tipoPrazo: "sem_prazo",
          fonte: F("Constituição, art. 155, § 6º, III, alínea e (Emenda Constitucional 137/2025)", URL_EC137),
        },
        {
          titulo: "IPVA atrasado: o veículo não é licenciado",
          texto: "Pelo Código de Trânsito, o veículo só é considerado licenciado com os tributos, encargos e multas ligados a ele quitados, e o IPVA é um desses tributos. Conduzir veículo que não está registrado e licenciado é infração gravíssima, com multa, e a medida administrativa é a remoção do veículo.",
          tipoPrazo: "sem_prazo",
          fonte: F("Código de Trânsito Brasileiro, art. 131, § 2º, art. 230, V, e art. 256", URL_CTB),
        },
        {
          titulo: "Vendeu o carro: 60 dias pra comunicar a venda",
          texto: "Se quem comprou não transfere o veículo pro nome dele no prazo, quem vendeu tem 60 dias pra mandar ao Detran o comprovante da venda. Sem essa comunicação, quem vendeu responde junto pelas penalidades até a data em que comunicar.",
          tipoPrazo: "legal",
          fonte: F("Código de Trânsito Brasileiro, art. 134", URL_CTB),
        },
        {
          titulo: "O IPVA depois da venda, segundo o STJ",
          texto: "Pelo entendimento do Superior Tribunal de Justiça na Súmula 585, a responsabilidade do ex-dono que vem do art. 134 do Código de Trânsito não alcança o IPVA do período depois da venda. É entendimento do tribunal, não texto de lei.",
          tipoPrazo: "sem_prazo",
          fonte: F("STJ, Súmula 585 (DJe de 01/02/2017), no Arquivo Cidadão do STJ", URL_STJ),
        },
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
        {
          titulo: "IPVA 2027 já saiu? A situação em 31/12/2026",
          texto: "O desconto da tabela é o da cota única, o pagamento do ano inteiro de uma vez só, como o estado publicou. Muitos estados escalonam as datas pelo final da placa, o último número dela. As datas e as parcelas de cada um estão nas seções por região, logo abaixo.",
          tabela: {
            colunas: ["Estado", "Situação em 31/12/2026"],
            linhas: [
              ["Acre", "Publicou: 10% à vista"],
              ["Alagoas", "Publicou: 5% até 29/01"],
              ["Amapá", "Publicou: 20% até 15/03"],
              ["Amazonas", "Publicou: 10% ou 5%, conforme a data"],
              ["Bahia", "Publicou: 15% até 12/02"],
              ["Ceará", "Publicou: 5% até 29/01"],
              ["Distrito Federal", "Publicou: 10% em fevereiro"],
              ["Espírito Santo", "Publicou: 15% em abril"],
              ["Goiás", "Publicou: 8% até 15/01"],
              ["Maranhão", "Publicou: 10% até 26/02"],
              ["Mato Grosso", "Publicou: 5% ou 3%, conforme a data"],
              ["Mato Grosso do Sul", "Publicou: 5 parcelas (os 15% acabaram em 28/12/2026)"],
              ["Minas Gerais", "Publicou: 3% em fevereiro"],
              ["Pará", "Em parte: de 5% a 15%, e só achamos a primeira data"],
              ["Paraíba", "Publicou: 10% à vista"],
              ["Paraná", "Publicou: 6% em janeiro"],
              ["Pernambuco", "Publicou: 7% em fevereiro"],
              ["Piauí", "Publicou: 10% até 29/01"],
              ["Rio de Janeiro", "Publicou: 3% de 19/01 a 03/02"],
              ["Rio Grande do Norte", "Publicou: 5%, de março a junho"],
              ["Rio Grande do Sul", "Publicou: de 3% a 1%, conforme o mês"],
              ["Rondônia", "Publicou: 10% ou 5%, conforme a data"],
              ["Roraima", "Não achamos"],
              ["Santa Catarina", "Publicou: datas, sem desconto citado"],
              ["São Paulo", "Publicou: 3% em janeiro"],
              ["Sergipe", "Publicou: 10% até 31/03"],
              ["Tocantins", "Não achamos"],
            ],
          },
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Atos, páginas e notícias oficiais de cada estado, citados nos passos de cada região", consultadoEm: N, status: "lido" },
        },
      ],
    },
    {
      id: "norte",
      curto: "Norte",
      resumo: "AC, AP, AM, PA, RO, RR e TO",
      titulo: "Região Norte",
      intro: "Acre, Amapá, Amazonas, Pará, Rondônia, Roraima e Tocantins, em ordem alfabética. Amazonas e Pará têm dois passos, um pra cada fonte.",
      passos: [
        {
          titulo: "Acre: 10% à vista",
          texto: "Segundo o governo do Acre, a Portaria Sefaz 700/2026 dá 10% de desconto a quem paga o valor inteiro até o vencimento do final da placa. Pelo calendário oficial, a cota única vai de 28/01/2027 (finais 1 e 2) a 26/05/2027 (finais 9 e 0). Dá pra dividir em até 5 cotas mensais, e a última vence até 29/09/2027.",
          onde: { nome: "Secretaria da Fazenda do Acre, legislação do IPVA", url: "https://sefaz.ac.gov.br/2021/?page_id=16937" },
          tipoPrazo: "regulamento",
          fonte: F("Agência de Notícias do Acre, notícia de 21/12/2026 sobre a Portaria Sefaz 700/2026, com o calendário oficial", AC),
        },
        {
          titulo: "Amapá: 20% até 15 de março",
          texto: "A Portaria (T) 026/2026 da Secretaria da Fazenda dá 20% de desconto a quem paga a cota única até 15/03/2027. A data é a mesma pra todos os finais de placa, e o prazo máximo do licenciamento é 31/08/2027. Dá pra dividir em 6 cotas, de 15/03 a 16/08/2027.",
          onde: { nome: "Secretaria da Fazenda do Amapá", url: "https://www.sefaz.ap.gov.br/" },
          tipoPrazo: "regulamento",
          fonte: F("Sefaz do Amapá, Portaria (T) 026/2026, Diário Oficial de 16/12/2026, p. 77", AP),
        },
        {
          titulo: "Amazonas: 10% ou 5%, conforme a data",
          texto: "A Resolução 0038/2026 da Secretaria da Fazenda divide o IPVA do veículo usado em até 3 cotas e dá desconto a quem paga antes, na cota ou no valor inteiro: 10% até a data da primeira e 5% até a da segunda. A última data é sem desconto. Os 10% vão até 31/03/2027 nos finais 1, 2 e 3 e até 29/10/2027 no final 0, e a última data vai de 31/05 a 30/12/2027. Se a data cair num dia sem banco ou em ponto facultativo do estado, o prazo passa pro dia útil anterior.",
          onde: { nome: "Secretaria da Fazenda do Amazonas", url: "https://www.sefaz.am.gov.br/" },
          tipoPrazo: "regulamento",
          fonte: G("Sefaz do Amazonas, Resolução 0038/2026-GSEFAZ, art. 3º, Diário Oficial Eletrônico da Sefaz de 29/12/2026", AM),
        },
        {
          titulo: "Amazonas: moto isenta e Bom Condutor",
          texto: "Segundo a Secretaria da Fazenda, em 2027 não pagam IPVA a moto de até 165 cilindradas e o veículo com imposto de até R$ 420. A isenção é automática, e as taxas de licenciamento continuam. Quem não teve infração de trânsito soma o desconto do Bom Condutor: 10% por um ano, 15% por dois e 20% por três. O pedido é no site da Sefaz, a partir de 08/01/2027.",
          tipoPrazo: "regulamento",
          fonte: G("Sefaz do Amazonas, notícia de 30/12/2026", AM_NOTICIA),
        },
        {
          titulo: "Pará: 5%, 10% ou 15%, conforme as multas",
          texto: "O Decreto 5.854/2026 dá desconto a quem paga o valor inteiro até a data da primeira parcela: 15% pra quem não teve multa de trânsito nos últimos 2 anos, 10% pra quem não teve multa no ano anterior e 5% nos demais casos. Também dá pra dividir em até 3 parcelas, sem desconto. A regra vale pra veículo usado.",
          onde: { nome: "Secretaria da Fazenda do Pará (Sefa)", url: "https://www.sefa.pa.gov.br/" },
          tipoPrazo: "regulamento",
          fonte: F("Decreto 5.854/2026, Diário Oficial do Pará de 17/12/2026", PA),
        },
        {
          titulo: "Pará: o primeiro desconto vai até 5 de janeiro",
          texto: "Segundo o governo do Pará, a Instrução Normativa 028/2026 da Sefa traz o calendário de 2027. Nas placas que terminam de 01 a 31, o desconto de quem paga o valor inteiro vai até 05/01/2027, e a guia sai no site da Sefa a partir de 02/01/2027. As outras datas de carro e moto não achamos: o site da Sefa não abriu pra nós em 31/12/2026. Também dá pra pagar o valor inteiro, sem desconto, na hora do licenciamento no Detran. Aeronave e embarcação vencem em 30/06/2027. Segundo a mesma notícia, veículo rodoviário com mais de 15 anos de fabricação é isento.",
          tipoPrazo: "regulamento",
          fonte: G("Agência Pará, do governo do estado, notícia de 23/12/2026 sobre a Instrução Normativa 028/2026", PA_NOTICIA),
        },
        {
          titulo: "Rondônia: 10% ou 5%, conforme a data",
          texto: "A página do IPVA da Secretaria de Finanças (Sefin) mostra o calendário de 2027. O desconto é de 10% até 29/01/2027 nos finais 1, 2 e 3 e até 31/08/2027 no final 0. Depois, é de 5%: até 26/02 nos finais 1, 2 e 3 e até 30/09 no final 0. A data sem desconto, que é também a data limite do licenciamento, vai de 31/03 (finais 1, 2 e 3) a 29/10/2027 (final 0). A página não fala em parcelas.",
          onde: { nome: "Sefin de Rondônia, IPVA", url: RO },
          tipoPrazo: "regulamento",
          fonte: G("Sefin de Rondônia, página do IPVA, calendário de 2027", RO),
        },
        {
          titulo: "Roraima: não achamos até 31/12/2026",
          texto: "Até 31/12/2026, não achamos o calendário nem o desconto do IPVA 2027 de Roraima. O botão do calendário na página do Detran ainda abria o de 2025.",
          onde: { nome: "Detran de Roraima", url: RR },
          tipoPrazo: "sem_prazo",
          fonte: G("Detran de Roraima, página inicial (com o calendário de 2025)", RR),
        },
        {
          titulo: "Tocantins: não achamos até 31/12/2026",
          texto: "Até 31/12/2026, não achamos o calendário nem o desconto do IPVA 2027 do Tocantins. A página da Sefaz só tratava do IPVA 2026.",
          onde: { nome: "Secretaria da Fazenda do Tocantins", url: TO },
          tipoPrazo: "sem_prazo",
          fonte: G("Sefaz do Tocantins, página inicial (só com o IPVA 2026)", TO),
        },
      ],
    },
    {
      id: "nordeste",
      curto: "Nordeste",
      resumo: "AL, BA, CE, MA, PB, PE, PI, RN e SE",
      titulo: "Região Nordeste",
      intro: "Alagoas, Bahia, Ceará, Maranhão, Paraíba, Pernambuco, Piauí, Rio Grande do Norte e Sergipe, em ordem alfabética.",
      passos: [
        {
          titulo: "Alagoas: 5% até 29 de janeiro",
          texto: "A Instrução Normativa SEF 95/2026 dá 5% de desconto a quem paga o IPVA do veículo usado em cota única até 29/01/2027. Quem se cadastrou no programa Nota Fiscal Cidadã até o último dia útil de dezembro de 2026 tem os 5% na cota única até 26/02/2027 e também nas parcelas. Dá pra dividir em até 10 parcelas de no mínimo R$ 100, de 26/02 a 30/11/2027; sem desconto, a cota única vence em 26/02. As datas são as mesmas pra todos os finais de placa.",
          onde: { nome: "Secretaria da Fazenda de Alagoas, IPVA", url: "https://www.sefaz.al.gov.br/ipva" },
          tipoPrazo: "regulamento",
          fonte: G("Sefaz de Alagoas, Instrução Normativa SEF 95/2026, Diário Oficial de 22/12/2026, p. 24 e 25", AL),
        },
        {
          titulo: "Bahia: 15% até 12 de fevereiro",
          texto: "Segundo o governo da Bahia, quem paga o imposto inteiro em cota única até 12/02/2027 tem 15% de desconto, na mesma data pra todos os finais de placa. Quem paga a cota única até a data da primeira cota tem 8%: de 08/03/2027 (final 1) a 09/07/2027 (final 0). Dá pra dividir em 5 cotas, de março a novembro, se o imposto for de pelo menos R$ 120.",
          onde: { nome: "Secretaria da Fazenda da Bahia", url: "https://www.sefaz.ba.gov.br/" },
          tipoPrazo: "regulamento",
          fonte: F("Governo da Bahia, notícia de 21/12/2026 com o calendário oficial", BA),
        },
        {
          titulo: "Ceará: 5% até 29 de janeiro",
          texto: "Segundo a Secretaria da Fazenda, a cota única tem 5% de desconto até 29/01/2027; a notícia dá uma data só, sem separar por final de placa. Quem participa do programa Sua Nota Tem Valor e juntou pontos de dezembro de 2025 a novembro de 2026 soma mais 5%, e a redução pode chegar a 10%. Dá pra dividir em até 5 parcelas de no mínimo R$ 100, com vencimento em 12/02, 12/03, 12/04, 12/05 e 14/06/2027; nas parcelas pagas em dia, o desconto do Sua Nota Tem Valor também vale.",
          onde: { nome: "Secretaria da Fazenda do Ceará, notícias do IPVA", url: "https://www.ce.gov.br/sefaz/categoria/ipva/" },
          tipoPrazo: "regulamento",
          fonte: F("Sefaz do Ceará, notícia de 18/12/2026", CE),
        },
        {
          titulo: "Maranhão: 10% até 26 de fevereiro",
          texto: "A Portaria 463/2026 da Secretaria da Fazenda dá 10% de desconto a quem paga o IPVA do veículo usado em cota única até 26/02/2027, em qualquer final de placa. Sem desconto, dá pra dividir em 3 cotas: a primeira vence de 05/03 (finais 1 e 2) a 31/03/2027 (finais 9 e 0), e a última, de 07/05 a 31/05/2027. IPVA de até R$ 100 não é parcelado.",
          onde: { nome: "Secretaria da Fazenda do Maranhão", url: "https://www.sefaz.ma.gov.br/" },
          tipoPrazo: "regulamento",
          fonte: G("Sefaz do Maranhão, Portaria 463/2026-GABIN, Diário Oficial de 10/12/2026, p. 15 e 16", MA),
        },
        {
          titulo: "Paraíba: 10% na cota única",
          texto: "A Portaria 00255/2026 da Secretaria da Fazenda dá 10% de desconto a quem paga a cota única até a data da primeira parcela do final da placa: de 29/01/2027 (final 1) a 29/10/2027 (final 0). Dá pra dividir em 3 parcelas mensais, e a última do final 0 vence em 30/12/2027.",
          onde: { nome: "Secretaria da Fazenda da Paraíba, IPVA", url: "https://www.sefaz.pb.gov.br/cidadao/ipva" },
          tipoPrazo: "regulamento",
          fonte: F("Sefaz da Paraíba, Portaria 00255/2026, publicada em 03/12/2026", PB),
        },
        {
          titulo: "Pernambuco: 7% em fevereiro",
          texto: "Pelo calendário de 2027 da Secretaria da Fazenda, a cota única do veículo usado tem 7% de desconto até o vencimento do final da placa: 05/02/2027 (finais 1 e 2), 10/02 (3 e 4), 15/02 (5 e 6), 20/02 (7 e 8) ou 25/02 (9 e 0). Dá pra dividir em até 10 cotas de no mínimo R$ 50, no mesmo dia de cada mês, de fevereiro a novembro. Data que cai em dia sem banco passa pro próximo dia útil, se ele for do mesmo mês.",
          onde: { nome: "Secretaria da Fazenda de Pernambuco, IPVA", url: "https://www.sefaz.pe.gov.br/Servicos/IPVA" },
          tipoPrazo: "regulamento",
          fonte: G("Sefaz de Pernambuco, Calendário de Pagamento do IPVA, exercício 2027 (Decreto 55.937/2023, anexo único)", PE),
        },
        {
          titulo: "Piauí: 10% até 29 de janeiro",
          texto: "Segundo o governo do Piauí, a cota única tem 10% de desconto até 29/01/2027, 6% até 26/02 e 3% até 31/03. A notícia dá uma data só, sem separar por final de placa. Quem divide paga 3 parcelas sem desconto, nessas mesmas datas.",
          onde: { nome: "Secretaria da Fazenda do Piauí", url: "https://portal.sefaz.pi.gov.br/" },
          tipoPrazo: "regulamento",
          fonte: F("Governo do Piauí, notícia de 21/12/2026", PI),
        },
        {
          titulo: "Rio Grande do Norte: 5%, de março a junho",
          texto: "A Portaria-SEI 1399/2026 da Secretaria da Fazenda dá 5% de desconto na cota única do veículo terrestre usado até a data do final da placa: 10/03/2027 (finais 1 e 2), 12/04 (3, 4 e 5), 10/05 (6, 7 e 8) ou 10/06 (9 e 0). Dá pra dividir em até 7 parcelas a partir dessa data, e a última vai de 10/09 a 10/12/2027. Só parcela quem deve pelo menos R$ 100. O desconto da Nota Potiguar entra sozinho e aparece na guia de pagamento. A portaria anterior, a 136/2026, foi tornada sem efeito em novembro.",
          onde: { nome: "Secretaria da Fazenda do Rio Grande do Norte, calendário do IPVA", url: "https://www.sefaz.rn.gov.br/postagem/ipva-calendario/" },
          tipoPrazo: "regulamento",
          fonte: G("Sefaz do RN, Portaria-SEI 1399/2026, Diário Oficial de 23/12/2026, p. 39 e 68", RN),
        },
        {
          titulo: "Sergipe: 10% até 31 de março",
          texto: "Segundo o governo de Sergipe, quem paga o imposto inteiro até 31/03/2027 tem 10% de desconto, em qualquer final de placa. Sem desconto, o prazo vai até o último dia útil do mês da placa: 30/04/2027 pros finais 1 e 2, até novembro pro final 0. A notícia não fala em parcelamento pelo estado: o pagamento pode ser dividido em até 10 vezes no cartão de crédito, com acréscimos das operadoras.",
          onde: { nome: "Secretaria da Fazenda de Sergipe", url: "https://www.sefaz.se.gov.br/SitePages/default.aspx" },
          tipoPrazo: "regulamento",
          fonte: F("Agência Sergipe, notícia de 24/11/2026", SE),
        },
      ],
    },
    {
      id: "centro-oeste",
      curto: "Centro-Oeste",
      resumo: "DF, GO, MT e MS",
      titulo: "Região Centro-Oeste",
      intro: "Distrito Federal, Goiás, Mato Grosso e Mato Grosso do Sul, em ordem alfabética. Goiás, Mato Grosso e Mato Grosso do Sul têm dois passos, um pra cada fonte.",
      passos: [
        {
          titulo: "Distrito Federal: 10% em fevereiro",
          texto: "Segundo a Agência Brasília, do governo do DF, a cota única paga sem atraso tem 10% de desconto. A cota única ou primeira parcela vence de 22 a 26 de fevereiro de 2027, conforme o final da placa, e dá pra dividir em até 6 parcelas.",
          onde: { nome: "Portaria 832/2026 no Diário Oficial do DF", url: DF },
          tipoPrazo: "regulamento",
          fonte: F("Agência Brasília, notícia de 25/11/2026", DF_NOTICIA),
        },
        {
          titulo: "Goiás: 8% na parcela única",
          texto: "A Instrução Normativa 1.652/2026 dá 8% de desconto a quem paga em parcela única até o vencimento da primeira parcela. Quando há os benefícios dos arts. 402-A e 402-B do Regulamento do Código Tributário de Goiás ou o desconto do art. 35 da Instrução Normativa 1.210/2015, os 8% são calculados sobre o valor já reduzido por eles.",
          onde: { nome: "Secretaria da Economia de Goiás, IPVA", url: "https://goias.gov.br/economia/ipva/" },
          tipoPrazo: "regulamento",
          fonte: F("Instrução Normativa 1.652/2026 da Secretaria da Economia de Goiás", GO_1652),
        },
        {
          titulo: "Goiás: calendário e parcelas",
          texto: "Pela Instrução Normativa 231/2026, pro veículo adquirido ou, se importado, liberado na alfândega em anos anteriores, a cota única com desconto e a primeira parcela vencem em 15/01/2027 pra todos os finais de placa. Dá pra dividir em até 9 parcelas (finais 1 e 2, até setembro) ou 10 (finais 3 a 0, até outubro), com vencimento no dia 15 de cada mês; em maio, dia 17, e em agosto, dia 16.",
          tipoPrazo: "regulamento",
          fonte: F("Instrução Normativa 231/2026 da Secretaria da Economia de Goiás, calendário do IPVA 2027", GO),
        },
        {
          titulo: "Mato Grosso: 5% ou 3%, conforme a data",
          texto: "A Portaria 251/2026 da Secretaria da Fazenda dá, pro veículo usado, desconto na cota única conforme o dia do pagamento. Finais 1 a 4: 5% até 10/03/2027 e 3% até 22/03. Finais 5, 6 e 7: 5% até 12/04 e 3% até 20/04. Finais 8, 9 e 0: 5% até 10/05 e 3% até 20/05. Sem desconto, o prazo é o último dia útil do mês da placa, o mesmo da primeira cota de quem divide em até 8 cotas mensais.",
          onde: { nome: "Secretaria da Fazenda de Mato Grosso", url: "https://www.sefaz.mt.gov.br/" },
          tipoPrazo: "regulamento",
          fonte: G("Sefaz de Mato Grosso, Portaria 251/2026, art. 3º e Anexo I, Diário Oficial de 29/12/2026, p. 8 e 9", MT),
        },
        {
          titulo: "Mato Grosso: desconto da Nota MT",
          texto: "Segundo a Secretaria da Fazenda, quem está cadastrado no Programa Nota MT pode ter um desconto a mais, de até 10%, com limite de R$ 700. Ele se acumula com os outros descontos e vale pra quem paga de uma vez ou em cotas. A guia de pagamento sai no site da Sefaz a partir de 01/01/2027.",
          tipoPrazo: "regulamento",
          fonte: G("Sefaz de Mato Grosso, notícia de 29/12/2026", MT_NOTICIA),
        },
        {
          titulo: "Mato Grosso do Sul: até 5 parcelas",
          texto: "O desconto de 15% da parcela única acabou em 28/12/2026. O Decreto 16.815/2026 permite pagar o IPVA 2027 do veículo usado em até 5 parcelas sem desconto, de 29/01 a 31/05/2027, de no mínimo R$ 30 (moto) ou R$ 55 (demais veículos).",
          onde: { nome: "Secretaria da Fazenda de Mato Grosso do Sul, IPVA", url: MS_SEFAZ },
          tipoPrazo: "regulamento",
          fonte: F("Decreto 16.815/2026 de Mato Grosso do Sul, Diário Oficial de 02/12/2026", MS),
        },
        {
          titulo: "Mato Grosso do Sul: agora só sai guia de parcela",
          texto: "Segundo a Secretaria da Fazenda, depois de 28/12/2026 só sai guia de parcela. As datas são 29/01, 26/02, 31/03, 30/04 e 31/05/2027. A página da Sefaz também lista, entre as isenções do estado, o veículo com mais de 15 anos de fabricação.",
          tipoPrazo: "regulamento",
          fonte: G("Sefaz de Mato Grosso do Sul, página do IPVA", MS_SEFAZ),
        },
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
        {
          titulo: "Espírito Santo: 15% em abril",
          texto: "Segundo a Secretaria da Fazenda, quem paga à vista tem 15% de desconto, e o calendário saiu no Decreto 6530-R/2026. A cota única e a primeira parcela vencem entre 1º e 8 de abril de 2027, conforme o final da placa, e dá pra dividir em até 6 cotas, de abril a setembro. Segundo a Sefaz, pela legislação estadual, veículo com mais de 15 anos de fabricação (até 2011) fica isento, sem precisar pedir. A Sefaz e o Detran não mandam boleto ao dono do veículo: o documento de pagamento sai nos sites oficiais.",
          onde: { nome: "Secretaria da Fazenda do Espírito Santo, tabela do IPVA 2027", url: ES_TABELA },
          tipoPrazo: "regulamento",
          fonte: F("Sefaz do Espírito Santo, notícia de 18/11/2026", ES),
        },
        {
          titulo: "Minas Gerais: 3% em fevereiro",
          texto: "A Resolução SEF 6.097/2026 dá, pro veículo usado, 3% de desconto a quem paga em cota única até a data da primeira parcela: de 15/02/2027 (finais 1 e 2) a 19/02/2027 (finais 9 e 0). Dá pra dividir em 3 parcelas, e a última vence até 20/04/2027 (finais 9 e 0); IPVA abaixo de R$ 200 não é parcelado. A resolução dá também um desconto de 3%, calculado sobre o valor do imposto, a quem pagou no prazo o IPVA e a taxa de licenciamento de 2025 e de 2026 e licenciou o veículo em dia nesses dois anos.",
          onde: { nome: "Secretaria da Fazenda de Minas Gerais, IPVA", url: "https://www.fazenda.mg.gov.br/empresas/impostos/ipva/" },
          tipoPrazo: "regulamento",
          fonte: F("Resolução SEF 6.097/2026 de Minas Gerais", MG),
        },
        {
          titulo: "Rio de Janeiro: 3% de 19/01 a 03/02",
          texto: "Segundo a Secretaria da Fazenda, quem paga à vista tem 3% de desconto, e o calendário saiu na Resolução 930. O prazo da cota única é o mesmo da primeira parcela: de 19/01/2027 (final 0) a 03/02/2027 (final 9). Dá pra dividir em 3 parcelas iguais, sem desconto, e a última vence de 22/03/2027 (final 0) a 07/04/2027 (final 9). A guia de pagamento (DARJ) sai só no site do IPVA 2027 da Fazenda, nos primeiros dias de janeiro, e se paga por Pix ou código de barras.",
          onde: { nome: "Secretaria da Fazenda do Rio de Janeiro, site do IPVA 2027", url: RJ },
          tipoPrazo: "regulamento",
          fonte: G("Secretaria da Fazenda do RJ, notícia de 15/12/2026 sobre a Resolução 930", RJ_NOTICIA),
        },
        {
          titulo: "São Paulo: 3% em janeiro",
          texto: "O Decreto 70.960/2026 dá 3% de desconto a quem paga o IPVA do veículo usado inteiro em janeiro, até o dia do final da placa: de 11/01/2027 (final 1) a 22/01/2027 (final 0). Em fevereiro, nos mesmos dias, dá pra pagar o valor inteiro sem desconto. Também dá pra dividir sem desconto em até 5 parcelas, de janeiro a maio; o número de parcelas depende do valor do imposto. Caminhão tem calendário próprio.",
          onde: { nome: "Secretaria da Fazenda de São Paulo, IPVA", url: "https://www.sfp.sp.gov.br/sefaz/servicos/ipva" },
          tipoPrazo: "regulamento",
          fonte: F("Decreto 70.960/2026 de São Paulo, na página de legislação da Sefaz", SP),
        },
      ],
    },
    {
      id: "sul",
      curto: "Sul",
      resumo: "PR, RS e SC",
      titulo: "Região Sul",
      intro: "Paraná, Rio Grande do Sul e Santa Catarina, em ordem alfabética. O Rio Grande do Sul tem dois passos, um pros prazos e o desconto da cota única, outro pros descontos do Bom Motorista e do Bom Cidadão.",
      passos: [
        {
          titulo: "Paraná: 6% à vista em janeiro",
          texto: "A Resolução SEFA 1237/2026 dá 6% de desconto a quem paga à vista: de 12/01/2027 (finais 1 e 2) a 18/01/2027 (finais 9 e 0). Dá pra dividir em até 5 parcelas sem desconto, de janeiro a maio, e a última vence de 12/05 a 18/05/2027.",
          onde: { nome: "Governo do Paraná, calendário do IPVA", url: "https://www.parana.pr.gov.br/servicos/Cidadao/IPVA/Consultar-calendario-de-vencimento-do-IPVA-4n3nyXNZ" },
          tipoPrazo: "regulamento",
          fonte: F("Resolução SEFA 1237/2026 do Paraná, Diário Oficial de 02/12/2026", PR),
        },
        {
          titulo: "Rio Grande do Sul: de 3% a 1%, conforme o mês",
          texto: "Os bancos recebem o IPVA 2027 desde 16/12/2026. O desconto por antecipação da cota única cai com o tempo: 3% até 29/01/2027, 2% até 26/02 e 1% até 31/03. Sem desconto, o imposto vence em 30/04/2027 pra todos os finais de placa. Dá pra dividir em 6 parcelas, de janeiro a junho, com a primeira paga até 29/01/2027, e a parcela paga em dia mantém 3% em janeiro, 2% em fevereiro e 1% em março. Quem pagou a cota única até 30/12/2026 teve os 3% e também ficou livre do reajuste anual da UPF, a unidade fiscal do estado.",
          onde: { nome: "Receita Estadual do Rio Grande do Sul, IPVA", url: "https://atendimento.receita.rs.gov.br/ipvars" },
          tipoPrazo: "regulamento",
          fonte: G("Receita Estadual do RS, página Seu calendário, do IPVA 2027", RS_CALENDARIO),
        },
        {
          titulo: "Rio Grande do Sul: Bom Motorista e Bom Cidadão",
          texto: "O Bom Motorista dá 5%, 10% ou 15%, conforme o tempo sem multa, ao dono do veículo que tem CNH válida e cadastrada no estado. O Bom Cidadão dá 1% de 50 a 99 notas, 3% de 100 a 149 e 5% com 150 ou mais na Nota Fiscal Gaúcha. Pra 2027, contam só as notas registradas de 01/11/2025 a 31/10/2026, de quem se cadastrou até 31/10/2026. Os dois só valem pra quem paga até o vencimento. Pela tabela da Receita Estadual, somando os descontos máximos dos dois e o da antecipação, pessoa física chega a 22,40% até 29/01/2027, 21,60% até 26/02 e 20,80% até 31/03.",
          tipoPrazo: "regulamento",
          fonte: G("Receita Estadual do RS, páginas Economize no IPVA e Seu calendário", RS_DESCONTOS),
        },
        {
          titulo: "Santa Catarina: sem desconto citado",
          texto: "Segundo a Secretaria da Fazenda, a cota única vence no fim do mês do final da placa, de 31/01/2027 (final 1) a 31/10/2027 (final 0). Também dá pra pagar em 3 cotas sem juros, no dia 10: o final 1 começa em 10/01, e o final 0 termina em 10/12/2027. A notícia não fala em desconto pra cota única. O cartão de crédito divide em até 12 vezes, com juros, por empresa credenciada.",
          tipoPrazo: "regulamento",
          fonte: F("Sefaz de Santa Catarina, notícia de 17/12/2026 com a tabela de vencimentos", SC),
        },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, seus documentos e avisa o que vence.",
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
