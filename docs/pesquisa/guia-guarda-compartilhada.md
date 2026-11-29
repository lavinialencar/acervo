# Guia "Guarda compartilhada: como funciona", pesquisa, consulta em 29/11/2026

Pesquisa nova (guia só do site, tipo 2). Toda norma abaixo foi aberta na fonte oficial em 29/11/2026, salvo onde está escrito o contrário.

Como li: o Planalto derruba a conexão direta (curl devolveu "Connection reset by peer"). Li as páginas do Planalto pelo WebFetch, pedindo a citação literal de cada trecho, e conferi palavra por palavra com a cópia local em `~/Developer/leis-brasil/federal/` (baixada em 13/10/2026). O Código Civil compilado do Planalto tem 686.081 caracteres; li por partes, com deslocamento. Conferi o Código Civil também no texto atualizado da Câmara dos Deputados. Todas as citações bateram. Nas citações, o traço que o Planalto usa depois do número do inciso foi trocado por hífen.

Fontes abertas:

1. Código Civil compilado, Planalto: `https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm`. Arts. 1.583 a 1.590, 1.632, 1.634 e 1.703. Texto atualizado da Câmara, pra conferir as notas de redação: `https://www2.camara.leg.br/legin/fed/lei/2002/lei-10406-10-janeiro-2002-432893-normaatualizada-pl.html`.
2. Lei 13.058/2014, Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13058.htm`. Aviso da página: o texto não substitui o publicado no DOU de 23.12.2014, retificado em 24.12.2014. Sem nota de veto.
3. Lei 14.713/2023, Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14713.htm`. Aviso: não substitui o DOU de 31.10.2023. Sem nota de veto, revogação ou "vide".
4. Código de Processo Civil, Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm`, arts. 693, 694, 695, 699-A, 731 e 733 (todos antes do art. 737, onde a ferramenta para).
5. Resolução CNJ 35/2007, texto compilado, CNJ: `https://atos.cnj.jus.br/atos/detalhar/179`. O WebFetch recebeu 403; o download simples do HTML (curl, sem nada especial) abriu com 200, e li o texto compilado direto, com as notas de redação. A ficha lista as alterações até a Resolução 695/2026.
6. Resolução CNJ 295/2019 (viagem nacional), CNJ: `https://atos.cnj.jus.br/atos/detalhar/3015`, situação "Vigente", lida do mesmo jeito.
7. Estatuto da Criança e do Adolescente (Lei 8.069/1990), Planalto: `https://www.planalto.gov.br/ccivil_03/leis/l8069.htm`, arts. 83 e 84.
8. Lei Maria da Penha (Lei 11.340/2006), Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm`, art. 22.
9. Ministério das Mulheres, página do Ligue 180: `https://www.gov.br/mulheres/pt-br/ligue180` (sem data de atualização na página).

## Guarda unilateral e compartilhada: o que a lei diz

- `[li na fonte]` Código Civil, art. 1.583, caput (redação da Lei 11.698/2008): "A guarda será unilateral ou compartilhada." Tipo: sem prazo.
- `[li na fonte]` Art. 1.583, § 1º (Lei 11.698/2008): guarda unilateral é "a atribuída a um só dos genitores ou a alguém que o substitua" "(art. 1.584, § 5º) e, por guarda compartilhada a responsabilização conjunta e o exercício de direitos" "e deveres do pai e da mãe que não vivam sob o mesmo teto, concernentes ao poder familiar dos filhos comuns."
- `[li na fonte]` Art. 1.583, § 2º (redação da Lei 13.058/2014): "Na guarda compartilhada, o tempo de convívio com os filhos deve ser dividido de forma equilibrada" "com a mãe e com o pai, sempre tendo em vista as condições fáticas e os interesses dos filhos." Os incisos I a III foram revogados pela mesma lei. O texto não diz "metade do tempo" nem fixa dias.
- `[li na fonte]` Art. 1.583, § 3º (redação da Lei 13.058/2014): "Na guarda compartilhada, a cidade considerada base de moradia dos filhos" "será aquela que melhor atender aos interesses dos filhos."
- `[li na fonte]` Art. 1.583, § 5º (incluído pela Lei 13.058/2014): "A guarda unilateral obriga o pai ou a mãe que não a detenha a supervisionar os interesses dos filhos," "e, para possibilitar tal supervisão, qualquer dos genitores sempre será parte legítima para solicitar" "informações e/ou prestação de contas, objetivas ou subjetivas," sobre assuntos que afetem "a saúde física e psicológica e a educação de seus filhos."
- `[li na fonte]` Lei 13.058/2014, art. 1º: "Esta Lei estabelece o significado da expressão "guarda compartilhada" e dispõe sobre sua aplicação," alterando os arts. 1.583, 1.584, 1.585 e 1.634 do Código Civil. Art. 3º: "Esta Lei entra em vigor na data de sua publicação." Assinada em 22/12/2014.
- As expressões "guarda alternada", "lar de referência" e "residência fixa" não aparecem nos artigos lidos. O § 3º fala em "cidade considerada base de moradia". Os artigos sobre guarda lidos não falam em idade mínima.

## A regra quando não há acordo, e as exceções

- `[li na fonte]` Art. 1.584, § 2º (redação da Lei 14.713/2023): "Quando não houver acordo entre a mãe e o pai quanto à guarda do filho, encontrando-se ambos os" "genitores aptos a exercer o poder familiar, será aplicada a guarda compartilhada, salvo se um dos" "genitores declarar ao magistrado que não deseja a guarda da criança ou do adolescente ou quando houver" "elementos que evidenciem a probabilidade de risco de violência doméstica ou familiar." Tipo: sem prazo.
- `[li na fonte]` Redação anterior (Lei 13.058/2014), pra comparação: terminava em "salvo se um dos genitores declarar ao magistrado que não deseja a guarda do menor." A Lei 14.713/2023 acrescentou a exceção da violência doméstica ou familiar.
- `[li na fonte]` Lei 14.713/2023, ementa: altera o Código Civil e o CPC "para estabelecer o risco de violência doméstica ou familiar como causa impeditiva ao exercício da" "guarda compartilhada, bem como para impor ao juiz o dever de indagar previamente o Ministério Público e as partes sobre" "situações de violência doméstica ou familiar que envolvam o casal ou os filhos." Art. 3º: "Esta Lei entra em vigor na data de sua publicação." Assinada em 30/10/2023, DOU de 31/10/2023.
- `[li na fonte]` CPC, art. 699-A (incluído pela Lei 14.713/2023): "Nas ações de guarda, antes de iniciada a audiência de mediação e conciliação de que trata o art. 695 deste Código," "o juiz indagará às partes e ao Ministério Público se há risco de violência doméstica ou familiar, fixando o prazo" "de 5 (cinco) dias para a apresentação de prova ou de indícios pertinentes." Tipo: legal. O artigo não diz de quando contam os 5 dias; o guia não calcula data. (Prazo processual em dias conta só dias úteis, CPC, art. 219, lido no Planalto pra pesquisa da curatela.)
- `[li na fonte]` Lei 11.340/2006, art. 22, caput: "Constatada a prática de violência doméstica e familiar contra a mulher, nos termos desta Lei," "o juiz poderá aplicar, de imediato, ao agressor," medidas protetivas de urgência, entre elas, inciso IV: "restrição ou suspensão de visitas aos dependentes menores," "ouvida a equipe de atendimento multidisciplinar ou serviço similar;" e inciso V: "prestação de alimentos provisionais ou provisórios." Sem nota de redação nova nesses incisos (a página mostra mudanças de 2025 e 2026 em outros pontos do artigo, como o inciso VIII, de monitoração eletrônica).
- `[li na fonte]` Ministério das Mulheres, Ligue 180: "um serviço de utilidade pública essencial para o enfrentamento à violência contra as mulheres"; "A ligação é gratuita e o serviço funciona 24 horas por dia, todos os dias da semana."; WhatsApp (61) 9610-0180; "Em casos de emergência, deve ser acionada a Polícia Militar, por meio do 190."

## Como a guarda é pedida e decidida

- `[li na fonte]` Art. 1.584, caput e incisos (Lei 11.698/2008): a guarda "poderá ser:" "I - requerida, por consenso, pelo pai e pela mãe, ou por qualquer deles, em ação autônoma de separação," "de divórcio, de dissolução de união estável ou em medida cautelar;" "II - decretada pelo juiz, em atenção a necessidades específicas do filho, ou em razão da distribuição" "de tempo necessário ao convívio deste com o pai e com a mãe."
- `[li na fonte]` Art. 1.584, § 1º: "Na audiência de conciliação, o juiz informará ao pai e à mãe o significado da guarda compartilhada," "a sua importância, a similitude de deveres e direitos atribuídos aos genitores e as sanções pelo" "descumprimento de suas cláusulas."
- `[li na fonte]` Art. 1.584, § 3º (Lei 13.058/2014): pra fixar as atribuições e "os períodos de convivência sob guarda compartilhada," "o juiz, de ofício ou a requerimento do Ministério Público, poderá basear-se em orientação técnico-profissional" "ou de equipe interdisciplinar, que deverá visar à divisão equilibrada do tempo com o pai e com a mãe."
- `[li na fonte]` Art. 1.585 (Lei 13.058/2014): decisão de guarda, "mesmo que provisória, será proferida" "preferencialmente após a oitiva de ambas as partes perante o juiz, salvo se a proteção aos interesses dos" "filhos exigir a concessão de liminar sem a oitiva da outra parte".
- `[li na fonte]` Art. 1.586: "Havendo motivos graves, poderá o juiz, em qualquer caso, a bem dos filhos, regular de maneira diferente" "da estabelecida nos artigos antecedentes a situação deles para com os pais."
- `[li na fonte]` CPC, art. 693: as normas do capítulo das ações de família "aplicam-se aos processos contenciosos de divórcio, separação, reconhecimento" "e extinção de união estável, guarda, visitação e filiação." Art. 694: "Nas ações de família, todos os esforços serão empreendidos para a solução consensual da controvérsia,". Art. 695, caput: o juiz manda citar o réu "para comparecer à audiência de mediação e conciliação". § 4º: "Na audiência, as partes deverão estar acompanhadas de seus advogados ou de defensores públicos."
- `[li na fonte]` CPC, art. 731: no divórcio consensual pedido na Justiça, a petição traz, entre outras coisas, "III - o acordo relativo à guarda dos filhos incapazes e ao regime de visitas; e" "IV - o valor da contribuição para criar e educar os filhos."

## Cartório: só sem filho incapaz, ou com tudo já decidido na Justiça

- `[li na fonte]` CPC, art. 733, caput: divórcio, separação e extinção de união estável consensuais, "não havendo nascituro" "ou filhos incapazes e observados os requisitos legais, poderão ser realizados por escritura pública". Tipo: sem prazo.
- `[li na fonte]` Resolução CNJ 35/2007, art. 34, § 2º (redação da Resolução 571/2024): "Havendo filhos comuns do casal menores ou incapazes, será permitida a lavratura da escritura pública de divórcio, desde que devidamente comprovada a prévia resolução judicial de todas as questões referentes à guarda, visitação e alimentos deles, o que deverá ficar consignado no corpo da escritura." § 3º: na dúvida, o tabelião leva a questão "à apreciação do juiz prolator da decisão." Tipo: regulamento.
- `[li na fonte]` Mesma resolução, art. 35 (Resolução 571/2024): a escritura traz a "concordância com a regulamentação da guarda, da convivência familiar e dos alimentos dos filhos menores e/ou incapazes realizada em juízo."
- Confere com o guia `divorcio-extrajudicial`, que diz o mesmo. Nada a corrigir lá.

## Escola, médico e informação

- `[li na fonte]` Art. 1.584, § 6º (incluído pela Lei 13.058/2014): "Qualquer estabelecimento público ou privado é obrigado a prestar informações a qualquer dos genitores" "sobre os filhos destes, sob pena de multa de R$ 200,00 (duzentos reais) a R$ 500,00 (quinhentos reais)" "por dia pelo não atendimento da solicitação." Valor nacional, escrito na lei desde 2014. O guia repete a faixa da lei e não calcula nada.
- `[li na fonte]` Art. 1.583, § 5º: na guarda unilateral, quem não tem a guarda pode pedir informações e prestação de contas sobre saúde e educação (acima).
- `[li na fonte]` Art. 1.634, caput e inciso I (redação da Lei 13.058/2014): "Compete a ambos os pais, qualquer que seja a sua situação conjugal, o pleno exercício do poder familiar," "que consiste em, quanto aos filhos:" "I - dirigir-lhes a criação e a educação;" e "II - exercer a guarda unilateral ou compartilhada nos termos do art. 1.584;".
- `[li na fonte]` Art. 1.632: "A separação judicial, o divórcio e a dissolução da união estável não alteram as relações entre pais e filhos" "senão quanto ao direito, que aos primeiros cabe, de terem em sua companhia os segundos."

## Mudança de cidade e viagem

- `[li na fonte]` Art. 1.634, V (incluído pela Lei 13.058/2014): compete a ambos os pais "conceder-lhes ou negar-lhes consentimento para mudarem sua residência permanente para outro Município;". Inciso IV: "conceder-lhes ou negar-lhes consentimento para viajarem ao exterior;".
- `[li na fonte]` Art. 1.584, § 4º (Lei 13.058/2014): "A alteração não autorizada ou o descumprimento imotivado de cláusula de guarda unilateral ou" "compartilhada poderá implicar a redução de prerrogativas atribuídas ao seu detentor."
- `[li na fonte]` ECA, art. 84: "Quando se tratar de viagem ao exterior, a autorização é dispensável, se a criança ou adolescente:" "I - estiver acompanhado de ambos os pais ou responsável;" "II - viajar na companhia de um dos pais, autorizado expressamente pelo outro através de documento com firma" "reconhecida." Tipo: sem prazo.
- `[li na fonte]` ECA, art. 83, caput (redação da Lei 13.812/2019): "Nenhuma criança ou adolescente menor de 16 (dezesseis) anos poderá viajar para fora da comarca onde reside" "desacompanhado dos pais ou dos responsáveis sem expressa autorização judicial." § 1º: a autorização não é exigida em comarca contígua (mesmo estado ou mesma região metropolitana) ou com ascendente ou colateral maior até o terceiro grau, com o parentesco comprovado, ou com pessoa maior "expressamente autorizada pelo pai, mãe ou responsável."
- `[li na fonte]` Resolução CNJ 295/2019, art. 2º, III: a autorização judicial não é exigida quando a criança ou o adolescente menor de 16 anos "viajar desacompanhado expressamente autorizado por qualquer de seus genitores ou responsável legal, por meio de escritura pública ou de documento particular com firma reconhecida por semelhança ou autenticidade". Art. 2º, II, b: o mesmo pra quem viaja com pessoa maior autorizada por "mãe, pai, ou responsável", pelos mesmos meios. Art. 3º: a autorização diz o prazo de validade; se não disser, "a autorização é válida por dois anos." Tipo: regulamento.
- A Resolução 295 não diz, com todas as letras, o que vale quando a criança viaja dentro do Brasil com só um dos pais. Não interpretei: fica em Não verificado.

## Avós e outras pessoas

- `[li na fonte]` Art. 1.589, caput: "O pai ou a mãe, em cuja guarda não estejam os filhos, poderá visitá-los e tê-los em sua companhia," "segundo o que acordar com o outro cônjuge, ou for fixado pelo juiz, bem como fiscalizar sua manutenção e educação." Parágrafo único (Lei 12.398/2011): "O direito de visita estende-se a qualquer dos avós, a critério do juiz, observados os" "interesses da criança ou do adolescente."
- `[li na fonte]` Art. 1.584, § 5º (Lei 13.058/2014): "Se o juiz verificar que o filho não deve permanecer sob a guarda do pai ou da mãe, deferirá a guarda" "a pessoa que revele compatibilidade com a natureza da medida, considerados, de preferência, o grau de" "parentesco e as relações de afinidade e afetividade."
- `[li na fonte]` Art. 1.590: "As disposições relativas à guarda e prestação de alimentos aos filhos menores estendem-se aos maiores incapazes."
- A definição de guarda compartilhada do art. 1.583, § 1º, fala em "pai e da mãe". Pra avós, o que a lei lida traz é a visita (art. 1.589, parágrafo único) e a guarda a terceiro (art. 1.584, § 5º).

## Pensão é outra coisa

- `[li na fonte]` Art. 1.703: "Para a manutenção dos filhos, os cônjuges separados judicialmente contribuirão na proporção de seus recursos." Tipo: sem prazo.
- Os artigos lidos sobre guarda (1.583 a 1.590) não dizem que a guarda compartilhada dispensa ou muda a pensão. O guia aponta pro guia `pensao-alimenticia-como-pedir` e não repete as regras de lá.

## Não verificado

- Quantos dias com cada um, fins de semana, férias e feriados: a lei não fixa; não li decisão de tribunal nenhuma.
- Viagem nacional com só um dos pais: o ECA fala em "desacompanhado dos pais ou dos responsáveis" e a Resolução CNJ 295/2019 não trata desse caso com todas as letras.
- Viagem internacional pela Resolução CNJ 131/2011: não li; usei só o ECA, art. 84, e o Código Civil, art. 1.634, IV.
- Lei 12.318/2010 (alienação parental): não li neste guia.
- Se a escola tem regra própria de informação aos pais (Lei 9.394/1996, art. 12): não li.
- Guarda de animais de estimação: fora do escopo, sem norma lida.
- Se guarda compartilhada afeta Bolsa Família ou outros benefícios: não conferi.
- Como pedir guarda sem advogado: o CPC, art. 695, § 4º, exige advogado ou defensor na audiência; não conferi se há exceção em algum juizado.
- Entendimentos do STJ sobre guarda compartilhada com pais em cidades diferentes: não li, e não entrariam como regra da lei.
