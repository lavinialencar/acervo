# Guia "Prova de vida do INSS", pesquisa, consulta em 29/11/2026

Pesquisa nova (guia só do site, tipo 2). Toda fonte abaixo foi aberta em 29/11/2026, salvo onde está escrito o contrário.

Como li:

1. Lei no Planalto: o Planalto derrubou a conexão direta (curl devolveu "Connection reset by peer"). Li pelo WebFetch, pedindo a citação literal de cada trecho, e conferi palavra por palavra com a cópia local em `~/Developer/leis-brasil/federal/`. Todas as citações bateram. A página da Lei 8.212 consolidada tem 362.219 caracteres; o art. 69 foi lido no trecho a partir do caractere 295.000.
2. Páginas do INSS, da Secom e do Governo Digital no gov.br: baixadas inteiras com curl e lidas no texto, com a data de publicação e de atualização que cada uma mostra.
3. **Diário Oficial bloqueou:** as Portarias PRES/INSS 1.408/2022, MPS 723/2024 e MPS 83/2025 no `in.gov.br` (links que as próprias páginas do INSS dão) devolveram a página de erro 404 no curl e "socket hang up" no WebFetch. Não contornei. O que vem dessas portarias aqui é o que as páginas do INSS e da Secom dizem sobre elas.

Fontes abertas:

1. Lei 8.212/1991, art. 69 (consolidada), Planalto: `https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm`
2. Lei 14.199/2021, Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/L14199.htm`
3. INSS, "Prova de Vida: confira Perguntas & Respostas" (publicada em 20/05/2026, atualizada em 01/10/2026): `https://www.gov.br/inss/pt-br/assuntos/prova-de-vida-confira-as-perguntas-respostas-sobre-o-procedimento`
4. INSS, "Prova de vida não foi suspensa: é anual e por cruzamento de dados" (15/01/2025, atualizada em 28/10/2026): `https://www.gov.br/inss/pt-br/noticias/prova-de-vida-nao-foi-suspensa-e-obrigatoria-e-por-cruzamento-de-dados`
5. INSS, "Confira como é a nova prova de vida no INSS" (20/03/2024, atualizada em 26/10/2026): `https://www.gov.br/inss/pt-br/noticias/inss-regulamenta-nova-prova-de-vida`
6. INSS, "Prova de vida do INSS é feita por cruzamento de dados" (26/10/2023, atualizada em 26/10/2026): `https://www.gov.br/inss/pt-br/noticias/prova-de-vida-do-inss-e-feita-por-cruzamento-de-dados`
7. INSS, "Comparecimento às urnas vale como Prova de Vida automática no INSS" (18/09/2026): `https://www.gov.br/inss/pt-br/assuntos/noticias/comparecimento-as-urnas-vale-como-prova-de-vida-automatica-no-inss`
8. INSS, "Voto no segundo turno também vale como Prova de Vida no INSS" (19/10/2026): `https://www.gov.br/inss/pt-br/assuntos/noticias/voto-no-segundo-turno-tambem-vale-como-prova-de-vida-no-inss`
9. INSS, "Aposentadorias lideraram a comprovação de vida do INSS nas eleições de 2026" (25/11/2026): `https://www.gov.br/inss/pt-br/assuntos/noticias/aposentadorias-lideraram-a-comprovacao-de-vida-do-inss-nas-eleicoes-de-2026`
10. INSS, "Comprovação de Vida" de quem mora no exterior (12/01/2026, atualizada em 29/01/2026): `https://www.gov.br/inss/pt-br/direitos-e-deveres/acordos-internacionais/comprovacao-de-vida-para-beneficiarios-que-moram-no-exterior`
11. INSS, "INSS não envia SMS com número de telefone para prova de vida. É golpe!" (09/01/2025, atualizada em 28/10/2026): `https://www.gov.br/inss/pt-br/noticias/beneficiarios-e-servidores-do-inss-estao-recebendo-sms-de-prova-de-vida-e-golpe`
12. INSS, "Alerta de golpe: INSS não está fazendo prova de vida em casa" (09/05/2024, atualizada em 28/10/2026): `https://www.gov.br/inss/pt-br/noticias/alerta-de-golpe-inss-nao-esta-fazendo-prova-de-vida-em-casa`
13. INSS, "INSS não vai bloquear benefício sem prova de vida" (19/03/2024, atualizada em 28/10/2026): `https://www.gov.br/inss/pt-br/noticias/inss-nao-vai-bloquear-beneficio-sem-prova-de-vida`
14. Secom, "INSS suspende bloqueio do benefício por falta de prova de vida por seis meses" (17/01/2025): `https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2025/janeiro/inss-suspende-bloqueio-do-beneficio-por-falta-de-prova-de-vida-por-seis-meses`
15. Governo Digital, "Prova de Vida" no aplicativo gov.br: `https://www.gov.br/governodigital/pt-br/identidade/prova-de-vida`

Lidas e deixadas de fora por serem antigas e contrariarem as páginas de 2024 a 2026: INSS, "Perguntas e Respostas" em PDF (`https://www.gov.br/inss/pt-br/noticias/prova-de-vida/FAQProvadeVida.pdf`, sem data, fala em "a partir de 2023" e em contagem pelo mês de aniversário); "Prova de vida e renovação da senha bancária" (2020, atualizada em 2021); "Realizar Prova de Vida (Situações Excepcionais)" (2018, atualizada em 2020); notícias "Prova de Vida" (2019) e "Portaria altera data de início..." (2021).

## A lei (Lei 8.212/1991, art. 69, § 8º, na redação da Lei 14.199/2021)

- `[li na fonte]` § 8º, caput: "Aquele que receber benefício realizará anualmente, no mês de aniversário do titular do benefício, a" "comprovação de vida, preferencialmente por meio de atendimento eletrônico com uso de biometria, ou outro meio" "definido pelo INSS que assegure a identificação inequívoca do beneficiário, implementado pelas instituições" "financeiras pagadoras dos benefícios, observadas as seguintes disposições:". Tipo: legal. Na página consolidada do Planalto, a nota mais recente do § 8º e dos incisos é a da Lei 14.199/2021; não há redação posterior.
- `[li na fonte]` § 8º, I: "a prova de vida e a renovação de senha serão efetuadas pelo beneficiário, preferencialmente no mesmo ato," "mediante identificação por funcionário da instituição financeira responsável pelo pagamento, quando não realizadas por" "atendimento eletrônico com uso de biometria;".
- `[li na fonte]` § 8º, II: "a prova de vida poderá ser realizada por representante legal ou por procurador do beneficiário," "legalmente cadastrado no INSS;". III: revogado.
- `[li na fonte]` § 8º, IV: "os órgãos competentes deverão dispor de meios alternativos que garantam a realização da prova de vida do" "beneficiário com idade igual ou superior a 80 (oitenta) anos ou com dificuldade de locomoção, inclusive por meio de" "atendimento domiciliar quando necessário;".
- `[li na fonte]` § 8º, IV-A: "as instituições financeiras deverão, obrigatoriamente, envidar esforços a fim de facilitar e auxiliar o" "beneficiário com idade igual ou superior a 80 (oitenta) anos ou com dificuldade de locomoção, de forma a evitar ao" "máximo o seu deslocamento até a agência bancária e, caso isso ocorra, dar-lhe preferência máxima de atendimento," "para diminuir o tempo de permanência do idoso no recinto e evitar sua exposição a aglomeração;".
- `[li na fonte]` § 8º, IV-B: "a instituição financeira, quando a prova de vida for nela realizada, deverá enviar as informações ao INSS," "bem como divulgar aos beneficiários, de forma ampla, todos os meios existentes para efetuar o procedimento," "especialmente os remotos, a fim de evitar o deslocamento dos beneficiários; e".
- `[li na fonte]` § 8º, V: "o INSS poderá bloquear o pagamento do benefício encaminhado às instituições financeiras até que o" "beneficiário realize a prova de vida, permitida a liberação do pagamento automaticamente pela instituição financeira." Tipo: legal.
- `[li na fonte]` § 11 (Lei 13.846/2019): pra fins do § 8º, o INSS "terá acesso a todos os dados biométricos mantidos e administrados pelos órgãos públicos federais; e" "poderá ter, por meio de convênio, acesso aos dados biométricos:" "da Justiça Eleitoral; e" "de outros entes federativos."
- `[li na fonte]` Lei 14.199/2021: de 2 de setembro de 2021, publicada no DOU de 3/9/2021; art. 4º: "Esta Lei entra em vigor na data de sua publicação." Ementa: medidas alternativas de prova de vida durante o estado de calamidade pública. O art. 1º foi vetado e depois promulgado (suspensão da prova de vida até 31/12/2021), hoje sem efeito prático.

## Como funciona hoje (páginas do INSS)

- `[li na fonte]` INSS, Perguntas & Respostas (atualizada em 01/10/2026): "A Prova de Vida do Instituto Nacional do Seguro Social (INSS) é realizada automaticamente, por meio do batimento das bases governamentais." Os que não foram identificados "estão sendo informados que precisam fazer a comprovação de vida". Tipo: sem prazo.
- `[li na fonte]` Mesma página, pergunta 7, dados usados: acesso ao Meu INSS com o selo ouro; empréstimo consignado feito por reconhecimento biométrico; atualizações no CadÚnico, quando feitas pelo responsável pelo grupo; votação nas eleições; recebimento do benefício com reconhecimento biométrico.
- `[li na fonte]` INSS, "Prova de vida não foi suspensa" (atualizada em 28/10/2026): a prova de vida "é obrigatória e ocorre todo ano como estabelecido na Lei nº 8.212". Desde janeiro de 2023, "o INSS é responsável por fazer o cruzamento de dados com bases governamentais"; "a obrigação da pessoa se dirigir ao banco ou ao INSS para comprovar que está viva não é obrigatória." A lista dessa página soma o atendimento voluntário em agência do INSS e a perícia médica, por telemedicina ou presencial.
- `[li na fonte]` Mesma página, pergunta 3: "Desde a publicação da Portaria MPS Nº 723, de 8 de março de 2024 será utilizado o marco temporal da última prova de vida processada. A partir dessa data o INSS terá 10 meses para identificar interações do cidadão em banco de dados compartilhados para nova comprovação da vida." Tipo: regulamento (portaria, que não consegui ler no DOU).
- `[li na fonte]` Mesma página, pergunta 1: valem os atos "elencados no artigo 2º da Portaria PRES/INSS nº 1.408, de 2 de fevereiro de 2022 realizados ou atualizados nos 10 meses seguintes a data de processamento da última prova de vida."
- `[li na fonte]` INSS, "Comparecimento às urnas" (18/09/2026): o comparecimento eleitoral vale pra prova de vida; o procedimento abrange cerca de 40 milhões de beneficiários, entre aposentadorias, pensões e BPC; quem não vota continua no cruzamento pelo sistema SIRIS, e "O segurado só é convocado a regularizar a situação quando não é encontrada nenhuma fonte que confirme a sua vivacidade." A página diz que a Portaria INSS 1.408/2022 põe a votação entre os critérios.
- `[li na fonte]` INSS, "Voto no segundo turno" (19/10/2026): quem votou no segundo turno de 25/10/2026 pode ter a prova de vida atualizada; o TSE compartilha os dados com o INSS; "A comprovação de vida dos beneficiários não tem qualquer relação com liberação de empréstimo consignado". Se o cruzamento não confirmar, o INSS notifica, e dá pra fazer pelo Meu INSS ou no banco.
- `[li na fonte]` INSS, 25/11/2026: mais de 22,4 milhões de benefícios tiveram a prova de vida renovada pelo voto nas eleições de 2026; dos 31,2 milhões de benefícios em dia com a prova de vida, 72% comprovaram durante as eleições deste ano. (Número informativo; o guia não depende dele.)

## Quem precisa

- `[li na fonte]` INSS, "Confira como é a nova prova de vida" (atualizada em 26/10/2026), pergunta 10: "Todos os benefícios ativos de longa duração do INSS precisam da prova de vida anual. Por exemplo: aposentadorias, pensões e auxílio por incapacidade temporária com duração superior a um ano." Pergunta 11: não precisa pra "benefícios de curta duração com tempo inferior a um ano" e "benefícios concedidos há menos de um ano", "Por exemplo: salário-maternidade, auxílios por incapacidade temporária com duração inferior a um ano, seguro-defeso."
- `[li na fonte]` O BPC entra no cruzamento (páginas de 18/09/2026 e 19/10/2026: "aposentados, pensionistas e beneficiários do Benefício de Prestação Continuada (BPC)").
- `[li na fonte]` INSS, "Prova de vida do INSS é feita por cruzamento de dados" (atualizada em 26/10/2026): "A prova de vida para servidores públicos federais inativos e pensionistas da União é feita somente nos aplicativos Sougov.br e Gov.br ou na agência bancária onde o pagamento é realizado. O procedimento deve ser realizado no mês de aniversário do servidor/beneficiário." É outro sistema, fora do INSS.

## Recebi o aviso: como fazer

- `[li na fonte]` INSS, Perguntas & Respostas (01/10/2026), pergunta 1: o aviso vem "por meio de mensagem de WhatsApp enviada diretamente pelo Governo do Brasil"; "O banco pagador do benefício também envia notificação bancária (pelo aplicativo do banco ou extrato bancário)."
- `[li na fonte]` Pergunta 2: a mensagem verdadeira tem o "selo azul de conta verificada" da conta do Governo do Brasil no WhatsApp, e a mesma mensagem chega "na Caixa Postal do aplicativo gov.br".
- `[li na fonte]` Pergunta 4: "Para fazer a Prova de Vida basta comparecer à sua agência bancária, ou seja, onde recebe o pagamento do benefício, com um documento oficial com foto." "Ou, é possível fazer pelo site ou aplicativo Meu INSS, por meio de biometria facial." "não é preciso ir a uma agência do INSS para realizar o procedimento!" Tipo: sem prazo.
- `[li na fonte]` INSS, "Prova de vida do INSS é feita por cruzamento de dados": a notificação pode vir "via aplicativo Meu INSS, Central 135, e/ou notificação bancária"; "O beneficiário não precisa adquirir produto ou serviço bancário para provar que está vivo."
- `[li na fonte]` Governo Digital: a prova de vida digital no aplicativo gov.br é por reconhecimento facial; "É o órgão que paga seus benefícios que define se você poderá fazer a Prova de Vida digital ou presencialmente."; é preciso ter CNH ou biometria cadastrada no TSE, porque a foto é validada nas bases da Senatran e da Justiça Eleitoral. A lista de órgãos integrados da página não cita o INSS pelo nome (cita a Dataprev). O guia aponta o Meu INSS, que é o que a página do INSS diz.
- Procurador, representante legal e quem tem 80 anos ou mais: só a lei (§ 8º, II, IV e IV-A), acima.

## Como saber se já foi feita

- `[li na fonte]` INSS, Perguntas & Respostas, pergunta 5: "Basta acessar o Meu INSS. A consulta é feita por meio do serviço "Prova de Vida". Se a situação estiver regularizada, a data da última prova de vida aparecerá." "A verificação também pode ser realizada pela Central de Teleatendimento 135, de segunda à sábado, das 7h às 22h."

## O que acontece sem a prova de vida

- `[li na fonte]` Lei 8.212, art. 69, § 8º, V (acima): o INSS "poderá bloquear o pagamento" até a prova de vida, e o banco pode liberar o pagamento automaticamente depois. Tipo: legal.
- `[li na fonte]` INSS, 19/03/2024: a Portaria MPS 723/2024 suspendeu o bloqueio e a suspensão por falta de prova de vida "pelo menos não até 31 de dezembro de 2024".
- `[li na fonte]` Secom, 17/01/2025: a Portaria MPS 83/2025 suspendeu o bloqueio por seis meses, a contar de 1º/01/2025, "e pode ser prorrogada por mais seis meses".
- `[li na fonte]` INSS, "Prova de vida não foi suspensa" (atualizada em 28/10/2026): "Não haverá bloqueio de benefícios por falta de prova de vida. Uma nova portaria foi publicada prorrogando a suspensão de bloqueios." O texto é de janeiro de 2025 e não diz até quando.
- `[li na fonte]` INSS, página do exterior (12/01/2026): quem mora fora faz a comprovação "para evitar o bloqueio do pagamento e a suspensão do benefício".
- Não achei, em página oficial lida, se em 29/11/2026 o bloqueio está suspenso ou não, nem a portaria que vale hoje. O PDF antigo do INSS descreve 60 dias depois do aviso, pesquisa externa, bloqueio por 30 dias, suspensão e cessação depois de 6 meses de suspensão, mas é de 2023 e conta pelo mês de aniversário, o que mudou em 2024. Ficou fora do guia, em "Não verificado".

## Quem mora no exterior (INSS, página de 12/01/2026, atualizada em 29/01/2026)

- `[li na fonte]` "Se você é beneficiário do INSS e reside fora do Brasil, precisa realizar a comprovação de vida uma vez por ano, no mês do seu aniversário, para evitar o bloqueio do pagamento e a suspensão do benefício." Tipo: regulamento.
- `[li na fonte]` Formas: Atestado de Vida no posto consular brasileiro mais próximo; formulário próprio do INSS, pra quem mora em país da Convenção da Haia, "assinado na presença de um notário público local e apostilado pelos órgãos designados no país de residência"; atestado de vida em notário público ou órgão municipal, como Juntas de Freguesia, desde que apostilado; atestado emitido pelo Organismo de Ligação do país acordante.
- `[li na fonte]` Validade: "O atestado ou formulário tem validade de 90 dias", contados da assinatura do documento do Organismo de Ligação, da legalização pela Embaixada ou Consulado, ou do apostilamento (que deve ocorrer em até 30 dias depois do reconhecimento de firma ou da data do documento do órgão municipal). Tipo: regulamento.
- `[li na fonte]` Envio, "uma vez por ano": pelo Meu INSS, serviço "Acordo Internacional - Solicitar Atualização de Atestado de Vida", anexando o documento; ou pelos Correios, pra uma das Agências de Previdência Social de Acordos Internacionais, conforme a residência. "Importante: Não envie por e-mail." Em país sem acordo de Previdência com o Brasil, o envio é pra Coordenação-Geral de Pagamento de Benefícios, em Brasília (endereço na página).

## Golpe

- `[li na fonte]` INSS, Perguntas & Respostas (01/10/2026), pergunta 3: a mensagem do Governo do Brasil "apenas comunica o beneficiário da necessidade de realização da comprovação de vida."; "Em hipótese alguma será pedido dados do cidadão (como CPF ou endereço) ou enviado link direcionado para uma suposta regularização da Prova de Vida."; a mensagem só pergunta se a pessoa deseja continuar recebendo informações do programa. "Desconfie de qualquer mensagem recebida fora da plataforma Gov.BR que solicite acesso para verificar saldos ou atualizar dados."
- `[li na fonte]` Pergunta 6: "O INSS não liga nem vai à residência dos beneficiários para tratar sobre a Prova de Vida e pedir dados pessoais ou qualquer tipo de pagamento."
- `[li na fonte]` INSS, SMS (09/01/2025, atualizada em 28/10/2026): é golpe a mensagem de celular "PREVIDÊNCIA SOCIAL: Seu teste de vida se encontra pendente, evite o bloqueio do seu benefício" com um número de telefone; também é golpe o falso servidor com crachá que vai à casa pra fazer prova de vida. Em dúvida, o INSS orienta anotar nome completo e matrícula do suposto servidor e ligar de graça pro 135.
- `[li na fonte]` INSS, "Alerta de golpe" (09/05/2024, atualizada em 28/10/2026): os falsos servidores "costumam solicitar fotos, dados e documentos"; quem receber a visita não deve atender nem fornecer informações ou documentos, e pode denunciar em `https://gov.br/falabr` ou no 135; "A polícia também pode ser acionada."
- Contradição registrada: o INSS escreveu em 2024 ("Confira como é a nova prova de vida", OBS 2) que "A qualquer momento o INSS poderá realizar visita no endereço cadastrado"; a página de 2026 diz que o INSS não vai à residência pra tratar da prova de vida e pedir dados ou pagamento. O guia usa a de 2026 e a lei (atendimento em casa pra quem tem 80 anos ou mais, quando necessário).

## Conferência com outros textos do repositório

1. O guia `mudei-de-endereco` diz que o INSS usa o endereço "pra mandar convocação, como perícia e prova de vida", com fonte de terceiro. As páginas de 2026 lidas hoje falam em aviso por WhatsApp do Governo do Brasil, pelo banco, pelo Meu INSS e pelo 135, sem citar carta no endereço. Não é contradição direta; só registro.

## Não verificado

- Se em 29/11/2026 o bloqueio por falta de prova de vida está suspenso: a última suspensão lida é a da Portaria MPS 83/2025 (6 meses a partir de 1º/01/2025, prorrogável), e o Diário Oficial bloqueou a leitura das portarias.
- Texto das Portarias PRES/INSS 1.408/2022, MTP 220/2022, MPS 723/2024 e MPS 83/2025: o `in.gov.br` bloqueou.
- Prazo depois do aviso, bloqueio, suspensão e cessação do benefício: o PDF de 2023 do INSS descreve 60 dias, bloqueio por 30 dias e cessação depois de 6 meses de suspensão; não confirmei que valha hoje.
- Como pedir hoje o atendimento em casa que a lei prevê pra quem tem 80 anos ou mais ou dificuldade de locomoção: as páginas do INSS que descrevem o serviço são de 2019 e 2020.
- Se a biometria facial do Meu INSS exige CNH ou biometria do TSE: a página do Governo Digital diz isso do aplicativo gov.br; não achei o mesmo na página do INSS.
- Como cadastrar procurador pra prova de vida hoje: só li a lei.

## Conferência de 31/12/2026

- Bloqueio por falta de prova de vida: relidas a nota da Secom (17/01/2025), que resume a Portaria MPS 83/2025, e as 3 páginas do INSS sobre a prova de vida. Nenhuma diz o que vale depois dos 6 meses de 2025, nem que a suspensão foi prorrogada, nem que o bloqueio voltou.
- Busca no Diário Oficial e nos sites do governo: nenhuma portaria posterior achada. Blogs e portais divergem entre si (um diz que a suspensão foi até julho de 2026, outro que acabou no fim de 2025), sem número de portaria. Nada disso entrou no guia.
- O guia passou a dizer "até 31/12/2026, não achamos", no lugar de "novembro de 2026".
