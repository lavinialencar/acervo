# Guia "Feriados 2027", pesquisa, consulta em 21/12/2026

Pesquisa nova (guia só do site), pedida por ela em 21/12/2026 ("já sobe guias que é voltado para o início de ano, calendário de 2027"), no formato "calendário do ano seguinte" do caderno do agente. Escolha pela procura: autocompletar do Google Brasil em 21/12/2026 (`docs/seo/dados/autocompletar.py`), sementes "feriados 2027" e "feriados nacionais 2027": 300 sugestões únicas, o maior número da medida do dia, com cauda de dia da semana ("feriados 2027 dias da semana", "caem em quais dias da semana"), de Carnaval, de "clt", de "emendas", de "dias úteis" e de cada estado. Outros assuntos medidos no mesmo dia: lista de material escolar 218, salário mínimo 2027 209, mei 2027 199, imposto de renda 2027 192, pis 2027 165, reforma tributária 2027 150, simples nacional 2027 147, bolsa família 2027 140, ipva 2027 244 (estadual, fora pela regra de pauta), teto do inss 2027 31, calendário inss 2027 30 (semente longa), taxa de matrícula escolar 7, dasn simei 2027 1. Nenhum valor é calculado.

Como li:

1. Lei 662/1949, texto compilado do Planalto, `https://www.planalto.gov.br/ccivil_03/leis/l0662.htm`. O Planalto derrubou a conexão direta (`curl` com resposta vazia em 21/12). Li a cópia local `~/Developer/leis-brasil/federal/leis-ordinarias/1949/lei-662-1949-04-06.md` (texto compilado, baixado em 13/10/2026) e conferi pelo WebFetch no Planalto, com citação literal, os arts. 1º, 2º e 3º: batem palavra por palavra. O art. 1º tem a redação da Lei 10.607/2002.
2. Lei 6.802/1980, Planalto, `https://www.planalto.gov.br/ccivil_03/leis/l6802.htm`, baixada inteira por script: art. 1º.
3. Lei 14.759/2023, Planalto, `https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14759.htm`, pelo WebFetch com citação literal (a cópia local só tem a retificação das assinaturas): ementa e arts. 1º e 2º.
4. Lei 9.093/1995, Planalto, `https://www.planalto.gov.br/ccivil_03/leis/l9093.htm`, baixada inteira por script: arts. 1º e 2º (inciso III do art. 1º incluído pela Lei 9.335/1996).
5. Lei 605/1949, Planalto, `https://www.planalto.gov.br/ccivil_03/leis/l0605.htm`: cópia local compilada conferida pelo WebFetch com citação literal dos arts. 1º, 6º, 8º e 9º.
6. Lei 5.010/1966, cópia local compilada (`1966/lei-5010-1966-05-30.md`): art. 62. URL do Planalto no guia: `https://www.planalto.gov.br/ccivil_03/leis/l5010.htm`.
7. CNJ, Portaria Secretaria-Geral 81, de 04/12/2025, "Divulga os feriados e estabelece os dias de ponto facultativo de janeiro de 2026 a setembro de 2027 no Conselho Nacional de Justiça", PDF em `https://atos.cnj.jus.br/files/original171025202512106939a981ed01c.pdf`, lido com `pdftotext`.
8. Ministério da Gestão, notícia "Governo divulga calendário de feriados e pontos facultativos de 2026" (Agência Gov, via Ministério da Gestão, 30/12/2025), `https://agenciagov.ebc.com.br/noticias/202512/confira-o-calendario-oficial-de-feriados-nacionais-e-pontos-facultativos-em-2026` (original no gov.br/gestao), sobre a Portaria MGI 11.460/2025.
9. Dia da semana de cada data: conta de calendário (Python, `datetime`), não leitura de norma. Onde o CNJ traz a data de 2027 (1º/01, 8 e 9/02, 10/02, 24 a 26/03, 21/04, 27/05, 07/09), bate.

## Feriados nacionais da lei

- `[li na fonte]` Lei 662/1949, art. 1º: "São feriados nacionais os dias 1º de janeiro, 21 de abril, 1º de maio, 7 de setembro, 2 de novembro, 15 de novembro e 25 de dezembro." (redação da Lei 10.607/2002).
- `[li na fonte]` Lei 6.802/1980, art. 1º: feriado nacional o dia 12 de outubro, Nossa Senhora Aparecida.
- `[li na fonte]` Lei 14.759/2023, art. 1º: "Fica declarado feriado nacional o dia 20 de novembro, para a celebração do Dia Nacional de Zumbi e da Consciência Negra."
- `[li na fonte]` Lei 662/1949, art. 2º: nos feriados nacionais, só atividades privadas e administrativas absolutamente indispensáveis.
- Total em lei federal: 9 datas.
- Dias da semana em 2027 (conta de calendário): 1º/01 sexta; 21/04 quarta; 1º/05 sábado; 07/09 terça; 12/10 terça; 02/11 terça; 15/11 segunda; 20/11 sábado; 25/12 sábado. São 6 de segunda a sexta e 3 no sábado; nenhum no domingo.
- `[li na fonte]` Nomes das datas: os da lista do governo federal de 2026 (Confraternização Universal, Tiradentes, Dia Mundial do Trabalho, Independência do Brasil, Nossa Senhora Aparecida, Finados, Proclamação da República, Dia Nacional de Zumbi e da Consciência Negra, Natal). As Leis 662 e 6.802 só trazem a data; a 14.759 traz o nome.

## Sexta-feira da Paixão, Carnaval e Corpus Christi

- `[li na fonte]` Lei 9.093/1995, art. 2º: feriados religiosos são os dias de guarda declarados em lei municipal, conforme a tradição local, no máximo quatro, "neste incluída a Sexta-Feira da Paixão". Pela lei, a Paixão não é feriado nacional.
- `[li na fonte]` Notícia do MGI de 30/12/2025: na lista de 2026, "3 de abril (sexta-feira), Paixão de Cristo (feriado nacional)"; Carnaval (16 e 17/02) como ponto facultativo; Corpus Christi (04/06) como ponto facultativo; "dez feriados nacionais e nove dias de ponto facultativo". As datas devem ser observadas pelos órgãos da administração pública federal direta, autárquica e fundacional. Por isso a imprensa fala em 10 feriados nacionais; o guia diz 9 na lei e explica a diferença.
- `[li na fonte]` CNJ, Portaria SG 81/2025: 8 e 9 de fevereiro de 2027, feriado (art. 62, III, da Lei 5.010/1966); 10 de fevereiro de 2027, ponto facultativo até as 14 horas (Quarta-feira de Cinzas); 24 a 26 de março de 2027, feriado (art. 62, II, Semana Santa); 27 de maio de 2027 (Corpus Christi), ponto facultativo; 28 de maio de 2027, ponto facultativo. Vale pras unidades do CNJ.
- `[li na fonte]` Lei 5.010/1966, art. 62: além dos fixados em lei, são feriados na Justiça Federal, inclusive nos tribunais superiores: de 20 de dezembro a 6 de janeiro; a Semana Santa, de quarta-feira ao Domingo de Páscoa; segunda e terça de Carnaval; 11 de agosto, 1º e 2 de novembro e 8 de dezembro.
- `[li na fonte]` Lei 662/1949, art. 3º: os pontos facultativos que estados, DF ou municípios decretarem não suspendem as horas normais do ensino, nem prejudicam os atos da vida forense, dos tabeliães e dos cartórios de registro.
- `[não verifiquei]` Pontos facultativos federais de 2027: a portaria do MGI não tinha saído até 21/12/2026 (a de 2026 saiu no DOU de 30/12/2025). Busca na web em 21/12 sem resultado; o guia diz que não saiu.

## Trabalho no feriado

- `[li na fonte]` Lei 605/1949, art. 8º: excetuados os casos de exigência técnica da empresa, é vedado o trabalho em dias feriados civis e religiosos, garantida a remuneração respectiva, observados os arts. 6º e 7º.
- `[li na fonte]` Lei 605/1949, art. 6º: "Não será devida a remuneração quando, sem motivo justificado, o empregado não tiver trabalhado durante toda a semana anterior, cumprindo integralmente o seu horário de trabalho."
- `[li na fonte]` Lei 605/1949, art. 9º: nas atividades em que não é possível suspender o trabalho nos feriados, "a remuneração será paga em dobro, salvo se o empregador determinar outro dia de folga".
- `[não verifiquei]` Trabalho em feriado no comércio (Lei 10.101/2000, art. 6º-A, e portarias do MTE sobre o tema) e regras de convenção coletiva: fora do guia.

## Feriados do estado e da cidade

- `[li na fonte]` Lei 9.093/1995, art. 1º: são feriados civis os declarados em lei federal; a data magna do estado fixada em lei estadual; e os dias do início e do término do ano do centenário de fundação do município, fixados em lei municipal.
- `[li na fonte]` Lei 9.093/1995, art. 2º: feriados religiosos municipais, até quatro, contando a Sexta-feira da Paixão.

## Não verificado

1. Pontos facultativos federais de 2027 (portaria do MGI): não tinham saído até 21/12/2026. Pendência no `pendencias.md` para 28 a 31/12/2026.
2. Feriados de cada estado e município: o guia não lista.
3. Trabalho no feriado no comércio e convenções coletivas: não lidos.

## Segundo leitor, 21/12/2026

Primeira rodada: 87 afirmações, 72 confere, 7 diverge, 8 não achei. Corrigido: o passo das 9 datas virou três (Lei 662 com 7 datas, Lei 6.802 e Lei 14.759, cada uma com a sua URL); os nomes da tabela passaram a ser atribuídos à lista do MGI de 2026 no passo do MGI; Carnaval e Corpus Christi apoiados só no que o CNJ diz, com o alcance da portaria (unidades do CNJ); art. 6º da Lei 605 (sem pagamento pra quem faltou sem motivo na semana); "empregado" no lugar de "carteira assinada"; título do art. 3º limitado a estado, DF e município; "costuma" e "não cria feriado pra empresa" saíram; "9 feriados nacionais de data fixa" (o Código Eleitoral, art. 380, faz feriado o dia de eleição; 2027 não tem eleição).

## Conferência de 31/12/2026

- **Saiu a portaria:** Portaria MGI 10.334, de 28/12/2026, Diário Oficial de 29/12/2026, edição 244-A, Seção 1 extra A, p. 1 (https://www.in.gov.br/web/dou/-/portaria-mgi-n-10.334-de-28-de-dezembro-de-2026-753080987), em vigor em 01/01/2027. Vale pra administração federal direta, autárquica e fundacional.
- 10 feriados nacionais na lista (as 9 datas das leis e a Paixão de Cristo, 26/03).
- Pontos facultativos: 04/01 (só na Esplanada dos Ministérios), 05/01 (posse, só em Brasília), 08 e 09/02 (Carnaval), 10/02 até as 14h, 27/05 (Corpus Christi), 28/05, 28/10 comemorado em 01/11, 24/12 e 31/12 depois das 13h.
- O dia da semana de cada data foi conferido por script no calendário de 2027.
- A frase do guia agora diz de quem é a lista: órgãos, autarquias e fundações. A portaria não cita as empresas estatais.
