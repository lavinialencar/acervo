# Guia "Auxílio por incapacidade e perícia do INSS", pesquisa, consulta em 29/11/2026

Pesquisa nova (guia só do site, tipo 2). O antigo auxílio-doença hoje se chama auxílio por incapacidade temporária; a Lei 8.213/1991 ainda usa o nome antigo nos arts. 59 a 63. Toda norma abaixo foi aberta na fonte oficial em 29/11/2026, salvo onde está escrito o contrário.

Método: o Planalto recusou download direto (curl, conexão derrubada). Li pelo WebFetch pedindo trecho literal de cada dispositivo e conferi palavra por palavra com a cópia local em `~/Developer/leis-brasil/federal/` (baixada em 13/10/2026). Onde as duas batem, o fato está `[li na fonte]`. As páginas do INSS e do gov.br abriram direto.

Fontes abertas:

1. Lei 8.213/1991, texto compilado no Planalto: `https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm`
2. Decreto 3.048/1999 (Regulamento da Previdência Social), Planalto: `https://www.planalto.gov.br/ccivil_03/decreto/d3048.htm`
3. INSS, página "Auxílio por incapacidade temporária" (atualizada em 20/08/2026): `https://www.gov.br/inss/pt-br/direitos-e-deveres/beneficios-por-incapacidade/auxilio-por-incapacidade-temporaria`
4. gov.br, serviço "Solicitar Auxílio por Incapacidade Temporária" (última modificação 26/10/2026): `https://www.gov.br/pt-br/servicos/solicitar-beneficio-por-incapacidade-temporaria-auxilio-doenca`
5. gov.br, serviço de prorrogação (última modificação 20/08/2026): `https://www.gov.br/pt-br/servicos/solicitar-pericia-de-prorrogacao-e-transformacao-de-especie`
6. gov.br, serviço "Apresentar Recurso Ordinário (Inicial)" (última modificação 19/08/2026): `https://www.gov.br/pt-br/servicos/apresentar-recurso-ordinario-inicial`
7. Agência Gov (EBC), notícia do MPS e do INSS de 24/03/2026 sobre o Novo Atestmed: `https://agenciagov.ebc.com.br/noticias/202603/novo-atestmed-acelera-a-decisao-de-analise-de-beneficios-por-incapacidade-temporaria`

Bloqueios:
- `https://www.gov.br/previdencia/pt-br/assuntos/atestmed` e o PDF `https://www.gov.br/previdencia/pt-br/assuntos/atestmed/passo-a-passo-atestmed.pdf` devolveram "Conteúdo Restrito, é necessário autenticar". Não li.
- A Portaria Conjunta MPS/INSS 13/2026 no `in.gov.br` derrubou a conexão (socket hang up). Não li o texto da portaria.
- Decreto 3.048/1999 no Planalto: a ferramenta só alcançou até o art. 120 (página grande demais). O art. 305 (prazo geral de recurso) **não foi lido**. O prazo de recurso abaixo vem do art. 78, § 7º, do mesmo decreto, da Lei 8.213 e das páginas do INSS.

## Quem tem direito

- `[li na fonte]` Lei 8.213/1991, art. 59, caput: o benefício é devido ao segurado que, cumprida a carência quando for o caso, ficar incapacitado para o seu trabalho ou para a sua atividade habitual **por mais de 15 dias consecutivos**. Texto original, sem nota. Tipo: sem prazo (é requisito).
- `[li na fonte]` Decreto 3.048/1999, art. 71, caput (Decreto 10.410/2020): mesma regra, "por mais de quinze dias consecutivos".
- `[li na fonte]` Lei 8.213/1991, art. 59, § 1º (Lei 13.846/2019): não é devido a quem se filiar ao RGPS já portador da doença ou da lesão, "exceto quando a incapacidade sobrevier por motivo de progressão ou agravamento". Repetido no Decreto 3.048, art. 71, § 1º.
- `[li na fonte]` INSS, página do auxílio: requisitos "Possuir qualidade de segurado" e comprovar, em perícia médica, a incapacidade temporária por mais de 15 dias consecutivos. A página não detalha o conceito de qualidade de segurado (não verifiquei o art. 15 da Lei 8.213 no Planalto nesta rodada).

## Carência

- `[li na fonte]` Lei 8.213/1991, art. 25, I: carência de **12 contribuições mensais** para o auxílio. INSS, página: "Em regra, cumprir carência de 12 contribuições mensais." Tipo: legal.
- `[li na fonte]` Lei 8.213/1991, art. 26, II (Lei 13.135/2015): não há carência em caso de **acidente de qualquer natureza ou causa**, de **doença profissional ou do trabalho**, e das doenças da lista dos Ministérios da Saúde e da Previdência, atualizada a cada 3 anos.
- `[li na fonte]` INSS, página: a isenção cita o "Rol de doenças e afecções especificadas nas Portarias Interministeriais MTP/MS nº 22, de 31/08/2022 e nº 15, de 03/07/2026", com itens como tuberculose ativa, neoplasia maligna e cardiopatia grave. Não li as portarias em si; a lista completa está na página do INSS.
- `[li na fonte]` Lei 8.213/1991, art. 27-A (Lei 13.846/2019): quem **perdeu a qualidade de segurado** e voltou a contribuir precisa contar, a partir da nova filiação, com **metade** da carência do art. 25, I (ou seja, 6 das 12 contribuições). Tipo: legal.

## Quem paga os primeiros 15 dias

- `[li na fonte]` Lei 8.213/1991, art. 60, § 3º (Lei 9.876/1999): nos **primeiros 15 dias consecutivos** de afastamento por doença, a **empresa** paga ao segurado empregado o salário integral. Decreto 3.048, art. 75, caput, repete. Tipo: legal.
- `[li na fonte]` Lei 8.213/1991, art. 60, caput (Lei 9.876/1999): para o **empregado**, o benefício é devido a partir do **16º dia** do afastamento; para os **demais segurados**, desde a data do início da incapacidade. Nota: a página do Planalto mostra também a redação da MP 664/2014 (31º dia), que não é a vigente.
- `[li na fonte]` Decreto 3.048/1999, art. 72, II (Decreto 10.410/2020): para os demais segurados, desde o início da incapacidade, "desde que o afastamento seja superior a quinze dias".
- `[li na fonte]` Lei 8.213/1991, art. 60, § 4º: a empresa com serviço médico próprio ou em convênio faz o exame e abona as faltas dos 15 primeiros dias, e só encaminha à perícia do INSS quando a incapacidade passa de 15 dias. Decreto, art. 75, §§ 1º e 2º, repete.
- `[li na fonte]` Decreto 3.048/1999, art. 75, § 3º: se o segurado pedir novo benefício pela mesma doença **em até 60 dias** da cessação do anterior, a empresa fica desobrigada de pagar de novo os 15 primeiros dias. § 4º: quem volta ao trabalho e se afasta de novo pela mesma doença em até 60 dias do retorno tem o benefício desde o novo afastamento. Tipo: regulamento.
- `[li na fonte]` Lei 8.213/1991, art. 63, caput (LC 150/2015): o empregado, inclusive o doméstico, em gozo do benefício é considerado pela empresa e pelo empregador doméstico **como licenciado**.

## Prazo pra pedir sem perder dias

- `[li na fonte]` Lei 8.213/1991, art. 60, § 1º: quando requerido por segurado afastado **por mais de 30 dias**, o benefício é devido **a contar da data da entrada do requerimento**. Decreto 3.048, art. 72, III, repete ("após o trigésimo dia do afastamento"). Tipo: legal. Ou seja: o direito não se perde, mas os dias entre o 16º e o pedido deixam de ser pagos se o pedido vier depois do 30º dia.

## Como pedir no Meu INSS

- `[li na fonte]` gov.br, "Solicitar Auxílio por Incapacidade Temporária": entrar no Meu INSS com CPF e senha, pesquisar "Benefício por incapacidade" e escolher "Pedir Novo Benefício". Também há o telefone 135 e atendimento presencial agendado. Conta gov.br nível bronze, prata ou ouro. Serviço gratuito. Acompanhamento em "Consultar Pedidos". "Durante a análise, você poderá ser chamado para perícia médica."
- `[li na fonte]` Mesma página, documentos: identificação (RG, CIN, CNH ou CTPS), CPF, e "Laudo, relatório e/ou atestado", legível e sem rasuras. Representante: termo de tutela, curatela ou guarda e procuração (modelo do INSS ou pública).
- `[li na fonte]` INSS, página do auxílio: o requerimento "pode ser feito de forma totalmente on-line", via ATESTMED, pelo site ou app Meu INSS.

## Atestmed (análise documental) e perícia presencial

- `[li na fonte]` Lei 8.213/1991, art. 60, § 11-A (Lei 14.724/2023, redação da Lei 15.265/2025): o exame médico-pericial "poderá ser realizado com o uso de tecnologia de telemedicina ou por análise documental", conforme regulamento.
- `[li na fonte]` Art. 60, § 14 (Lei 14.441/2022): ato do Ministro pode dispensar o parecer conclusivo da perícia; nesse caso a concessão é feita por análise documental, "incluídos atestados ou laudos médicos", pelo INSS.
- `[li na fonte]` Art. 60, § 11-F (Lei 15.265/2025): a duração do benefício concedido por análise documental "não poderá exceder ao prazo de 30 (trinta) dias". § 11-G: benefícios com duração maior ficam sujeitos a perícia presencial ou por telemedicina. § 11-I: o prazo de 30 dias "poderá ser excepcionalizado por ato do Poder Executivo federal, de forma justificada e por prazo determinado". Tipo: legal.
- `[li na fonte]` INSS, página do auxílio (20/08/2026): "O prazo máximo de duração do benefício por incapacidade temporária concedido via ATESTMED é de até 90 dias." A página não diz se é somado.
- `[li na fonte]` Agência Gov, 24/03/2026 (conteúdo do MPS e do INSS): a Portaria Conjunta MPS/INSS 13, de 23/03/2026, criou o Novo Atestmed; o prazo máximo passou "dos atuais 60 dias para até 90 dias". É notícia oficial, não o texto da norma.
- `[terceiro]` Sites jurídicos e de notícias (Barbieri Advogados, COAD, Previdenciarista, portal da indústria) dizem que a ampliação pra 90 dias está na Portaria Conjunta MPS/INSS 14/2026, de caráter excepcional e transitório, prorrogada por 365 dias pela Portaria Conjunta 43/2026, e que a Portaria Conjunta 54/2026 criou um pedido de reanálise após indeferimento. Não li nenhuma dessas portarias.
- `[li na fonte]` INSS, página do auxílio, o que o atestado precisa conter: "Identificação do segurado"; "Código da Classificação Internacional de Doenças (CID) ou descrição da doença"; "Data da emissão do atestado"; "Tempo estimado de repouso ou afastamento"; "Assinatura e identificação do profissional que emitiu o atestado". E: "A documentação anexada pelo requerente deve estar legível e sem rasuras". Tipo: regulamento (é exigência do órgão; a norma de base, a Portaria Conjunta 13/2026, não foi lida).
- `[li na fonte]` gov.br, serviço do auxílio: o atestado deve ter nome completo do paciente, data de emissão, período estimado de repouso, assinatura e carimbo do profissional com CRM, CRO ou RMS (pode ser eletrônica) e informação sobre a doença ou CID.
- `[li na fonte]` INSS, página: "A perícia médica presencial será exigida apenas em algumas situações previstas em lei." Em internação hospitalar ou restrição ao leito, há perícia hospitalar ou domiciliar, com documentos comprobatórios.
- `[li na fonte]` Lei 8.213/1991, art. 101, § 5º (Lei 13.457/2017): é assegurado atendimento domiciliar e hospitalar pela perícia médica e social do INSS ao segurado com dificuldade de locomoção, quando o deslocamento lhe impuser ônus desproporcional.

## Duração, prorrogação e convocação

- `[li na fonte]` Lei 8.213/1991, art. 60, § 8º (Lei 13.457/2017): sempre que possível, a concessão fixa o **prazo estimado** de duração. § 9º: sem prazo fixado, o benefício **cessa após 120 dias** da concessão ou reativação, **exceto se o segurado pedir prorrogação** ao INSS. Decreto 3.048, art. 78, §§ 1º e 4º (Decreto 10.410/2020), repete. Tipo: legal.
- `[li na fonte]` Decreto 3.048/1999, art. 78, § 2º (Decreto 8.691/2016): se o prazo for insuficiente, o segurado pode pedir prorrogação "na forma estabelecida pelo INSS". § 3º: a comunicação da concessão traz as informações pra pedir a prorrogação. § 6º: dá pra desistir do pedido de prorrogação antes do exame.
- `[li na fonte]` gov.br, serviço de prorrogação: "O pedido deve ser feito nos últimos 15 dias antes do encerramento do auxílio-doença." Canais: Meu INSS ("Benefício por Incapacidade"), 135, presencial agendado. Gratuito. Resposta em até 45 dias corridos. "Durante a análise, você poderá ser chamado para perícia médica." Tipo: regulamento (forma fixada pelo INSS, conforme o art. 78, § 2º, do decreto).
- `[li na fonte]` Agência Gov, 24/03/2026: no Novo Atestmed, a prorrogação pode ser pedida nos 15 dias antes do fim e passa por perícia presencial. Notícia oficial, não a norma.
- `[li na fonte]` Lei 8.213/1991, art. 60, § 10 (Lei 13.457/2017): quem recebe o benefício pode ser convocado a qualquer momento para avaliação. Art. 101, caput (Lei 14.441/2022): é obrigado a se submeter ao exame, "sob pena de suspensão do benefício".
- `[li na fonte]` Art. 60, § 15 (Lei 15.157/2025): segurados com síndrome da imunodeficiência adquirida, doença de Alzheimer, doença de Parkinson e esclerose lateral amiotrófica são dispensados da avaliação do § 10. § 16: perícia de segurado com aids com pelo menos um infectologista.
- `[não verifiquei]` Art. 60, § 6º, só na cópia local (não reconferido no Planalto): quem volta a exercer atividade que garanta subsistência pode ter o benefício cancelado. Não entra como passo.
- `[li na fonte]` Decreto 3.048/1999, art. 79: o segurado sem recuperação para a atividade habitual passa por reabilitação profissional, e o benefício é mantido até ser considerado reabilitado (§ 1º). Lido por trecho curto no Planalto. A cópia local da Lei 8.213, art. 62, § 1º, acrescenta "ou, quando considerado não recuperável, seja aposentado por invalidez", mas não reconferi esse trecho no Planalto.

## Recurso

- `[li na fonte]` Lei 8.213/1991, art. 60, § 11 (Lei 13.457/2017): quem não concordar com o resultado da avaliação pode recorrer **no prazo máximo de 30 dias** ao Conselho de Recursos do Seguro Social, com análise por perito diverso do que indeferiu.
- `[li na fonte]` Decreto 3.048/1999, art. 78, § 7º (Decreto 10.410/2020): "no prazo de trinta dias, recurso da decisão proferida pela Perícia Médica Federal perante o Conselho de Recursos". O trecho não diz de quando conta.
- `[li na fonte]` INSS, página do auxílio: recurso "no prazo de 30 dias, a contar da data da ciência da decisão", pelo Meu INSS ou em agência, com "Atendimento Específico" agendado pela Central 135.
- `[li na fonte]` gov.br, "Apresentar Recurso Ordinário (Inicial)": serve pra contestar decisão administrativa do INSS; vai à Junta de Recursos, 1ª instância do CRPS; prazo de 30 dias "após tomar conhecimento do resultado"; no Meu INSS, buscar "Recurso ordinário"; documentos: identificação, CPF, razões do recurso por escrito e documentos de apoio. Gratuito. Tipo: regulamento.

## Valor

- Lei 8.213/1991, art. 61: renda de 91% do salário de benefício. **Não entra no guia** (regra do brief: não calcular valor).

## Não verificado

- O texto da Portaria Conjunta MPS/INSS 13/2026 (regras do Atestmed) e das Portarias 14, 15, 43 e 54/2026. Só sei por terceiro que a 14 ampliou o limite pra 90 dias de forma transitória, a 43 prorrogou essa ampliação e a 54 criou um pedido de reanálise.
- Se o limite de 90 dias do Atestmed é somado entre pedidos diferentes e até quando vale a ampliação. A página do INSS não diz.
- Se o empregado doméstico segue a regra dos 15 primeiros dias pagos pelo empregador. A lei fala em "empresa" e "segurado empregado"; não conferi norma sobre o doméstico.
- Uma lista oficial do que levar no dia da perícia presencial. A página do serviço lista os documentos do pedido, não os do dia da perícia.
- O art. 305 do Decreto 3.048/1999 (prazo geral de recurso e contrarrazões): a página do Planalto não carregou até ele.
- O art. 15 da Lei 8.213/1991 (manutenção da qualidade de segurado, o "período de graça"): não reconferido no Planalto nesta rodada.
- O que acontece com quem falta à perícia marcada no pedido inicial: não achei na página do serviço.
