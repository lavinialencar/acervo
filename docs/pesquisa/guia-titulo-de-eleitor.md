# Guia "Título de eleitor: tirar e regularizar", pesquisa, consulta em 29/11/2026

Pesquisa nova (guia só do site, tipo 2). As leis foram lidas no Planalto pelo WebFetch, pedindo a citação literal de cada dispositivo, porque a conexão direta (curl) com o Planalto caiu por tempo esgotado. Cada trecho foi conferido palavra por palavra com a cópia local em `~/Developer/leis-brasil/federal/` (Código Eleitoral, Lei 6.091/1974 e Lei 9.504/1997 em texto compilado; Lei 7.444/1985 e Lei 15.358/2026 em texto original). Única diferença encontrada: no art. 7º do Código Eleitoral, o Planalto escreve "até 30 (trinta) dias" e a cópia local escreve "até trinta dias"; o sentido é o mesmo.

## Bloqueios (TSE e TREs)

O site do TSE e os sites dos Tribunais Regionais Eleitorais recusaram a leitura automatizada em 29/11/2026, com erro 403 ("Access Denied"), tanto pelo curl quanto pelo WebFetch. **Não li** estas páginas e não contornei o bloqueio:

1. `https://www.tse.jus.br/servicos-eleitorais/autoatendimento-eleitoral` (403 no curl e no WebFetch)
2. `https://www.tse.jus.br/eleitor/titulo-de-eleitor` (403)
3. `https://www.tse.jus.br/servicos-eleitorais/certidoes/certidao-de-quitacao-eleitoral` (403)
4. TRE-SC, notícia "Saiba como justificar sua ausência após as Eleições 2026" (403 no curl e no WebFetch)
5. TRE-SP, "Tira-dúvidas dos eleitores" e "Justificativa eleitoral" (403)
6. TRE-PR, notícia "Cadastro Eleitoral reabre na terça-feira (3)" (403)
7. TRE-MG, "Justificativa" (403)

Também não achei serviço do TSE no catálogo do gov.br: os endereços `gov.br/pt-br/servicos/emitir-certidao-de-quitacao-eleitoral` e parecidos deram 404, e a busca do gov.br não trouxe resultado no HTML. "Não achei" não prova que não exista.

Por isso, o que depende do TSE (canais, datas de 2026, situação "suspenso", biometria) entra como `[terceiro]`: vem de notícias de órgãos públicos que não são a Justiça Eleitoral (Agência Senado e Agência Brasil), que citam o TSE, e de uma página da Polícia Federal. Nada disso foi lido na norma do TSE.

## Fontes abertas

1. Constituição Federal, arts. 14 e 15, Planalto: `https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm`
2. Código Eleitoral (Lei 4.737/1965), texto compilado, Planalto: `https://www.planalto.gov.br/ccivil_03/leis/l4737compilado.htm`; e o texto original, para ler o inciso revogado do art. 7º: `https://www.planalto.gov.br/ccivil_03/leis/l4737.htm`
3. Lei 6.091/1974, Planalto: `https://www.planalto.gov.br/ccivil_03/leis/l6091.htm`
4. Lei 9.504/1997 (Lei das Eleições), Planalto: `https://www.planalto.gov.br/ccivil_03/leis/l9504.htm`
5. Lei 7.444/1985 (alistamento por processamento eletrônico), Planalto: `https://www.planalto.gov.br/ccivil_03/leis/1980-1988/l7444.htm`
6. Polícia Federal, "Documentação necessária" do passaporte, seção "Situação eleitoral" (atualizada em 14/01/2026): `https://www.gov.br/pf/pt-br/assuntos/passaporte/documentacao/lista-brasileiro`
7. `[terceiro]` Agência Senado, "Faltou à eleição? Saiba como justificar e evitar multas" (31/08/2026): `https://www12.senado.leg.br/noticias/materias/2026/08/31/faltou-a-eleicao-saiba-como-justificar-e-evitar-multas`
8. `[terceiro]` Rádio Senado, "Eleitores têm até 60 dias para justificar ausência nas eleições" (28/10/2026): `https://www12.senado.leg.br/radio/1/noticia/2026/10/28/eleitores-tem-ate-60-dias-para-justificar-ausencia-nas-eleicoes`
9. `[terceiro]` Agência Brasil, "Eleitor pode justificar ausência no segundo turno até 8 de janeiro" (26/10/2026): `https://agenciabrasil.ebc.com.br/radioagencia-nacional/politica/audio/2026-10/eleitor-pode-justificar-ausencia-no-segundo-turno-ate-8-de-janeiro`
10. `[terceiro]` Agência Brasil, "Eleições 2026: e-Título permite justificar ausência pelo celular" (04/10/2026): `https://agenciabrasil.ebc.com.br/politica/noticia/2026-10/eleicoes-2026-e-titulo-permite-justificar-ausencia-pelo-celular`
11. `[terceiro]` Agência Brasil, "Justiça Eleitoral reabre cadastro e retoma serviços ao eleitor" (03/11/2026): `https://agenciabrasil.ebc.com.br/justica/noticia/2026-11/justica-eleitoral-reabre-cadastro-e-retoma-servicos-ao-eleitor`

As notícias 7 a 11 foram baixadas e lidas no texto. Elas são de órgãos públicos, mas não são a norma nem a página de serviço da Justiça Eleitoral, por isso ficam como `[terceiro]`.

## Quem tira o título e quando

- `[li na fonte]` CF, art. 14, § 1º: alistamento e voto são "I - obrigatórios para os maiores de dezoito anos;" e "II - facultativos para: a) os analfabetos; b) os maiores de setenta anos; c) os maiores de dezesseis e menores de dezoito anos." Tipo: legal.
- `[li na fonte]` CF, art. 14, § 2º: "Não podem alistar-se como eleitores os estrangeiros e, durante o período do serviço militar obrigatório, os conscritos." Tipo: legal.
- `[li na fonte]` Código Eleitoral, art. 8º: o brasileiro nato que não se alistar até os 19 anos, ou o naturalizado que não se alistar até um ano depois de adquirir a nacionalidade, fica sujeito a multa. Parágrafo único (Lei 9.041/1995): "Não se aplicará a pena ao não alistado que requerer sua inscrição eleitoral até o centésimo primeiro dia anterior à eleição subseqüente à data em que completar dezenove anos." Tipo: legal.
- `[li na fonte]` Lei 9.504/1997, art. 91: "Nenhum requerimento de inscrição eleitoral ou de transferência será recebido dentro dos cento e cinqüenta dias anteriores à data da eleição." Tipo: legal.
- `[li na fonte]` Lei 7.444/1985, art. 5º, § 2º: o requerimento de inscrição "será instruído com um dos seguintes documentos": carteira de identidade; certificado de quitação do serviço militar; carteira de órgão de fiscalização profissional criado por lei federal; certidão de idade extraída do Registro Civil; instrumento público que mostre a idade mínima de 18 anos e a qualificação; documento que mostre a nacionalidade brasileira. Sem nota de revogação. Tipo: sem prazo.
- `[terceiro]` Agência Brasil (03/11/2026): a Justiça Eleitoral reabriu o cadastro em todo o país na terça-feira, 3 de novembro de 2026; voltam a ser pedidos o primeiro título, a transferência, a atualização de dados e a regularização. Canais: Autoatendimento Eleitoral, no portal do TSE, ou cartórios, centrais e postos de atendimento. Pela internet, o eleitor escolhe o serviço, preenche o requerimento e anexa a documentação; "Em alguns casos, a Justiça Eleitoral poderá exigir comparecimento presencial." O cadastro "estava fechado desde 7 de maio" para as Eleições 2026.
- `[terceiro]` Agência Brasil (04/10/2026): menores que completavam 16 anos até a data da eleição puderam se alistar.

## Faltou à eleição: justificativa e multa

- `[li na fonte]` Lei 6.091/1974, art. 16, caput: "O eleitor que deixar de votar por se encontrar ausente de seu domicílio eleitoral deverá justificar a falta, no prazo de 60 (sessenta) dias, por meio de requerimento dirigido ao Juiz Eleitoral de sua zona de inscrição, que mandará anotar o fato, na respectiva folha individual de votação." Sem nota de redação. Tipo: legal.
- `[li na fonte]` Lei 6.091/1974, art. 16, § 2º: "Estando no exterior, no dia em que se realizarem eleições, o eleitor terá o prazo de 30 (trinta) dias, a contar de sua volta ao País, para a justificação." Tipo: legal.
- `[li na fonte]` Código Eleitoral, art. 7º, caput (redação da Lei 4.961/1966): "O eleitor que deixar de votar e não se justificar perante o juiz eleitoral até 30 (trinta) dias após a realização da eleição, incorrerá na multa de 3 (três) a 10 (dez) por cento sobre o salário-mínimo da região, imposta pelo juiz eleitoral e cobrada na forma prevista no art. 367." Tipo: legal. Nota: o Código fala em 30 dias e a Lei 6.091/1974, posterior, em 60 dias para quem estava fora do domicílio. O guia mostra as duas, cada uma com a sua lei, e diz o prazo que o TSE divulga (60 dias, `[terceiro]`). Não li norma que diga qual das duas prevalece.
- `[terceiro]` Agência Senado (31/08/2026): segundo a Resolução TSE 23.759/2026, há uma justificativa para cada turno; no dia da eleição, pelo e-Título ou em postos da Justiça Eleitoral; depois, até 3 de dezembro de 2026 (1º turno) e até 8 de janeiro de 2027 (2º turno), pelo serviço nos sites do TSE e dos TREs ou por pedido entregue ou enviado pelos Correios ao cartório. A multa pode ser paga pelo Autoatendimento Eleitoral, pelo e-Título ou no cartório.
- `[terceiro]` Rádio Senado (28/10/2026): "ainda tem 60 dias, a contar da data de cada turno"; 1º turno até 3 de dezembro, 2º turno até 8 de janeiro de 2027; canais e-Título, autoatendimento nos sites da Justiça Eleitoral ou qualquer cartório eleitoral; é preciso comprovar o motivo (atestado médico, comprovante de viagem), e quem analisa é o juízo eleitoral; cada turno tem justificativa separada.
- `[terceiro]` Agência Brasil (26/10/2026): mesmas datas, "As informações são do Tribunal Superior Eleitoral (TSE)"; pela internet, os comprovantes são anexados ao requerimento; quem estava fora do país pode justificar em cartório em até 30 dias depois do retorno.
- `[terceiro]` Agência Brasil (04/10/2026): no dia da eleição, o e-Título usa a geolocalização e dispensa documento; essa modalidade "estará disponível somente para os títulos em situação regular ou suspensa".
- Observação minha, sem fonte que explique: 25/10/2026 mais 60 dias não dá 8/1/2027. Não sei por que a data do 2º turno é essa (pode haver regra de contagem na resolução do TSE, que não li). Por isso o guia **não calcula** a data dos 60 dias.
- Valor da multa: as notícias citam um valor em reais por turno para 2026. **Não entra no guia**: não li a norma do TSE que fixa o valor (regra do brief: valor só da norma lida).

## O que fica impedido sem quitação

- `[li na fonte]` Código Eleitoral, art. 7º, § 1º: sem a prova de que votou na última eleição, pagou a multa ou se justificou, o eleitor não pode: I, inscrever-se em concurso ou prova para cargo ou função pública, nem tomar posse; II, receber vencimentos, remuneração, salário ou proventos de função ou emprego público, autárquico ou paraestatal, e de entidades mantidas ou subvencionadas pelo governo, "correspondentes ao segundo mês subseqüente ao da eleição"; III, participar de concorrência pública ou administrativa da União, estados, DF, municípios e autarquias; "V - obter passaporte ou carteira de identidade;"; VI, renovar matrícula em estabelecimento de ensino oficial ou fiscalizado pelo governo; VII, praticar ato que exija quitação do serviço militar ou do imposto de renda. Tipo: legal.
- `[li na fonte]` **Achado:** o inciso IV do art. 7º, § 1º, aparece no Planalto como "(Revogado pela Lei nº 14.690, de 2023)". No texto original (`l4737.htm`), o inciso IV era: "obter empréstimos nas autarquias, sociedades de economia mista, caixas econômicas federais ou estaduais, nos institutos e caixas de previdência social, bem como em qualquer estabelecimento de crédito mantido pelo governo, ou de cuja administração este participe, e com essas entidades celebrar contratos;". Ou seja, desde a Lei 14.690/2023 a falta de quitação eleitoral **não está mais na lista** de impedimentos para empréstimo em banco público. Não li a Lei 14.690/2023 em si, só a nota de revogação no Código.
- `[li na fonte]` Código Eleitoral, art. 7º, § 2º: maiores de 18 anos sem prova de alistamento (salvo os dispensados) também não podem praticar esses atos. Tipo: legal.
- `[li na fonte]` Código Eleitoral, art. 7º, § 4º (Lei 13.165/2015): o impedimento do passaporte "não se aplica ao eleitor no exterior que requeira novo passaporte para identificação e retorno ao Brasil." Tipo: legal.
- `[li na fonte]` Lei 9.504/1997, art. 11, § 7º (Lei 12.034/2009): "A certidão de quitação eleitoral abrangerá exclusivamente a plenitude do gozo dos direitos políticos, o regular exercício do voto, o atendimento a convocações da Justiça Eleitoral para auxiliar os trabalhos relativos ao pleito, a inexistência de multas aplicadas, em caráter definitivo, pela Justiça Eleitoral e não remitidas, e a apresentação de contas de campanha eleitoral." Tipo: sem prazo.
- `[li na fonte]` Polícia Federal, "Situação eleitoral": "Para verificar se há pendências eleitorais, o solicitante deve consultar o site do Tribunal Superior Eleitoral" (sigla TSE na página) "e observar o teor da certidão emitida". Comprovam regularidade: comprovantes de votação, de pagamento de multa ou de justificativa; certidão circunstanciada do cartório eleitoral; título, e-Título ou Declaração de Alistamento emitidos depois da última eleição. Sem nenhum deles, a pessoa procura um cartório eleitoral.
- `[terceiro]` Agência Brasil (03/11/2026): a certidão de quitação eleitoral é emitida pelo portal do TSE.

## Cancelamento e suspensão

- `[li na fonte]` Código Eleitoral, art. 7º, § 3º (Lei 7.663/1988): "Realizado o alistamento eleitoral pelo processo eletrônico de dados, será cancelada a inscrição do eleitor que não votar em 3 (três) eleições consecutivas, não pagar a multa ou não se justificar no prazo de 6 (seis) meses, a contar da data da última eleição a que deveria ter comparecido." Tipo: legal.
- `[li na fonte]` Código Eleitoral, art. 71, causas de cancelamento: I, infração dos arts. 5º e 42; II, suspensão ou perda dos direitos políticos; III, pluralidade de inscrição; IV, falecimento; "V - deixar de votar em 3 (três) eleições consecutivas." (Lei 7.663/1988); "VI - a prisão provisória, em quaisquer de suas modalidades." (incluído pela Lei 15.358/2026). Tipo: legal.
- `[li na fonte]` **Achado:** a Lei 15.358, de 24/03/2026 (Marco Legal do Combate ao Crime Organizado), art. 40, incluiu o inciso VI no art. 71 (prisão provisória como causa de cancelamento) e um inciso IV no art. 5º do Código Eleitoral ("as pessoas recolhidas a estabelecimento prisional, enquanto perdurar a privação de liberdade, ainda que sem condenação definitiva" não podem alistar-se). Li a nota "Incluído pela Lei nº 15.358, de 2026" no art. 71 do Planalto; o art. 5º, IV, e o art. 40 da Lei 15.358 li só na cópia local. A lei entra em vigor na publicação (art. 44, cópia local). Não verifiquei se há decisão do STF sobre esses incisos.
- `[li na fonte]` Código Eleitoral, art. 71, § 4º (Lei 4.961/1966): havendo fraude comprovada no alistamento, o TRE ordena a revisão do eleitorado, "com o cancelamento de ofício das inscrições correspondentes aos títulos que não forem apresentados à revisão." Tipo: legal. É a base legal do cancelamento de quem não comparece a uma revisão; como a revisão com biometria é feita hoje, não li (TSE bloqueado).
- `[li na fonte]` CF, art. 15: "É vedada a cassação de direitos políticos, cuja perda ou suspensão só se dará nos casos de: I - cancelamento da naturalização por sentença transitada em julgado; II - incapacidade civil absoluta; III - condenação criminal transitada em julgado, enquanto durarem seus efeitos; IV - recusa de cumprir obrigação a todos imposta ou prestação alternativa, nos termos do art. 5º, VIII; V - improbidade administrativa, nos termos do art. 37, § 4º." Tipo: legal.
- `[terceiro]` Agência Senado (31/08/2026): na contagem das três eleições, "cada turno é considerado uma eleição independente"; quem tiver o título cancelado pode regularizar junto à Justiça Eleitoral.

## Segunda via e e-Título

- `[li na fonte]` Código Eleitoral, art. 52, caput: "No caso de perda ou extravio de seu título, requererá o eleitor ao juiz do seu domicílio eleitoral, até 10 (dez) dias antes da eleição, que lhe expeça segunda via." Sem nota de redação. Tipo: legal.
- `[li na fonte]` Polícia Federal, "Situação eleitoral": aceita o "Título de eleitor, ou e-Título, ou Declaração de Alistamento Eleitoral" como comprovação, impresso ou no formato e-Título.
- `[terceiro]` Agência Brasil (03/11/2026): o aplicativo e-Título serve para consultar informações eleitorais e acessar a versão digital do documento.

## Transferência (pedido do brief, para o guia mudei-de-endereco)

- Não consegui abrir nenhuma página do TSE sobre transferência (403). A Agência Brasil (03/11/2026, `[terceiro]`) diz que a transferência de domicílio eleitoral voltou a ser pedida em 3/11/2026, pelo Autoatendimento Eleitoral ou nos cartórios, e que o cadastro estava fechado desde 7 de maio de 2026. Isso reforça, por terceiro, a data de 7/5/2026 do guia `mudei-de-endereco`, mas não substitui a leitura da Resolução TSE 23.760/2026.

## Não verificado

- Todas as páginas do TSE e dos TREs listadas em "Bloqueios" (403).
- Resolução TSE 23.659/2021 (cadastro eleitoral) e Resolução TSE 23.759/2026 (citada pela Agência Senado para as justificativas de 2026): não abri o texto.
- O valor atual da multa por turno e a base de cálculo que o TSE usa hoje.
- A lista de documentos que a Justiça Eleitoral pede hoje no primeiro título (por exemplo, comprovante de residência e documento militar).
- Por que o prazo de justificativa do 2º turno de 2026 vai até 8/1/2027.
- Como é feita hoje a revisão do eleitorado com biometria e o que a pessoa leva para regularizar depois dela.
- O que significa, no cadastro do TSE, a situação "suspenso" (a Constituição diz quando os direitos políticos são suspensos, mas não li a explicação do TSE sobre o status).
- Se há decisão do STF sobre os incisos incluídos pela Lei 15.358/2026 nos arts. 5º e 71 do Código Eleitoral.
- O texto da Lei 14.690/2023 em si (li só a nota de revogação no Código Eleitoral).

## Conferência de 11/12/2026

- A Emenda Constitucional 142, de 3/12/2026, incluiu o inciso III-A no art. 15 da Constituição (prisão provisória, durante o recolhimento). Agora são 6 casos de perda ou suspensão dos direitos políticos. Passo do app corrigido.
- Lei 6.091/1974, art. 7º: o prazo de 60 dias do 1º turno de 2026 acabou em 3/12/2026. FAQ e passo do app passam a dizer que esse prazo acabou; o do 2º turno vai até 8/1/2027 (Agência Senado) e vira passado em 9/1/2027.
