# Guia "Aviso prévio e pedido de demissão", pesquisa, consulta em 29/11/2026

Pesquisa nova (guia só do site, tipo 2). Toda norma abaixo foi aberta na fonte oficial em 29/11/2026, salvo onde está escrito o contrário. Nenhum número de dias de aviso de ninguém é calculado aqui.

Como li:

1. A página da CLT no Planalto (`https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm`) tem 502.246 caracteres e a ferramenta para no art. 313, mesmo pedindo os trechos depois do caractere 330.000 (testei: o trecho 330.000 a 430.000 vai do art. 195 ao 235-E, e o final vai até o art. 313). O `curl` no Planalto, com e sem `www`, devolveu "Connection reset by peer".
2. Por isso, o texto consolidado dos arts. 391-A, 445, 477, 479 a 481, 484-A e 487 a 491 da CLT foi lido no texto atualizado da CLT na Câmara dos Deputados, baixado inteiro por `curl` e lido no próprio texto: `https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-5452-1-maio-1943-415500-normaatualizada-pe.html`. Bateu palavra por palavra com a cópia local `~/Developer/leis-brasil/federal/decretos-lei/1943/del-5452-1943-05-01.md`.
3. As leis que deram a redação, quando o Planalto abriu, foram lidas pelo WebFetch pedindo a citação literal, e conferidas com o texto da Câmara: Lei 7.093/1983 (art. 488, parágrafo único), Lei 10.218/2001 (art. 487, §§ 5º e 6º), Lei 12.812/2013 (art. 391-A), Lei 13.467/2017 (art. 484-A), Lei 15.371/2026 (art. 391-A a partir de 2027). A Lei 1.530/1951 (incisos do art. 487) e a Lei 7.108/1983 (art. 487, § 4º) deram 404 no Planalto: ficaram só no texto da Câmara, com a nota de redação.
4. As páginas do Planalto vêm com acento corrompido; a ferramenta restaurou os acentos.

Fontes abertas:

1. CLT, texto atualizado da Câmara dos Deputados (link acima)
2. Constituição Federal, art. 7º, caput e XXI, Planalto: `https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm`
3. Lei 12.506/2011, Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm`
4. Lei 7.093/1983, Planalto: `https://www.planalto.gov.br/ccivil_03/leis/l7093.htm`
5. Lei 10.218/2001, Planalto: `https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10218.htm`
6. Lei 12.812/2013, Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12812.htm`
7. Lei 13.467/2017, Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13467.htm`
8. Lei 15.371/2026, Planalto: `https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15371.htm`
9. Lei Complementar 150/2015 (empregado doméstico), arts. 23 e 24, Planalto: `https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm`
10. Ministério do Trabalho e Emprego, "Perguntas Frequentes" do programa Proteja: `https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/acoes-e-programas/programas-projetos-acoes-obras-e-atividades/proteja/duvidas-frequentes` (lida em duas partes, até o caractere 166.090; a página não mostra data de atualização)
11. TST, Livro de Súmulas, OJs e PNs (versão com a Res. 225/2025, divulgada no DEJT em 30/6, 1º e 2/7/2025), PDF baixado da página oficial `https://www.tst.jus.br/web/guest/livro-de-sumulas-ojs-e-pns`: `https://www.tst.jus.br/documents/d/guest/livrointernet-12-pdf`

## O aviso prévio: quanto tempo

- `[li na fonte]` Constituição, art. 7º, caput: "São direitos dos trabalhadores urbanos e rurais, além de outros que visem à melhoria de sua condição social:"; XXI: "aviso prévio proporcional ao tempo de serviço, sendo no mínimo de trinta dias, nos termos da lei;". Sem nota de emenda. Tipo: legal.
- `[li na fonte]` Lei 12.506/2011 (de 11/10/2011, DOU de 13/10/2011), ementa: "Dispõe sobre o aviso prévio e dá outras providências." Art. 1º: "O aviso prévio, de que trata o Capítulo VI do Título IV da Consolidação das Leis do Trabalho - CLT, aprovada pelo Decreto-Lei nº 5.452, de 1º de maio de 1943, será concedido na proporção de 30 (trinta) dias aos empregados que contem até 1 (um) ano de serviço na mesma empresa." Parágrafo único: "Ao aviso prévio previsto neste artigo serão acrescidos 3 (três) dias por ano de serviço prestado na mesma empresa, até o máximo de 60 (sessenta) dias, perfazendo um total de até 90 (noventa) dias." Art. 2º: vigência na publicação. Sem nota de alteração. Bateu com a cópia local. Tipo: legal.
- `[li na fonte]` CLT, art. 487, caput (texto de 1943): "Não havendo prazo estipulado, a parte que, sem justo motivo, quiser rescindir o contrato, deverá avisar a outra da sua resolução, com a antecedência mínima de:"; I (redação da Lei 1.530/1951): "oito dias, se o pagamento for efetuado por semana ou tempo inferior;"; II (Lei 1.530/1951): "trinta dias aos que perceberem por quinzena ou mês, ou que tenham mais de doze meses de serviço na empresa." No texto da Câmara, o inciso I traz a nota "(Vide art. 7º, XXI, da Constituição Federal de 1988)", e o capítulo traz "(Vide Lei nº 12.506, de 11/10/2011)". Tipo: legal. Não interpretei como o inciso I convive com o mínimo de 30 dias da Constituição.
- `[li na fonte]` MTE, Perguntas Frequentes, sobre a dispensa sem justa causa: "O aviso prévio poderá ser trabalhado ou indenizado." E: "Caso não haja norma coletiva a esse respeito, aplica-se a Lei nº 12.506/2011, conforme a tabela abaixo." A tabela vai de 30 dias (0 ano completo) a 90 dias (20 anos). O guia não reproduz a tabela nem faz conta: aponta a página.

## Aviso dado pela empresa

- `[li na fonte]` CLT, art. 487, § 1º (texto de 1943): "A falta do aviso prévio por parte do empregador dá ao empregado o direito aos salários correspondentes ao prazo do aviso, garantida, sempre, a integração desse período no seu tempo de serviço." Tipo: legal. É o aviso indenizado.
- `[li na fonte]` CLT, art. 487, § 5º (Lei 10.218/2001, Planalto e Câmara): "O valor das horas extraordinárias habituais integra o aviso prévio indenizado." Tipo: sem prazo.
- `[li na fonte]` CLT, art. 487, § 6º (Lei 10.218/2001): "O reajustamento salarial coletivo, determinado no curso do aviso prévio, beneficia o empregado pré-avisado da despedida, mesmo que tenha recebido antecipadamente os salários correspondentes ao período do aviso, que integra seu tempo de serviço para todos os efeitos legais." Tipo: sem prazo.
- `[li na fonte]` CLT, art. 487, § 4º (Lei 7.108/1983, só no texto da Câmara): "É devido o aviso prévio na despedida indireta." Tipo: legal.
- `[li na fonte]` CLT, art. 488, caput (texto de 1943): "O horário normal de trabalho do empregado, durante o prazo do aviso, e se a rescisão tiver sido promovida pelo empregador, será reduzido de 2 (duas) horas diárias, sem prejuízo do salário integral." Tipo: legal.
- `[li na fonte]` CLT, art. 488, parágrafo único (Lei 7.093/1983, de 25/4/1983, Planalto e Câmara): "É facultado ao empregado trabalhar sem a redução das 2 (duas) horas diárias previstas neste artigo, caso em que poderá faltar ao serviço, sem prejuízo do salário integral, por 1 (um) dia, na hipótese do inciso I, e por 7 (sete) dias corridos, na hipótese do inciso II do art. 487 desta Consolidação." Tipo: legal. Quem escolhe é o empregado ("É facultado ao empregado").
- `[li na fonte]` MTE, Perguntas Frequentes: "A redução da jornada de trabalho durante o aviso prévio não é devida quando é feito o pedido de demissão." Bate com o art. 488 ("se a rescisão tiver sido promovida pelo empregador"). Tipo: sem prazo.
- `[li na fonte]` TST, Súmula 230 (mantida, Res. 121/2003): "É ilegal substituir o período que se reduz da jornada de trabalho, no aviso prévio, pelo pagamento das horas correspondentes." Tipo: sem prazo (entendimento do tribunal, não é lei).
- `[li na fonte]` TST, Súmula 276 (mantida, Res. 121/2003; "Entendimento reafirmado no IRR nº 227", Tribunal Pleno, publicado em 03/09/2025): "O direito ao aviso prévio é irrenunciável pelo empregado. O pedido de dispensa de cumprimento não exime o empregador de pagar o respectivo valor, salvo comprovação de haver o prestador dos serviços obtido novo emprego." Tipo: sem prazo (entendimento do tribunal).
- `[li na fonte]` TST, Súmula 305: "O pagamento relativo ao período de aviso prévio, trabalhado ou não, está sujeito a contribuição para o FGTS." Tipo: sem prazo.
- `[li na fonte]` TST, Súmula 348 (reafirmada no IRR nº 262, publicado em 29/08/2025): "É inválida a concessão do aviso prévio na fluência da garantia de emprego, ante a incompatibilidade dos dois institutos." Tipo: sem prazo. Não entrou no guia como passo (fica no tema das estabilidades, que o guia não cobre).

## Pedido de demissão: o aviso do empregado

- `[li na fonte]` CLT, art. 487, caput: o dever de avisar é de "a parte que, sem justo motivo, quiser rescindir o contrato", ou seja, vale também pro empregado. Tipo: legal.
- `[li na fonte]` CLT, art. 487, § 2º (texto de 1943): "A falta de aviso prévio por parte do empregado, dá ao empregador direito de descontar os salários correspondentes ao prazo respectivo." Tipo: legal.
- `[li na fonte]` MTE, Perguntas Frequentes, pedido de demissão: o aviso é "de 08 dias, se receber seu salário por semana ou por quinzena, ou de 30 dias, se receber seu salário por mês"; se não cumprir, "o empregador poderá descontar o período que faltou das verbas rescisórias". **Divergência:** a CLT, art. 487, II, põe quem recebe por quinzena nos 30 dias, não nos 8. O guia segue a CLT.
- `[li na fonte]` MTE, Perguntas Frequentes: "recomenda-se que o trabalhador faça o pedido de demissão por escrito". Tipo: prática (orientação do órgão; a CLT não exige forma).
- `[li na fonte]` MTE, Perguntas Frequentes, o que recebe quem pede demissão: "O trabalhador que pede demissão tem direito a receber o saldo de salário", o 13º proporcional e as férias; e "o trabalhador não tem direito à multa rescisória do FGTS", "ao saque do FGTS e ao recebimento do seguro-desemprego". O detalhe está no guia `rescisao-o-que-receber-e-prazo` e no guia `seguro-desemprego-quem-tem-direito`; o guia novo só aponta.
- `[li na fonte]` LC 150/2015, art. 23, § 2º (doméstico): "Ao aviso prévio previsto neste artigo, devido ao empregado, serão acrescidos 3 (três) dias por ano de serviço prestado para o mesmo empregador, até o máximo de 60 (sessenta) dias, perfazendo um total de até 90 (noventa) dias." É a única norma lida que diz a quem o acréscimo é devido ("devido ao empregado"). A Lei 12.506/2011 não diz. Não interpretei se a regra do doméstico vale pro empregado comum.
- `[não verifiquei]` Se o acréscimo de 3 dias por ano vale quando é o empregado quem pede demissão. A Nota Técnica CGRT/SRT/MTE 184/2012, que trataria disso, não abriu: o endereço antigo `portal.mte.gov.br/legislacao/nota-tecnica-n-184-de-2012.htm` redireciona pra página inicial do gov.br/trabalho. Uma notícia do TST "sem cunho oficial" (`https://www.tst.jus.br/-/direito-garantido-aviso-previo`, 15/04/2019) liga a proporcionalidade aos casos "em que o empregador é o responsável pela rescisão do contrato": isso é `[terceiro]` e não entrou como regra.

## Durante o aviso e no fim dele

- `[li na fonte]` CLT, art. 489, caput (texto de 1943): "Dado o aviso prévio, a rescisão torna-se efetiva depois de expirado o respectivo prazo, mas, se a parte notificante reconsiderar o ato, antes do seu termo, à outra parte é facultado aceitar ou não a reconsideração." Parágrafo único: "Caso seja aceita a reconsideração ou continuando a prestação depois de expirado o prazo, o contrato continuará a vigorar, como se o aviso não tivesse sido dado." Tipo: legal.
- `[li na fonte]` CLT, art. 491: "O empregado que, durante o prazo do aviso prévio, cometer qualquer das faltas consideradas pela lei como justa para a rescisão, perde o direito ao restante do respectivo prazo." Tipo: legal.
- `[li na fonte]` CLT, art. 490, no texto da Câmara e na cópia local: "O empregado que, durante o prazo do aviso prévio dado ao empregado, praticar ato que justifique a rescisão imediata do contrato, sujeita-se ao pagamento da remuneração correspondente ao prazo do referido aviso". O texto fala em "empregado" duas vezes, o que parece erro de digitação ("empregador"), mas não consegui ler o art. 490 no Planalto pra conferir. Ficou fora do guia.
- `[li na fonte]` TST, Súmula 380: "Aplica-se a regra prevista no "caput" do art. 132 do Código Civil de 2002 à contagem do prazo do aviso prévio, excluindo-se o dia do começo e incluindo o do vencimento." Tipo: sem prazo (entendimento do tribunal).
- `[li na fonte]` TST, OJ 82 da SBDI-1 (inserida em 28/04/1997): "A data de saída a ser anotada na CTPS deve corresponder à do término do prazo do aviso prévio, ainda que indenizado." Tipo: sem prazo.
- `[li na fonte]` CLT, art. 477, § 6º (redação da Lei 13.467/2017): "A entrega ao empregado de documentos que comprovem a comunicação da extinção contratual aos órgãos competentes bem como o pagamento dos valores constantes do instrumento de rescisão ou recibo de quitação deverão ser efetuados até dez dias contados a partir do término do contrato." Tipo: legal. MTE: "O prazo máximo para o pagamento das verbas rescisórias ao trabalhador é de 10 dias corridos", contados do término, "qualquer que seja o tipo de aviso prévio". O resto está no guia da rescisão.
- `[li na fonte]` CLT, art. 391-A, caput (Lei 12.812/2013, de 16/5/2013, Planalto e Câmara): "A confirmação do estado de gravidez advindo no curso do contrato de trabalho, ainda que durante o prazo do aviso prévio trabalhado ou indenizado, garante à empregada gestante a estabilidade provisória prevista na alínea b do inciso II do art. 10 do Ato das Disposições Constitucionais Transitórias." Tipo: sem prazo aqui (o prazo da estabilidade está no guia `direitos-da-gestante-e-pre-natal`). A Lei 15.371/2026 (art. 6º, em vigor em 1º/01/2027) reescreve só o parágrafo único do art. 391-A (adotante com guarda provisória "e que tenha direito à licença-maternidade"); o caput aparece com reticências.

## Acordo (CLT, art. 484-A)

- `[li na fonte]` CLT, art. 484-A (Lei 13.467/2017, de 13/7/2017, vigência 120 dias depois da publicação, art. 6º; Planalto e Câmara): "O contrato de trabalho poderá ser extinto por acordo entre empregado e empregador, caso em que serão devidas as seguintes verbas trabalhistas:"; I: "por metade:" a) "o aviso prévio, se indenizado; e" b) "a indenização sobre o saldo do Fundo de Garantia do Tempo de Serviço, prevista no § 1º do art. 18 da Lei nº 8.036, de 11 de maio de 1990;"; II: "na integralidade, as demais verbas trabalhistas." § 1º: permite movimentar a conta do FGTS "na forma do inciso I-A do art. 20 da Lei nº 8.036, de 11 de maio de 1990, limitada até 80% (oitenta por cento) do valor dos depósitos." § 2º: "A extinção do contrato por acordo prevista no caput deste artigo não autoriza o ingresso no Programa de Seguro-Desemprego." Tipo: legal.
- `[li na fonte]` MTE, Perguntas Frequentes, extinção por acordo: "o aviso prévio será de 30 dias e poderá ser trabalhado ou indenizado"; e "recomenda-se a formalização do acordo por escrito". O trecho sobre metade do aviso indenizado está escrito pro trabalhador rural (a página é do programa Proteja). Uso só o que repete a CLT.

## Contrato de experiência

- `[li na fonte]` CLT, art. 445, parágrafo único (Decreto-Lei 229/1967): "O contrato de experiência não poderá exceder de 90 (noventa) dias." Tipo: legal.
- `[li na fonte]` CLT, art. 479, caput: "Nos contratos que tenham termo estipulado, o empregador que, sem justa causa, despedir o empregado, será obrigado a pagar-lhe, a título de indenização, e por metade, a remuneração a que teria direito até o termo do contrato." Tipo: legal.
- `[li na fonte]` CLT, art. 480, caput: "Havendo termo estipulado, o empregado não se poderá desligar do contrato, sem justa causa, sob pena de ser obrigado a indenizar o empregador dos prejuízos que desse fato lhe resultarem." § 1º (Decreto-Lei 6.353/1944): "A indenização, porém, não poderá exceder àquela a que teria direito o empregado em idênticas condições." Tipo: legal.
- `[li na fonte]` CLT, art. 481: "Aos contratos por prazo determinado, que contiverem cláusula assecuratória do direito recíproco de rescisão antes de expirado o termo ajustado, aplicam-se, caso seja exercido tal direito por qualquer das partes, os princípios que regem a rescisão dos contratos por prazo indeterminado." Tipo: legal.
- `[li na fonte]` TST, Súmula 163: "Cabe aviso prévio nas rescisões antecipadas dos contratos de experiência, na forma do art. 481 da CLT (ex-Prejulgado nº 42)." Tipo: sem prazo (entendimento do tribunal).

## Empregado doméstico (LC 150/2015, Planalto)

- `[li na fonte]` Art. 23, caput: "Não havendo prazo estipulado no contrato, a parte que, sem justo motivo, quiser rescindi-lo deverá avisar a outra de sua intenção." § 1º: "O aviso prévio será concedido na proporção de 30 (trinta) dias ao empregado que conte com até 1 (um) ano de serviço para o mesmo empregador." § 2º: citado acima ("devido ao empregado"). § 3º: a falta do aviso pelo empregador dá ao empregado os salários do prazo, "garantida sempre a integração desse período ao seu tempo de serviço". § 4º: "A falta de aviso prévio por parte do empregado dá ao empregador o direito de descontar os salários correspondentes ao prazo respectivo." § 5º: horas extras habituais integram o aviso indenizado. Sem nota de alteração. Tipo: legal.
- `[li na fonte]` Art. 24, caput: "O horário normal de trabalho do empregado durante o aviso prévio, quando a rescisão tiver sido promovida pelo empregador, será reduzido de 2 (duas) horas diárias, sem prejuízo do salário integral." Parágrafo único: "É facultado ao empregado trabalhar sem a redução das 2 (duas) horas diárias previstas no caput deste artigo, caso em que poderá faltar ao serviço, sem prejuízo do salário integral, por 7 (sete) dias corridos, na hipótese dos §§ 1º e 2º do art. 23." Tipo: legal.

## Conferência com outros textos do repositório

1. O guia `rescisao-o-que-receber-e-prazo` (passos do app `rescisao.ts`: "Aviso não dado pela empresa vira pagamento", "Aviso trabalhado: 2 horas a menos por dia ou 7 dias livres", "Quem pede demissão também avisa") bate com a CLT, arts. 487 e 488, lidos hoje no texto da Câmara.
2. A página do MTE põe quem recebe por quinzena no aviso de 8 dias; a CLT, art. 487, II, põe nos 30. O guia da rescisão segue a CLT (certo).

## Não verificado

- Se o acréscimo de 3 dias por ano da Lei 12.506/2011 vale quando é o empregado quem pede demissão (Nota Técnica 184/2012 do MTE não abriu; não li decisão oficial do TST sobre isso, só notícia sem cunho oficial).
- Como o inciso I do art. 487 da CLT (8 dias pra quem recebe por semana) convive com o mínimo de 30 dias do art. 7º, XXI, da Constituição.
- Se o empregado que pede demissão e prova novo emprego fica livre do desconto do aviso: a CLT não fala disso, e a Súmula 276 do TST não menciona o pedido de demissão.
- Se o pedido de demissão da gestante precisa da assistência do sindicato: a CLT, art. 500, exige isso pro "empregado estável"; não li norma nem súmula que ligue o art. 500 à gestante.
- Texto do art. 490 da CLT no Planalto (o texto da Câmara parece ter erro de digitação).
- Aviso prévio do trabalhador rural, do professor e de categorias com regra própria; convenção coletiva que dá aviso maior.
- Incidência de INSS e imposto de renda sobre o aviso indenizado.
- Aviso prévio no contrato de experiência sem a cláusula do art. 481: as normas lidas só tratam do caso com a cláusula.

## Conferência de 31/12/2026, só do contrato de primeiro emprego

- `[li na fonte]` Lei 15.601, de 28/12/2026 (Diário Oficial de 29/12/2026, em vigor na publicação, art. 6º; https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15601.htm), que põe os arts. 441-A a 441-M na CLT.
- Art. 441-H, parágrafo único: sem a indenização do art. 479; valem os princípios da rescisão do contrato por prazo indeterminado (art. 481). A cláusula vale pra "qualquer das partes", então o passo de quem sai antes do fim (art. 480) também ganhou a exceção. Arts. 441-H, 479, 480 e 481 lidos no texto atualizado da Câmara dos Deputados.
