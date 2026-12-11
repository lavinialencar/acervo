# Guia "União estável: como fazer" (site) : pesquisa, consulta em 29/11/2026

Pesquisa nova, feita pro guia do site `uniao-estavel-como-fazer`. O app Acervo ainda não tem este guia.

## Método

1. Todas as normas foram abertas na fonte oficial em 29/11/2026: Planalto (Código Civil, Lei 6.015/1973, Lei 14.382/2022, CPC, Lei 8.935/1994, Constituição) e o portal de atos do CNJ (Provimento 149/2023 e Resolução 175/2013), mais a página de notícias do STF com a tese do Tema 1.236.
2. A ferramenta de leitura com resumo (WebFetch) se recusou a transcrever os artigos e devolveu paráfrase, que pela regra do AGENTS.md conta como terceiro. Por isso baixei a página oficial de cada norma (HTML do Planalto e do CNJ) e li o texto dos artigos direto. O Planalto só respondeu por HTTP/1.1.
3. A página do Provimento 149/2023 no CNJ mostra o texto compilado com as versões antigas e novas lado a lado. Quando há duas versões do mesmo parágrafo, usei a que traz a nota "(redação dada pelo Provimento ...)". A página lista alterações até o Provimento 259, de 05/11/2026, e traz notas de provimentos de 2026, então está atualizada. Não abri o PDF compilado que a mesma página oferece.
4. A cópia local `~/Developer/leis-brasil/federal/` não foi usada como fonte.

## O que caracteriza a união estável

1. `[li na fonte]` Código Civil, art. 1.723, caput: "É reconhecida como entidade familiar a união estável entre o homem e a mulher, configurada na convivência pública, contínua e duradoura e estabelecida com o objetivo de constituição de família." URL: https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm. Tipo: sem prazo. O artigo não fixa tempo mínimo de convivência.
2. `[li na fonte]` Art. 1.723, § 1º: a união estável não se constitui se houver os impedimentos do art. 1.521 (os mesmos do casamento: parentes próximos, pessoa casada etc.), mas o impedimento de pessoa casada (inciso VI) não se aplica se a pessoa casada estiver separada de fato ou judicialmente. § 2º: as causas suspensivas do art. 1.523 não impedem a união estável.
3. `[li na fonte]` Art. 1.724: deveres de lealdade, respeito e assistência, e de guarda, sustento e educação dos filhos.
4. `[li na fonte]` Art. 1.727: relações não eventuais entre pessoas impedidas de casar são concubinato, não união estável.
5. `[li na fonte]` Constituição, art. 226, § 3º: reconhece a união estável como entidade familiar e manda a lei facilitar sua conversão em casamento. URL: https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm.
6. `[li na fonte]` Casais do mesmo sexo: o Provimento CNJ 149/2023, art. 537, caput, diz que o registro é da união estável "mantida entre o homem e a mulher, ou entre duas pessoas do mesmo sexo". A Resolução CNJ 175/2013, art. 1º, proíbe recusar a conversão de união estável em casamento entre pessoas do mesmo sexo. URLs: https://atos.cnj.jus.br/atos/detalhar/5243 e https://atos.cnj.jus.br/atos/detalhar/1754. Observação: o texto do Código Civil e da Constituição ainda fala em "homem e mulher"; a Resolução 175 cita, nos considerandos, a ADPF 132 e a ADI 4277 do STF, que eu não li.

## Formalizar: escritura no tabelionato ou termo no registro civil

1. `[li na fonte]` Provimento 149/2023, art. 537, caput: o registro da união estável é **facultativo**. § 1º: o registro "confere efeitos jurídicos à união estável perante terceiros".
2. `[li na fonte]` Art. 537, § 3º: os títulos que podem ir a registro são: (I) sentença de reconhecimento ou de dissolução; (II) escritura pública declaratória de reconhecimento; (III) escritura pública de dissolução, nos termos do art. 733 do CPC; (IV) termo declaratório de reconhecimento ou de dissolução feito no registro civil, exigido advogado ou defensor público no caso de dissolução. A lista não inclui contrato particular feito no Brasil (o art. 94-A, § 2º, da Lei 6.015 só fala de instrumento particular lavrado no exterior).
3. `[li na fonte]` Escritura: Lei 8.935/1994, art. 8º: "É livre a escolha do tabelião de notas, qualquer que seja o domicílio das partes ou o lugar de situação dos bens objeto do ato ou negócio." Art. 9º: o tabelião não pratica atos fora do município da sua delegação. URL: https://www.planalto.gov.br/ccivil_03/leis/l8935.htm.
4. `[li na fonte]` Termo declaratório: Provimento 149, art. 538, caput: declaração por escrito de **ambos** os companheiros perante o registro civil "de sua livre escolha", com as cláusulas admitidas nos outros títulos, inclusive a escolha do regime de bens (art. 1.725 do CC), e a declaração de que não há termo anterior. § 1º: o termo fica arquivado no cartório e os companheiros recebem certidão. § 3º: o registro do termo depende de requerimento conjunto. § 5º: é proibido lavrar termo se já houver um anterior dos mesmos companheiros; o oficial consulta a CRC antes. § 7º: a certidão do termo serve pra partilha de bens nos órgãos de registro, respeitada a exigência de escritura pública quando a lei exige (ex. art. 108 do CC).
5. `[li na fonte]` Valor do termo: art. 538, § 6º: enquanto o estado não tiver lei própria, o termo declaratório (de reconhecimento ou de dissolução) custa **50% do valor da habilitação de casamento**, e o procedimento de certificação eletrônica também 50%. Não é um número em reais: depende da tabela do estado. Lei 10.169/2000, art. 1º: os estados e o DF fixam os emolumentos dos cartórios. URL: https://www.planalto.gov.br/ccivil_03/leis/l10169.htm. Tipo: regulamento (para a regra dos 50%).
6. `[li na fonte]` Registro no Livro E: Lei 6.015/1973, art. 94-A (incluído pela Lei 14.382/2022): sentenças, termos declaratórios, escrituras e distratos de união estável são registrados no **Livro E** do registro civil onde os companheiros têm ou tiveram a última residência. Do registro constam: data; nome, estado civil, data de nascimento, profissão, CPF e residência dos companheiros; nome dos pais; data e cartório dos registros de nascimento, casamentos e uniões anteriores e óbitos de cônjuges ou companheiros anteriores; dados da sentença ou da escritura; regime de bens; nome que passam a ter. URL: https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm. O Provimento 149, art. 539, repete a regra e acrescenta a data do termo e o cartório.
7. `[li na fonte]` Art. 94-A, § 1º, da Lei 6.015 e art. 545 do Provimento: **não se registra no Livro E** a união estável de pessoa casada, ainda que separada de fato, salvo se separada judicial ou extrajudicialmente, ou se a união foi declarada por sentença transitada em julgado. (Isso é sobre o registro. O CC, art. 1.723, § 1º, admite a união estável de quem está separado de fato.)
8. `[li na fonte]` Provimento 149, art. 541: se o título não trouxer o estado civil e os dados dos registros anteriores, o registrador pede certidões atualizadas em 15 dias; considera-se atualizada a certidão expedida há no máximo 90 dias. Tipo: regulamento.
9. `[li na fonte]` Provimento 149, art. 546: toda certidão do registro de união estável no Livro E traz o aviso de que esse registro **não produz os efeitos da conversão em casamento**.
10. `[li na fonte]` Datas de início e fim: Provimento 149, art. 537, §§ 4º e 5º: o registro só mostra data de início ou fim se ela vier de sentença, do procedimento de certificação eletrônica, ou de escritura ou termo em que a data coincide com a da lavratura e os companheiros declaram isso. Fora disso, o campo sai como "não informado".
11. `[li na fonte]` Certificação eletrônica: Provimento 149, art. 553: procedimento facultativo no registro civil pra fazer constar as datas de início e fim; o pedido pode ser eletrônico ou não (§ 1º); vale qualquer prova (§ 2º); o registrador entrevista os companheiros e testemunhas (§ 3º); se negar, cabe pedir suscitação de dúvida em 15 dias da ciência (§ 7º). Tipo: regulamento.

## Pela internet (e-Notariado)

1. `[li na fonte]` Provimento 149, art. 284, parágrafo único (incluído pelo Provimento 181/2024): todos os tabeliães de notas devem prestar o serviço de atos notariais eletrônicos. Art. 286: requisitos: videoconferência notarial pra captar o consentimento, concordância das partes, assinatura digital das partes exclusivamente pelo e-Notariado, assinatura do tabelião com certificado ICP-Brasil. Art. 287: plataforma e-Notariado, www.e-notariado.org.br. Art. 309: "Outros atos eletrônicos poderão ser praticados com a utilização do sistema e-Notariado". Art. 289: a competência observa a circunscrição territorial da delegação do tabelião.
2. O Provimento **não cita a escritura de união estável pelo nome** na seção do e-Notariado. As regras de competência específicas que achei são pra imóvel (art. 302), ata notarial e procuração (art. 303). Que a escritura de união estável cabe no e-Notariado é leitura do art. 309, não texto expresso. `[não verifiquei]` qual tabelionato pode lavrar a escritura de união estável a distância.
3. `[não verifiquei]` se o termo declaratório no registro civil pode ser feito a distância. O art. 538 não diz.

## Regime de bens

1. `[li na fonte]` Código Civil, art. 1.725: "Na união estável, salvo contrato escrito entre os companheiros, aplica-se às relações patrimoniais, no que couber, o regime da comunhão parcial de bens." Tipo: sem prazo.
2. `[li na fonte]` Mudar o regime depois: Provimento 149, art. 547: os dois companheiros podem pedir a alteração direto no registro civil, pessoalmente ou por procuração pública. § 2º: com certidão de interdição positiva, só na Justiça. § 3º: com proposta de partilha ou certidões positivas (distribuidores, Justiça do Trabalho, protesto), precisa de advogado ou defensor. § 4º: o novo regime vale da averbação em diante e não retroage (se for comunhão universal, alcança os bens existentes, ressalvado terceiro). § 6º: pode ser pedido em registro civil de livre escolha. § 7º: custa o valor da habilitação de casamento, enquanto não houver lei estadual. Art. 548: documentos: certidões do distribuidor cível e de execução fiscal, de protesto, da Justiça do Trabalho e de interdições, dos últimos cinco anos do local de residência, e proposta de partilha ou declaração de que não querem partilhar ou de que não há bens.
3. `[li na fonte]` Maiores de 70 anos: página oficial de notícias do STF, 01/02/2024, com a tese do Tema 1.236: "Nos casamentos e uniões estáveis envolvendo pessoa maior de 70 anos, o regime de separação de bens previsto no artigo 1.641, II, do Código Civil, pode ser afastado por expressa manifestação de vontade das partes mediante escritura pública". A mesma página diz que quem já vive em união estável pode mudar o regime por escritura pública, com efeito só pra frente. URL: https://noticias.stf.jus.br/postsnoticias/separacao-de-bens-em-casamento-de-pessoas-acima-de-70-anos-nao-e-obrigatoria-decide-stf/. Li a tese na página do tribunal; não li o acórdão.

## Sobrenome

1. `[li na fonte]` Lei 6.015, art. 57, § 2º (redação da Lei 14.382/2022): os conviventes em união estável **registrada** no registro civil podem incluir o sobrenome do companheiro a qualquer tempo. § 3º-A: a volta ao nome de solteiro é feita pela averbação da extinção da união estável no registro.

## Conversão em casamento

1. `[li na fonte]` Código Civil, art. 1.726: conversão "mediante pedido dos companheiros ao juiz e assento no Registro Civil".
2. `[li na fonte]` Lei 6.015, art. 70-A (incluído pela Lei 14.382/2022): a conversão é pedida pelos companheiros ao registro civil da sua residência (caput); segue o rito da habilitação do casamento e os proclamas dizem que é conversão (§ 1º); por procuração, só procuração pública com prazo máximo de **30 dias** (§ 2º); o assento é lavrado sem autorização judicial e sem cerimônia (§ 3º), no Livro B (§ 4º); depende de não haver impedimento e segue as regras de regime de bens (§ 5º); a data de início da união só aparece se houve certificação eletrônica (§ 6º); a morte de um deles durante a habilitação não impede, se o pedido estiver em termos (§ 7º). Tipo: legal (procuração de 30 dias).
3. `[li na fonte]` Provimento 149, art. 550: mantém-se o regime que existia na conversão, salvo pacto antenupcial (§ 1º); novo regime exige pacto, salvo comunhão parcial, que pede declaração expressa (§ 2º); a separação obrigatória por idade (art. 1.641, II) não se aplica se não era obrigatória na data de início indicada (§ 3º). Art. 551: a conversão no cartório é facultativa; a via judicial continua possível.

## Dissolução

1. `[li na fonte]` CPC (Lei 13.105/2015), art. 733: divórcio, separação e extinção consensual de união estável, "não havendo nascituro ou filhos incapazes", podem ser feitos por escritura pública; § 1º: não depende de homologação judicial; § 2º: o tabelião só lavra com advogado ou defensor público. URL: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm.
2. `[li na fonte]` Provimento 149, art. 537, § 3º, IV: termo declaratório de dissolução no registro civil, com advogado ou defensor público.
3. `[li na fonte]` Provimento 149, art. 537, § 6º, redação do Provimento 202, de 19/08/2025: havendo nascituro ou filhos incapazes, a dissolução é possível pela via extrajudicial "desde que devidamente comprovada a prévia resolução judicial de todas as questões referentes à guarda, visitação e alimentos deles". (A redação anterior exigia sentença judicial. O CPC, art. 733, ainda fala em "não havendo nascituro ou filhos incapazes".)
4. `[li na fonte]` Provimento 149, art. 544: não é preciso ter registrado a união pra registrar a dissolução. Art. 537, § 7º: é proibida a representação de companheiro por curador ou tutor, salvo autorização judicial.

## União estável é estado civil?

1. `[li na fonte]` Nenhuma das normas lidas diz que a união estável é estado civil. O que as normas fazem: a Lei 6.015, art. 94-A, II, manda anotar no registro o **estado civil** de cada companheiro como dado à parte; o Provimento 149, art. 111, manda pôr na qualificação de quem assina no tabelionato "o estado civil; a existência de união estável", como dois itens separados. A Lei 6.015, art. 33, parágrafo único, chama o Livro E de livro "para inscrição dos demais atos relativos ao estado civil"; não tiro disso nenhuma conclusão, porque a lei não diz que a união estável é estado civil.

## Não verificado

1. Tempo mínimo de convivência e se precisa morar junto: o CC não fixa tempo; não li jurisprudência sobre isso.
2. Se o termo declaratório no registro civil pode ser feito a distância.
3. Qual tabelionato pode lavrar a escritura de união estável pelo e-Notariado (o Provimento não cita esse ato pelo nome).
4. Valor da escritura e do termo em cada estado.
5. Lista de documentos que tabelionatos e registros pedem na prática (RG, comprovante de residência etc.): só conferi os dados exigidos pelo art. 94-A da Lei 6.015.
6. ADPF 132 e ADI 4277 do STF (união de pessoas do mesmo sexo): citadas na Resolução CNJ 175, não lidas.
7. O acórdão do Tema 1.236 do STF: li só a tese na página de notícias do tribunal.
8. Herança do companheiro, pensão por morte e inclusão em plano de saúde: fora do escopo, não pesquisado.
9. Como os cartórios aplicam juntos o art. 1.726 do CC (pedido ao juiz) e o art. 70-A da Lei 6.015 (pedido no registro civil); registro só os dois textos.

## Conferência de 11/12/2026

- e-notariado.org.br devolve 403 (desafio anti-robô). O link do passo do e-Notariado foi trocado por https://www.notariado.org.br/e-notariado/, que abre e é o que os outros guias usam.
