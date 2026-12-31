# Guia "IPVA 2027: calendário, desconto e parcelas por estado", pesquisa, consulta em 21/12/2026

Guia só do site, slug `ipva-2027-calendario-por-estado`, arquivo `site/src/guias/ipva-2027-calendario-por-estado.ts`. Consulta em 21/12/2026 (fuso America/Belem).

## Pauta

O autocompletar dá 244 sugestões para "ipva 2027". As perguntas do FAQ seguem as buscas reais: "ipva 2027 quando começa a pagar", "ipva 2027 tem desconto", "ipva 2027 parcelado", "ipva 2027 já saiu", "carro com 20 anos paga ipva", "vendi o carro, quem paga o ipva", "ipva atrasado", e a busca por estado (São Paulo).

## Como li

1. Cinco pesquisadores leram as páginas oficiais dos 27 estados em 21/12/2026 (relatórios na pasta de rascunho da sessão). Tratei os relatórios como dado a conferir.
2. Reabri eu mesmo, pelo WebFetch, `curl` e `pdftotext`, as seis fontes com dúvida (DF, ES, RN, SC, MS e RS) e conferi os números de SP, PR, PB, BA, PI, AC, SE, MG, GO, AP e PA na página oficial ou no PDF. Reabri também as páginas sem 2027 (AM, MT, RO, RR, TO, PE e o Detran de AL) e o site do IPVA 2027 do RJ.
3. Imagens oficiais lidas por mim: tabela de SC, calendário do AC e calendário da BA.
4. Número que só aparece em site de terceiro (LegisWeb, jornal, blog, despachante, buscador) não entrou no guia. Lista no fim.
5. Fato marcado "(pesquisador)" foi lido na fonte oficial por um dos cinco pesquisadores e não foi relido por mim; nenhum deles sustenta número do guia, e o acúmulo dos descontos de MG saiu do guia na segunda leitura.

Rótulos: `[lido: URL]` quando a página oficial abriu e o fato estava lá; `[terceiro: URL, fora do guia]` quando o fato só aparece fora de fonte oficial; `[não abriu: URL]` quando a página oficial não carregou.

## Parte nacional

- Constituição, lida na cópia local `~/Developer/leis-brasil/constituicao.md`, que é o compilado do Planalto obtido em 20/10/2026 (`https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm`). No guia, a URL é a da Constituição no Planalto, a mesma de outros guias do site. `[lido: https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm]`
  1. Art. 155, III: compete aos estados e ao DF instituir imposto sobre propriedade de veículos automotores.
  2. Art. 155, § 6º: I, alíquotas mínimas fixadas pelo Senado; II, alíquotas diferenciadas em função do tipo, do valor, da utilização e do impacto ambiental (redação da EC 132/2023); III, incide sobre veículos terrestres, aquáticos e aéreos, excetuados: a) aeronaves agrícolas e de operador certificado para serviços aéreos a terceiros; b) embarcações de pessoa jurídica com outorga de transporte aquaviário ou de quem pratica pesca industrial, artesanal, científica ou de subsistência; c) plataformas que se locomovem na água; d) tratores e máquinas agrícolas; e) "veículos terrestres de passageiros, caminhonetes e mistos com 20 (vinte) anos ou mais de fabricação, excetuados os micro-ônibus, ônibus, reboques e semirreboques" (EC 137/2025).
  3. Art. 158, III: pertencem aos municípios 50% do IPVA dos veículos licenciados em seus territórios (redação da EC 132/2023).
- EC 137, de 09/12/2025: art. 1º acrescenta a alínea "e"; art. 2º, entra em vigor na data da publicação (DOU de 10/12/2025, segundo a página). A ementa fala em "imunidade". `[lido: https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc137.htm]`
- CTB, lido na cópia local `~/Developer/leis-brasil/federal/leis-ordinarias/1997/lei-9503-1997-09-23.md`, cuja fonte declarada é `https://normas.leg.br/?urn=urn:lex:br:federal:lei:1997-09-23;9503`. No guia, a URL é a do compilado do Planalto, a que o repositório já usa em 14 passos do app (`app/src/data/guias`); essa página não foi aberta nesta sessão. `[lido: https://normas.leg.br/?urn=urn:lex:br:federal:lei:1997-09-23;9503]`
  1. Art. 131, § 2º: o veículo só é considerado licenciado estando quitados os débitos relativos a tributos, encargos e multas de trânsito e ambientais vinculados ao veículo.
  2. Art. 230, V: conduzir veículo que não esteja registrado e devidamente licenciado: infração gravíssima; penalidade "multa e apreensão do veículo"; medida administrativa remoção do veículo.
  3. Art. 256: a lista de penalidades não tem mais apreensão (inciso IV revogado pela Lei 13.281/2016). Por isso o guia diz só multa e remoção. Valor da multa e pontos não entram (arts. 258 e 259 não relidos para este guia).
  4. Art. 134: expirado o prazo do art. 123, § 1º, sem a transferência pelo comprador, o antigo proprietário encaminha ao Detran, em 60 dias, cópia do comprovante de transferência, sob pena de responder solidariamente pelas penalidades até a data da comunicação.
- Súmula 585 do STJ, DJe de 01/02/2017. Enunciado, com a pontuação da página: A responsabilidade solidária do ex-proprietário, prevista no art. 134 do Código de Trânsito Brasileiro CTB, não abrange o IPVA incidente sobre o veículo automotor, no que se refere ao período posterior à sua alienação. Entra no guia como entendimento do tribunal, `sem_prazo`. `[lido: https://arquivocidadao.stj.jus.br/index.php/sumula-585]`
  - `[não abriu: https://scon.stj.jus.br/SCON/sumstj/doc.jsp?sumula=585]` e `[não abriu: https://scon.stj.jus.br/SCON/pesquisar.jsp?b=SUMU&livre=%40NUM%3D585]`: 403.
  - Comentário de que a lei estadual pode criar responsabilidade do ex-dono: fica no `naoVerificado` como "não lemos as leis estaduais". `[terceiro: https://www.conjur.com.br/?p=455375, fora do guia]`

## Situação por estado (21/12/2026)

Contagem (depois da segunda leitura): publicou 16 (AC, AP, BA, CE, PB, PI, SE, DF, GO, MS, ES, MG, SP, PR, RS, SC); em parte 2 (PA, RN: o ato saiu, mas não achamos as datas); não achamos o calendário nem o desconto 7 (AL, AM, RO, RR, TO, PE, MT); página oficial do calendário não abriu 2 (MA, RJ). Total 27. A tabela abaixo guarda a primeira leitura; as linhas de AL e CE já estão corrigidas.

### Norte

| UF | Situação | Ato | O que foi lido | Rótulo |
|---|---|---|---|---|
| AC | Publicou | Portaria Sefaz 700, de 17/12/2026, DOE de 18/12 (citada na notícia; a portaria não foi lida) | Notícia de 21/12/2026: 10% para pagamento integral até o vencimento do final da placa; até 5 cotas (ou 2, 3, 4). Imagem oficial: cota única ou 1ª cota de 28/01 (finais 1 e 2) a 26/05 (9 e 0); 5ª cota de 26/05 a 29/09; "10% de desconto em cota única". | [lido: https://agencia.ac.gov.br/governo-do-acre-divulga-calendario-do-ipva-2027-com-desconto-de-10-para-pagamento-a-vista/] [lido: https://agencia.ac.gov.br/wp-content/uploads/2026/12/Calendario-IPVA-SEFAZ-2027-2-1024x683.png] |
| AP | Publicou | Portaria (T) 026/2026, GAB/SEFAZ, de 16/12/2026, DOE 8.803, p. 77 | Art. 2º: cota única ou 1ª cota e licenciamento em 15/03, para finais 0 a 9; cotas em 15/04, 17/05, 15/06, 15/07 e 16/08; licenciamento até 31/08. Art. 3º: 20% na cota única até o vencimento. Art. 4º cita "exercício de 2026" no pedido de isenção, parece erro de digitação (fora do guia). | [lido: https://diofe.portal.ap.gov.br/portal/edicoes/download/10204/77] [não abriu: https://www.sefaz.ap.gov.br/] (pesquisador, certificado) |
| AM | Não achamos | nenhum de 2027 | Título "Consultar Vencimento de IPVA 2026", exercício de 2026. Busca em sites oficiais sem 2027; a notícia 32333 da Sefaz-AM é de 02/01/2026. | [lido: https://www.sefaz.am.gov.br/portfolio-servicos/detalhes/3563] [lido: https://www.sefaz.am.gov.br/noticias/32333] |
| PA | Em parte | Decreto 5.854, de 16/12/2026, DOE 36.879 de 17/12/2026 | Art. 1º: veículo rodoviário usado; integral até a data limite da 1ª parcela da antecipação com 15% (sem multa nos últimos 2 anos), 10% (sem multa no ano anterior) ou 5% (demais); IV, até 3 parcelas sem desconto. Parágrafo único: prazos em ato do titular da Sefa (não achado). Efeitos de 01/01 a 31/12/2027. | [lido: http://www.ioepa.com.br/pages/2026/2026.12.17.DOE.pdf] [não abriu: https://www.sefa.pa.gov.br/] (pesquisador) |
| RO | Não achamos | nenhum de 2027 | "Calendário de Pagamentos IPVA 2026". O pesquisador leu o DIOF de 14 a 21/12 sem IPVA. | [lido: https://ipva.sefin.ro.gov.br/] |
| RR | Não achamos | nenhum de 2027 | Só "Calendário IPVA 2025". Sefaz-RR sem IPVA (pesquisador). | [lido: https://www.detran.rr.gov.br/] |
| TO | Não achamos | nenhum de 2027 | Só IPVA 2026 (notificação de devedores). O pesquisador leu o DOE-TO de 07 a 21/12 sem calendário. | [lido: https://www.to.gov.br/sefaz] |

### Nordeste

| UF | Situação | Ato | O que foi lido | Rótulo |
|---|---|---|---|---|
| AL | Não achamos | nenhum de 2027 achado | Detran-AL: só "Calendário de pagamento do IPVA 2026". Sefaz-AL (https://www.sefaz.al.gov.br/ipva), reaberta em 21/12 com a cadeia do certificado montada pelo AIA: "Site em manutenção", sem 2027. |
| BA | Publicou | nenhum ato citado na notícia | Notícia de 21/12/2026: 15% na cota única integral até 12/02 (todos os finais); 8% na quitação até a 1ª cota; 5 cotas, mínimo R$ 120, a partir de março. Imagem oficial: 8% de 08/03 (final 1) a 09/07 (final 0); 5ª cota até 09/11 (final 0). | [lido: https://www.ba.gov.br/comunicacao/noticias/2026-12/386698/tabela-do-ipva-para-2027-mantem-super-desconto-de-15-para-quem-antecipar] [lido: https://www.ba.gov.br/comunicacao/sites/site-comunicacao/files/2026-12/Calend%C3%A1rio%20-%20IPVA%202027.jpeg] [não abriu: https://www.sefaz.ba.gov.br/] (pesquisador) |
| CE | Publicou | notícia da Sefaz de 18/12/2026 | [lido: https://www.ce.gov.br/sefaz/2026/12/18/ipva-2027-tera-reducao-media-de-44-no-ceara-descontos-podem-chegar-a-10/], reaberta por mim com a cadeia do certificado montada pelo AIA: 5% na cota única até 29/01/2027; mais 5% pro Sua Nota Tem Valor (pontos de dez/2025 a nov/2026), até 10%; até 5 parcelas, 12/02, 12/03, 12/04, 12/05 e 14/06, mínimo R$ 100; o desconto do SNTV vale nas parcelas pagas em dia. A notícia dá uma data só. |
| MA | Página não abriu | nenhum lido | Sefaz com erro de certificado, reconferido por mim; ma.gov.br sem notícia; Diário Oficial só com busca em JavaScript (pesquisador). Único passo com fonte `orientacao`. | [não abriu: https://www.sefaz.ma.gov.br/] |
| PB | Publicou | Portaria 00255/2026/SEFAZ, de 02/12/2026, DO-e/SEFAZ de 03/12/2026 | Art. 2º: cota única ou 3 parcelas. Art. 5º: 10% na cota única antecipada até a 1ª parcela do final. 1ª parcela de 29/01 (final 1) a 29/10 (final 0); 3ª do final 0 em 30/12. | [lido: https://www.sefaz.pb.gov.br/legislacao/43-portarias/400-portarias-2026/18215-portaria-n-00255-2026-sefaz] |
| PE | Não achamos | decreto anual de 2027 não achado | Lei 10.849/1992, art. 15-A (redação da Lei 18.305/2023, efeitos desde 01/10/2023): decreto anual fixa o calendário; cota única ou até 10 cotas; cota única até o vencimento reduz 7% no usado. A página do IPVA diz "com desconto de 7%" sem ano, e o link de calendário aponta para 2016. Busca no domínio da Sefaz-PE sem decreto de 2027. | [lido: https://www.sefaz.pe.gov.br/Legislacao/Tributaria/Documents/legislacao/Leis_Tributarias/1992/Lei10849_92.htm] [lido: https://www.sefaz.pe.gov.br/Servicos/IPVA] |
| PI | Publicou | nenhum ato citado na notícia | Notícia de 21/12/2026, 7h44: 10% até 29/01, 6% até 26/02, 3% até 31/03; 3 parcelas sem desconto nessas datas. | [lido: https://www.pi.gov.br/governo-do-piaui-divulga-calendario-de-pagamento-do-ipva-2027-com-descontos-de-ate-10-confira/] [não abriu: https://portal.sefaz.pi.gov.br/] (pesquisador, JavaScript e certificado) |
| RN | Em parte | Portaria-SEI 136/2026-SEFAZ, de 10/11/2026, DOE 16.276 de 13/11/2026, p. 37 | Art. 2º: cota única ou até 7 parcelas, prazos nos Anexos II e III (não achados no texto extraído do PDF); parágrafo único: parcela só com débito total de R$ 100 ou mais. Art. 4º: perde a redução do § 5º do art. 10 do Regulamento quem não paga a parcela única no prazo. Art. 5º: desconto da Nota Potiguar automático, mostrado na guia. Art. 7º: efeitos a partir de 01/01/2027. Na mesma página, portarias da mesma data têm números 1135 e 2257. Página de calendário da Sefaz-RN ainda com 2026 (Portaria SEI 1472, de 22/12/2025). | [lido: https://webdisk.diariooficial.rn.gov.br/Jornal/12026-11-13.pdf] [lido: https://www.sefaz.rn.gov.br/postagem/ipva-calendario/] |
| SE | Publicou | nenhum ato citado na notícia | Notícia de 24/11/2026: 10% no pagamento integral até 31/03/2027; sem desconto, finais 1 e 2 até 30/04, finais 3 e 4 até 31/05, demais até o último dia útil do mês da placa (final 0 em novembro); até 10 vezes no cartão de crédito. | [lido: https://www.se.gov.br/agencia/noticias/Finan%C3%A7as/sefaz_divulga_calendario_do_ipva_para_2027] |

### Centro-Oeste

| UF | Situação | Ato | O que foi lido | Rótulo |
|---|---|---|---|---|
| DF | Publicou | Portaria 832, de 19/11/2026, Secretaria de Economia, DODF 218 de 25/11/2026 | Portaria: até 6 parcelas, mínimo R$ 50 cada, abaixo de R$ 100 só cota única; cota única ou 1ª parcela de 22/02 (finais 1 e 2) a 26/02 (9 e 0); 6ª de 26/07 a 30/07. Sem percentual de desconto. Notícia de 25/11/2026: "desconto de 10% se paga sem atraso"; o link da notícia aponta para a Portaria 828/2026, que é de IPTU e TLP. | [lido: https://dodf.df.gov.br/dodf/materia/visualizar?co_data=644954&p=portaria-n-832-de-19-de-novembro-de-2026] [lido: https://agenciabrasilia.df.gov.br/w/sai-o-calendario-de-pagamentos-do-iptu-e-do-ipva] [lido: https://www.dodf.df.gov.br/dodf/materia/visualizar?co_data=644945&p=portaria-n-828-de-18-de-novembro-de-2026] |
| GO | Publicou | IN 1.652/2026 (desconto), DOE 24.916 de 01/12/2026; IN 231/SRE, de 14/12/2026, DOE 24.926 de 15/12/2026 | IN 231, Anexo I: única com desconto 15/01/2027 (todos); parcelas no dia 15 (17/05 e 16/08); 9ª em 15/09, 10ª em 15/10 só para finais 3 a 0; valor total até 15/09 (1 e 2) ou 15/10 (3 a 0). Notícia de 01/12: 8% em parcela única até o vencimento da 1ª parcela (IN 1.652); Nota Fiscal Goiana de 5% a 10%, cumulativa, percentuais "não devem ser simplesmente somados". | [lido: https://goias.gov.br/economia/wp-content/uploads/sites/45/2026/12/IN_231_2026_Calendario.pdf] [lido: https://goias.gov.br/goias-concede-desconto-de-8-no-ipva-2027-a-vista/] |
| MT | Não achamos | nenhum de 2027 | Página cita só a tabela do IPVA 2026. Busca no domínio da Sefaz-MT sem 2027. | [lido: https://www5.sefaz.mt.gov.br/servicos?c=75032612&e=75032935] |
| MS | Publicou | Decreto 16.815, de 01/12/2026, DOE 12.347 Suplemento de 02/12/2026 | Decreto, art. 2º: I, parcela única com 15%; II, até 5 parcelas; § 1º, parcela única até 28/12/2026; § 2º, parcelas em 29/01, 26/02, 31/03, 30/04 e 31/05/2027, mínimo R$ 30 (moto) e R$ 55 (demais); § 3º, atraso com juros de mora e multa (Lei 1.810/1997). Página da Sefaz: depois de 28/12/2026 só DAEMS de parcela; isentos os veículos com mais de 15 anos. | [lido: https://aacpdappls.net.ms.gov.br/appls/legislacao/serc/legato.nsf/fd8600de8a55c7fc04256b210079ce25/db1a8fb978f3a4e404258ec10069efe0?OpenDocument] [lido: https://www.sefaz.ms.gov.br/ipva/] |

### Sudeste

| UF | Situação | Ato | O que foi lido | Rótulo |
|---|---|---|---|---|
| ES | Publicou | Decreto 6530-R, publicado no DIO-ES de 18/11/2026 (citado na notícia; não lido) | Notícia de 18/11/2026 (atualizada em 23/11): 15% à vista; cota única entre 1º e 8 de abril; até 6 cotas, abril a setembro; fabricados até 2011 isentos, automático. Tabela (pdftotext): 1ª cota de 01/04 (1 e 2) a 08/04 (9 e 0); 6ª cota de 06/09 a 14/09. A tabela não traz percentual. | [lido: https://sefaz.es.gov.br/ipva-2027-pagamento-comeca-em-abril-com-desconto-de-15-a-vista-e-parcelamento-em-ate-seis-vezes] [lido: https://sefaz.es.gov.br/media/IPVA/tabela_ipva_2027-1.pdf] [não abriu: https://ioes.dio.es.gov.br/portal/visualizacoes/html/11647/] (pesquisador, JavaScript) |
| MG | Publicou | Resolução SEF 6.097, de 14/12/2026, Diário Oficial de 15/12/2026 | Art. 3º: 3% de bom pagador para quem está em dia com os débitos do veículo. Art. 4º: 3 parcelas; abaixo de R$ 200 não parcela. Art. 5º: 3% na cota única até a 1ª parcela. 1ª parcela de 15/02 (1 e 2) a 19/02 (9 e 0); 3ª dos finais 9 e 0 em 20/04. Acúmulo dos dois descontos na cota única: página do Bom Pagador (pesquisador). | [lido: https://www.fazenda.mg.gov.br/empresas/legislacao_tributaria/resolucoes/2026/rr6097_2026.html] |
| RJ | Página não abriu | nenhum lido | Site "IPVA 2027": DARJ no início de janeiro; Pix em qualquer instituição ou código de barras (Bradesco, Itaú, Santander, Sicoob). Sem número. Página do calendário bloqueada por IP, reconferida por mim. | [lido: https://ipva2027.fazenda.rj.gov.br/] [não abriu: https://portal.fazenda.rj.gov.br/ipva/calendario-2027] [não abriu: https://portal.fazenda.rj.gov.br/noticias/governo-do-estado-publica-calendario-de-pagamento-do-ipva-2027/] (pesquisador) |
| SP | Publicou | Decreto 70.960, de 06/11/2026, DOE de 09/11/2026 | Usado pago integralmente em janeiro com 3%, final 1 dia 11 a final 0 dia 22; fevereiro sem desconto nos mesmos dias; até 5 parcelas de janeiro a maio para 10 UFESPs ou mais (4 e 3 parcelas para valores menores, segundo o pesquisador); caminhão com calendário próprio. | [lido: https://legislacao.fazenda.sp.gov.br/Paginas/Decreto-70960-de-2026.aspx] |

### Sul

| UF | Situação | Ato | O que foi lido | Rótulo |
|---|---|---|---|---|
| PR | Publicou | Resolução SEFA 1237/2026, de 30/11/2026, DOE 12281 de 02/12/2026 | Anexo I: à vista com 6% de 12/01 (1 e 2) a 18/01 (9 e 0); 5ª parcela de 12/05 a 18/05. Notícia de 07/12/2026: 6% à vista; até 5 cotas sem desconto. | [lido: https://www.sefanet.pr.gov.br/dados/SEFADOCUMENTOS/101202601237.pdf] [lido: https://www.fazenda.pr.gov.br/Noticia/Estado-divulga-calendario-de-vencimentos-do-IPVA-2027-confira-datas] |
| RS | Publicou | nenhum ato normativo achado (notícia e apresentação oficiais) | Apresentação (pdftotext): antecipação desde 16/12; até 30/12/2026, 3% e não aplicação da variação da UPF (estimada em 5,17%); até 29/01/2027, 3%; até 26/02, 2%; até 31/03, 1%; vencimento de todas as placas em 30/04/2027; 6 parcelas sem juros, janeiro a junho, adesão de 01/01 até 29/01/2027; parcelas pagas em dia mantêm 3%, 2% e 1%; Bom Motorista 5%, 10%, 15%; Bom Cidadão 1% (51 a 99 notas), 3% (100 a 149), 5% (150 ou mais); acumuláveis, só para pagamento antecipado ou em dia; máximo pessoa física 26,21% até 30/12, 22,40%, 21,60% e 20,80% depois; aviso de golpe: o Estado não envia links ou boletos de cobrança, domínio oficial rs.gov.br, pagamento sempre ao governo do Estado. A capa diz "DEZEMBRO 2024", erro de modelo do slide. Notícia de 14/12/2026 bate com os mesmos números. | [lido: https://estado.rs.gov.br/upload/arquivos/202612/apresentacao-ipva-2027.pdf] [lido: https://estado.rs.gov.br/pagamento-do-ipva-2027-comeca-na-quarta-feira-16-com-estreia-do-pix-automatico-e-descontos-de-ate-26-21] |
| SC | Publicou | nenhum ato citado | Notícia (cabeçalho de 17/12/2026, quinta-feira; o corpo diz "quinta-feira, 18", erro da página): cota única até o fim do mês do final da placa, final 1 até 31/01; 3 cotas sem juros até o dia 10; cartão em até 12 vezes com juros por empresa credenciada; sem menção a desconto. Tabela: cota única de 31/1 (final 1) a 31/10 (final 0); 1ª cota de 10/1 a 10/10; 3ª do final 0 em 10/12. A imagem não tem o ano. A outra imagem da notícia é de IPVA mais caro e mais barato (fora do guia). | [lido: https://www.sef.sc.gov.br/noticias/fazenda-divulga-calendario-do-ipva-para-2027-em-santa-catarina] [lido: https://www.sef.sc.gov.br/arquivos/1797539481275_ipva_3.jpg] |

## O que mudou na reconferência

1. DF: a portaria do IPVA é a 832/2026 (DODF 218 de 25/11/2026), lida. A 828/2026, que a notícia da Agência Brasília linka, é de IPTU e TLP (reaberta no DODF). A portaria não tem percentual: os 10% ficam atribuídos à Agência Brasília.
2. ES: os 15%, as datas de abril e as 6 cotas batem entre notícia e tabela oficial. O Decreto 6530-R continua não lido (DIO-ES só em JavaScript). A página geral da Sefaz-ES fala em 5% e 4 parcelas, sem ano nem data: é texto genérico antigo, não é o ato de 2027 e não entrou. `[lido: https://sefaz.es.gov.br/informacoes-ipva]`
3. RN: o número impresso é Portaria-SEI 136/2026-SEFAZ, p. 37 do DOE 16.276. Os Anexos II e III com as datas não aparecem no texto extraído do PDF. O percentual da redução da cota única ficou fora: não reli o art. 10, § 5º, do Regulamento, e a busca mostrou alteração do regulamento pelo Decreto 35.702, de 08/07/2026.
4. SC: notícia e tabela batem (final 1 até 31/01, 1ª cota no dia 10). A diferença era só de data da notícia (17 no cabeçalho, 18 no texto). 10/01/2027 e 31/01/2027 caem no domingo; o guia transcreve como a tabela diz.
5. MS: confirmado no decreto e na página da Sefaz: 15% só na parcela única até 28/12/2026; depois disso só parcela, sem cota única sem desconto.
6. RS: confirmado na apresentação: 3% e não aplicação da UPF até 30/12/2026, depois 3%, 2% e 1%. O 26,21% é o teto de pessoa física somando os bônus, não o desconto da cota única.

## Lido pelos pesquisadores, fora do guia

- RJ: Alerj aprovou em 16/12/2026 o PL 8.507/26, isenção de motos de até 180 cc a partir de 2027; não sancionado. `[lido: https://www.alerj.rj.gov.br/Visualizar/Noticia/89499]`
- AM: LC 294/2026, isenção de moto até 165 cc e alíquotas novas, efeitos em 90 dias. Vai só no `naoVerificado`. `[lido: https://sistemas.sefaz.am.gov.br/silt/norma/lei-complementar/50ec4e2c-e145-4455-ac7c-49115ab6845f/lei-complementar-n-294-de-11-de-dezembro-de-2026]`
- AP: veto ao PL 0163/2026 sobre elétricos e híbridos. `[lido: https://diofe.portal.ap.gov.br/portal/edicoes/download/10206/2]`
- AC: projeto que sobe a alíquota de carro de passeio para 3%; é projeto. `[lido: https://agencia.ac.gov.br/mudancas-propostas-para-o-ipva-preservam-isencoes-e-estabelecem-aplicacao-gradual-no-acre/]`
- PE: Lei 19.361/2026, elétricos acima de R$ 150 mil pagam a partir de 01/04/2027. `[lido: https://www.sefaz.pe.gov.br/Legislacao/Tributaria/Documents/Legislacao/Leis_Tributarias/2026/Lei19361_2026.htm]`
- PB: isenções novas de 2027 (Decreto 49.170/2026: aplicativo, transporte complementar, elétrico). `[lido: https://www.sefaz.pb.gov.br/announcements/18280-sefaz-pb-publica-calendario-de-pagamento-do-ipva-2027-e-novas-categorias-terao-direito-a-isencao]`
- RO: isenção de 2027 para motorista de aplicativo. `[lido: https://www.sefin.ro.gov.br/portalsefin/anexos/R26-2--Define-o-prazo-para-envio-da-relacao-de-motoristas-por-aplicativos,-visando--isencao-do-IPVA-2027.pdf]`
- DF: Nota Legal, indicação de créditos de 2 a 20 de janeiro. `[lido: https://economia.df.gov.br/w/nota-legal-como-abater-os-creditos-no-iptu-e-no-ipva]`
- MG: veículo com 20 anos ou mais isento automático e TRLAV de R$ 36,09. `[lido: https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/]`
- SP: zero km com 3% até o 5º dia útil depois da nota fiscal; caminhão até 22/04. `[lido: https://legislacao.fazenda.sp.gov.br/Paginas/Decreto-70960-de-2026.aspx]`

## Só de terceiro, fora do guia

Os relatórios não guardaram a URL de várias dessas páginas; nesses casos vai o nome do site.

- RJ: Resolução Sefaz 930 e Decreto 50.577; 3% na cota única de 19/01 a 03/02/2027; 3 parcelas sem desconto até abril. `[terceiro: https://www.legisweb.com.br/noticia/?id=35222, fora do guia]`
- BA: Portaria 150/2026, DOE de 10/12/2026; início do pagamento em 04/01/2027; perda do parcelamento após a 1ª cota. `[terceiro: ecarts e BNews, URL não guardada, fora do guia]`
- CE: 5% na cota única até 29/01/2027; até 5 parcelas de 12/02 a 14/06/2027, mínimo R$ 100; isenção para aplicativo; redução média de 4,4%. `[terceiro: Diário do Nordeste, LegisWeb e O Povo, 16 e 18/12/2026, URL não guardada, fora do guia]`
- MA: Portaria 463/2026; 10% para usados; cota única em 26/02 ou 27/02/2027 (fontes divergem); cotas em 05/03, 02/04 e 07/05/2027. `[terceiro: despachantedok, garagem360, Carzin, gringo.com.vc, URL não guardada, fora do guia]`
- PI: Decreto 24.898, de 18/12/2026; 10% para veículo novo. `[terceiro: Portal O Dia, TaxesBrasil, Atlas Público, URL não guardada, fora do guia]`
- SE: Portaria Sefaz 386, de 19/11/2026; final 0 até 30/11/2027. `[terceiro: LegisWeb e Atlas Público, URL não guardada, fora do guia]`
- ES: data de assinatura do Decreto 6530-R (17/11/2026); valores venais em outro ato. `[terceiro: https://atlaspublico.com.br/estados/es/noticias/espirito-santo-fixa-vencimentos-do-ipva-2027-de-1-a-8-de-103107, fora do guia]` `[terceiro: https://www.legisweb.com.br/noticia/?id=34881, fora do guia]`
- MS: "cota única sem desconto até 29/01/2027"; a página da Sefaz-MS diz o contrário. `[terceiro: notícias de imprensa, URL não guardada, fora do guia]`
- DF: aprovação da tabela de valores pela Câmara Legislativa em 08/12. `[terceiro: O Hoje, URL não guardada, fora do guia]`
- GO: redução de 50% para carro até 1.000 cc e moto até 125 cc. `[terceiro: LegisWeb, URL não guardada, fora do guia]`
- MT: calendário de 2026 pela Portaria Sefaz 196/2025. `[terceiro: normasbrasil, URL não guardada, fora do guia]`
- AL: IN SEF 84/2025 (IPVA 2026); calendário de 2027 aguardando publicação em 14/12. `[terceiro: normasbrasil e Carzin, URL não guardada, fora do guia]`
- RR: portaria conjunta de 2026 no DOE de 24/12/2025. `[terceiro: LegisWeb, URL não guardada, fora do guia]`
- AM: ADI no TJAM contra a LC 294/2026. `[terceiro: Carzin, URL não guardada, fora do guia]`
- RN: Portaria 1.023/2026 do Detran-RN, calendário de licenciamento. `[terceiro: Portal N10, URL não guardada, fora do guia]`

## Não abriu

- `[não abriu: https://portal.fazenda.rj.gov.br/ipva/]` e subpáginas: bloqueio por IP.
- `[não abriu: https://www.ce.gov.br/sefaz/ipva/]`, `[não abriu: https://www.sefaz.ma.gov.br/]`, `[não abriu: https://www.sefaz.al.gov.br/ipva]`, `[não abriu: https://www.sefaz.ba.gov.br/]`, `[não abriu: https://www.sefaz.ap.gov.br/]`: "unable to verify the first certificate".
- `[não abriu: https://www.sefa.pa.gov.br/]`: conexão resetada (pesquisador).
- `[não abriu: https://portal.sefaz.pi.gov.br/]`, `[não abriu: https://ioes.dio.es.gov.br/portal/visualizacoes/html/11647/]`, `[não abriu: https://iose.se.gov.br/portal/visualizacoes/html/8092]`: conteúdo só em JavaScript.
- `[não abriu: https://scon.stj.jus.br/SCON/sumstj/doc.jsp?sumula=585]`: 403.

## Para a próxima conferência

- MS (28/12/2026) e RS (30/12/2026) têm datas que vencem em dias; depois delas, os passos precisam de ajuste.
- Pelos relatórios, MT, PE, RO e RR publicaram o calendário de 2026 na última semana de dezembro de 2025. Reconferir AM, MT, PE, RO, RR, TO, PA (ato da Sefa) e RN (anexos) a partir de 22/12/2026.
- Reabrir RJ, CE, MA e AL de outra conexão ou no navegador.
- O `conferir.mjs` dá erro em guia sem link de chegada: o guia novo precisa entrar nos `relacionados` de outros guias (mínimo 3 para não gerar aviso).

## Segunda leitura (21/12/2026, noite)

Três segundos leitores (Norte e Centro-Oeste; Nordeste; Sudeste, Sul, FAQ e novidade) acharam 15 erros, reabertos por mim na fonte antes de corrigir. Os que mudaram fato: Ceará publicou em 18/12 (a página não abria por cadeia de certificado incompleta, não por falta de notícia); Alagoas abriu e não tem 2027 (passa a "não achamos"); os 10% do DF estão só na Agência Brasília (fonte trocada; a portaria não traz percentual); os 8% de GO estão na IN 1.652/2026 (lida pelo pdftotext: desconto até o vencimento da primeira parcela, calculado depois dos benefícios dos arts. 402-A e 402-B do RCTE e do art. 35 da IN 1.210/15), e a frase da Nota Fiscal Goiana saiu por não estar na IN; o bom pagador de MG é o art. 3º da Resolução 6.097 (IPVA e TRLAV de 2025 e 2026 em dia e licenciamento em dia nesses anos), sem dizer que se acumula; o aviso de boleto vale pro RS e pro ES (notícia da Sefaz-ES: Sefaz e Detran não enviam boletos); no RS, as parcelas pagas em dia mantêm 3%, 2% e 1% (apresentação do governo, pdftotext). Contagem nova: 16 publicaram, 2 em parte, 7 não achamos (AL, AM, MT, PE, RO, RR, TO), 2 não abriram (MA, RJ).

## Terceira passada (segunda volta do segundo leitor, 21/12/2026)

Sete erros, reabertos por mim: o resumo dizia que ônibus, micro-ônibus, reboque e semirreboque "continuam pagando" (a Constituição só os deixa fora da imunidade; SC e MS isentam alguns); "não achamos nada de 2027" era largo demais (a página de PE tem regras de 2027 sobre carro elétrico, e o AM tem a LC 294/2026), virou "não achamos o calendário nem o desconto"; a frase da Portaria 832 do DF estava num passo com fonte da Agência Brasília (o `onde` passou a ser o DODF, reaberto: Portaria 832, de 19/11/2026, até 6 parcelas); a frase do Detran-AL saiu do texto e o Detran virou o `onde`; o `onde` do RN passou à página do calendário (reaberta: ainda 2026, Portaria SEI 1472/2025); o desconto de MG do art. 3º não é chamado de "bom pagador" nem de "mais 3%" pela resolução; PA e RN viraram "não achamos as datas". GO: a IN 231 (reaberta) traz 17/05 e 16/08 no lugar do dia 15; "ou no dia útil seguinte" era dedução e saiu. Saíram do FAQ as perguntas já respondidas num passo (carro com 20 anos e São Paulo), pela seção 3, item 4, do manual.

## Voltas 4 a 12 do segundo leitor e auditor (21 e 22/12/2026)

1. **Goiás em dois passos:** IN 1.652/2026 (8% na parcela única, sobre o valor já reduzido pelos benefícios dos arts. 402-A e 402-B do RCTE e pelo desconto do art. 35 da IN 1.210/2015) e IN 231/2026 (veículo adquirido ou desembaraçado em exercícios anteriores: cota única e 1ª parcela em 15/01/2027; 9 ou 10 parcelas; maio no dia 17 e agosto no dia 16).
2. **Mato Grosso do Sul em dois passos:** Decreto 16.815 (15% do veículo usado até 28/12/2026; até 5 parcelas) e página da Sefaz-MS (depois de 28/12/2026 só sai guia de parcela; isenção acima de 15 anos de fabricação).
3. **Espírito Santo:** só o que a notícia de 18/11/2026 diz (15%, 1º a 8 de abril, 6 cotas, isenção até 2011, Sefaz e Detran não mandam boleto).
4. **Rio Grande do Sul em dois passos:** prazos e desconto da cota única; Bom Motorista e Bom Cidadão "podem ser acumulados" e o máximo de 26,21% de pessoa física até 30/12/2026 é "considerando os descontos máximos" (slide do governo; a conta é em sequência, não soma).
5. **Regra dos 20 anos:** a Constituição (art. 155, § 6º, III, e) vale pro veículo terrestre de passageiros, caminhonete e misto, fora micro-ônibus, ônibus, reboque e semirreboque; o cuidado e a novidade passaram a dizer isso inteiro.
6. **RN:** a Nota Potiguar é "campanha" na Portaria-SEI 136/2026, não programa; o desconto aparece "na guia de recolhimento".
7. **Auditor:** 7,0, 7,8, 8,2, 8,3 e 8,2 de média; clareza ficou em 7,5 (UPF, que a apresentação do RS não explica, e os artigos de Goiás, que a IN só cita pelo número).

## Conferência de 31/12/2026

Contagem: de 16 pra 24 unidades com as regras de 2027 lidas em fonte oficial (23 estados e o Distrito Federal). Pará em parte, Roraima e Tocantins não achados.

| Estado | Ato ou página lida | O que diz |
|---|---|---|
| Alagoas | IN SEF 95/2026, DOE de 22/12/2026, p. 24 e 25 (https://diario.imprensaoficial.al.gov.br/apinova/api/editions/downloadPdf/52106) | 5% até 29/01; 5% até 26/02 ou parcelado pra quem se cadastrou no Nota Fiscal Cidadã; até 10 parcelas, mínimo de R$ 100, de 26/02 a 30/11 |
| Amazonas | Resolução 0038/2026-GSEFAZ, DOE-Sefaz 00465, de 29/12/2026 (https://online.sefaz.am.gov.br/doe/toPdf.asp?idPublicacao=3274), tabela vista na imagem; notícia de 30/12/2026 (https://www.sefaz.am.gov.br/noticias/33693) | 10%, 5% ou sem desconto conforme a data, até 3 cotas, por final de placa; Bom Condutor de 10% a 20%, com pedido a partir de 08/01; moto até 165 cc e imposto até R$ 420 isentos |
| Maranhão | Portaria 463/2026-GABIN, DOE de 10/12/2026, p. 15 e 16 (https://diariooficial.ma.gov.br/download.php?arq=EX20261210) | 10% na cota única até 26/02; 3 cotas, de março a maio; até R$ 100 não parcela |
| Mato Grosso | Portaria 251/2026-SEFAZ, DOE 29.386, de 29/12/2026, p. 8 e 9 (https://www.iomat.mt.gov.br/portal/edicoes/download/19512), Anexo I visto na imagem; notícia da Sefaz-MT | 5% e 3% por final de placa; até 8 cotas; Nota MT até 10%, com limite de R$ 700 |
| Pernambuco | página da Sefaz, exercício de 2027 (Decreto 55.937/2023) (https://www.sefaz.pe.gov.br/Servicos/IPVA/Paginas/Calend%c3%a1rio-IPVA-2016.aspx) | 7% na cota única, de 05 a 25/02; até 10 cotas, mínimo de R$ 50 |
| Rio Grande do Norte | Portaria-SEI 1399, de 22/12/2026, DOE de 23/12/2026, p. 39 e 68 (https://webdisk.diariooficial.rn.gov.br/Jornal/12026-12-23.pdf) | 5% até 10/03, 12/04, 10/05 ou 10/06; até 7 parcelas |
| Rondônia | página da Sefin (https://ipva.sefin.ro.gov.br/) | 10%, 5% e sem desconto por final de placa, de 29/01 a 29/10; o ato e as parcelas não achamos |
| Pará | notícia da Agência Pará sobre a IN 028/2026 (https://agenciapara.com.br/noticia/81289/sefa-publica-tabela-e-calendario-do-ipva-2027-com-percentuais-de-desconto) | finais 01 a 31 em 05/01 e guia a partir de 02/01; a tabela inteira não abriu (site da Sefa fora do ar pra nós) |
| Mato Grosso do Sul | página da Sefaz-MS (https://www.sefaz.ms.gov.br/ipva/) | o prazo dos 15% acabou em 28/12/2026; restam 5 parcelas, de 29/01 a 31/05, sem desconto |
| Rio Grande do Sul | https://atendimento.receita.rs.gov.br/ipva-economize-no-ipva e https://atendimento.receita.rs.gov.br/ipva-seu-calendario | cota única com 3%, 2% e 1% até 29/01, 26/02 e 31/03; vence em 30/04; 6 parcelas; Bom Cidadão de 1% é de 50 a 99 notas (o guia dizia 51) |
| Roraima e Tocantins | https://www.detran.rr.gov.br/, https://www.sefaz.rr.gov.br/, https://www.to.gov.br/sefaz/noticias e https://ipva.sefaz.to.gov.br/calendario.php | não achamos o calendário de 2027; a página de calendário do Tocantins abre vazia, e o Diário Oficial do estado respondeu 403 |
| Rio de Janeiro | notícia da Fazenda de 15/12/2026 (https://portal.fazenda.rj.gov.br/noticias/governo-do-estado-publica-calendario-de-pagamento-do-ipva-2027/), que cita a Resolução Sefaz 930 e o Decreto 50.577 | 3% à vista ou 3 parcelas iguais; cota única e 1ª parcela de 19/01 (final 0) a 03/02 (final 9); 3ª parcela de 22/03 a 07/04; DARJ só em ipva2027.fazenda.rj.gov.br, a partir dos primeiros dias de janeiro |

**Segundo leitor, volta 1 (31/12):** umas 150 afirmações, 143 conferem. O que mudou: Rio de Janeiro entrou (uma leitura anterior tinha sido recusada pelo site; a notícia abre normalmente); o Bom Motorista do RS pede CNH válida e cadastrada no estado; o Bom Cidadão de 2027 conta notas de 01/11/2025 a 31/10/2026, com cadastro até 31/10/2026; o Pará isenta veículo rodoviário com mais de 15 anos de fabricação, segundo a Agência Pará; o desconto de Mato Grosso é do veículo usado (o novo conta da nota fiscal, art. 4º da portaria).

**Correção:** o guia citava, no Rio Grande do Norte, a Portaria-SEI 136/2026. Ela tinha sido tornada sem efeito pela Portaria-SEI 1152, no DOE de 24/11/2026, p. 27 (https://webdisk.diariooficial.rn.gov.br/Jornal/12026-11-24.pdf). Vale a 1399/2026.

**Pará, relido:** pelo Decreto 5.854/2026, o desconto vale pra quem paga até a data-limite, então 05/01/2027 é o último dia das placas de 01 a 31, e não o primeiro. A Agência Pará diz que o pagamento abre em 02/01/2027, que aeronave e embarcação vencem em 30/06/2027 e que dá pra pagar inteiro, sem desconto, no licenciamento. O Pará também publicou as regras: são 24 estados e o Distrito Federal com ato de 2027, 23 deles com o calendário lido por nós.
