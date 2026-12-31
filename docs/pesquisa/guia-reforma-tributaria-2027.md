# Pesquisa: reforma tributária em 2027, o que muda pra quem compra e trabalha

Consulta de 21/12/2026 (fuso de Belém). Guia: `site/src/guias/reforma-tributaria-2027-o-que-muda.ts`.

## Pauta

Pedido dela em 21/12/2026: "Tem também a nova mudança, né, de tributação". Autocompletar de "reforma tributária 2027" (21/12/2026): 150 sugestões. As de cima: "adiada", "vai ser adiada", "o que muda", "adiamento", "stf", "prorrogada", "pix", "cesta básica", "mei", "cbs", "nota fiscal", "pessoa física". O guia responde primeiro a data (adiada ou não), depois o que muda na compra, o que paga zero, o cashback, Pix e salário. O lado do MEI e do Simples fica com o guia da outra rodada (`mei-e-simples-nacional-2027-o-que-muda`).

Rótulos: [lido] = abrimos a norma ou a página oficial e o trecho bate; [cartilha] = lido na cartilha oficial da Receita, que cita o artigo, sem abrir o artigo; [não abriu] = a página oficial não abriu.

## Normas e páginas

| Fonte | Onde | Como lemos |
|---|---|---|
| Constituição, arts. 153, VIII; 156-A, § 1º, XIII; 195, §§ 16 e 17; ADCT, arts. 125, 127, 128 e 129 | `~/Developer/leis-brasil/constituicao.md` (compilado do Planalto de 20/10/2026) | [lido] cópia local. A página do Planalto chega pela ferramenta só até o art. 166 do corpo; o ADCT não chega |
| EC 143/2026 (11/12/2026, DOU de 13/12, edição extra): redação nova do art. 126 e art. 126-A do ADCT | https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc143.htm | [lido] trecho literal pela ferramenta (página com acentos quebrados) |
| LC 214/2025 compilada (arts. 1º, 4º, 6º, 113, 116, 118, 123, 125, 128, 133, 146, 147) | https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214compilado.htm | [lido] trecho literal pela ferramenta; a página convertida termina no art. 255 |
| Lei 15.588/2026, arts. 22 e 40 | https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15588.htm | [lido] |
| Agência Senado, 09/12/2026 (PRS 76/2026; a cartilha da Receita chama de Resolução do Senado 61/2026) | https://www12.senado.leg.br/noticias/materias/2026/12/09/senado-fixa-em-10-5-a-aliquota-de-referencia-da-cbs-novo-tributo-para-2027 | [lido] |
| Receita, cartilha "CBS: o que muda no seu dia a dia a partir de janeiro" (atualizada em 16/12/2026) | https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/arquivo/cartilha-cbs-perguntas-e-respostas/ | [lido] PDF inteiro |
| Nota conjunta Fazenda, AGU e Comitê Gestor do IBS, 19/12/2026 | https://www.gov.br/fazenda/pt-br/canais_atendimento/imprensa/notas-conjuntas/fazenda-agu-e-o-comite-gestor-do-ibs-acolhem-pedidos-de-setores-economicos-para-propor-ao-STF-prorrogacao-inicio-da-reforma-tributaria | [lido] (proposta, antes da homologação) |
| AGU, notícia de 21/12/2026, 15h33: Toffoli homologa o acordo | https://www.gov.br/agu/pt-br/comunicacao/noticias/ministro-toffoli-homologa-acordo-e-adia-inicio-da-reforma-tributaria-1 | [lido] |
| STF, notícias sobre as ADIs 8.053 e 8.071 | noticias.stf.jus.br | [não abriu] 403, pela ferramenta e por conexão direta |
| MP 1.399/2026 (alíquotas do Imposto Seletivo) | API de dados abertos do Senado | [lido] situação: "matéria com a relatoria" desde 02/12/2026, atualizada em 15/12 |

## Fatos, com rótulo

### Quando começa

1. ADCT, art. 126, caput: "A partir de 2027:" [lido, cópia local; a EC 143 não mexe no caput].
2. Art. 126, I, na redação da EC 143: "será cobrada a contribuição prevista no inciso V do caput do art. 195" (CBS) [lido].
3. Art. 126, II: extintas as contribuições do art. 195, I, "b", e IV, e o PIS do art. 239, "desde que instituída a contribuição referida no inciso I" [lido]. A LC 214, art. 1º, institui o IBS e a CBS [lido].
4. Art. 126, III: IPI "terá suas alíquotas reduzidas a 0 (zero), exceto em relação aos produtos", alínea "a": "que tenham industrialização incentivada na Zona Franca de Manaus" [lido]. A alínea "b" (produtos do Imposto Seletivo) não veio no trecho; a cartilha confirma [cartilha].
5. Art. 126-A (EC 143): "A partir da produção de efeito das alíquotas a que se refere o inciso VI do § 6º do art. 153": cobra-se o Imposto Seletivo e "cessará a incidência" do IPI sobre os produtos da alínea "b" do art. 126, III [lido].
6. Lei 15.588/2026, art. 40, III: o capítulo do Imposto Seletivo produz efeitos a partir de 2 de fevereiro de 2027 [lido].
7. AGU, 21/12/2026: Toffoli "homologou, nesta segunda-feira (21/12), acordo apresentado pela Advocacia-Geral da União", nas ADIs 8.053 e 8.071; "1º de março de 2027 como data excepcional e improrrogável para o início da cobrança" da CBS, das novas alíquotas do IBS e do Imposto Seletivo; até lá, "será mantido o regime tributário vigente em 31 de dezembro de 2026"; a decisão "será submetida a referendo do Plenário do STF" [lido]. Partes do acordo: União, Comitê Gestor do IBS e confederações dos setores econômicos [lido].
8. Nota conjunta de 19/12/2026: PIS, Cofins, IPI e IOF-Seguros seguiriam até 28/02/2027 "caso o Acordo seja acolhido pelo Supremo"; até lá, valia 1º de janeiro [lido]. Não entrou no guia: é proposta, e a AGU de 21/12 fala só do "regime vigente".
9. Pela imprensa e pelo buscador: Toffoli negou as liminares em 16/12 e o Plenário manteve janeiro em 18/12; a sessão virtual pra referendar a homologação iria de 21/12, 18h, a 22/12, 18h. [não abriu] Fora do guia.

### O que muda na compra

10. Agência Senado, 09/12: CBS de referência de 2027 em 10,5% (PRS 76/2026), "reduzida em 0,1 ponto percentual para compensar" o IBS, alíquota padrão de 10,4%; média estimada de 7,1% numa cesta padrão das famílias; 0,8 ponto abaixo dos 11,3% do TCU [lido]. A média de 7,1% e o número do TCU não entraram.
11. ADCT, art. 127: em 2027 e 2028, IBS de 0,05% estadual e 0,05% municipal [lido, cópia local].
12. CF, art. 156-A, § 1º, XIII: o IBS "terá seu valor informado, de forma específica, no respectivo documento fiscal", sempre que possível; art. 195, § 16, aplica à CBS [lido, cópia local].
13. Imposto Seletivo: CF, art. 153, VIII [lido]. Grupos (veículos; embarcações e aeronaves; fumo; bebidas alcoólicas; bebidas açucaradas; bens minerais, zero em 2027; loterias, apostas e fantasy sport) e incidência única: LC 214, arts. 409 a 411 [cartilha]. Bens minerais a zero em 2027: Lei 15.588, art. 22 [lido].
14. "O preço continua definido por quem vende" e "o efeito em cada produto depende de quanto PIS, Cofins e IPI ele carregava" [cartilha].

### Zero ou desconto

15. LC 214, art. 125: Cesta Básica Nacional com alíquota zero, Anexo I [lido]. Exemplos (arroz, feijão, leite, café, carnes, peixes, queijos, pão francês, farinhas de mandioca e de trigo, massas, açúcar, manteiga, sal, fórmulas infantis) [cartilha]. O Anexo I não foi lido item por item.
16. LC 214, art. 128: "ficam reduzidas em 60%" as alíquotas sobre serviços de educação (I), serviços de saúde (II) e medicamentos (V) [lido]. Art. 133: medicamentos registrados na Anvisa com 60% a menos [lido]. CBS de 4,16% (40% de 10,4%) [cartilha], fora do guia: o guia diz só que pagam 40% da alíquota cheia.
17. LC 214, art. 146 (redação da LC 227/2026): "São reduzidas a zero" as alíquotas de medicamentos registrados na Anvisa listados [lido]. Grupos (doenças raras e negligenciadas, câncer, diabetes, HIV/aids e outras ISTs, doenças cardiovasculares, Farmácia Popular, soros e vacinas) [cartilha]. Art. 147: absorventes e coletores menstruais a zero [lido].

### Devolução (cashback)

18. LC 214, art. 113: responsável pela família no CadÚnico, renda familiar mensal per capita de até meio salário mínimo, residente no Brasil, CPF regular; inclusão automática; pode pedir exclusão a qualquer tempo [lido].
19. LC 214, art. 118: 100% da CBS e 20% do IBS no botijão de até 13 kg e nas contas de energia, água, esgoto, gás canalizado e telecomunicações; 20% nos demais casos; ente pode fixar percentual maior por lei [lido]. O guia fala só da CBS, porque a do IBS começa em 2029.
20. LC 214, art. 123: devolução sobre o consumo a partir de janeiro de 2027 (CBS) e de janeiro de 2029 (IBS) [lido].
21. LC 214, art. 116, §§ 3º e 4º: 15 dias pro repasse ao agente financeiro e 10 dias pro crédito à família [lido].
22. Desconto na fatura até R$ 37 por conta, desde as faturas de janeiro, por regra provisória (comunicado da Receita de 14/12); depósito em regra a cada três meses; nota com CPF; itens do Imposto Seletivo fora; golpe do "cadastre-se" [cartilha]. "Desde as faturas de janeiro" não entrou no guia: a cartilha é anterior ao acordo.

### Salário e Pix

23. LC 214, art. 6º, I, "a": IBS e CBS não incidem sobre fornecimento de serviços por pessoas físicas em decorrência de "relação de emprego com o contribuinte" [lido].
24. LC 214, art. 4º: incidem "sobre operações onerosas com bens ou com serviços"; § 2º define operação onerosa como fornecimento com contraprestação [lido]. O artigo não fala de Pix; a cartilha diz que é falso que a CBS cobre imposto sobre Pix ou salário [cartilha].

### Linha do tempo

25. ADCT, art. 125 (2026: IBS 0,1% e CBS 0,9%), art. 127 (2027 e 2028), art. 128 (2029 a 2032: ICMS e ISS a 9/10, 8/10, 7/10 e 6/10), art. 129 (2033: extintos) [lido, cópia local]. "Em teste" pra 2026: LC 214, arts. 343, 346 e 348 [cartilha].

## Não verificado

1. Decisão do Plenário do STF sobre a homologação (até 21/12/2026, não tinha saído; STF não abriu). Segundo a AGU, a homologação "tem eficácia imediata" e vale até o referendo; o guia diz que a data de 1º de março vale desde já e que o Plenário ainda pode derrubar.
2. Se a devolução da CBS e o desconto na fatura continuam contando desde janeiro com o acordo.
3. LC 214 depois do art. 255 (arts. 343 a 349, 409 a 411, 454, 544): só pela cartilha.
4. Anexo I e listas do art. 146, item por item.
5. Alíquotas do Imposto Seletivo em 2027 (MP 1.399/2026 tramitando).
6. MEI, Simples e nanoempreendedor (outro guia).
7. Prazos de pagamento da CBS pelas empresas (Ato Conjunto RFB/CGIBS 15/2026, não lido).

## Segunda leitura (21/12/2026, noite)

O segundo leitor achou 6 erros, todos reabertos na fonte antes de corrigir: (1) o acordo do STF estava escrito como condicional, mas a AGU diz que a decisão "tem eficácia imediata" e ainda vai a referendo; (2) o naoVerificado citava a MP 1.399, e as alíquotas do Imposto Seletivo estão nos anexos da Lei 15.588/2026; (3) "aparece na nota" sem o "sempre que possível" da Constituição; (4) a novidade dizia "família do Cadastro Único" sem "de baixa renda"; (5) o passo da EC 143 citava a LC 214; (6) fatos da cartilha (lista da cesta, 4,16%, "a Receita cita") em passo com fonte de lei. Cesta passou a ter a cartilha como fonte; o 4,16% saiu; as categorias de remédios do art. 146 ficaram como fato da lei.

## Segunda e terceira voltas do segundo leitor (21/12/2026, noite)

Volta 2, 7 erros, reabertos por mim: o ano de 2027 do art. 126 vem do caput da EC 132, não da EC 143 (a página da EC 143 mostra o caput em reticências), e a fonte do passo passou a nomear as duas; frases da AGU dentro de passos de lei (Lei 15.588 e tabela do ADCT) saíram; "referendar ou derrubar" virou "vai a referendo", que é o que a AGU diz (ela fala em data "improrrogável"); o Pix passou a ter a cartilha como fonte ("Ela incide sobre a venda de bens e serviços, não sobre transferências de dinheiro"); o R$ 37 da fatura saiu do texto e foi pro naoVerificado (regra provisória, norma não lida); a redução de 60% passou a dizer "listados na lei (Anexos II e III)" (arts. 129 e 130, reabertos pelo WebFetch). Volta 3, 2 erros: o art. 133 ressalva os remédios de alíquota zero do art. 146 e inclui os de farmácia de manipulação; FAQ que repetia passo saiu ("foi adiada?", "cesta básica", "Pix", "quem recebe", "salário", "alíquota"), pela seção 3, item 4, do manual. O passo do acordo foi pro fim da seção "quando", depois do da Lei 15.588, e ganhou "Adiada" no título, que é a busca de cima do autocompletar.

## Voltas 4 a 12 do segundo leitor e auditor (21 e 22/12/2026)

1. **Um passo por fonte:** o passo 1 ficou só com a EC 132 (ADCT, art. 126, caput, I, a, II e III, a, lido em citação literal) e um passo novo ficou com a EC 143 (art. 126, III, b, e art. 126-A: o IPI dos bens do Imposto Seletivo não vai a zero até as alíquotas dele valerem).
2. **Remédios:** LC 214, art. 133, caput e § 2º (compromisso com a União e o Comitê Gestor ou a sistemática da CMED); art. 146, VII ("Programa Farmácia Popular do Brasil ou equivalente").
3. **10,5% e 10,4%:** a Agência Senado diz que o texto "segue para promulgação" e que a alíquota padrão de 10,4% é a de 2027 (o redutor de 0,1 ponto vale em 2027 e 2028). A promulgação foi pro `naoVerificado`; a cartilha de 16/12 já cita a Resolução do Senado 61/2026.
4. **Preço:** passo novo com a cartilha ("o preço continua definido por quem vende"; o efeito depende de quanto PIS, Cofins e IPI o produto carregava). O FAQ dos 10,5% deixou de pôr na boca da Receita uma previsão de preço.
5. **Tabela da transição:** 2026 com o ADCT, art. 125, § 1º (CBS e IBS descontados do PIS e da Cofins devidos); o passo aponta pro passo do acordo no STF pras datas de 2027.
6. **Link interno:** `[trecho](/guias/slug)` só vira link em pergunta e cuidado; os links que estavam em passo foram pra cuidados. Depois do merge com o PR do MEI, a reforma e o guia do MEI e do Simples se linkam.
7. **Auditor:** 6,5, 7,4, 7,9, 8,2 e 8,4 de média; clareza ficou em 7,5 (Comitê Gestor do IBS, ADI, CMED e "fantasy sport" sem explicar).

## Conferência de 31/12/2026

- **Alíquota de 2027:** Resolução do Senado 61/2026, assinada em 10/12/2026, art. 1º, 10,5% de referência (https://legis.senado.gov.br/sdleg-getter/documento/download/7f4d3873-8d5d-4886-9fa6-c94f650ae982?disposition=inline). Ato Conjunto RFB/CGIBS 29, de 29/12/2026 (https://cgibs.gov.br/upload/arquivos/202612/29230730-ato-conjunto-rfb-cgibs-29-29-12-dou.pdf): sem lei específica, a que se aplica é a de referência menos 0,1 ponto (art. 3º, § 1º); IBS de 0,05% estadual e 0,05% municipal (art. 4º). O ato fala do ano inteiro de 2027 e não cita o acordo do STF.
- **STF:** nova busca em 31/12/2026, sem data pro julgamento presencial do referendo do acordo.
- **Comunicado Conjunto da Receita e do Comitê Gestor do IBS, de 24/12/2026** (https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-conjunto-receita-federal-do-brasil-2013-rfb-e-comite-gestor-do-ibs-2013-cgibs): o começo da cobrança da CBS, do IBS e do Imposto Seletivo em 01/03/2027 é "definitivo e improrrogável"; até 28/02/2027 seguem PIS, Cofins, IPI e IOF-Seguros; o destaque de CBS e IBS na nota "continuará como teste até 28/02/2027, sem incidência ou recolhimento"; escreve por extenso a alíquota de 10,4% da CBS e de 0,1% do IBS.
- **Cashback:** o mesmo comunicado, item F: o direito vale "em relação às compras e serviços realizados a partir de março de 2027". Resolve o que estava no naoVerificado.
- **Combustíveis:** o Ato Conjunto 29/2026, art. 3º, § 3º, tira da redução de 0,1 ponto os combustíveis do regime específico.
- **Destaque na nota:** pelo mesmo comunicado, itens 3 a 3.2, segue o cronograma do Ato Conjunto RFB/CGIBS 4/2026; parte das notas só entra em 01/03/2027. O guia dizia que o destaque valia pra toda nota.
- **Cronograma da Receita** (https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma): em 15/02/2027 começa a entrega de uma declaração, e não de nota; as notas que faltam e as empresas do Simples fora do regime regular entram em 01/03/2027.
