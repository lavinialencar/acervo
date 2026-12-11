# Guia "Certidão de antecedentes criminais", pesquisa, consulta em 29/11/2026

Pesquisa nova (guia só do site, tipo 2). Toda norma e página abaixo foi aberta em fonte oficial em 29/11/2026, salvo onde está escrito o contrário.

## Como li, e o que bloqueou

1. **Leis no Planalto.** O Planalto derrubou a conexão direta (curl: "Connection reset by peer"). Li pelo WebFetch, pedindo a citação literal de cada artigo em trechos curtos, e conferi palavra por palavra com a cópia local em `~/Developer/leis-brasil/federal/`. Bateram: Lei 12.037/2009, art. 6º; Lei 9.051/1995, arts. 1º e 2º; Lei 14.811/2024, art. 9º (novo art. 59-A do ECA); Lei 7.210/1984, art. 202; Código de Processo Penal, art. 748; Código Penal, arts. 93 e 94.
2. **Páginas oficiais lidas direto (curl, HTML convertido em texto):**
   1. gov.br, serviço "Emitir Certidão de Antecedentes Criminais" (Polícia Federal, última modificação 23/07/2026): `https://www.gov.br/pt-br/servicos/emitir-certidao-de-antecedentes-criminais`
   2. Polícia Federal, "Antecedentes Criminais": `https://www.gov.br/pf/pt-br/assuntos/antecedentes-criminais`
   3. gov.br, serviço "Validar Certidão de Antecedentes Criminais" (Polícia Federal, última modificação 24/07/2026): `https://www.gov.br/pt-br/servicos/validar-certidao-de-antecedentes-criminais`
   4. Conselho da Justiça Federal, notícia "CJF lança sistema de certidão unificada da Justiça Federal" (publicada em 27/06/2024): `https://www.cjf.jus.br/cjf/noticias/2024/junho/cjf-lancara-sistema-de-certidao-unificada-da-justica-federal-durante-o-encontro-nacional-das-secoes-judiciarias`
   5. TRT da 6ª Região, página do Tema 1 de recursos repetitivos do TST: `https://www.trt6.jus.br/portal/jurisprudencia/temas-e-precedentes/14444`, conferida com o PDF da tese no portal do TRT da 3ª Região: `https://portal.trt3.jus.br/internet/jurisprudencia/incidentes-suscitados-irr-iac-arginc-tst/downloads/TST_IRR_Tese_firmada___TEMA_1.pdf`
3. **Bloqueou ou não abriu, sem contornar:**
   1. Formulário da PF, `https://servicos.pf.gov.br/epol-sinic-publico/`: 403 com desafio da Cloudflare ("Just a moment..."). Não li a tela do formulário nem o texto que vem na certidão.
   2. Ministério das Relações Exteriores, página "Apostilamento de documentos" (`https://www.gov.br/mre/pt-br/assuntos/portal-consular/legalizacao-de-documentos/apostilamento-de-documentos`): CAPTCHA de imagem.
   3. Sistema da certidão unificada do CJF, `https://certidao-unificada.cjf.jus.br/`: só carrega com JavaScript; li a notícia do CJF que explica o uso.
4. **Não li:** páginas das Polícias Civis, Institutos de Identificação e Tribunais de Justiça de cada estado (fora do escopo: regra de cada estado); certidões da Justiça Eleitoral e da Justiça Militar; o Código de Processo Penal, art. 809, citado pela PF.

## A certidão da Polícia Federal

- `[li na fonte]` gov.br, Emitir CAC, "O que é?": a "Certidão Antecedentes Criminais" (CAC) "é um documento que retorna a informação de NADA CONSTA quando não houver registro de decisão condenatória com trânsito em julgado em favor da pessoa consultada." (Na página, a sigla vem depois de um traço, que tirei.) Tipo: regulamento.
- `[li na fonte]` gov.br, Emitir CAC: "Não será emitida uma certidão de “consta” neste serviço, pois essa informação dependerá de confirmação presencial junto à Polícia Federal, notadamente em razão do número de homônimos existentes."
- `[li na fonte]` gov.br, Emitir CAC: os dados do SINIC vêm dos Boletins Individuais Criminais (art. 809 do CPP) e registram as etapas da persecução penal, "sendo obrigatoriamente incluídos os crimes de competência da Polícia Judiciária da União e Justiça Federal. Contempla também as informações de Tribunais Superiores, Justiças Estaduais, Polícias Civis e Polícias Penais que em algum momento incluíram no sistema ou enviaram as informações a serem incluídas à Polícia Federal por meio de acordos firmados entre as entidades, não contemplando 100 % (cem por cento) das informações desses outros órgãos de persecução penal, sendo necessário, atualmente, a extração de certidões em cada órgão e de cada ente da federação, tendo em vista a não obrigatoriedade legal de envio de informações de todos os órgãos ao sistema gerido pela Polícia Federal, para a obtenção de informações da Justiça Estadual."
- `[li na fonte]` gov.br, Emitir CAC: "No presente serviço, por força do art. 6º da Lei 12.037/2009, apenas são consideradas, para fins civis, as decisões condenatórias com trânsito em julgado". Lei 12.037/2009, art. 6º (Planalto, sem nota de alteração): "É vedado mencionar a identificação criminal do indiciado em atestados de antecedentes ou em informações não destinadas ao juízo criminal, antes do trânsito em julgado da sentença condenatória." Tipo: legal.
- `[li na fonte]` gov.br, Emitir CAC: "Fornecida para fins civis, a Certidão emitida poderá ser impressa e terá a validade de 90 dias." "Este serviço é gratuito." "Validade do Documento: Válido por 90 dia(s)". Polícia Federal, Antecedentes Criminais: "A certidão é emitida gratuitamente, pela Internet e vale por 90 dias." Tipo: regulamento.
- `[li na fonte]` Polícia Federal, Antecedentes Criminais: "A Certidão de Antecedentes Criminais informa a existência de registros criminais em nome de uma determinada pessoa nos sistemas informatizados da Polícia Federal."
- `[li na fonte]` gov.br, Emitir CAC, "Quem pode utilizar": "Todos os cidadãos."

## Como emitir

- `[li na fonte]` gov.br, Emitir CAC, etapa "Preencher o formulário", canal Web: o botão "Acesse o site" leva a `https://servicos.pf.gov.br/epol-sinic-publico/`. Tempo: "Atendimento imediato". Tipo: regulamento.
- `[li na fonte]` gov.br, Emitir CAC, sistema fora do ar: verificar a rede; liberar pop-ups no navegador; persistindo, escrever pra `suporte.sinic@pf.gov.br`; "Em caso de urgência, buscar o atendimento presencial na unidade descentralizada da Polícia Federal mais próxima de sua região, por meio do setor de atendimento ao público local ou cartório da referida unidade." Em erro do sistema: mensagem pro mesmo e-mail, "descrevendo o erro, se possível com a imagem da tela".
- `[li na fonte]` gov.br, Emitir CAC, observações: "A Certidão de Antecedentes Criminais emitida pela Polícia Federal é fornecida apenas em português." "Se o seu documento foi emitido no Brasil e você irá usá-lo nos Estados Unidos, por exemplo, o seu documento deve ser traduzido e apostilado", com link pra página de apostilamento do Itamaraty (que deu CAPTCHA).
- `[li na fonte]` gov.br, Validar CAC: no endereço `https://servicos.pf.gov.br/epol-sinic-publico/validar-cac`, "preencher o formulário com os dados solicitados (número da certidão)"; "O sistema deverá apresentar uma certidão idêntica, com os mesmos dados preenchidos na Certidão de antecedentes Criminais original." Serviço gratuito, pra "Qualquer cidadão".

## Não saiu pela internet: homônimo ou CPF

- `[li na fonte]` gov.br, Emitir CAC, informações adicionais ao tempo: "Alguns cidadãos não conseguirão emitir a Certidão de antecedentes criminais pela internet porque existem outras pessoas com o mesmo nome (homônimos). Outros podem ter dificuldade por divergências das informações referentes ao CPF com dados contidos na base de dados da Receita Federal." "Nesses casos, o sistema irá gerar um número de protocolo, que deverá ser levado pelo cidadão (ou por um procurador) a uma unidade descentralizada da Polícia Federal, por meio do setor de atendimento ao público local ou cartório da referida unidade. Leve também os documentos originais que você quer que constem da certidão. Depois disso, a certidão vai levar até 15 dias para ficar pronta." Tipo: regulamento.
- `[li na fonte]` gov.br, Emitir CAC, presencial: "Unidades descentralizadas da Polícia Federal em todo o país e no exterior." Dias, horários e agendamento: consultar a unidade.
- `[li na fonte]` Lei 9.051/1995, art. 1º: "As certidões para a defesa de direitos e esclarecimentos de situações, requeridas aos órgãos da administração centralizada ou autárquica, às empresas públicas, às sociedades de economia mista e às fundações públicas da União, dos Estados, do Distrito Federal e dos Municípios, deverão ser expedidas no prazo improrrogável de quinze dias, contado do registro do pedido no órgão expedidor." Art. 2º: o pedido deve trazer "esclarecimentos relativos aos fins e razões do pedido". O gov.br da PF cita a Lei 9.051/95 em "Legislação". Tipo: legal.

## Estados e Justiça Federal

- `[li na fonte]` gov.br, Emitir CAC (trecho citado acima): pra informações da Justiça Estadual, é necessário "a extração de certidões em cada órgão e de cada ente da federação". O guia diz que cada estado tem a sua, sem regra estadual.
- `[li na fonte]` CJF, notícia de 27/06/2024: o CJF lançou "o serviço de emissão de certidão unificada da Justiça Federal". "Nesta primeira etapa, será disponibilizada a emissão e a validação de certidões negativas das áreas criminal, civil e eleitoral dos TRFs das 1ª, 2ª, 3ª, 4ª e 5ª Regiões." Passos: escolher o tipo (criminal, cível ou para fins eleitorais), escolher os TRFs, informar CPF ou CNPJ, nome social opcional, e-mail. "As certidões negativas serão disponibilizadas por download instantâneo, via página, e pelo e-mail do usuário. Caso seja constatada alguma positivação, a certidão será enviada exclusivamente por e-mail ao solicitante no prazo de até seis horas." Validação pelo código, QR Code ou link na certidão. Endereço do sistema: `https://certidao-unificada.cjf.jus.br/`. Tipo: regulamento. **A notícia é de 2024; não conseguimos abrir o sistema (JavaScript) pra ver se hoje inclui outros tribunais.**

## Pena cumprida e reabilitação

- `[li na fonte]` Lei 7.210/1984 (Lei de Execução Penal), art. 202 (sem nota de alteração): "Cumprida ou extinta a pena, não constarão da folha corrida, atestados ou certidões fornecidas por autoridade policial ou por auxiliares da Justiça, qualquer notícia ou referência à condenação, salvo para instruir processo pela prática de nova infração penal ou outros casos expressos em lei." Tipo: legal.
- `[li na fonte]` Código Penal, art. 93 (redação da Lei 7.209/1984): "A reabilitação alcança quaisquer penas aplicadas em sentença definitiva, assegurando ao condenado o sigilo dos registros sobre o seu processo e condenação." Art. 94: "A reabilitação poderá ser requerida, decorridos 2 (dois) anos do dia em que for extinta, de qualquer modo, a pena ou terminar sua execução", com condições nos incisos (não li os incisos). Tipo: legal.
- `[li na fonte]` Código de Processo Penal, art. 748 (sem nota de alteração): "A condenação ou condenações anteriores não serão mencionadas na folha de antecedentes do reabilitado, nem em certidão extraída dos livros do juízo, salvo quando requisitadas por juiz criminal." Tipo: legal.

## Quem pede a certidão

- `[li na fonte]` Lei 14.811/2024, art. 9º, que inclui o art. 59-A no ECA (Lei 8.069/1990), em vigor na publicação (DOU de 15/01/2024): "As instituições sociais públicas ou privadas que desenvolvam atividades com crianças e adolescentes e que recebam recursos públicos deverão exigir e manter certidões de antecedentes criminais de todos os seus colaboradores, as quais deverão ser atualizadas a cada 6 (seis) meses." Parágrafo único: "Os estabelecimentos educacionais e similares, públicos ou privados, que desenvolvem atividades com crianças e adolescentes, independentemente de recebimento de recursos públicos, deverão manter fichas cadastrais e certidões de antecedentes criminais atualizadas de todos os seus colaboradores." Tipo: legal.
- `[li na fonte]` TST, Tema 1 de recursos repetitivos (IRR-RR-243000-58.2013.5.13.0023, SBDI-1, acórdão publicado em 22/09/2017, trânsito em julgado em 15/03/2022), na página do TRT6. Tese: "I) não é legítima e caracteriza lesão moral a exigência de Certidão de Antecedentes Criminais de candidato a emprego quando traduzir tratamento discriminatório ou não se justificar em razão de previsão de lei, da natureza do ofício ou do grau especial de fidúcia exigido."; "II) a exigência de Certidão de Antecedentes Criminais de candidato a emprego é legítima e não caracteriza lesão moral quando amparada em expressa previsão legal ou justificar-se em razão da natureza do ofício ou do grau especial de fidúcia exigido, a exemplo de empregados domésticos, cuidadores de menores, idosos ou deficientes (em creches, asilos ou intuições afins), motoristas rodoviários de carga, empregados que laboram no setor da agroindústria no manejo de ferramentas de trabalho perfurocortantes, bancários e afins, trabalhadores que atuam com substâncias tóxicas, entorpecentes e armas, trabalhadores que atuam com informações sigilosas."; "III) a exigência de Certidão de Antecedentes Criminais, quando ausente alguma das justificativas de que trata o item II, supra, caracteriza dano moral in re ipsa, passível de indenização, independentemente de o candidato ao emprego ter ou não sido admitido." **É entendimento do tribunal, não lei.** Tipo: sem prazo.
- Uso no exterior (visto, por exemplo): a PF diz que o documento brasileiro usado nos Estados Unidos deve ser traduzido e apostilado (item acima). A página do Itamaraty com o passo a passo deu CAPTCHA.

## Não verificado

- O texto que vem impresso na certidão da PF e a tela do formulário: o sistema da PF deu 403 (Cloudflare).
- Página de apostilamento do Itamaraty: CAPTCHA.
- Se a certidão unificada do CJF já inclui o TRF da 6ª Região: a notícia de 2024 cita os TRFs da 1ª à 5ª Região, e o sistema só abre com JavaScript.
- Validade das certidões dos estados e da Justiça Federal: cada órgão define a sua; não lemos.
- Certidões da Justiça Eleitoral e da Justiça Militar: não lemos.
- Incisos do art. 94 do Código Penal (condições da reabilitação) e o caminho do pedido na Justiça.
- Qual certidão cada concurso, embaixada ou empresa aceita: depende de quem pede.

## Conferência de 11/12/2026

- A notícia do CJF mudou de endereço: https://www.cjf.jus.br/cjf/2024/06/cjf-lancara-sistema-de-certidao-unificada-da-justica-federal-durante-o-encontro-nacional-das-secoes-judiciarias. O conteúdo é o mesmo. Link trocado.
