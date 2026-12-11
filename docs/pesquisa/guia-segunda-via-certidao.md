# Guia "Segunda via de certidão" (nascimento, casamento e óbito), pesquisa, consulta em 29/11/2026

Pesquisa nova (guia do site que não existe no app). Cada fato tem rótulo, URL e tipo de prazo. Sem valor de emolumento: a tabela muda por estado e não entra.

## Como foi lido (leia antes do resto)

- **Planalto** (`planalto.gov.br`): a conexão direta por linha de comando foi recusada pelo servidor ("connection reset"). Não contornei. Abri as páginas pela ferramenta de leitura (WebFetch), pedindo a citação literal de cada artigo com a nota de redação, e conferi com a cópia local `~/Developer/leis-brasil/federal/` (que sozinha não vale como leitura). Onde a ferramenta devolveu a frase literal, marquei `[li na fonte]`.
- **CNJ** (`atos.cnj.jus.br`): HTML oficial do Provimento 149/2023 (Código Nacional de Normas, texto compilado) lido direto, com as notas de cada redação.
- **registrocivil.org.br**: a página é montada por JavaScript e tem reCAPTCHA. Sem rodar o JavaScript, só dá pra ler o título e a descrição da página. **Não li** preços, prazos nem regras do portal. Não contornei.
- **ON-RCPN** (`onrcpn.org.br`): HTML lido direto.

## 1. Quem pode pedir

- `[li na fonte]` Lei 6.015/1973, art. 17, caput: "Qualquer pessoa pode requerer certidão do registro sem informar ao oficial ou ao funcionário o motivo ou interesse do pedido." URL: https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm
- `[li na fonte]` Lei 6.015, art. 18, caput (redação da Lei 9.807/1999): a certidão é lavrada "independentemente de despacho judicial", ressalvados os arts. 45, 57, § 7º, e 95, parágrafo único, e deve mencionar o livro de registro ou o documento arquivado.
- `[li na fonte]` Provimento CNJ 149/2023, art. 113: é livre o acesso às informações do Registro Civil por certidões de breve relato, "independentemente de requerimento ou de identificação do requerente". URL: https://atos.cnj.jus.br/atos/detalhar/5243
- `[li na fonte]` Provimento 149, art. 114: certidões em geral, inclusive de inteiro teor, pedidas pelo próprio interessado, representante legal ou procurador com poderes especiais saem sem autorização do juiz. § 1º: pedida por terceiro e com dado sensível, só com autorização do juízo. § 2º: depois da morte do titular, parentes em linha reta recebem sem autorização judicial.
- `[li na fonte]` Provimento 149, art. 116, §§ 1º a 3º: define dado sensível (LGPD), restrito (arts. 45 e 95 da Lei 6.015, Lei 8.560/1992, mudança de nome ou sexo de pessoa trans) e sigiloso (art. 57, § 7º, da Lei 6.015).
- `[li na fonte]` Provimento 149, art. 117: a certidão de inteiro teor "sempre depende de requerimento escrito" com firma reconhecida, ou assinatura digital ICP-Brasil, ou assinatura gov.br, ou assinatura conferida com o documento de identidade original. § 1º: sem firma reconhecida se assinado diante do oficial. § 2º: o requerimento pode ir por e-mail ou pela CRC, assinado digitalmente. § 3º: o requerimento diz quem pede, o motivo do inteiro teor, o grau de parentesco com o registrado e se ele já morreu.
- `[li na fonte]` Provimento 149, art. 118: "Não é necessário requerimento ou autorização judicial para emissão de certidão de óbito em nenhuma de suas modalidades."
- Tipo: **sem prazo**.

## 2. Onde pedir e em quanto tempo

- `[li na fonte]` Lei 6.015, art. 19, caput (redação da Lei 6.216/1975): a certidão é lavrada em inteiro teor, em resumo ou em relatório conforme quesitos, "não podendo ser retardada por mais de 5 (cinco) dias". Tipo: **legal**. O texto diz "5 dias", sem dizer se úteis.
- `[li na fonte]` Lei 6.015, art. 19, § 6º (incluído pela Lei 14.382/2022): o interessado pode "solicitar a qualquer serventia certidões eletrônicas relativas a atos registrados em outra serventia", pelo Sistema Eletrônico dos Registros Públicos (Serp).
- `[li na fonte]` Provimento 149, arts. 229 a 232: a Central de Informações de Registro Civil das Pessoas Naturais (CRC) é o sistema eletrônico que interliga os cartórios de registro civil, com localização de registros e pedido de certidões (art. 231, I e III). É "organizada e mantida pelo ON-RCPN" (art. 230, redação do Provimento 180/2024). A adesão é obrigatória pra todos os cartórios de registro civil (art. 232, § 1º, redação do Provimento 180/2024).
- `[li na fonte]` Provimento 149, art. 239, caput: achado o registro, o consulente pode pedir a certidão, que, "pagos os emolumentos, as custas e os encargos administrativos devidos", fica disponível na CRC, em formato eletrônico, "em prazo não superior a cinco dias úteis". Tipo: **regulamento**.
- `[li na fonte]` Art. 239, § 2º: as certidões eletrônicas ficam disponíveis na CRC "pelo prazo de 30 dias corridos, vedado o envio por intermédio de correio eletrônico convencional (e-mail)". Tipo: **regulamento**.
- `[li na fonte]` Art. 239, § 3º (redação do Provimento 180/2024): pedida a certidão eletrônica num cartório diferente daquele onde está o registro (art. 19, § 6º, da Lei 6.015), o interessado paga os emolumentos dos registradores envolvidos, salvo gratuidade. Art. 231-A, § 1º (incluído pelo Provimento 180/2024): se o ato é gratuito por lei federal, ninguém cobra.
- `[li na fonte]` Art. 239, § 4º: o interessado pode pedir a qualquer cartório integrante da CRC que a certidão eletrônica "seja materializada em papel e assinada fisicamente", com os emolumentos devidos.
- `[li na fonte]` Art. 240: os cartórios de registro civil devem atender pedidos de certidão "por via postal, telefônica, eletrônica, ou pela Central", pagos os emolumentos e a remessa.
- `[li na fonte]` Site do ON-RCPN (https://onrcpn.org.br/): o menu tem o item "Registro Civil Plataforma de Serviços", que leva a `https://registrocivil.org.br/`, e um item "Certidão Eletrônica".
- `[li na fonte, só o cabeçalho]` registrocivil.org.br: título "Registro Civil - Portal Oficial" e descrição da página: "O portal do registro civil nacional é o meio oficial para a obtenção de segunda via de certidões de nascimento, casamento e óbito." O resto não li (JavaScript e reCAPTCHA).
- `[terceiro]` Páginas de consulados do Itamaraty (gov.br/mre, vistas só no resultado de busca de 29/11/2026) indicam o pedido no cartório emissor ou pelo registrocivil.org.br, e um deles diz que o serviço eletrônico é privado, sem relação com o consulado. Não abri essas páginas.

## 3. Digital ou papel

- `[li na fonte]` Lei 6.015, art. 19, § 5º (redação da Lei 14.382/2022): as certidões "serão fornecidas eletronicamente, com uso de tecnologia que permita a sua impressão pelo usuário" e a identificação segura da autenticidade, dispensada a materialização pelo oficial.
- `[li na fonte]` Art. 19, § 7º (incluído pela Lei 14.382/2022): a certidão impressa (§ 5º) e a certidão eletrônica (§ 6º) "terão validade e fé pública".
- `[li na fonte]` Art. 19, § 2º (redação da Lei 14.382/2022): as certidões do registro civil mencionam a data em que foi lavrado o assento.
- `[li na fonte]` Provimento 149, art. 239, § 1º: a certidão eletrônica sai em PDF/A ou XML, com certificado digital ICP-Brasil e código de rastreamento.
- Tipo: **sem prazo**.

## 4. Quando é de graça

- `[li na fonte]` Lei 6.015, art. 30, caput (redação da Lei 9.534/1997): "Não serão cobrados emolumentos pelo registro civil de nascimento e pelo assento de óbito, bem como pela primeira certidão respectiva."
- `[li na fonte]` Art. 30, § 1º (redação da Lei 9.534/1997): "Os reconhecidamente pobres estão isentos de pagamento de emolumentos pelas demais certidões extraídas pelo cartório de registro civil."
- `[li na fonte]` Art. 30, § 2º: o estado de pobreza "será comprovado por declaração do próprio interessado ou a rogo", e, no caso de analfabeto, com a assinatura de duas testemunhas.
- `[li na fonte]` Art. 30, § 3º (incluído pela Lei 9.534/1997): "A falsidade da declaração ensejará a responsabilidade civil e criminal do interessado."
- `[li na fonte]` Art. 30, § 4º (incluído pela Lei 11.789/2008): é proibido pôr nas certidões gratuitas do § 1º "expressões que indiquem condição de pobreza".
- `[li na fonte]` Lei 9.534/1997, arts. 1º e 5º: deu a redação acima ao art. 30 da Lei 6.015 e ao art. 45 da Lei 8.935/1994 ("São gratuitos os assentos do registro civil de nascimento e o de óbito, bem como a primeira certidão respectiva"; parágrafo único: pros reconhecidamente pobres, não se cobram as certidões). URL: https://www.planalto.gov.br/ccivil_03/leis/l9534.htm. Não conferi se o art. 45 da Lei 8.935 mudou depois.
- `[li na fonte]` Código Civil, art. 1.512, parágrafo único: a habilitação pro casamento, o registro e a primeira certidão são isentos de selos, emolumentos e custas "para as pessoas cuja pobreza for declarada, sob as penas da lei". Ou seja, a primeira certidão de casamento não é gratuita pra todos, como a de nascimento e a de óbito. URL: https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm
- `[li na fonte]` Provimento 149, art. 239, § 5º (redação do Provimento 180/2024): pra gratuidade, "a hipossuficiência deve ser declarada pelo próprio interessado ao oficial do registro, de forma física ou eletrônica", nos termos de Instrução Técnica de Normalização do ON-RCPN (a ITN não li). § 6º: fora da gratuidade, os encargos administrativos seguem valores fixados por cada Corregedoria-Geral de Justiça.
- Tipo: **sem prazo**.

## 5. "Certidão atualizada"

- `[li na fonte]` Provimento 149, art. 515-I, § 3º (incluído pelo Provimento 153/2023): pro pedido de alteração de sobrenome no registro civil, "considera-se atualizada a certidão do registro civil expedida há, no máximo, 90 (noventa) dias". Tipo: **regulamento**.
- `[li na fonte]` Provimento 149, art. 541, parágrafo único: no registro de união estável, quando o registrador exige as certidões dos assentos (prazo de 15 dias pra apresentar, inciso I), "Considera-se atualizada a certidão expedida há, no máximo, 90 dias". Tipo: **regulamento**.
- `[li na fonte]` Provimento 149, art. 518, § 6º, I e II: na mudança de prenome e gênero, pede "certidão de nascimento atualizada" e "certidão de casamento atualizada", sem dizer os dias nesse artigo.
- **Não achei** lei federal nem norma do CNJ que dê um prazo de validade geral pra certidão de nascimento, casamento ou óbito. A certidão diz a data do assento (Lei 6.015, art. 19, § 2º). O prazo de "emitida há menos de X dias" pedido por banco, órgão ou consulado fora desses procedimentos é **prática** de quem pede, até onde li.
- `[terceiro]` Um consulado (Nova York, pelo resumo da busca) aceita certidões digitais só por 90 dias.

## Não verificado

- Conteúdo do portal registrocivil.org.br (página em JavaScript com reCAPTCHA): preços, prazos de entrega pelo correio, como se faz a declaração de pobreza no portal.
- Valor dos emolumentos e dos encargos administrativos em cada estado.
- A Instrução Técnica de Normalização do ON-RCPN sobre a declaração de hipossuficiência.
- Se os "5 dias" do art. 19 da Lei 6.015 são úteis ou corridos.
- Prazo de entrega da certidão em papel pelo correio.
- Certidão de registro feito no exterior, em consulado: fora do escopo.
- Redação atual do art. 45 da Lei 8.935/1994 (li só a redação dada pela Lei 9.534/1997).
- Se todo órgão aceita a certidão eletrônica impressa pelo usuário: a lei diz que ela tem validade e fé pública, mas não conferi a prática de cada órgão.

## Conferência de 11/12/2026

- Prov. CNJ 221/2026, art. 2º, § 3º (https://atos.cnj.jus.br/atos/detalhar/6875): no ato gratuito deve constar "isento de emolumentos", sem menção à hipossuficiência. O cuidado que dizia que a certidão gratuita é igual às outras foi corrigido.
