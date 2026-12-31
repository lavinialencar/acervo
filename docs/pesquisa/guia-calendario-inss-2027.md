# Guia "Calendário do INSS 2027", pesquisa, consulta em 21/12/2026

Pesquisa nova (guia só do site), pedida por ela em 21/12/2026 ("já sobe guias que é voltado para o início de ano, calendário de 2027"), no formato "calendário do ano seguinte" do caderno do agente (o "pis 2027" ficou na posição 1 com cliques em dezembro). Autocompletar do Google Brasil em 21/12/2026: a semente "calendário inss 2027" teve 30 sugestões únicas (semente longa, que rende menos que as curtas), com cauda de final ("calendário de pagamento do inss 2027 final 1"), de mês ("janeiro"), de PDF, de "já saiu" e de 13º. A semente curta "inss 2027" foi bloqueada pelo Google na mesma noite. Ficou como 2º guia do pacote porque a fonte é oficial e completa (tabela do INSS de 08/12/2026) e porque o site não tinha o calendário de pagamento do INSS em guia nenhum. Nenhum valor é calculado.

Como li:

1. INSS, notícia "Calendário de pagamentos do INSS de 2027 está disponível", publicada em 08/12/2026 às 16h01 e atualizada às 16h05, `https://www.gov.br/inss/pt-br/calendario-de-pagamentos-do-inss-de-2027-esta-disponivel`, baixada inteira por script e lida sem as tags. A mesma notícia saiu na Agência Gov ("via INSS").
2. INSS, "Tabela de pagamento de benefícios 2027", PDF de 1 página ligado na notícia, `https://www.gov.br/inss/pt-br/calendario-de-pagamentos-do-inss-de-2027-esta-disponivel/TabeladePagamentodeBenefcios2027Corrigido.pdf`, lido com `pdftotext -layout`. As 15 linhas (10 finais de até um salário mínimo e 5 pares de finais acima) e as 13 colunas foram passadas pro guia por script, sem digitação. Conferido por script que nenhuma data cai em sábado ou domingo.
3. Lei 8.213/1991, art. 41-A, cópia local compilada (`1991/lei-8213-1991-07-24.md`), URL do Planalto no guia `https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm` (Planalto derrubando conexão direta em 21/12).

## Como achar a data

- `[li na fonte]` Notícia do INSS: a data depende do "último número do cartão de benefício antes do traço, sem considerar o dígito verificador que aparece depois do hífen". Exemplo do próprio INSS: no benefício 010.123.456-8, o número considerado é o 6.
- `[li na fonte]` Notícia do INSS: datas diferentes para quem recebe até um salário mínimo e para quem tem renda mensal acima do piso nacional. Até um salário mínimo, os pagamentos referentes a janeiro começam em 25 de janeiro e seguem até 5 de fevereiro; acima, entre 1º e 5 de fevereiro. Tipo: **regulamento** (calendário do órgão).
- `[li na fonte]` Notícia do INSS: o número do benefício e os pagamentos aparecem no site ou aplicativo Meu INSS, opção "Extrato de Pagamento"; Central 135, de segunda a sábado, das 7h às 22h. A versão em PDF também pode ser consultada no Meu INSS.

## A tabela

- `[li na fonte]` PDF: colunas "dez/26" a "dez/27" (mês a que o benefício se refere) e, em cada célula, o dia e o mês do pagamento. Bloco "Benefícios até 01 salário mínimo": um final por linha (1 a 9 e 0). Bloco "Acima de 01 salário": pares 1e6, 2e7, 3e8, 4e9, 5e0.
- Ano de cada data: o PDF traz só dia e mês. Quando o mês do pagamento vem antes do mês da coluna (dez/26 pago em jan, dez/27 pago em jan), o ano é o seguinte. Assim, o benefício de dezembro de 2026 dos finais 6 a 0 cai de 04/01 a 08/01/2027, e o de dezembro de 2027 desses finais, de 03/01 a 07/01/2028.
- `[li na fonte]` As datas do bloco acima de um salário mínimo são iguais às dos finais 6 a 0 do bloco de até um salário mínimo, coluna por coluna.
- `[não verifiquei]` O nome do PDF termina em "Corrigido". A imprensa trouxe datas diferentes em março; só lemos a versão que está ligada na notícia em 21/12/2026.

## Reajuste

- `[li na fonte]` Lei 8.213/1991, art. 41-A: "O valor dos benefícios em manutenção será reajustado, anualmente, na mesma data do reajuste do salário mínimo, pro rata, de acordo com suas respectivas datas de início ou do último reajustamento, com base no Índice Nacional de Preços ao Consumidor - INPC, apurado pela Fundação Instituto Brasileiro de Geografia e Estatística - IBGE." Tipo: **legal**.
- `[não verifiquei]` Percentual de 2027 e salário mínimo de 2027: até 21/12/2026 não achamos publicados o índice de reajuste nem o decreto do salário mínimo de 2027 (a imprensa fala em R$ 1.743 anunciado pelo Ministério do Planejamento; o decreto de 2026 saiu em 23/12/2025). O guia não traz valor.

## Piso do benefício

- `[li na fonte]` Lei 8.213/1991, art. 33 (cópia local compilada): a renda mensal do benefício que substituir o salário-de-contribuição ou o rendimento do trabalho do segurado "não terá valor inferior ao do salário-mínimo". Entrou no passo do reajuste e no FAQ, sem dizer que o piso "vira" o novo mínimo.

## Não verificado

1. Percentual do reajuste de 2027 e salário mínimo de 2027: não achamos publicados até 21/12/2026.
2. Antecipação do 13º do INSS em 2027: depende de decreto, não achado até 21/12/2026 (o guia do 13º diz o mesmo).
3. Se o BPC e outros benefícios pagos pelo INSS seguem exatamente esta tabela: a notícia fala em "aposentados, pensionistas e beneficiários de auxílios".
4. O que mudou entre a primeira tabela e a "Corrigido".

## Segundo leitor, 21/12/2026

As 195 datas das 15 tabelas bateram com o PDF, por script, e a imagem da notícia traz as mesmas. Das outras 44 afirmações: 40 confere, 2 diverge, 2 não achei. Corrigido: "sem conta nossa" (o ano é deduzido da coluna); o cuidado do Extrato (a Central 135 também informa); "erro mais comum" saiu; fontes trocadas no passo da coluna (notícia) e no passo do índice (notícia); passo novo pra dezembro de 2027 em janeiro de 2028 (tabela); art. 33 (piso) somado. A Agência Brasil de 18/12/2026 diz que o decreto do mínimo deve sair na semana de 21/12: reconferir.

## Conferência de 31/12/2026

- **Salário mínimo de 2027:** R$ 1.743,00 (Decreto 13.219/2026).
- **Índice dos benefícios acima do mínimo:** não achado. A portaria de 2026 (MPS/MF 13) foi assinada em 09/01/2026 (https://www.gov.br/previdencia/pt-br/noticias/2026/janeiro/beneficios-com-valor-acima-do-salario-minimo-sao-reajustados-em-3-9).
- **13º do INSS de 2027:** nova busca em gov.br e na Agência Brasil, sem ato.
