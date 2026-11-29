# Guia "Nome sujo: negativação e prazo", pesquisa, consulta em 29/11/2026

Pesquisa nova (guia do site que não existe no app). Cada fato tem rótulo, URL e tipo de prazo. Nenhuma empresa de "limpar nome" é citada nem indicada. Nenhum valor de dívida, juro ou indenização é calculado.

## Como foi lido (leia antes do resto)

- **Planalto** (`planalto.gov.br`): abri as páginas pela ferramenta de leitura (WebFetch), pedindo a citação literal de cada artigo em trechos curtos, e conferi palavra por palavra com a cópia local `~/Developer/leis-brasil/federal/` (que sozinha não vale como leitura). A ferramenta corta citações longas, então pedi cada parágrafo em pedaços. A página do CDC e a da Lei 8.245 vieram com acentos corrompidos; a ferramenta restaurou os acentos, e o texto bateu com a cópia local. Onde a ferramenta devolveu a frase literal, marquei `[li na fonte]`.
- **Código Civil** (`l10406compilada.htm`): a página é longa e a ferramenta só leu o começo (até o art. 358). Li os arts. 189, 205 e 206, § 5º, I. **Não li** o art. 882.
- **STJ, súmulas**: a página de pesquisa `scon.stj.jus.br` devolveu **403** pela ferramenta e pela linha de comando. **Bloqueado, não li.** Não contornei. Li o enunciado de cada súmula no **Arquivo Cidadão do STJ** (`arquivocidadao.stj.jus.br`, site oficial do tribunal), em HTML direto, que traz a ementa, os precedentes e a fonte de publicação (DJe).
- **Banco Central**: a página `bcb.gov.br/cidadaniafinanceira/registrato` só carrega com JavaScript, e a ferramenta devolveu página vazia. Li o mesmo conteúdo pela interface de conteúdo do próprio site do BC (`bcb.gov.br/api/paginasite/sitebcb/meubc/registrato`, que é o texto que a página mostra). Li também a página de serviço do gov.br sobre o relatório SCR.
- **Lista de birôs de crédito**: não achei lista oficial atualizada do Banco Central. As fontes que achei divergem (4 ou 5 empresas). Não entra no guia.

## 1. Quanto tempo o nome fica no cadastro

- `[li na fonte]` CDC (Lei 8.078/1990), art. 43, § 1º: os cadastros e dados de consumidores devem ser objetivos, claros, verdadeiros e em linguagem de fácil compreensão, "não podendo conter informações negativas referentes a período superior a cinco anos." Sem nota de alteração. URL: https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm
- `[li na fonte]` Súmula 323 do STJ: "A inscrição do nome do devedor pode ser mantida nos serviços de proteção ao crédito até o prazo máximo de cinco anos, independentemente da prescrição da execução." A Segunda Seção alterou o enunciado em 25/11/2009 (DJe 16/12/2009). Redação anterior (2005): "A inscrição de inadimplente pode ser mantida nos serviços de proteção ao crédito por, no máximo, cinco anos." URL: https://arquivocidadao.stj.jus.br/index.php/sumula-323
- **Não achei**, na lei nem na súmula, de que data os 5 anos são contados.
- Tipo: **legal** (5 anos é teto, não prazo pra cumprir).

## 2. Aviso antes de negativar

- `[li na fonte]` CDC, art. 43, § 2º: "A abertura de cadastro, ficha, registro e dados pessoais e de consumo deverá ser comunicada por escrito ao consumidor, quando não solicitada por ele." Sem nota de alteração.
- `[li na fonte]` Súmula 359 do STJ: "Cabe ao órgão mantenedor do Cadastro de Proteção ao Crédito a notificação do devedor antes de proceder à inscrição." DJe 08/09/2008. URL: https://arquivocidadao.stj.jus.br/index.php/sumula-359
- `[li na fonte]` Súmula 404 do STJ: "É dispensável o aviso de recebimento (AR) na carta de comunicação ao consumidor sobre a negativação de seu nome em bancos de dados e cadastros." DJe 24/11/2009. URL: https://arquivocidadao.stj.jus.br/index.php/sumula-404
- **Não achei**, no CDC nem nas súmulas lidas, um número de dias de antecedência pro aviso.
- Tipo: **legal** (aviso por escrito, antes), **sem prazo** em dias.

## 3. Tirar o nome depois de pagar

- `[li na fonte]` Súmula 548 do STJ: "Incumbe ao credor a exclusão do registro da dívida em nome do devedor no cadastro de inadimplentes no prazo de cinco dias úteis, a partir do integral e efetivo pagamento do débito." DJe 19/10/2015. URL: https://arquivocidadao.stj.jus.br/index.php/sumula-548
- `[terceiro]` Busca na web (29/11/2026) diz que a súmula vem do Tema 735 dos recursos repetitivos e que o prazo conta do primeiro dia útil depois de o dinheiro estar disponível ao credor. Não li a decisão do Tema 735. Não entra como passo.
- Tipo: **legal** no guia, com a nota de que é súmula do STJ (entendimento do tribunal), não artigo de lei. Ver a seção "Tipo de prazo das súmulas" abaixo.

## 4. Informação errada no cadastro

- `[li na fonte]` CDC, art. 43, § 3º: "O consumidor, sempre que encontrar inexatidão nos seus dados e cadastros, poderá exigir sua imediata correção, devendo o arquivista, no prazo de cinco dias úteis, comunicar a alteração aos eventuais destinatários das informações incorretas." Sem nota de alteração. Tipo: **legal**.
- `[li na fonte]` CDC, art. 73 (crime): "Deixar de corrigir imediatamente informação sobre consumidor constante de cadastro, banco de dados, fichas ou registros que sabe ou deveria saber ser inexata". Pena: detenção de um a seis meses ou multa.
- `[li na fonte]` Súmula 385 do STJ: "Da anotação irregular em cadastro de proteção ao crédito, não cabe indenização por dano moral, quando preexistente legítima inscrição, ressalvado o direito ao cancelamento." DJe 08/06/2009. URL: https://arquivocidadao.stj.jus.br/index.php/sumula-385

## 5. Dívida prescrita

- `[li na fonte]` CDC, art. 43, § 5º: "Consumada a prescrição relativa à cobrança de débitos do consumidor, não serão fornecidas, pelos respectivos Sistemas de Proteção ao Crédito, quaisquer informações que possam impedir ou dificultar novo acesso ao crédito junto aos fornecedores." Sem nota de alteração.
- `[li na fonte]` Código Civil, art. 189: "Violado o direito, nasce para o titular a pretensão, a qual se extingue, pela prescrição, nos prazos a que aludem os arts. 205 e 206." URL: https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm
- `[li na fonte]` Código Civil, art. 205: "A prescrição ocorre em dez anos, quando a lei não lhe haja fixado prazo menor."
- `[li na fonte]` Código Civil, art. 206, § 5º, I: prescreve em cinco anos "a pretensão de cobrança de dívidas líquidas constantes de instrumento público ou particular".
- Não conferi qual prazo de prescrição vale pra cada tipo de dívida (cartão, conta de consumo, cheque, empréstimo). O guia não diz que toda dívida prescreve em 5 anos.
- Tipo: **legal**.

## 6. Cobrança

- `[li na fonte]` CDC, art. 42, caput: "Na cobrança de débitos, o consumidor inadimplente não será exposto a ridículo," nem a qualquer tipo de constrangimento ou ameaça. Sem nota.
- `[li na fonte]` CDC, art. 42, parágrafo único: "O consumidor cobrado em quantia indevida tem direito à repetição do indébito," por valor igual ao dobro do que pagou em excesso, com correção monetária e juros legais, "salvo hipótese de engano justificável." Sem nota.
- `[li na fonte]` CDC, art. 42-A: em todo documento de cobrança devem constar o nome, o endereço e o CPF ou CNPJ do fornecedor. Nota: "Incluído pela Lei nº 12.039, de 2009".
- `[li na fonte]` CDC, art. 71 (crime): usar, na cobrança, ameaça, coação, constrangimento físico ou moral, afirmações falsas, incorretas ou enganosas, ou procedimento que exponha o consumidor a ridículo sem justificativa ou interfira com seu trabalho, descanso ou lazer. Pena: detenção de três meses a um ano e multa.
- Tipo: **sem prazo**.

## 7. Ver o que o cadastro tem sobre você

- `[li na fonte]` CDC, art. 43, caput: o consumidor terá acesso às informações existentes em cadastros, fichas, registros e dados pessoais e de consumo arquivados sobre ele, "bem como sobre as suas respectivas fontes."
- `[li na fonte]` CDC, art. 72 (crime): "Impedir ou dificultar o acesso do consumidor às informações que sobre ele constem em cadastros," banco de dados, fichas e registros. Pena: detenção de seis meses a um ano ou multa.
- O CDC não usa a palavra "gratuito" pro acesso ao cadastro negativo (não achei). A gratuidade está escrita na lei do cadastro positivo (item 8).
- Tipo: **sem prazo**.

## 8. Cadastro positivo (Lei 12.414/2011, com a redação da LC 166/2019)

URL: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12414.htm. Todos `[li na fonte]`, com nota "Redação dada" ou "Incluído pela Lei Complementar nº 166, de 2019" onde indicado.

- Art. 4º, caput e I: "O gestor está autorizado, nas condições estabelecidas nesta Lei, a:" "abrir cadastro em banco de dados com informações de adimplemento de pessoas naturais e jurídicas;" (redação da LC 166/2019; a lei não exige pedido do consumidor pra abrir).
- Art. 4º, § 4º: a comunicação ao cadastrado deve "ocorrer em até 30 (trinta) dias após a abertura do cadastro no banco de dados, sem custo para o cadastrado;" (I) e "informar de maneira clara e objetiva os canais disponíveis para o cancelamento do cadastro no banco de dados." (III). Tipo: **legal**.
- Art. 5º, I: direito de "obter o cancelamento ou a reabertura do cadastro, quando solicitado;".
- Art. 5º, II: direito de "acessar gratuitamente, independentemente de justificativa, as informações sobre ele existentes no banco de dados," "inclusive seu histórico e sua nota ou pontuação de crédito".
- Art. 5º, III: direito de pedir a impugnação de informação "erroneamente anotada" "e ter, em até 10 (dez) dias, sua correção ou seu cancelamento" "em todos os bancos de dados que compartilharam a informação;". Tipo: **legal**.
- Art. 5º, IV: conhecer os principais elementos e critérios da análise de risco, "resguardado o segredo empresarial".
- Art. 5º, § 3º: "O prazo para disponibilização das informações de que tratam os incisos II e IV do caput deste artigo será de 10 (dez) dias." Tipo: **legal**.
- Art. 5º, § 4º: "O cancelamento e a reabertura de cadastro somente serão processados" "mediante solicitação gratuita do cadastrado ao gestor."
- `[não verifiquei na fonte]` Art. 5º, § 6º: na cópia local, o gestor que recebe o pedido de cancelamento tem "até 2 (dois) dias úteis" pra encerrar ou reabrir o cadastro e passar o pedido aos outros gestores. Pedi esse parágrafo à ferramenta e ela devolveu o art. 6º no lugar. Só vi na cópia local, que não vale como leitura. Não entra como passo.
- Art. 6º, I e II: o gestor, quando solicitado, fornece ao cadastrado "todas as informações sobre ele constantes de seus arquivos, no momento da solicitação;" e a "indicação das fontes" com endereço e telefone.
- Art. 14: "As informações de adimplemento não poderão constar de bancos de dados por período superior a 15 (quinze) anos." Tipo: **legal** (teto).

## 9. Registrato, do Banco Central

- `[li na fonte]` Página do BC "Registrato" (https://www.bcb.gov.br/meubc/registrato, lida pela interface de conteúdo do próprio site): "O Registrato é um sistema do Banco Central que te permite consultar diversos relatórios com informações sobre você ou sua empresa." Os relatórios "reúnem dados que os bancos e outras instituições do sistema financeiro compartilham com o Banco Central". Acesso "somente por meio da conta gov.br nível prata ou ouro, com a verificação em duas etapas habilitada". Cinco relatórios: Empréstimos e Financiamentos (SCR), Contas e Relacionamentos em Bancos (CCS), Chaves Pix, Câmbio e Transferências Internacionais, Cheques Sem Fundos (CCF). Diz que com os relatórios dá pra "verificar onde estão suas dívidas e a situação de cada uma, identificar contas que não reconhece, conferir suas chaves Pix".
- `[li na fonte]` Página do BC "Relatório de Empréstimos e Financiamentos (SCR)" (https://www.bcb.gov.br/meubc/relatorioemprestimofinanciamento): mostra saldo devedor, tipo de operação, "se a dívida está em dia ou em atraso", limites de crédito. Aviso da página: se a pessoa teve dívida em atraso no passado, "o histórico das anotações NÃO muda".
- `[li na fonte]` gov.br, serviço "Emitir Relatório de Empréstimos e Financiamentos (SCR)", do Banco Central (https://www.gov.br/pt-br/servicos/obter-relatorio-do-sistema-de-informacoes-de-credito-scr, última modificação 27/01/2026): "Este serviço é gratuito ao usuário." Acesso pelo Meu BC (meubc.bcb.gov.br) com conta gov.br prata ou ouro e verificação em duas etapas; também por Pedido de Informação ou correspondência.
- O Registrato reúne dados do sistema financeiro informados ao BC. As páginas lidas não dizem que ele mostra as anotações dos cadastros de proteção ao crédito privados. O guia não diz que mostra.
- Tipo: **sem prazo**.

## 10. Muitas dívidas ao mesmo tempo: superendividamento (Lei 14.181/2021, no CDC)

- `[li na fonte]` CDC, art. 54-A, § 1º: superendividamento é "a impossibilidade manifesta de o consumidor pessoa natural, de boa-fé," "pagar a totalidade de suas dívidas de consumo, exigíveis e vincendas, sem comprometer seu mínimo existencial," "nos termos da regulamentação." Nota: "Incluído pela Lei nº 14.181, de 2021".
- `[li na fonte]` CDC, art. 104-A, caput: a pedido do consumidor superendividado, "o juiz poderá instaurar processo de repactuação de dívidas", com audiência de conciliação com todos os credores, na qual o consumidor apresenta "proposta de plano de pagamento com prazo máximo de 5 (cinco) anos," preservados o mínimo existencial e as garantias e formas de pagamento originais. Nota: "Incluído pela Lei nº 14.181, de 2021".
- `[li na fonte]` CDC, art. 104-C, caput: compete "concorrente e facultativamente aos órgãos públicos integrantes do Sistema Nacional de Defesa do Consumidor" a fase conciliatória e preventiva da repactuação. Nota: "Incluído pela Lei nº 14.181, de 2021".
- Não li o decreto que regulamenta o mínimo existencial. O guia não diz valor.
- Tipo: **legal** (5 anos é o prazo máximo do plano, não prazo pra pedir).

## Tipo de prazo das súmulas

Súmula do STJ não é lei: é o resumo do entendimento firmado pelo tribunal. O modelo do site só tem quatro tipos (legal, regulamento, prática, sem prazo). Os 5 dias úteis da Súmula 548 entram como **legal** porque o STJ os aplica como regra obrigatória pro credor, e o texto do guia diz que a regra vem de súmula do STJ, não de artigo de lei. Se a revisão preferir, dá pra trocar pra "regulamento".

## Não verificado

- De que data se contam os 5 anos do cadastro negativo (vencimento, inscrição ou outra): a lei e a Súmula 323 não dizem.
- Quantos dias antes da anotação o aviso precisa chegar: o CDC e as Súmulas 359 e 404 não fixam número de dias. Leis estaduais podem tratar disso; não li nenhuma.
- Se a consulta ao cadastro negativo nas empresas privadas tem que ser gratuita: o CDC garante acesso, mas não achei a palavra "gratuito"; a gratuidade lida é a do cadastro positivo.
- Qual o prazo de prescrição de cada tipo de dívida (cartão, conta de luz ou telefone, cheque, empréstimo).
- Se a dívida prescrita pode continuar sendo cobrada fora da Justiça (carta, telefone, plataforma de negociação): há decisões sobre isso, que não li.
- Se quem paga dívida prescrita pode pedir o dinheiro de volta (Código Civil, art. 882, não li: a página foi cortada antes).
- De quando conta o prazo de 5 dias úteis da Súmula 548 em pagamento feito fora do horário bancário: só por busca, `[terceiro]`.
- Lista oficial e atual das empresas que mantêm cadastro de proteção ao crédito: as fontes divergem.
- Se banco pode recusar abrir conta pra quem está com o nome negativado: não achei norma do Banco Central que trate disso. A Resolução CMN 4.753/2019 (abertura de conta) não abriu pela interface do BC.
- Página de pesquisa de súmulas do STJ (`scon.stj.jus.br`): 403, não li; li as súmulas no Arquivo Cidadão do STJ.
- Art. 5º, § 6º, da Lei 12.414 (2 dias úteis pra cancelar o cadastro positivo): só na cópia local, a ferramenta não citou literal.
- Tema 735 do STJ (origem da Súmula 548): não li a decisão.
