# Guia "Declaração anual do MEI (DASN-Simei)", pesquisa, consulta em 03/12/2026

Pesquisa nova (guia só do site). Plano de SEO, fila 3.2 ("declaração anual do MEI", 212 sugestões do autocompletar). Nenhum valor de imposto ou de multa é calculado. O teto do MEI fica no guia `virei-autonomo-mei-e-carne-leao`.

Como li:

1. LC 123/2006: li no próprio texto a cópia local `~/Developer/leis-brasil/federal/leis-complementares/2006/lcp-123-2006-12-14.md` (versão "compilada (texto vigente)", baixada de normas.leg.br em 13/10/2026), arts. 18-A, 25, 25-A, 25-B, 35 a 38-B. Li também o texto atualizado da Câmara (PDF baixado pelo WebFetch e lido com `pdftotext`, gerado em 30/11/2026), arts. 25-B, 36-A e 38: bateu palavra por palavra. No Planalto (`curl` derrubado), conferi pelo WebFetch, com citação curta, os arts. 18-A, § 1º e § 7º, 25, 25-B, 36-A e 38: bateu.
2. Resolução CGSN 140/2018: **não li o texto da resolução.** O link oficial (`normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=92278`) abre um aplicativo que só carrega com JavaScript; o WebFetch recebeu só o título "Normas". Não tentei contornar. O que o guia diz sobre a resolução vem das páginas oficiais abaixo, que citam o art. 109.
3. gov.br, serviço "Declarar receita bruta anual para o MEI (DASN-Simei)", `https://www.gov.br/pt-br/servicos/declarar-receita-bruta-anual-para-o-mei`, "Última Modificação: 27/07/2026": baixei por `curl` e li o texto da página.
4. Receita Federal, notícia "Microempreendedor Individual (MEI) tem até 31 de maio para entregar declaração anual", publicada em 11/05/2026, atualizada em 28/10/2026, `https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/maio/microempreendedor-individual-mei-tem-ate-31-de-maio-para-entregar-declaracao-anual`: baixei por `curl` e li o texto.
5. Receita Federal, Perguntas e Respostas MEI e Simei, "Atualizado em 29 de abril de 2025", `https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/PerguntaoMEI.pdf`: PDF baixado pelo WebFetch e lido com `pdftotext` (perguntas 3.5, 3.6, 3.9, 3.10, 6.1 a 6.8).
6. Receita Federal, Manual da DASN-Simei, "Atualizado em setembro de 2024", `https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/Manual_DASN-SIMEI.pdf`: PDF lido com `pdftotext` (itens 2.1 e 2.2).
7. LC 214/2025: a cópia local tem só a ficha (1.880 bytes). No Planalto, o WebFetch não chegou aos artigos finais (página truncada); o texto da Câmara não abriu. Ver "Não verificado".

## Quem entrega e o que informa

- `[li na fonte]` LC 123, art. 25-B (incluído pela LC 214/2025, efeitos desde 01/01/2025, segundo a Câmara): o MEI apresenta anualmente à Receita declaração única e simplificada, "observados prazo e modelo aprovados pelo CGSN"; parágrafo único, as informações valem como confissão de dívida. A lei não fixa a data. Sem prazo.
- `[li na fonte]` Notícia da Receita (11/05/2026): obrigados "todos os empresários individuais que tenham sido optantes pelo SIMEI em qualquer período de 2025, mesmo que não tenham tido faturamento no ano". Perguntas e Respostas, 3.6, nota 5: a inatividade não desobriga.
- `[li na fonte]` gov.br: a declaração informa a receita bruta anual e a contratação de empregado, quando houver. O serviço é gratuito.
- `[li na fonte]` Perguntas e Respostas, 3.6, nota 6: ser MEI não obriga nem desobriga de declarar o IRPF.

## Prazo

- `[li na fonte]` gov.br: "o último dia do mês de maio de cada ano, relativa aos fatos ocorridos no ano-calendário anterior". Perguntas e Respostas, 3.9: até o último dia de maio, com base normativa no art. 109 da Resolução CGSN 140/2018. Notícia: a de 2025 venceu em 31/05/2026. Tipo: **regulamento** (o prazo é do CGSN, não da lei).
- `[li na fonte]` Perguntas e Respostas, 3.9: é irrelevante se o dia é útil; o prazo não é prorrogado nem antecipado. Regulamento.
- `[li na fonte]` Manual, 2.1 e 2.2: a declaração fica disponível a partir de janeiro do ano seguinte; só se transmite no mesmo ano em caso de extinção.
- `[li na fonte]` Notícia: entrega pelo App MEI ou pelo Portal do Simples Nacional.

## Multa

- `[li na fonte]` LC 123, art. 38, I: 2% ao mês-calendário ou fração sobre os tributos informados, ainda que integralmente pagos, limitada a 20%; II: R$ 100 por grupo de 10 informações incorretas ou omitidas; § 1º, conta do dia seguinte ao fim do prazo até a entrega; § 2º, redução à metade antes de procedimento de ofício e a 75% no prazo da intimação; § 3º, mínimo de R$ 200; § 6º, mínimo de R$ 50 pro MEI. Os dispositivos trazem a nota "Vide Lei Complementar nº 214, de 16/1/2025".
- `[li na fonte]` Perguntas e Respostas, 3.10, e notícia de 11/05/2026: os mesmos 2%, 20% e R$ 50. A notícia diz que a multa é gerada automaticamente na transmissão em atraso; o Manual, 2.2, fala na Notificação de Lançamento e no DARF da multa (MAED).

## Desenquadramento

- `[li na fonte]` LC 123, art. 18-A, § 7º, II a IV: comunicação obrigatória até o último dia útil do mês seguinte ao fato; excesso de até 20% do teto, efeitos em 1º de janeiro do ano seguinte; acima de 20%, retroativos a 1º de janeiro do ano do excesso (ou ao início da atividade, no primeiro ano). § 10: diferença sem acréscimos, junto com a apuração de janeiro. § 8º: desenquadramento de ofício sem a comunicação. § 17: mudança de natureza jurídica, atividade não permitida ou filial equivale à comunicação. § 15-B: cancelamento automático após 12 meses seguidos sem recolhimento ou declarações. Legal.
- `[li na fonte]` Art. 36-A: multa de R$ 50, sem redução, pela falta da comunicação.
- `[li na fonte]` gov.br e Perguntas e Respostas, 3.9, nota 1: a DASN-Simei dos meses no Simei vai até o último dia de maio do ano seguinte. Manual, 2.1: no desenquadramento sem baixa, a declaração é a normal, não a especial. Regulamento.

## Extinção (baixa)

- `[li na fonte]` gov.br (27/07/2026): extinção "nos primeiros 3 (três meses)" do ano, até o último dia de junho; nos demais casos, até o último dia do mês seguinte.
- `[li na fonte]` Perguntas e Respostas (29/04/2025), 3.9, e Manual (setembro de 2024), 2.2: "primeiro quadrimestre" (exemplo do Perguntas e Respostas: evento de 01/01 a 30/04, até 30/06). **As fontes oficiais divergem (3 ou 4 meses).** O guia mostra as duas.
- `[li na fonte]` Perguntas e Respostas, 3.5, nota 3: desenquadramento ou baixa não cancelam o valor fixo devido no período de Simei.

## Não verificado

- O texto da Resolução CGSN 140/2018 (art. 109 e seguintes) e se as Resoluções CGSN 183/2025 e 187/2026 mudaram algo da DASN-Simei: o sistema de normas da Receita só abre com JavaScript.
- Extinção nos 3 ou nos 4 primeiros meses do ano: fontes oficiais divergem.
- A nova redação do art. 38 da LC 123 dada pela LC 214/2025 e a data em que vale: uma consolidação de terceiro (Legjur) diz que vale a partir de 01/01/2027, referida ao art. 25-B, com revogação do inciso II e do § 6º e mínimo de R$ 50 no § 3º. `[terceiro]`, não usado no guia.
- Se o CNPJ fica inapto por falta da declaração: a norma de inaptidão da Receita não foi lida.
- Regras da reforma tributária (IBS e CBS) pro MEI a partir de 2027.

## Conferência de 11/12/2026

- Resolução CGSN 140/2018 lida no texto compilado do sistema de normas da Receita (https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=92278, alterações até a CGSN 198/2026): art. 109, caput (último dia de maio), art. 109, § 1º, I (baixa no primeiro quadrimestre: até o último dia de junho), art. 117 (R$ 50 sem redução) e art. 118 (2% ao mês, até 20%, mínimo de R$ 50, redução à metade ou a 75%). O guia batia em tudo, menos na baixa.
- Baixa: são 4 meses (primeiro quadrimestre). A página do serviço no gov.br que fala em 3 meses está desatualizada. Passo e FAQ trocados; saíram do naoVerificado o item da resolução e o dos 3 ou 4 meses.
- LC 214/2025 lida no Planalto: o art. 517 reescreve o art. 38 da LC 123 a partir de 1º/01/2027, só pro MEI (2% ao mês, até 20%, mínimo de R$ 50 no novo § 3º; as reduções do § 2º ficam). O art. 542, XXXVI, h, revoga o inciso II (R$ 100 por grupo de 10 informações) e o § 6º; efeito pelo art. 544, III, na redação da LC 227/2026. Passo novo na seção da multa. Saiu do naoVerificado o item da LC 214; entrou o de saber se a Receita continua aplicando os R$ 100 da CGSN 140, art. 118, II, em 2027.

## Conferência de 31/12/2026

- LC 214/2025, arts. 517, 542, XXXVI, h, e 544, III, e LC 123/2006, art. 38, relidas no Planalto. A partir de 01/01/2027, a fonte da multa por atraso é o art. 38 na redação nova (caput, I, §§ 1º a 3º; mínimo de R$ 50 no § 3º). A multa de R$ 100 por grupo de 10 informações sai da lei.
- Continua aberto se a Resolução CGSN 140/2018, art. 118, II, vai ser ajustada: a página dela abriu vazia em 31/12/2026.
- **Desconto pra quem paga a multa no prazo:** Manual da DASN-Simei, item 4.9 (https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/Manual_DASN-SIMEI.pdf): 50% à vista e 40% no parcelamento, até o vencimento da notificação. Passo novo. A redução pela entrega antes da fiscalização não vai abaixo da multa mínima.
