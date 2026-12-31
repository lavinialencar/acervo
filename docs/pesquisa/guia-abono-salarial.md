# Guia "Abono salarial (PIS/Pasep): quem tem direito", pesquisa, consulta em 29/11/2026

Pesquisa nova (guia só do site, tipo 2). Toda norma abaixo foi aberta na fonte oficial em 29/11/2026, salvo onde está escrito o contrário. O guia não calcula valor de abono nem limite de renda, de propósito.

Como li: o Planalto derrubou a conexão direta (curl devolveu "Connection reset by peer"). Li as páginas do Planalto pelo WebFetch, pedindo a citação literal de cada trecho, e conferi palavra por palavra com a cópia local em `~/Developer/leis-brasil/federal/`. As citações bateram.

Fontes abertas:

1. Emenda Constitucional 135/2024, Planalto: `https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc135.htm`
2. Constituição, art. 239, §§ 3º e 3º-A, na redação vigente: a página compilada do Planalto é longa demais pra ferramenta de leitura (ela para no art. 238). Li o art. 239 no texto atualizado da Câmara dos Deputados, baixado inteiro e lido no texto, que já traz até a Emenda Constitucional 141/2026: `https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html`
3. Lei 7.998/1990, arts. 9º e 9º-A, Planalto: `https://www.planalto.gov.br/ccivil_03/leis/l7998.htm`
4. Resolução Codefat/MTE 1.032, de 16/12/2025 (publicada no DOU de 31/12/2025, seção 1, p. 406), arquivo .docx no Portal do FAT, do Ministério do Trabalho, baixado e lido inteiro: `https://portalfat.trabalho.gov.br/wp-content/uploads/2026/01/Resolucao-no-1032-de-16.12.2025-AS.docx`. Ela aparece sem nota de revogação na lista de 2025 do Portal do FAT (`https://portalfat.mte.gov.br/resolucoes-2/resolucoes-por-ano/2025-2/`). Na lista de 2026 (`https://portalfat.mte.gov.br/resolucoes-2/resolucoes-por-ano/2026-2/`, resoluções 1.035 a 1.046) não há resolução que altere a 1.032 nem calendário novo de abono; a única sobre abono é a 1.037/2026 (antecipação pra três municípios de MG).
5. Ministério do Trabalho e Emprego, página "Abono Salarial" (atualizada em 28/05/2026): `https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/abono-salarial`
6. gov.br, "Receber o Abono Salarial" (MTE, atualizada em 23/09/2026): `https://www.gov.br/pt-br/servicos/receber-o-abono-salarial`
7. Ministério do Trabalho e Emprego, "Abono Salarial, Manual de Orientação para o Empregador", 1ª edição, maio de 2026 (PDF baixado e lido no texto): `https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/abono-salarial/manual-de-orientacao-para-o-empregador-atualizado-22-05.pdf`
8. Ministério da Fazenda, perguntas e respostas "Abono salarial" sobre a proposta, de 29/11/2024 (PDF baixado e lido): `https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/medidas-de-fortalecimento-da-regra-fiscal/faqs-para-download/29-11-2024-faq-abono-salarial-1.pdf`

Bloqueios: a página da Resolução 1.032 no `in.gov.br` (link que a página do MTE dá) devolveu "ERROR 404 Not Found" na leitura automatizada; li o .docx do Portal do FAT, que é do próprio Ministério do Trabalho. As páginas de abono salarial da Caixa (`caixa.gov.br/beneficios-trabalhador/abono-salarial/...`) entraram em laço de redirecionamento ("Too many redirects"); não li.

## A EC 135/2024 mudou o limite de renda (resposta à pergunta do brief)

Sim. A EC 135, de 20/12/2024, em vigor na publicação (art. 4º), reescreveu o § 3º do art. 239 e criou o § 3º-A. O texto vigente da Câmara (com emendas até a 141/2026) mostra o § 3º com "(Parágrafo com redação dada pela Emenda Constitucional nº 135, de 2024)" e o § 3º-A com "(Parágrafo acrescido pela Emenda Constitucional nº 135, de 2024)". Não há redação mais nova.

- `[li na fonte]` CF, art. 239, § 3º (EC 135): "Aos empregados que percebam de empregadores que contribuem para o Programa de Integração Social ou para o Programa de Formação do Patrimônio do Servidor Público remuneração mensal de até 2 (duas) vezes o salário mínimo do ano-base para pagamento em 2025, corrigida, a partir de 2026, pela variação anual do Índice Nacional de Preços ao Consumidor (INPC), calculado e divulgado pela Fundação Instituto Brasileiro de Geografia e Estatística (IBGE), ou de outro índice que vier a substituí-lo, acumulada no segundo exercício anterior ao de pagamento do benefício, é assegurado o pagamento de 1 (um) salário mínimo anual, computado nesse valor o rendimento das contas individuais, no caso daqueles que já participavam dos referidos Programas, até a data de promulgação desta Constituição." Tipo: legal.
- `[li na fonte]` CF, art. 239, § 3º-A (EC 135): "O limite para elegibilidade do benefício de que trata o § 3º deste artigo não será inferior ao valor equivalente ao salário mínimo do período trabalhado multiplicado pelo índice de 1,5 (um inteiro e cinco décimos)." Tipo: legal.
- Como muda por ano, só pelo texto: no pagamento de 2025, o limite é 2 salários mínimos do ano-base. A partir de 2026, esse valor deixa de seguir o salário mínimo e passa a ser corrigido pelo INPC acumulado no segundo ano antes do pagamento. Ele nunca fica abaixo de 1,5 salário mínimo do período trabalhado. A Constituição não diz o valor de cada ano; quem divulga é o Ministério do Trabalho.
- `[li na fonte]` Página do MTE: no calendário de 2026, "terão direito os trabalhadores que receberam remuneração média de até R$ 2.766,00 no ano-base 2024". O Manual do Empregador (maio de 2026) diz o mesmo: "receberam, no ano-base 2024, remuneração média mensal de até R$ 2.766,00." Tipo: sem prazo. Valor nacional, com o ano.
- `[li na fonte]` Fazenda, perguntas e respostas de 29/11/2024, sobre a proposta (antes da promulgação): "o critério será reduzido gradualmente, até atingir 1,5 salário mínimo por volta de 2035. A renda inicial para elegibilidade será fixada em R$ 2.640,00 e reajustada anualmente pelo INPC." E: "O critério de elegibilidade será reduzido de forma escalonada, a depender da evolução do salário mínimo". É estimativa do ministério, não data da Constituição. O guia diz isso.
- `[li na fonte]` Lei 7.998/1990, art. 9º, I (redação da Lei 13.134/2015), no Planalto, ainda diz "até 2 (dois) salários mínimos médios de remuneração mensal no período trabalhado". A página não tem referência à EC 135. A Resolução Codefat 1.032/2025 aplica a regra da EC 135 "A partir do ano-base 2024" (art. 3º).

## Quem tem direito

- `[li na fonte]` Lei 7.998/1990, art. 9º, caput: "É assegurado o recebimento de abono salarial anual, no valor máximo de 1 (um) salário-mínimo vigente na data do respectivo pagamento, aos empregados que:" I: "tenham percebido, de empregadores que contribuem para o Programa de Integração Social (PIS) ou para o Programa de Formação do Patrimônio do Servidor Público (Pasep), até 2 (dois) salários mínimos médios de remuneração mensal no período trabalhado e que tenham exercido atividade remunerada pelo menos durante 30 (trinta) dias no ano-base;" II: "estejam cadastrados há pelo menos 5 (cinco) anos no Fundo de Participação PIS-Pasep ou no Cadastro Nacional do Trabalhador." Tipo: legal.
- `[li na fonte]` Resolução 1.032/2025, art. 3º, caput: "A partir do ano-base 2024, com aplicação da regra estabelecida pela Emenda Constitucional nº 135, de 20 de dezembro de 2024, é assegurado o recebimento do Abono Salarial, no valor de 1 (um) salário mínimo anual," a quem percebe "remuneração mensal de até 2 (duas) vezes o salário mínimo vigente no ano-base de 2023" e atende: "tenham trabalhado para empregadores que contribuem para o Programa de Integração Social (PIS) ou para o Programa de Formação do Patrimônio do Servidor Público (Pasep);" "tenham exercido atividade remunerada de no mínimo 30 (trinta) dias, consecutivos ou não; e" "estejam cadastrados há pelo menos 5 (cinco) anos no Fundo de Participação PIS-Pasep." Tipo: regulamento.
- `[li na fonte]` Resolução 1.032, art. 3º, §§ 1º a 3º: a partir do exercício de 2026, pra pagamento do ano-base 2024 e seguintes, o limite é corrigido anualmente pelo INPC (§ 1º), pelo índice "acumulado no segundo exercício anterior ao de pagamento do benefício" (§ 2º), e "não será inferior ao valor equivalente ao 1,5 salário mínimo do período trabalhado" (§ 3º).
- `[li na fonte]` Resolução 1.032, art. 3º, § 5º: não entram na conta da remuneração "o terço de férias constitucional, o décimo terceiro," e outras verbas listadas. § 6º: "será considerada a média aritmética das remunerações dos meses trabalhados no ano-base."
- `[li na fonte]` Resolução 1.032, art. 3º, § 8º: "Considera-se ano-base o ano correspondente ao efetivo trabalho compreendido entre 1º de janeiro e 31 de dezembro, no qual será verificado o direito ao abono salarial."
- `[li na fonte]` Resolução 1.032, art. 3º, § 9º: os cinco anos contam "data a data, a partir do dia, mês e ano da admissão no primeiro emprego com empregador contribuinte" do PIS ou do Pasep.
- `[li na fonte]` Manual do Empregador (MTE, maio de 2026): "existem categorias de empregadores que não contribuem para o Programa PIS/PASEP, como, por exemplo, empregador pessoa física rural; pessoa física urbana; empregador doméstico; empregador avulso." E: se o primeiro vínculo foi com empregador não contribuinte, ele "não será computado para a contagem do prazo mínimo de cinco anos". Tipo: sem prazo.
- `[li na fonte]` Resolução 1.032, art. 5º, caput: o direito é identificado com as informações de vínculos e remunerações declaradas pelos empregadores no eSocial. § 1º: são processadas as informações prestadas "até o último dia do mês de agosto do ano subsequente ao ano-base." Tipo: regulamento.
- `[li na fonte]` Manual do Empregador: "As informações referentes ao ano-base 2025 deverão ser informadas até o dia 31 de agosto de 2026, para ser processado entre 01/10/2026 e 01/01/2027 para ser pago no calendário que inicia em fevereiro de 2027". É daqui que vem "trabalho em 2025, pagamento em 2027".

## Valor (a regra, sem conta)

- `[li na fonte]` Lei 7.998/1990, art. 9º, § 2º: "O valor do abono salarial anual de que trata o caput será calculado na proporção de 1/12 (um doze avos) do valor do salário-mínimo vigente na data do respectivo pagamento, multiplicado pelo número de meses trabalhados no ano correspondente." § 3º: fração igual ou superior a 15 dias conta como mês integral. Tipo: legal.
- `[li na fonte]` Resolução 1.032, art. 9º: "O abono salarial será pago no valor máximo de 1 (um) salário mínimo vigente na data do respectivo pagamento." § 1º: 1/12 multiplicado pelos meses trabalhados no ano-base. § 2º: 15 dias ou mais contam como mês.
- `[li na fonte]` A página do MTE traz uma tabela com o valor por mês trabalhado no calendário de 2026. O guia aponta a tabela e não repete os números.

## Calendário e prazo pra sacar

- `[li na fonte]` Resolução 1.032, art. 15, caput: "Respeitado o inciso II do art. 167 da Constituição Federal e a Lei Orçamentária Anual, o pagamento dos trabalhadores com direito ao abono salarial obedecerá aos seguintes critérios:" nascidos em janeiro "a partir do dia 15 de fevereiro, ou no primeiro dia útil subsequente"; fevereiro, 15 de março; março e abril, 15 de abril; maio e junho, 15 de maio; julho e agosto, 15 de junho; setembro e outubro, 15 de julho; novembro e dezembro, 15 de agosto (sempre "ou no primeiro dia útil subsequente"). Parágrafo único: "O encerramento anual do pagamento de que trata o caput ocorrerá no último dia útil bancário, conforme norma do Banco do Central do Brasil." Tipo: regulamento. As datas não têm ano: valem a cada calendário enquanto a resolução estiver em vigor.
- `[li na fonte]` Página do MTE, calendário de 2026 (ano-base 2024): janeiro a partir de 16 de fevereiro; fevereiro, 16 de março; março e abril, 15 de abril; maio e junho, 15 de maio; julho e agosto, 15 de junho; setembro e outubro, 15 de julho; novembro e dezembro, 17 de agosto. "os valores ficarão disponíveis aos trabalhadores até o fim do calendário em 30/12/2026". A página gov.br "Receber o Abono Salarial" repete o prazo de 30/12/2026.
- `[li na fonte]` Resolução 1.032, art. 6º: as informações de identificação e datas de pagamento "serão publicadas anualmente no dia 5 de fevereiro na Carteira de Trabalho Digital, no portal Gov.br ou nas unidades das Superintendências Regionais do Trabalho e Emprego." Tipo: regulamento.
- Calendário de 2027 (ano-base 2025): não achei página oficial com as datas de 2027. O que li: o Manual do MTE diz que o ano-base 2025 é pago "no calendário que inicia em fevereiro de 2027", e a Resolução 1.032 fixa as datas do art. 15 sem ano. O guia diz isso, sem listar datas de 2027 com dia da semana.

## Quem paga e como recebe

- `[li na fonte]` Resolução 1.032, art. 10: Banco do Brasil e Caixa são as instituições pagadoras. Art. 11: o Banco do Brasil paga quem trabalha pra empregador contribuinte do Pasep (União, estados, DF, municípios, autarquias, empresas públicas, sociedades de economia mista e fundações públicas); parágrafo único: e quem teve, no ano-base, vínculo com empregador do Pasep e com empregador do PIS. Art. 12: a Caixa paga quem trabalha pra empregador contribuinte do PIS (pessoas jurídicas de direito privado e equiparadas, inclusive entidades sem fins lucrativos e condomínios).
- `[li na fonte]` gov.br, "Receber o Abono Salarial": na Caixa (PIS), crédito em conta Caixa, crédito pelo Caixa Tem em conta poupança social digital, caixas eletrônicos, lotéricas e Caixa Aqui com "Cartão Social e senha", ou agência; no Banco do Brasil (Pasep), "Crédito via TED - para correntistas de outros bancos", "Transferências via PIX" e saque no caixa. Serviço gratuito.

## Onde consultar e atendimento

- `[li na fonte]` Página do MTE: consulta "a partir do dia 05 de fevereiro de 2026 na carteira de trabalho digital ou portal Gov.br"; "Central de Atendimento Alô Trabalho telefone 158", gratuita, das 7h às 22h, de segunda a sábado, exceto feriados nacionais; também nas unidades das Superintendências Regionais do Trabalho.

## Recurso, atraso da empresa, prescrição

- `[li na fonte]` Resolução 1.032, art. 21: recurso quando o abono não é liberado por falta dos critérios, quando sai valor menor que o devido e quando não é liberado por suspensão. Art. 22: o recurso pode ser interposto a partir da publicação do resultado "em até 120 (cento e vinte dias) após o encerramento do calendário." Art. 23: prazos em dias corridos, excluído o dia do começo e incluído o do vencimento; parágrafo único: vencimento em fim de semana ou feriado nacional passa pro primeiro dia útil seguinte. Art. 24: recurso na Carteira de Trabalho Digital, no gov.br ou nos canais das Superintendências. Tipo: regulamento.
- `[li na fonte]` Resolução 1.032, art. 25, parágrafo único: "Caso haja necessidade de alteração nas bases de dados, estas deverão ser providenciadas diretamente pelos interessados." Art. 27, parágrafo único: não se analisa o mérito do recurso que dependa de cláusulas do contrato de trabalho ou de "situações de fato não registradas nas bases de dados consultadas". Art. 26: instância única.
- `[li na fonte]` Resolução 1.032, art. 30: com exigência, "o interessado terá o prazo de 30 (trinta) dias para cumprir a exigência e, caso não o faça dentro desse prazo, o recurso será automaticamente indeferido." Art. 32: recurso deferido até o dia 25 do mês tem o abono liberado no dia 15 do mês seguinte (ou primeiro dia útil depois).
- `[li na fonte]` Resolução 1.032, art. 5º, § 2º: informações prestadas pela empresa depois de agosto, "até 20 de junho do ano seguinte, serão processadas para pagamento em 15 de outubro ou no primeiro dia útil subsequente." § 3º: depois de 20 de junho do ano seguinte, vão pro próximo calendário, "não sendo cabível recurso administrativo." § 4º: retificações dos cinco anos-base anteriores começam a ser pagas a partir de 15 de março.
- `[li na fonte]` Resolução 1.032, art. 20: suspendem o pagamento, entre outros, CPF "divergente, suspenso, cancelado, nulo ou inexistente na base da Receita Federal", óbito, CNPJ do empregador encerrado ou inexistente, inconsistência, falsidade ou fraude. § 2º: na suspeita de fraude, o trabalhador é notificado pra se defender em 30 dias corridos.
- `[li na fonte]` Resolução 1.032, art. 33: valor recebido em desacordo com os arts. 2º e 3º é devolvido ao FAT, por compensação automática com o próximo abono ou por GRU, corrigido pelo INPC.
- `[li na fonte]` Resolução 1.032, art. 34: "O prazo prescricional do Abono Salarial é de cinco anos, contados da data da primeira disponibilização para pagamento, nos termos do Decreto nº 20.910, de 6 de janeiro de 1932." Art. 36: respeitado esse prazo, os valores não recebidos em vida "ficam assegurados aos dependentes ou sucessores, nos termos da Lei nº 6.858, de 24 de novembro de 1980". Tipo: regulamento.
- Não achei, nas páginas oficiais lidas, o passo a passo pra pedir um abono de ano anterior que não foi sacado.

## Diferenças com o que outros textos dizem

1. A Lei 7.998, art. 9º, I, ainda fala em "2 (dois) salários mínimos médios". A Constituição (EC 135) e a Resolução 1.032 (art. 3º) trazem a regra nova desde o ano-base 2024. O guia segue a Constituição e diz que a lei não foi reescrita.
2. A Resolução 1.032, art. 2º, ainda lista "até 2 (dois) salários mínimos médios" e o art. 3º traz a regra da EC 135 "A partir do ano-base 2024". O guia usa o art. 3º.
3. A página do MTE diz "remuneração média de até R$ 2.766,00 no ano-base 2024"; não conferi a conta (o guia não calcula).

## Não verificado

- Limite de renda do calendário de 2027 (ano-base 2025): não achei valor oficial até 29/11/2026. Sites de notícia trazem um número, que é `[terceiro]` e não entra.
- Página oficial com as datas do calendário de 2027: a resolução diz que o resultado sai em 5 de fevereiro; não achei página com as datas de 2027.
- Passo a passo pra pedir abono de ano anterior não sacado.
- Páginas da Caixa sobre o abono: bloquearam (laço de redirecionamento).
- Página do DOU da Resolução 1.032: devolveu 404 na leitura automatizada.
- Lei 7.998, art. 9º-A, § 1º: a página do Planalto marca revogação pela MP 905/2019, que perdeu a vigência; não usei esse parágrafo (o guia usa a Resolução 1.032, arts. 11 e 12).
- Valor do abono de cada pessoa e do salário mínimo de 2027: regra lida, o guia não calcula.

## Conferência de 11/12/2026

- O Portal do FAT está com o certificado vencido. Os 13 links da Resolução Codefat/MTE 1.032/2025 foram trocados pelo Manual do Empregador do MTE no gov.br, que traz a resolução inteira no anexo (o PDF cita a 1.032 dezoito vezes).

## Atualização de 14/12/2026

- Ministério do Trabalho e Emprego, notícia de 09/12/2026 (atualizada em 12/12/2026), https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/dezembro/abono-salarial-2027-comeca-a-ser-pago-em-15-de-fevereiro-a-25-4-milhoes-de-trabalhadores: calendário do abono de 2027 (ano-base 2025), limite de remuneração média de R$ 2.874,00, consulta a partir de 5 de fevereiro, saque até 30/12/2027. Datas: janeiro 15/02/2027; fevereiro 15/03; março e abril 15/04; maio e junho 17/05; julho e agosto 15/06; setembro e outubro 15/07; novembro e dezembro 16/08/2027 (dia 15 que cai em fim de semana passa pro dia útil seguinte, como manda o art. 15 da Res. Codefat/MTE 1.032/2025).
- Saíram do naoVerificado os dois itens do limite e da página oficial do calendário de 2027. Título e descrição da página não mudaram (teste de SEO até 08/01/2027).

## Conferência de 31/12/2026

- O calendário de 2026 fechou em 30/12/2026: passo, FAQs e linha do tempo passaram pro passado.
- **Quem tem direito:** Resolução Codefat 1.032/2025, art. 3º: 30 dias de trabalho no ano-base, pra empregador que contribui pro PIS ou pro Pasep. O guia falava em "carteira", e o servidor não tem carteira. A descrição da página trocou só essa palavra.
- **Abono de ano anterior não sacado:** Secretaria de Comunicação do governo federal, notícia de 23/12/2026 (https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2026/12/mais-de-r-263-milhoes-do-abono-salarial-2026-ainda-estao-disponiveis-para-saque): 5 anos contados da primeira disponibilização, e a regularização se busca na Superintendência Regional do Trabalho ou no 158. O passo a passo não achamos.
