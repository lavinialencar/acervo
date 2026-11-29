# Guia "BPC/LOAS: quem tem direito", pesquisa, consulta em 29/11/2026

Pesquisa nova (guia só do site, tipo 2). O BPC é o Benefício de Prestação Continuada da Lei Orgânica da Assistência Social (LOAS, Lei 8.742/1993). Toda norma abaixo foi aberta na fonte oficial em 29/11/2026, salvo onde está escrito o contrário.

Método: o Planalto recusou download direto (curl, conexão derrubada). Li pelo WebFetch pedindo trecho literal de cada dispositivo, com a nota de redação, e conferi com a cópia local em `~/Developer/leis-brasil/federal/` (LOAS baixada em 13/10/2026, texto compilado). A cópia local do Decreto 6.214/2007 é a versão **original**, sem as alterações; pro decreto valeu só a leitura no Planalto. As páginas do INSS e do gov.br abriram direto.

Fontes abertas:

1. Lei 8.742/1993 (LOAS), texto compilado no Planalto: `https://www.planalto.gov.br/ccivil_03/leis/l8742.htm`
2. Decreto 6.214/2007 (Regulamento do BPC), texto compilado no Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6214.htm`
3. Lei 12.764/2012 (pessoa com transtorno do espectro autista), Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12764.htm`
4. gov.br, "Solicitar Benefício Assistencial ao Idoso (BPC/LOAS)" (última modificação 12/08/2026): `https://www.gov.br/pt-br/servicos/solicitar-beneficio-assistencial-ao-idoso`
5. gov.br, "Solicitar Benefício Assistencial à Pessoa com Deficiência (BPC/LOAS)" (última modificação 12/08/2026): `https://www.gov.br/pt-br/servicos/solicitar-beneficio-assistencial-a-pessoa-com-deficiencia`
6. INSS, "Benefício assistencial à pessoa com deficiência (BPC-Loas)" (atualizada em 21/09/2023): `https://www.gov.br/inss/pt-br/direitos-e-deveres/beneficios-assistenciais/beneficio-assistencial-a-pessoa-com-deficiencia-bpc-loas`
7. gov.br, "Apresentar Recurso Ordinário (Inicial)" (última modificação 19/08/2026): `https://www.gov.br/pt-br/servicos/apresentar-recurso-ordinario-inicial`

Bloqueios: a página do MDS sobre o BPC (`https://www.gov.br/mds/pt-br/acoes-e-programas/SUAS/beneficios-assistenciais/beneficio-assistencial-ao-idoso-e-a-pessoa-com-deficiencia-bpc`) devolveu "Conteúdo Restrito, é necessário autenticar"; o endereço em minúsculas deu 404. Não li.

## Quem tem direito

- `[li na fonte]` LOAS, art. 20, caput (Lei 12.435/2011): o BPC é a garantia de **um salário mínimo mensal** à **pessoa com deficiência** e ao **idoso com 65 anos ou mais** que comprovem não ter meios de se manter nem de ser mantidos pela família. Tipo: sem prazo.
- `[li na fonte]` LOAS, art. 20, § 2º (Lei 13.146/2015): pessoa com deficiência é a que tem **impedimento de longo prazo** de natureza física, mental, intelectual ou sensorial que, em interação com barreiras, pode obstruir sua participação plena na sociedade.
- `[li na fonte]` LOAS, art. 20, § 10 (Lei 12.470/2011): impedimento de longo prazo é o que produz efeitos **por no mínimo 2 anos**.
- `[li na fonte]` Decreto 6.214/2007, art. 4º, I: idoso é quem tem 65 anos ou mais. Art. 8º (idoso) e art. 9º (pessoa com deficiência): renda per capita igual ou inferior a 1/4 do salário mínimo (redação de 2025) e não receber outro benefício da Seguridade Social ou de outro regime, "inclusive o seguro-desemprego".
- `[li na fonte]` Lei 12.764/2012, art. 1º, § 2º, sem nota de alteração: "A pessoa com transtorno do espectro autista é considerada pessoa com deficiência, para todos os efeitos legais."
- `[li na fonte]` Decreto 6.214/2007, art. 7º (Decreto 8.805/2016) e páginas do gov.br: brasileiro nato ou naturalizado, e pessoa de nacionalidade portuguesa, com residência no Brasil.
- `[li na fonte]` INSS, página do BPC à pessoa com deficiência: "não é necessário ter contribuído para o INSS para ter direito a ele". As páginas do gov.br dizem o mesmo.
- `[li na fonte]` Decreto 6.214/2007, art. 18: a concessão independe de interdição judicial do idoso ou da pessoa com deficiência.
- `[li na fonte]` LOAS, art. 20, § 5º: morar em instituição de longa permanência não prejudica o direito.

## Critério de renda (redação vigente em 29/11/2026)

- `[li na fonte]` LOAS, art. 20, § 3º (redação da Lei 14.176/2021): tem direito a pessoa com deficiência ou idosa com **renda familiar mensal per capita igual ou inferior a 1/4 do salário mínimo**. A página do Planalto mostra as redações antigas de 1/2 (Leis 13.981 e 13.982/2020, MP 1.023/2020) como superadas. Tipo: legal.
- `[li na fonte]` LOAS, art. 20, § 1º (Lei 12.435/2011): a família é composta pelo requerente, o cônjuge ou companheiro, os pais e, na ausência de um deles, a madrasta ou o padrasto, os irmãos solteiros, os filhos e enteados solteiros e os menores tutelados, **desde que vivam sob o mesmo teto**.
- `[li na fonte]` LOAS, art. 20, § 3º-A (Lei 15.077/2024): a renda é a soma dos rendimentos mensais dos membros da família que vivem sob o mesmo teto, "vedadas deduções não previstas em lei". Decreto 6.214, art. 4º, VI (redação de 2025), igual.
- `[li na fonte]` LOAS, art. 20, § 9º (Lei 14.809/2024): não entram na conta o auxílio financeiro temporário e a indenização por rompimento de barragens, nem a renda de estágio supervisionado e de aprendizagem.
- `[li na fonte]` LOAS, art. 20, § 14 (Lei 13.982/2020): o BPC ou o benefício previdenciário de **até um salário mínimo** pago a idoso acima de 65 anos ou a pessoa com deficiência **não entra no cálculo** da renda quando outro idoso ou pessoa com deficiência da mesma família pede o BPC. § 15: o BPC pode ser pago a mais de um membro da mesma família.
- `[li na fonte]` LOAS, art. 20, § 11 e § 11-A (Lei 14.176/2021): o regulamento **pode** ampliar o limite para **até 1/2 salário mínimo**, usando outros elementos de prova. Art. 20-B: considerando o grau da deficiência, a dependência de terceiros para atividades básicas e o comprometimento do orçamento com gastos médicos, tratamentos, fraldas, alimentos especiais e medicamentos não fornecidos pelo SUS; em escalas graduais definidas em regulamento.
- `[não verifiquei]` Se o regulamento já aplica essa ampliação e com que escalas. Não achei, no texto do Decreto 6.214/2007 lido no Planalto (até onde a página carregou), artigo que regulamente o art. 20-B.
- `[li na fonte]` Decreto 6.214/2007, art. 13 (Decreto 8.805/2016): a renda é declarada na inscrição no CadÚnico; § 3º: o INSS cruza com outros cadastros e prevalecem as informações que indiquem maior renda.
- `[li na fonte]` LOAS, art. 20, § 8º: a renda é declarada pelo requerente ou pelo representante legal.

## CadÚnico, CPF e biometria

- `[li na fonte]` LOAS, art. 20, § 12 (Lei 13.846/2019): são requisitos para concessão, manutenção e revisão as inscrições no **CPF** e no **Cadastro Único**. Tipo: sem prazo.
- `[li na fonte]` Decreto 6.214/2007, art. 15, caput (Decreto 12.534/2025): a habilitação depende da **prévia inscrição** do interessado no CPF e no CadÚnico. Art. 12 (Decreto 12.534/2025): CPF e CadÚnico são requisitos, "observadas as exceções previstas em ato do Poder Executivo federal".
- `[li na fonte]` gov.br, serviços do BPC (idoso e pessoa com deficiência): o Cadastro Único, "administrado pelos CRAS", deve estar **atualizado há menos de dois anos** e conter o **CPF de todas as pessoas da família**.
- `[li na fonte]` LOAS, art. 20, § 12-A (Lei 14.973/2024): será pedido **registro biométrico** nos cadastros da Carteira de Identidade Nacional (CIN), do título de eleitor ou da CNH. § 12-B (Lei 15.077/2024): se o requerente não puder fazer, o registro é obrigatório para o responsável legal.

## Como pedir

- `[li na fonte]` Decreto 6.214/2007, art. 14 (Decreto 9.462/2018) e art. 15, § 1º: o pedido é feito pelos canais de atendimento do INSS.
- `[li na fonte]` gov.br, serviço do idoso: entrar no Meu INSS e digitar "Benefício assistencial ao idoso"; resposta em "Consultar Pedidos"; 135 se o sistema estiver fora; presencial agendado pelo 135. Documentos: identificação (RG, CIN, CNH ou CTPS) e CPF; representante: procuração e termo de tutela, curatela ou guarda. Gratuito. Resposta estimada em até 45 dias corridos.
- `[li na fonte]` gov.br, serviço da pessoa com deficiência: mesmo caminho, buscando "Benefício assistencial à pessoa"; CPF de todas as pessoas que moram na casa. Gratuito.
- `[li na fonte]` INSS, página do BPC à pessoa com deficiência: no Meu INSS, "Novo pedido", buscar "assistencial" e escolher "Benefício Assistencial à pessoa com deficiência"; podem ser pedidos documentos que comprovem a deficiência.

## Avaliação da deficiência

- `[li na fonte]` LOAS, art. 20, § 6º (Lei 12.470/2011): a concessão à pessoa com deficiência fica sujeita à avaliação da deficiência e do grau de impedimento, com **avaliação médica e avaliação social** feitas por médicos peritos e assistentes sociais do INSS. § 6º-A (Lei 14.441/2022): o INSS pode fazer parcerias para a avaliação social. § 2º-A (Lei 15.077/2024): a concessão administrativa **ou judicial** fica sujeita a avaliação.
- `[li na fonte]` LOAS, art. 40-B, caput (Lei 15.077/2024): avaliação médica pela Perícia Médica Federal e social pelo Serviço Social do INSS, com registro obrigatório do código da CID nos sistemas, garantido o sigilo.
- `[li na fonte]` Decreto 6.214/2007, art. 16 (Decretos 7.617/2011 e 12.534/2025): a avaliação social considera fatores ambientais, sociais e pessoais, e as avaliações observam os aspectos biopsicossociais.
- `[li na fonte]` INSS, página: a deficiência é analisada "pelo Serviço Social e pela Perícia Médica Federal no INSS"; o segurado é avisado antes quando for preciso atendimento presencial.
- `[li na fonte]` LOAS, art. 20, § 16 (Lei 15.157/2025): perícia de requerente com aids com pelo menos um infectologista.
- Pro idoso, a lei e o decreto pedem idade e renda (Decreto, art. 8º); a avaliação do art. 20, § 6º, é da deficiência. A página do serviço do idoso não menciona perícia nem avaliação.
- `[não verifiquei]` LOAS, art. 40-B, § 2º (Lei 14.724/2023, avaliação médica por telemedicina ou análise documental): aparece na página, mas a ferramenta não conseguiu confirmar se segue vigente ao lado da redação de 2024. Não entra.

## Não é aposentadoria

- `[li na fonte]` Decreto 6.214/2007, art. 22: o BPC "não está sujeito a desconto de qualquer contribuição e não gera direito ao pagamento de abono anual".
- `[li na fonte]` gov.br, serviços do BPC: "não dá direito ao 13º salário e não deixa pensão por morte". INSS, página: "não paga 13º salário e não gera direito à pensão por morte".
- `[li na fonte]` Decreto 6.214/2007, art. 23: o BPC é intransferível e não gera pensão por morte aos herdeiros; parágrafo único: o valor que a pessoa não chegou a receber em vida é pago aos herdeiros ou sucessores.
- `[li na fonte]` LOAS, art. 20, § 4º (Lei 14.601/2023): não pode ser acumulado com outro benefício da seguridade social ou de outro regime, salvo assistência médica, pensão especial de natureza indenizatória e as transferências de renda citadas na lei.

## Revisão e quando o BPC para

- `[li na fonte]` LOAS, art. 21, caput: o BPC deve ser **revisto a cada 2 anos**. Tipo: legal. (O Decreto 6.214, art. 42, na redação de 2025, diz só "periodicamente".)
- `[li na fonte]` LOAS, art. 21, § 1º: o pagamento cessa quando as condições são superadas ou com a morte do beneficiário. § 2º: é cancelado se houver irregularidade na concessão ou no uso. § 4º: a cessação do BPC da pessoa com deficiência não impede nova concessão, se cumpridos os requisitos.
- `[li na fonte]` LOAS, art. 21, § 5º (Lei 15.157/2025): o beneficiário é dispensado de avaliação médico-pericial periódica quando o impedimento é permanente, irreversível ou irrecuperável, salvo fundamentada suspeita de fraude ou erro.
- `[li na fonte]` LOAS, art. 21, § 3º: desenvolver capacidades ou fazer atividades não remuneradas de habilitação e reabilitação não suspende nem cessa o benefício da pessoa com deficiência.
- `[li na fonte]` LOAS, art. 21-A, caput: o BPC é **suspenso** quando a pessoa com deficiência exerce atividade remunerada, inclusive como MEI. § 1º: terminado o trabalho (e o seguro-desemprego, se houver), pode pedir a continuidade sem nova perícia. § 2º: contratação como **aprendiz** não suspende, limitado a **2 anos** de recebimento junto com a remuneração.
- `[li na fonte]` INSS, página: quem começa a trabalhar não pode receber o BPC enquanto trabalha, mas pode pedir o Auxílio-Inclusão.
- `[li na fonte]` LOAS, art. 21-B (Lei 15.077/2024): beneficiário fora do CadÚnico ou com cadastro **desatualizado há mais de 24 meses** deve regularizar, contados da efetiva notificação bancária ou por outro canal: **45 dias** em município de pequeno porte; **90 dias** em município de médio e grande porte ou metrópole, com mais de 50 mil habitantes. § 1º: sem ciência da notificação, o crédito é bloqueado 30 dias depois do envio. § 2º: não cumprir leva à suspensão, comprovada a ciência. § 3º: dá pra fazer a inclusão ou a atualização até o fim do prazo da suspensão, sem prejuízo no pagamento. Tipo: legal.

## Recurso

- `[li na fonte]` gov.br, "Apresentar Recurso Ordinário (Inicial)": serviço "para contestar uma decisão administrativa do INSS"; vai à Junta de Recursos, 1ª instância do CRPS; prazo de **30 dias** após tomar conhecimento do resultado; Meu INSS, opção "Recurso ordinário"; 135; presencial agendado. Gratuito. Tipo: regulamento.

## Não verificado

- Se a ampliação do limite de renda até 1/2 salário mínimo (art. 20-B) já está regulamentada e em uso, e com que escalas.
- O art. 40-B, § 2º, da LOAS (avaliação médica por telemedicina ou análise documental do BPC): vigência não confirmada.
- Uma lista oficial de documentos médicos pra avaliação da deficiência: a página do INSS fala em "documentos que comprovem a deficiência", sem lista.
- As regras do Auxílio-Inclusão (Lei 14.176/2021): fora do guia, só citado.
- As exceções ao CadÚnico "previstas em ato do Poder Executivo federal" (Decreto 6.214, art. 12): não li esse ato.
- Prazo de resposta do pedido: a página do serviço estima até 45 dias; não li norma que fixe prazo.
- Página do MDS sobre o BPC: bloqueada (conteúdo restrito).
