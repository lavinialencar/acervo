# Guia "Juizado de pequenas causas", pesquisa, consulta em 29/11/2026

Pesquisa nova (guia só do site, tipo 2). Toda norma abaixo foi aberta na fonte oficial em 29/11/2026, salvo onde está escrito o contrário. Nenhum valor em reais é calculado ou convertido aqui: a lei fala em salários mínimos.

Como li:

1. Lei 9.099/1995 (Juizados Especiais): baixei inteiro, por `curl`, o texto atualizado da Câmara dos Deputados e li no próprio texto (arts. 1º a 59, 93 a 97). Li também a ficha da norma na Câmara (lista de alterações: a última no capítulo cível é a Lei 13.994/2020, arts. 22 e 23). No Planalto, o `curl` direto teve a conexão derrubada; li pelo WebFetch pedindo citação literal em fragmentos curtos (arts. 3º, I; 8º, caput e § 1º, I; 9º, caput; 16; 41, § 2º; 42, caput; 54, caput; 55, início) e um resumo dos demais (o WebFetch recusou citação longa). Os fragmentos bateram palavra por palavra com a Câmara e com a cópia local `~/Developer/leis-brasil/federal/leis-ordinarias/1995/lei-9099-1995-09-26.md`.
2. CPC de 2015, art. 1.063, na redação da Lei 14.976/2024: texto atualizado da Câmara (`curl`) e Lei 14.976/2024 no Planalto pelo WebFetch, com citação literal em fragmentos.
3. CPC de 1973 (Lei 5.869/1973), art. 275, II: texto atualizado da Câmara (`curl`). A página do Planalto veio truncada antes do art. 275 no WebFetch.
4. Lei 10.259/2001 (Juizados Especiais Federais) e Lei 12.153/2009 (Juizados da Fazenda Pública): Planalto pelo WebFetch, citação literal em fragmentos, conferida com a cópia local.
5. CNJ, "CNJ Serviço: para que servem os juizados especiais" (publicada em 16/12/2016, modificada em 19/07/2020): o WebFetch recebeu 403; o `curl` simples, sem mudar nada, abriu a página, e li o texto do artigo. Registro aqui porque o 403 foi só da ferramenta.
6. TJSP, página dos Juizados Especiais: li pelo WebFetch; ela não explica como abrir o pedido (só traz o link "Modelos de atermação JEC" e horários). Não usei no guia.

Fontes abertas:

1. Lei 9.099/1995, Planalto: `https://www.planalto.gov.br/ccivil_03/leis/l9099.htm`
2. Lei 9.099/1995, texto atualizado da Câmara: `https://www2.camara.leg.br/legin/fed/lei/1995/lei-9099-26-setembro-1995-348608-normaatualizada-pl.html`
3. Lei 9.099/1995, ficha da norma na Câmara: `https://www2.camara.leg.br/legin/fed/lei/1995/lei-9099-26-setembro-1995-348608-norma-pl.html`
4. Lei 14.976/2024, Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14976.htm`
5. CPC de 2015, texto atualizado da Câmara: `https://www2.camara.leg.br/legin/fed/lei/2015/lei-13105-16-marco-2015-780273-normaatualizada-pl.html`
6. CPC de 1973, texto atualizado da Câmara: `https://www2.camara.leg.br/legin/fed/lei/1970-1979/lei-5869-11-janeiro-1973-357991-normaatualizada-pl.html`
7. Lei 10.259/2001, Planalto: `https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10259.htm`
8. Lei 12.153/2009, Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12153.htm`
9. CNJ, "CNJ Serviço: para que servem os juizados especiais": `https://www.cnj.jus.br/cnj-servico-para-que-servem-os-juizados-especiais/`
10. TJSP, Juizados Especiais: `https://www.tjsp.jus.br/JuizadosEspeciais`

## O que é e o nome "pequenas causas"

- `[li na fonte]` Lei 9.099, art. 1º: "Os Juizados Especiais Cíveis e Criminais, órgãos da Justiça Ordinária, serão criados pela União, no Distrito Federal e nos Territórios, e pelos Estados, para conciliação, processo, julgamento e execução, nas causas de sua competência." Tipo: sem prazo.
- `[li na fonte]` Art. 2º: "O processo orientar-se-á pelos critérios da oralidade, simplicidade, informalidade, economia processual e celeridade, buscando, sempre que possível, a conciliação ou a transação." Tipo: sem prazo.
- `[li na fonte]` Art. 97: "Ficam revogadas a Lei nº 4.611, de 2 de abril de 1965 e a Lei nº 7.244, de 7 de novembro de 1984." A ficha da Câmara indexa a Lei 7.244/1984 como "LEI DO JUIZADO DE PEQUENAS CAUSAS (1984) - revogação".
- `[li na fonte]` CNJ (2016): "Conhecido popularmente como juizado de pequenas causas, o Juizado Especial Cível julga ações cujo valor da causa seja de até 40 salários mínimos. Caso o valor seja de até 20 salários mínimos nem é preciso contratar um advogado." A mesma página cita como causas comuns cobranças, "pequenos acidentes de trânsito", "mercadorias com defeito", problemas com serviço contratado e "inscrição indevida do nome do consumidor em cadastro negativo".
- `[li na fonte]` Art. 93: "Lei Estadual disporá sobre o Sistema de Juizados Especiais Cíveis e Criminais, sua organização, composição e competência." É o que sustenta, no guia, que endereço, horário e forma de entrega do pedido são de cada tribunal.

## O que julga e o limite de valor (art. 3º)

- `[li na fonte]` Art. 3º, caput: competência "das causas cíveis de menor complexidade, assim consideradas:" I: "as causas cujo valor não exceda a quarenta vezes o salário mínimo;" II: "as enumeradas no art. 275, inciso II, do Código de Processo Civil;" III: "a ação de despejo para uso próprio;" IV: "as ações possessórias sobre bens imóveis de valor não excedente ao fixado no inciso I deste artigo." Sem nota de alteração. Tipo: sem prazo.
- `[li na fonte]` CPC de 1973, art. 275, II (Câmara): procedimento sumário "nas causas, qualquer que seja o valor:" a) "de arrendamento rural e de parceria agrícola;" b) "de cobrança ao condômino de quaisquer quantias devidas ao condomínio;" c) "de ressarcimento por danos em prédio urbano ou rústico;" d) "de ressarcimento por danos causados em acidente de veículo de via terrestre;" e) "de cobrança de seguro, relativamente aos danos causados em acidente de veículo, ressalvados os casos de processo de execução;" f) "de cobrança de honorários dos profissionais liberais, ressalvado o disposto em legislação especial;" g) "que versem sobre revogação de doação;" h) "nos demais casos previstos em lei." O CPC de 1973 está revogado.
- `[li na fonte]` CPC de 2015, art. 1.063, na redação da Lei 14.976, de 18/9/2024 (em vigor na publicação, DOU de 19/9/2024): "Os juizados especiais cíveis previstos na Lei nº 9.099, de 26 de setembro de 1995, continuam competentes para o processamento e o julgamento das causas previstas no inciso II do art. 275 da Lei nº 5.869, de 11 de janeiro de 1973." A redação anterior dizia "Até a edição de lei específica"; a de 2024 tirou a condição.
- `[li na fonte]` Art. 3º, § 2º: "Ficam excluídas da competência do Juizado Especial as causas de natureza alimentar, falimentar, fiscal e de interesse da Fazenda Pública, e também as relativas a acidentes de trabalho, a resíduos e ao estado e capacidade das pessoas, ainda que de cunho patrimonial." Tipo: sem prazo.
- `[li na fonte]` CNJ (2016): não podem ser aceitas, "por exemplo, ações trabalhistas; acidentes de trabalho; Direito de Família, que envolvam crianças ou adolescentes e relativas a heranças, inventários, arrolamentos, falências e concordatas."
- `[li na fonte]` Art. 3º, § 3º: "A opção pelo procedimento previsto nesta Lei importará em renúncia ao crédito excedente ao limite estabelecido neste artigo, excetuada a hipótese de conciliação." Art. 39: "É ineficaz a sentença condenatória na parte que exceder a alçada estabelecida nesta Lei." Tipo: sem prazo.
- `[li na fonte]` Art. 15: pedidos cumulados só "desde que conexos e a soma não ultrapasse o limite fixado naquele dispositivo."
- `[não verifiquei]` Se as causas do art. 3º, II (lista do CPC de 1973, como acidente de veículo) podem passar de 40 salários mínimos no Juizado. A lei não diz com todas as letras; não li entendimento de tribunal.

## Onde (art. 4º)

- `[li na fonte]` Art. 4º: é competente o Juizado do foro "I - do domicílio do réu ou, a critério do autor, do local onde aquele exerça atividades profissionais ou econômicas ou mantenha estabelecimento, filial, agência, sucursal ou escritório; II - do lugar onde a obrigação deva ser satisfeita; III - do domicílio do autor ou do local do ato ou fato, nas ações para reparação de dano de qualquer natureza." Parágrafo único: "Em qualquer hipótese, poderá a ação ser proposta no foro previsto no inciso I deste artigo." Tipo: sem prazo.

## Quem pode ser parte (art. 8º)

- `[li na fonte]` Art. 8º, caput: "Não poderão ser partes, no processo instituído por esta Lei, o incapaz, o preso, as pessoas jurídicas de direito público, as empresas públicas da União, a massa falida e o insolvente civil."
- `[li na fonte]` Art. 8º, § 1º (redação da Lei 12.126/2009; inciso II pela LC 147/2014): "Somente serão admitidas a propor ação perante o Juizado Especial:" I: "as pessoas físicas capazes, excluídos os cessionários de direito de pessoas jurídicas;" II: "as pessoas enquadradas como microempreendedores individuais, microempresas e empresas de pequeno porte na forma da Lei Complementar nº 123, de 14 de dezembro de 2006;" III: OSCIP (Lei 9.790/1999); IV: "as sociedades de crédito ao microempreendedor".
- `[li na fonte]` Art. 8º, § 2º: "O maior de dezoito anos poderá ser autor, independentemente de assistência, inclusive para fins de conciliação."
- `[li na fonte]` CNJ (2016): "As demais pessoas jurídicas não podem ser autoras de ações nos juizados especiais, mas podem figurar como réus em ações nestes órgãos."

## Advogado (art. 9º)

- `[li na fonte]` Art. 9º, caput: "Nas causas de valor até vinte salários mínimos, as partes comparecerão pessoalmente, podendo ser assistidas por advogado; nas de valor superior, a assistência é obrigatória." Sem nota de alteração. Tipo: sem prazo.
- `[li na fonte]` § 1º: "Sendo facultativa a assistência, se uma das partes comparecer assistida por advogado, ou se o réu for pessoa jurídica ou firma individual, terá a outra parte, se quiser, assistência judiciária prestada por órgão instituído junto ao Juizado Especial, na forma da lei local." § 2º: "O Juiz alertará as partes da conveniência do patrocínio por advogado, quando a causa o recomendar."
- `[li na fonte]` § 4º (Lei 12.137/2009): "O réu, sendo pessoa jurídica ou titular de firma individual, poderá ser representado por preposto credenciado, munido de carta de preposição com poderes para transigir, sem haver necessidade de vínculo empregatício."
- `[li na fonte]` Art. 41, § 2º: "No recurso, as partes serão obrigatoriamente representadas por advogado."

## O pedido (arts. 14 a 19)

- `[li na fonte]` Art. 14, caput: "O processo instaurar-se-á com a apresentação do pedido, escrito ou oral, à Secretaria do Juizado." § 1º: "Do pedido constarão, de forma simples e em linguagem acessível: I - o nome, a qualificação e o endereço das partes; II - os fatos e os fundamentos, de forma sucinta; III - o objeto e seu valor." § 2º: "É lícito formular pedido genérico quando não for possível determinar, desde logo, a extensão da obrigação." § 3º: "O pedido oral será reduzido a escrito pela Secretaria do Juizado, podendo ser utilizado o sistema de fichas ou formulários impressos." Tipo: sem prazo.
- `[li na fonte]` Art. 16: "Registrado o pedido, independentemente de distribuição e autuação, a Secretaria do Juizado designará a sessão de conciliação, a realizar-se no prazo de quinze dias." Tipo: legal.
- `[li na fonte]` Art. 18, § 1º: "A citação conterá cópia do pedido inicial, dia e hora para comparecimento do citando e advertência de que, não comparecendo este, considerar-se-ão verdadeiras as alegações iniciais, e será proferido julgamento, de plano." § 2º: "Não se fará citação por edital."
- `[li na fonte]` Art. 19, § 1º: "Dos atos praticados na audiência, considerar-se-ão desde logo cientes as partes." § 2º: "As partes comunicarão ao juízo as mudanças de endereço ocorridas no curso do processo, reputando-se eficazes as intimações enviadas ao local anteriormente indicado, na ausência da comunicação."
- `[não verifiquei]` Se cada tribunal recebe o pedido pela internet e como. Não li o site de nenhum tribunal estadual que explique isso (a página do TJSP aberta não explica).

## Conciliação, faltas e audiência (arts. 20 a 34 e 51)

- `[li na fonte]` Art. 20: "Não comparecendo o demandado à sessão de conciliação ou à audiência de instrução e julgamento, reputar-se-ão verdadeiros os fatos alegados no pedido inicial, salvo se o contrário resultar da convicção do Juiz."
- `[li na fonte]` Art. 22, § 1º (Lei 13.994/2020): "Obtida a conciliação, esta será reduzida a escrito e homologada pelo Juiz togado mediante sentença com eficácia de título executivo." § 2º (Lei 13.994/2020): "É cabível a conciliação não presencial conduzida pelo Juizado mediante o emprego dos recursos tecnológicos disponíveis de transmissão de sons e imagens em tempo real, devendo o resultado da tentativa de conciliação ser reduzido a escrito com os anexos pertinentes."
- `[li na fonte]` Art. 23 (Lei 13.994/2020): "Se o demandado não comparecer ou recusar-se a participar da tentativa de conciliação não presencial, o Juiz togado proferirá sentença."
- `[li na fonte]` Art. 41, caput: "Da sentença, excetuada a homologatória de conciliação ou laudo arbitral, caberá recurso para o próprio Juizado."
- `[li na fonte]` Art. 27: "Não instituído o juízo arbitral, proceder-se-á imediatamente à audiência de instrução e julgamento, desde que não resulte prejuízo para a defesa." Parágrafo único: "Não sendo possível a sua realização imediata, será a audiência designada para um dos quinze dias subseqüentes". Art. 28: "Na audiência de instrução e julgamento serão ouvidas as partes, colhida a prova e, em seguida, proferida a sentença." Tipo: legal.
- `[li na fonte]` Art. 32: "Todos os meios de prova moralmente legítimos, ainda que não especificados em lei, são hábeis para provar a veracidade dos fatos alegados pelas partes." Art. 33: "Todas as provas serão produzidas na audiência de instrução e julgamento".
- `[li na fonte]` Art. 34: "As testemunhas, até o máximo de três para cada parte, comparecerão à audiência de instrução e julgamento levadas pela parte que as tenha arrolado, independentemente de intimação, ou mediante esta, se assim for requerido." § 1º: "O requerimento para intimação das testemunhas será apresentado à Secretaria no mínimo cinco dias antes da audiência de instrução e julgamento."
- `[li na fonte]` Art. 51, I: o processo se extingue "quando o autor deixar de comparecer a qualquer das audiências do processo;" § 2º: "No caso do inciso I deste artigo, quando comprovar que a ausência decorre de força maior, a parte poderá ser isentada, pelo Juiz, do pagamento das custas."

## Prazos em dias úteis, recurso e embargos (arts. 12-A, 41, 42, 48 a 50)

- `[li na fonte]` Art. 12-A (Lei 13.728/2018): "Na contagem de prazo em dias, estabelecido por lei ou pelo juiz, para a prática de qualquer ato processual, inclusive para a interposição de recursos, computar-se-ão somente os dias úteis."
- `[li na fonte]` Art. 41, § 1º: "O recurso será julgado por uma turma composta por três Juízes togados, em exercício no primeiro grau de jurisdição, reunidos na sede do Juizado."
- `[li na fonte]` Art. 42, caput: "O recurso será interposto no prazo de dez dias, contados da ciência da sentença, por petição escrita, da qual constarão as razões e o pedido do recorrente." § 1º: "O preparo será feito, independentemente de intimação, nas quarenta e oito horas seguintes à interposição, sob pena de deserção." § 2º: resposta do recorrido "no prazo de dez dias". Tipo: legal.
- `[li na fonte]` Art. 48 (redação do CPC de 2015): "Caberão embargos de declaração contra sentença ou acórdão nos casos previstos no Código de Processo Civil." Parágrafo único: "Os erros materiais podem ser corrigidos de ofício." Art. 49: "Os embargos de declaração serão interpostos por escrito ou oralmente, no prazo de cinco dias, contados da ciência da decisão." Art. 50: "Os embargos de declaração interrompem o prazo para a interposição de recurso." Tipo: legal.
- `[não verifiquei]` Se os 15 dias da sessão de conciliação (art. 16) contam em dias úteis. O art. 12-A fala em prazo "para a prática de qualquer ato processual"; não li norma sobre esse prazo especificamente. Por isso o guia não calcula datas.

## Execução (art. 52)

- `[li na fonte]` Art. 52, IV: "não cumprida voluntariamente a sentença transitada em julgado, e tendo havido solicitação do interessado, que poderá ser verbal, proceder-se-á desde logo à execução, dispensada nova citação;" V: nas obrigações de entregar, de fazer ou de não fazer, o juiz "cominará multa diária".

## Custas (arts. 54 e 55)

- `[li na fonte]` Art. 54, caput: "O acesso ao Juizado Especial independerá, em primeiro grau de jurisdição, do pagamento de custas, taxas ou despesas." Parágrafo único: "O preparo do recurso, na forma do § 1º do art. 42 desta Lei, compreenderá todas as despesas processuais, inclusive aquelas dispensadas em primeiro grau de jurisdição, ressalvada a hipótese de assistência judiciária gratuita."
- `[li na fonte]` Art. 55, caput: "A sentença de primeiro grau não condenará o vencido em custas e honorários de advogado, ressalvados os casos de litigância de má-fé. Em segundo grau, o recorrente, vencido, pagará as custas e honorários de advogado, que serão fixados entre dez por cento e vinte por cento do valor de condenação ou, não havendo condenação, do valor corrigido da causa." O guia não faz essa conta.
- `[não verifiquei]` Valor do preparo do recurso: cada tribunal tem sua tabela.

## Juizado Federal e da Fazenda Pública

- `[li na fonte]` Lei 10.259/2001, art. 3º, caput: "Compete ao Juizado Especial Federal Cível processar, conciliar e julgar causas de competência da Justiça Federal até o valor de sessenta salários mínimos, bem como executar as suas sentenças." Art. 6º: "Podem ser partes no Juizado Especial Federal Cível: I - como autores, as pessoas físicas e as microempresas e empresas de pequeno porte [...]; II - como rés, a União, autarquias, fundações e empresas públicas federais." Art. 10, caput: "As partes poderão designar, por escrito, representantes para a causa, advogado ou não." Sem nota de alteração nesses trechos.
- `[li na fonte]` CNJ (2016): no Juizado Especial Federal Cível, "não é preciso contratar advogado para impetrar a ação" e "Pedidos de benefícios negados pela Previdência Social são algumas das causas mais comuns".
- `[li na fonte]` Lei 12.153/2009, art. 2º, caput: "É de competência dos Juizados Especiais da Fazenda Pública processar, conciliar e julgar causas cíveis de interesse dos Estados, do Distrito Federal, dos Territórios e dos Municípios, até o valor de 60 (sessenta) salários mínimos." Art. 5º: "Podem ser partes no Juizado Especial da Fazenda Pública: I - como autores, as pessoas físicas e as microempresas e empresas de pequeno porte [...]; II - como réus, os Estados, o Distrito Federal, os Territórios e os Municípios, bem como autarquias, fundações e empresas públicas a eles vinculadas." Sem nota de alteração.

## Conferência com outros textos do repositório

1. O guia `compra-arrependimento-e-produto-com-defeito` (passo do app "Juizado Especial Cível: sem advogado até 20 salários mínimos", Lei 9.099, art. 3º, I, e art. 9º) bate com o texto lido hoje.
2. O guia `golpe-do-pix-o-que-fazer` (FAQ "dá pra entrar na Justiça sem advogado?") também bate: 40 salários mínimos de teto, 20 sem advogado, pessoa física capaz pode abrir a ação.
3. O guia `guarda-compartilhada-como-funciona` tem em não verificado "Se há exceção à exigência de advogado em algum juizado." Pela Lei 9.099, art. 3º, § 2º, o Juizado Especial Cível não julga causas "ao estado e capacidade das pessoas" nem as "de natureza alimentar"; guarda e pensão não vão pra ele. Não li regra sobre advogado em vara de família.

## Não verificado

- O teto em reais: muda com o salário mínimo; não convertido.
- Como cada tribunal recebe o pedido (balcão, internet, e-mail), endereço e horário.
- Quanto tempo o processo leva na prática: a lei não fixa.
- Prazo pra abrir o pedido (prescrição ou decadência): depende do tipo de caso e está em outras leis (Código Civil, CDC), não lidas pra este guia.
- Se as causas do art. 3º, II, podem passar de 40 salários mínimos.
- Se os 15 dias da conciliação contam em dias úteis.
- Valor do preparo do recurso em cada tribunal.
- Enunciados do Fonaje e decisões de tribunal sobre o Juizado: não lidos.
