// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, passos inline. Os fatos seguem
// docs/pesquisa/guia-ipva-2027.md (consulta de 21/12/2026). Parte nacional: Constituição, art. 155, III e § 6º, e
// art. 158, III (cópia local do compilado do Planalto); Emenda Constitucional 137/2025 (Planalto); CTB, arts. 131,
// § 2º, 134, 230, V, e 256 (cópia local do compilado); Súmula 585 do STJ (Arquivo Cidadão do STJ). Parte estadual:
// o ato ou a notícia oficial de cada estado, lido na página oficial em 21/12/2026. Número que só aparece em site de
// terceiro ficou de fora. Situação em 21/12/2026: 16 estados publicaram, 2 em parte (PA e RN, sem as datas),
// 7 não achamos (AL, AM, MT, PE, RO, RR, TO) e em 2 a página da Fazenda não abriu (MA, RJ). Nenhum valor é calculado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-12-21";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });

// Parte nacional
const URL_CF = "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm";
const URL_EC137 = "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc137.htm";
const URL_CTB = "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm";
const URL_STJ = "https://arquivocidadao.stj.jus.br/index.php/sumula-585";

// Estados (fonte lida e página do IPVA)
const AC = "https://agencia.ac.gov.br/governo-do-acre-divulga-calendario-do-ipva-2027-com-desconto-de-10-para-pagamento-a-vista/";
const AP = "https://diofe.portal.ap.gov.br/portal/edicoes/download/10204/77";
const AM = "https://www.sefaz.am.gov.br/portfolio-servicos/detalhes/3563";
const PA = "http://www.ioepa.com.br/pages/2026/2026.12.17.DOE.pdf";
const RO = "https://ipva.sefin.ro.gov.br/";
const RR = "https://www.detran.rr.gov.br/";
const TO = "https://www.to.gov.br/sefaz";
const AL_DETRAN = "https://www.detran.al.gov.br/";
const BA = "https://www.ba.gov.br/comunicacao/noticias/2026-12/386698/tabela-do-ipva-para-2027-mantem-super-desconto-de-15-para-quem-antecipar";
const CE = "https://www.ce.gov.br/sefaz/2026/12/18/ipva-2027-tera-reducao-media-de-44-no-ceara-descontos-podem-chegar-a-10/";
const AL = "https://www.sefaz.al.gov.br/ipva";
const DF_NOTICIA = "https://agenciabrasilia.df.gov.br/w/sai-o-calendario-de-pagamentos-do-iptu-e-do-ipva";
const MS_SEFAZ = "https://www.sefaz.ms.gov.br/ipva/";
const ES_TABELA = "https://sefaz.es.gov.br/media/IPVA/tabela_ipva_2027-1.pdf";
const GO_1652 = "https://goias.gov.br/economia/wp-content/uploads/sites/45/2026/12/IN_1652_2026_Desconto.pdf";
const MA = "https://www.sefaz.ma.gov.br/";
const PB = "https://www.sefaz.pb.gov.br/legislacao/43-portarias/400-portarias-2026/18215-portaria-n-00255-2026-sefaz";
const PE_LEI = "https://www.sefaz.pe.gov.br/Legislacao/Tributaria/Documents/legislacao/Leis_Tributarias/1992/Lei10849_92.htm";
const PI = "https://www.pi.gov.br/governo-do-piaui-divulga-calendario-de-pagamento-do-ipva-2027-com-descontos-de-ate-10-confira/";
const RN = "https://webdisk.diariooficial.rn.gov.br/Jornal/12026-11-13.pdf";
const SE = "https://www.se.gov.br/agencia/noticias/Finan%C3%A7as/sefaz_divulga_calendario_do_ipva_para_2027";
const DF = "https://dodf.df.gov.br/dodf/materia/visualizar?co_data=644954&p=portaria-n-832-de-19-de-novembro-de-2026";
const GO = "https://goias.gov.br/economia/wp-content/uploads/sites/45/2026/12/IN_231_2026_Calendario.pdf";
const MT = "https://www5.sefaz.mt.gov.br/servicos?c=75032612&e=75032935";
const MS = "https://aacpdappls.net.ms.gov.br/appls/legislacao/serc/legato.nsf/fd8600de8a55c7fc04256b210079ce25/db1a8fb978f3a4e404258ec10069efe0?OpenDocument";
const ES = "https://sefaz.es.gov.br/ipva-2027-pagamento-comeca-em-abril-com-desconto-de-15-a-vista-e-parcelamento-em-ate-seis-vezes";
const MG = "https://www.fazenda.mg.gov.br/empresas/legislacao_tributaria/resolucoes/2026/rr6097_2026.html";
const RJ = "https://ipva2027.fazenda.rj.gov.br/";
const SP = "https://legislacao.fazenda.sp.gov.br/Paginas/Decreto-70960-de-2026.aspx";
const PR = "https://www.sefanet.pr.gov.br/dados/SEFADOCUMENTOS/101202601237.pdf";
const RS = "https://estado.rs.gov.br/upload/arquivos/202612/apresentacao-ipva-2027.pdf";
const SC = "https://www.sef.sc.gov.br/noticias/fazenda-divulga-calendario-do-ipva-para-2027-em-santa-catarina";

export const guia: GuiaSite = {
  slug: "ipva-2027-calendario-por-estado",
  ordem: 69,
  categoria: "carro-e-transito",
  pergunta: "IPVA 2027: calendário, desconto e parcelas em cada estado",
  tituloSeo: "IPVA 2027: calendário, desconto e parcelas por estado",
  descricao: "Desconto da cota única, datas e parcelas do IPVA 2027 em cada estado e no DF, com a fonte oficial. Veja quem já publicou até 21/12/2026.",
  resumo: "Cada estado cobra o próprio IPVA e decide desconto, parcelas e datas. Até 21/12/2026, 16 estados tinham publicado as regras de 2027, em 2 o ato saiu, mas não achamos as datas, em 7 não achamos o calendário nem o desconto de 2027 e em 2 a página oficial do calendário não abriu pra nós. Entre os que publicaram, o maior desconto pra pagar o ano inteiro de uma vez (cota única), sem somar bônus, é o do Amapá, 20%. Os prazos mais próximos são os de Mato Grosso do Sul (15% até 28/12/2026) e do Rio Grande do Sul (o desconto maior, até 30/12/2026). Pela Constituição, veículo terrestre de passageiros, caminhonete e veículo misto com 20 anos ou mais de fabricação não pagam; ônibus, micro-ônibus, reboque e semirreboque ficam de fora dessa regra.",
  publicadoEm: "2026-12-22",
  conferidoEm: D,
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
      intro: "Situação em 21/12/2026. Publicou: lemos o ato ou a notícia oficial do estado com as regras de 2027. Em parte: o ato saiu, mas não achamos as datas. Não achamos: a página oficial abriu e não tinha o calendário nem o desconto de 2027. Página não abriu: não conseguimos ler a página oficial do calendário.",
      passos: [
        {
          titulo: "IPVA 2027 já saiu? A situação em 21/12/2026",
          texto: "O desconto da tabela é o da cota única, o pagamento do ano inteiro de uma vez só, como o estado publicou. Muitos estados escalonam as datas pelo final da placa, o último número dela. As datas e as parcelas de cada um estão nas seções por região, logo abaixo.",
          tabela: {
            colunas: ["Estado", "Situação em 21/12/2026"],
            linhas: [
              ["Acre", "Publicou: 10% à vista"],
              ["Alagoas", "Não achamos"],
              ["Amapá", "Publicou: 20% até 15/03"],
              ["Amazonas", "Não achamos"],
              ["Bahia", "Publicou: 15% até 12/02"],
              ["Ceará", "Publicou: 5% até 29/01"],
              ["Distrito Federal", "Publicou: 10% em fevereiro"],
              ["Espírito Santo", "Publicou: 15% em abril"],
              ["Goiás", "Publicou: 8% até 15/01"],
              ["Maranhão", "Página não abriu"],
              ["Mato Grosso", "Não achamos"],
              ["Mato Grosso do Sul", "Publicou: 15% até 28/12/2026"],
              ["Minas Gerais", "Publicou: 3% em fevereiro"],
              ["Pará", "Em parte: sem as datas"],
              ["Paraíba", "Publicou: 10% à vista"],
              ["Paraná", "Publicou: 6% em janeiro"],
              ["Pernambuco", "Não achamos"],
              ["Piauí", "Publicou: 10% até 29/01"],
              ["Rio de Janeiro", "Página não abriu"],
              ["Rio Grande do Norte", "Em parte: sem as datas"],
              ["Rio Grande do Sul", "Publicou: de 3% a 1%, conforme o mês"],
              ["Rondônia", "Não achamos"],
              ["Roraima", "Não achamos"],
              ["Santa Catarina", "Publicou: datas, sem desconto citado"],
              ["São Paulo", "Publicou: 3% em janeiro"],
              ["Sergipe", "Publicou: 10% até 31/03"],
              ["Tocantins", "Não achamos"],
            ],
          },
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Atos e notícias oficiais de cada estado, citados nos passos de cada região", consultadoEm: D, status: "lido" },
        },
      ],
    },
    {
      id: "norte",
      curto: "Norte",
      resumo: "AC, AP, AM, PA, RO, RR e TO",
      titulo: "Região Norte",
      intro: "Acre, Amapá, Amazonas, Pará, Rondônia, Roraima e Tocantins, em ordem alfabética.",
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
          titulo: "Amazonas: não achamos até 21/12/2026",
          texto: "Até 21/12/2026, não achamos o calendário nem o desconto do IPVA 2027 do Amazonas. A página de vencimentos do IPVA ainda mostrava 2026.",
          onde: { nome: "Secretaria da Fazenda do Amazonas, vencimento do IPVA", url: AM },
          tipoPrazo: "sem_prazo",
          fonte: F("Sefaz do Amazonas, página de vencimento do IPVA (ainda com 2026)", AM),
        },
        {
          titulo: "Pará: desconto saiu, datas não",
          texto: "O Decreto 5.854/2026 dá desconto a quem paga o valor inteiro até a data da primeira parcela: 15% pra quem não teve multa de trânsito nos últimos 2 anos, 10% pra quem não teve multa no ano anterior e 5% nos demais casos. Também dá pra dividir em até 3 parcelas, sem desconto. A regra vale pra veículo usado. As datas saem em ato da Secretaria da Fazenda (Sefa), que não achamos até 21/12/2026.",
          onde: { nome: "Secretaria da Fazenda do Pará (Sefa)", url: "https://www.sefa.pa.gov.br/" },
          tipoPrazo: "regulamento",
          fonte: F("Decreto 5.854/2026, Diário Oficial do Pará de 17/12/2026", PA),
        },
        {
          titulo: "Rondônia: não achamos até 21/12/2026",
          texto: "Até 21/12/2026, não achamos o calendário nem o desconto do IPVA 2027 de Rondônia. A página do IPVA ainda mostrava o calendário de 2026.",
          onde: { nome: "Sefin de Rondônia, IPVA", url: RO },
          tipoPrazo: "sem_prazo",
          fonte: F("Sefin de Rondônia, página do IPVA (ainda com 2026)", RO),
        },
        {
          titulo: "Roraima: não achamos até 21/12/2026",
          texto: "Até 21/12/2026, não achamos o calendário nem o desconto do IPVA 2027 de Roraima. A página do Detran mostrava os calendários de 2025 e 2026, nenhum de 2027.",
          onde: { nome: "Detran de Roraima", url: RR },
          tipoPrazo: "sem_prazo",
          fonte: F("Detran de Roraima, página inicial (com os calendários de 2025 e 2026)", RR),
        },
        {
          titulo: "Tocantins: não achamos até 21/12/2026",
          texto: "Até 21/12/2026, não achamos o calendário nem o desconto do IPVA 2027 do Tocantins. A página da Sefaz só tratava do IPVA 2026.",
          onde: { nome: "Secretaria da Fazenda do Tocantins", url: TO },
          tipoPrazo: "sem_prazo",
          fonte: F("Sefaz do Tocantins, página inicial (só com o IPVA 2026)", TO),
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
          titulo: "Alagoas: não achamos até 21/12/2026",
          texto: "Até 21/12/2026, não achamos o calendário nem o desconto do IPVA 2027 de Alagoas. A página do Detran só tinha o calendário de 2026.",
          onde: { nome: "Secretaria da Fazenda de Alagoas, IPVA", url: AL },
          tipoPrazo: "sem_prazo",
          fonte: F("Detran de Alagoas, página inicial (só com o calendário de 2026)", AL_DETRAN),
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
          titulo: "Maranhão: página da Fazenda não abriu",
          texto: "O site da Secretaria da Fazenda do Maranhão só carrega com JavaScript, e a parte de notícias não abriu pra nós em 21/12/2026. Não achamos outra página oficial do estado com o IPVA 2027. Por isso o guia não traz o desconto nem as datas.",
          onde: { nome: "Secretaria da Fazenda do Maranhão", url: MA },
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Sefaz do Maranhão, página inicial (não abriu em 21/12/2026)", url: MA, consultadoEm: D, status: "orientacao" },
        },
        {
          titulo: "Paraíba: 10% na cota única",
          texto: "A Portaria 00255/2026 da Secretaria da Fazenda dá 10% de desconto a quem paga a cota única até a data da primeira parcela do final da placa: de 29/01/2027 (final 1) a 29/10/2027 (final 0). Dá pra dividir em 3 parcelas mensais, e a última do final 0 vence em 30/12/2027.",
          onde: { nome: "Secretaria da Fazenda da Paraíba, IPVA", url: "https://www.sefaz.pb.gov.br/cidadao/ipva" },
          tipoPrazo: "regulamento",
          fonte: F("Sefaz da Paraíba, Portaria 00255/2026, publicada em 03/12/2026", PB),
        },
        {
          titulo: "Pernambuco: não achamos até 21/12/2026",
          texto: "Não achamos até 21/12/2026 o decreto do IPVA 2027 de Pernambuco. A lei estadual, que vale todo ano, permite pagar em cota única ou em até 10 cotas mensais e dá 7% de desconto no veículo usado pago em cota única até o vencimento.",
          onde: { nome: "Secretaria da Fazenda de Pernambuco, IPVA", url: "https://www.sefaz.pe.gov.br/Servicos/IPVA" },
          tipoPrazo: "sem_prazo",
          fonte: F("Lei estadual 10.849/1992, art. 15-A (redação da Lei 18.305/2023), na página da Sefaz de Pernambuco", PE_LEI),
        },
        {
          titulo: "Piauí: 10% até 29 de janeiro",
          texto: "Segundo o governo do Piauí, a cota única tem 10% de desconto até 29/01/2027, 6% até 26/02 e 3% até 31/03. A notícia dá uma data só, sem separar por final de placa. Quem divide paga 3 parcelas sem desconto, nessas mesmas datas.",
          onde: { nome: "Secretaria da Fazenda do Piauí", url: "https://portal.sefaz.pi.gov.br/" },
          tipoPrazo: "regulamento",
          fonte: F("Governo do Piauí, notícia de 21/12/2026", PI),
        },
        {
          titulo: "Rio Grande do Norte: saiu sem as datas",
          texto: "A Portaria-SEI 136/2026 da Secretaria da Fazenda, pro veículo usado, permite pagar em cota única ou em até 7 parcelas, e só parcela quem deve pelo menos R$ 100. Quem não paga a cota única no prazo perde a redução prevista no Regulamento do IPVA. O desconto da Nota Potiguar entra sozinho e aparece na guia de pagamento. As datas ficam em dois anexos da portaria, que não achamos, e a página de calendário da Sefaz ainda mostrava 2026 em 21/12/2026.",
          onde: { nome: "Secretaria da Fazenda do Rio Grande do Norte, calendário do IPVA", url: "https://www.sefaz.rn.gov.br/postagem/ipva-calendario/" },
          tipoPrazo: "regulamento",
          fonte: F("Sefaz do RN, Portaria-SEI 136/2026, Diário Oficial de 13/11/2026, p. 37", RN),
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
      intro: "Distrito Federal, Goiás, Mato Grosso e Mato Grosso do Sul, em ordem alfabética. Goiás e Mato Grosso do Sul têm dois passos, um pra cada fonte.",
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
          titulo: "Mato Grosso: não achamos até 21/12/2026",
          texto: "Até 21/12/2026, não achamos o calendário nem o desconto do IPVA 2027 de Mato Grosso. A página do IPVA ainda citava a tabela de 2026.",
          onde: { nome: "Secretaria da Fazenda de Mato Grosso, IPVA", url: MT },
          tipoPrazo: "sem_prazo",
          fonte: F("Sefaz de Mato Grosso, página do IPVA (ainda com 2026)", MT),
        },
        {
          titulo: "Mato Grosso do Sul: 15% até 28/12/2026",
          texto: "O Decreto 16.815/2026 dá 15% de desconto a quem paga o IPVA 2027 do veículo usado em parcela única até 28/12/2026, em qualquer final de placa. Também dá pra pagar em até 5 parcelas sem desconto, de 29/01 a 31/05/2027, de no mínimo R$ 30 (moto) ou R$ 55 (demais veículos).",
          onde: { nome: "Secretaria da Fazenda de Mato Grosso do Sul, IPVA", url: MS_SEFAZ },
          tipoPrazo: "regulamento",
          fonte: F("Decreto 16.815/2026 de Mato Grosso do Sul, Diário Oficial de 02/12/2026", MS),
        },
        {
          titulo: "Mato Grosso do Sul: depois de 28/12, só parcela",
          texto: "Segundo a Secretaria da Fazenda, depois de 28/12/2026 só sai guia de parcela. A página da Sefaz também lista, entre as isenções do estado, o veículo com mais de 15 anos de fabricação.",
          tipoPrazo: "regulamento",
          fonte: F("Sefaz de Mato Grosso do Sul, página do IPVA", MS_SEFAZ),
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
          titulo: "Rio de Janeiro: página da Fazenda não abriu",
          texto: "A página do calendário do IPVA na Secretaria da Fazenda do Rio de Janeiro não abriu pra nós em 21/12/2026 (bloqueio de acesso), e por isso o guia não traz o desconto nem as datas. O site do IPVA 2027 da Fazenda abriu e diz que a guia de pagamento (DARJ) sai ali no começo de janeiro, pra pagar por Pix ou código de barras.",
          onde: { nome: "Secretaria da Fazenda do Rio de Janeiro, IPVA", url: "https://portal.fazenda.rj.gov.br/ipva/" },
          tipoPrazo: "sem_prazo",
          fonte: F("Secretaria da Fazenda do RJ, site do IPVA 2027", RJ),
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
          texto: "O pagamento começou em 16/12/2026, e o desconto da cota única cai com o tempo: até 30/12/2026, 3% e o imposto sem a variação da UPF (Unidade de Padrão Fiscal do estado, atualizada a cada ano; o governo estima essa variação em 5,17%); até 29/01/2027, 3%; até 26/02, 2%; até 31/03, 1%. Sem desconto, vence em 30/04/2027 pra todos os finais de placa. Dá pra dividir em 6 parcelas sem juros, de janeiro a junho, com adesão até 29/01/2027, e a parcela paga em dia mantém 3% em janeiro, 2% em fevereiro e 1% em março.",
          onde: { nome: "Receita Estadual do Rio Grande do Sul, IPVA", url: "https://atendimento.receita.rs.gov.br/ipvars" },
          tipoPrazo: "regulamento",
          fonte: F("Governo do RS, apresentação do IPVA 2027 e notícia de 14/12/2026", RS),
        },
        {
          titulo: "Rio Grande do Sul: Bom Motorista e Bom Cidadão",
          texto: "Os descontos do Bom Motorista (5%, 10% ou 15%, conforme o tempo sem multa) e do Bom Cidadão (1% de 51 a 99 notas, 3% de 100 a 149 e 5% com 150 ou mais na Nota Fiscal Gaúcha) podem ser acumulados entre si e só valem pra pagamento antecipado ou em dia. Pela conta do governo, considerando os descontos máximos dos dois e o do passo anterior até 30/12/2026 (3% e o imposto sem a variação da UPF), o máximo de pessoa física é 26,21%.",
          tipoPrazo: "regulamento",
          fonte: F("Governo do RS, apresentação do IPVA 2027 e notícia de 14/12/2026", RS),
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
    { titulo: "Datas que caem em dezembro de 2026", texto: "Em Mato Grosso do Sul, o desconto de 15% vale até 28/12/2026. No Rio Grande do Sul, o desconto maior por antecipação vale até 30/12/2026." },
    { titulo: "Isenção pela idade do veículo", texto: "A Constituição tira o IPVA do veículo terrestre de passageiros, da caminhonete e do veículo misto com 20 anos ou mais de fabricação, fora ônibus, micro-ônibus, reboque e semirreboque. Alguns estados isentam antes, por regra própria: no Espírito Santo e em Mato Grosso do Sul, com mais de 15 anos de fabricação, segundo a Secretaria da Fazenda de cada um." },
    { titulo: "Link e boleto de cobrança", texto: "O Rio Grande do Sul e o Espírito Santo avisam, nas páginas oficiais citadas aqui, que não mandam boleto de IPVA ao contribuinte. O Rio Grande do Sul diz também que não manda link de cobrança." },
    { titulo: "Desconto não se soma igual em todo lugar", texto: "Em Goiás, por exemplo, quando há os benefícios listados na Instrução Normativa 1.652/2026, o desconto da cota única é calculado sobre o valor já reduzido por eles. O guia não calcula o valor do seu imposto." },
    { titulo: "Calendário que ainda pode sair", texto: "Em Alagoas, Amazonas, Mato Grosso, Pernambuco, Rondônia, Roraima e Tocantins, não achamos o calendário do IPVA 2027 até 21/12/2026. No Pará e no Rio Grande do Norte, não achamos as datas, e as páginas do calendário do Maranhão e do Rio de Janeiro não abriram pra nós." },
  ],
  faq: [
    { p: "IPVA 2027: quando começa a pagar?", r: "Depende do estado. No Rio Grande do Sul, o pagamento começou em 16/12/2026, e em Mato Grosso do Sul a parcela única com desconto vence em 28/12/2026. Em São Paulo, a cota única com desconto vai de 11 a 22 de janeiro de 2027, e no Paraná, de 12 a 18 de janeiro. No Espírito Santo, o pagamento só começa em abril." },
    { p: "IPVA 2027 tem desconto?", r: "Nos estados que já publicaram, o maior desconto de cada um pra pagar de uma vez vai de 3% (São Paulo e Minas Gerais) a 20% (Amapá), dentro do prazo de cada estado. Alguns estados têm outro desconto que se acumula, como o Bom Motorista no Rio Grande do Sul e o Sua Nota Tem Valor no Ceará. Santa Catarina não citou desconto." },
    { p: "IPVA 2027 pode ser parcelado?", r: "Nos estados que já publicaram, só Sergipe não fala em parcelas pelo estado: a notícia oficial cita só dividir no cartão de crédito, com acréscimos. Nos outros, vai de 3 parcelas (como em Minas Gerais, Paraíba, Piauí e Santa Catarina) a 10 (Goiás, pros finais 3 a 0). Em geral a parcela não tem o desconto da cota única; no Rio Grande do Sul, a parcela paga em dia mantém 3% em janeiro, 2% em fevereiro e 1% em março." },
  ],
  ajuda: "Pra valor, guia, isenção e desconto, procure a Secretaria da Fazenda ou o Detran do estado onde o veículo está registrado. Se o IPVA foi cobrado depois de uma venda comunicada, ou se a cobrança parece errada, procure a Defensoria Pública, que atende quem não pode pagar advogado, ou um advogado. Este guia organiza as regras e aponta o ato de cada estado. Ele não substitui esse atendimento.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, seus documentos e avisa o que vence.",
  naoVerificado: [
    "Alagoas: a página do IPVA da Sefaz estava em manutenção em 21/12/2026, e o Detran só mostrava 2026. Desconto, datas e parcelas de 2027 não achamos.",
    "Amazonas: calendário e desconto de 2027 não achamos até 21/12/2026. A Lei Complementar estadual 294/2026 muda alíquotas e isenta moto de até 165 cilindradas, com efeitos em 90 dias; não lemos se ela alcança o IPVA 2027.",
    "Ceará: não lemos o ato normativo de 2027; desconto, datas e parcelas vêm da notícia oficial da Sefaz de 18/12/2026.",
    "Maranhão: o site da Sefaz só carrega com JavaScript, e a parte de notícias não abriu pra nós em 21/12/2026. Desconto, datas e parcelas de 2027 não conferimos em fonte oficial.",
    "Mato Grosso: calendário e desconto de 2027 não achamos até 21/12/2026.",
    "Pará: as datas de pagamento, que saem em ato da Sefa, não achamos até 21/12/2026, e a página da Sefa não abriu.",
    "Pernambuco: o decreto com o calendário de 2027 não achamos até 21/12/2026.",
    "Rio de Janeiro: a página do calendário da Fazenda não abriu em 21/12/2026 (bloqueio de acesso). Desconto, datas e parcelas de 2027 não conferimos em fonte oficial.",
    "Rio Grande do Norte: as datas estão nos Anexos II e III da Portaria-SEI 136/2026, que não achamos até 21/12/2026. O percentual da redução da cota única está no Regulamento do IPVA (art. 10, § 5º), que não relemos. O número 136 é o impresso no Diário Oficial de 13/11/2026 e destoa das outras portarias da mesma página.",
    "Rondônia: calendário e desconto de 2027 não achamos até 21/12/2026.",
    "Roraima: calendário e desconto de 2027 não achamos até 21/12/2026.",
    "Tocantins: calendário e desconto de 2027 não achamos até 21/12/2026.",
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
