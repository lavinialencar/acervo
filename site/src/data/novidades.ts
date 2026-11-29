// "O que mudou": cada correção ou guia novo, com data. É a prova de que o site é vivo
// (pedido dela, 29/11/2026: conferência semanal em tudo). Entrada nova no topo.
export interface Novidade { data: string; titulo: string; texto: string; guias?: string[]; tipo: "correcao" | "novo" | "prazo" }

export const novidades: Novidade[] = [
  {
    data: "2026-11-29", tipo: "correcao",
    titulo: "Multa da PRF e do DNIT: a segunda instância não é o CETRAN",
    texto: "O guia dizia que todo recurso depois da JARI vai ao CETRAN. Pelo Código de Trânsito, art. 289, multa de órgão da União, como a PRF e o DNIT, vai a um colegiado especial de presidentes de JARI; o CETRAN julga a multa de órgão estadual ou municipal. Corrigido no site e no app. O guia também passou a dizer quando dá pra parcelar a multa no cartão.",
    guias: ["como-recorrer-de-multa"],
  },
  {
    data: "2026-11-29", tipo: "correcao",
    titulo: "Marca no INPI: a concessão não tem mais taxa",
    texto: "O guia mandava pagar a taxa de concessão depois que a marca é aprovada. Segundo o INPI, pros pedidos deferidos a partir de 24/06/2025 a concessão sai sozinha, sem taxa. O guia agora traz também os valores da tabela atual, os descontos e que dá pra pedir sem advogado.",
    guias: ["como-registrar-marca-no-inpi"],
  },
  {
    data: "2026-11-29", tipo: "correcao",
    titulo: "Estabilidade da gestante: o que é lei e o que é entendimento do STF",
    texto: "O guia apresentava como texto da lei que a estabilidade vale mesmo sem a empresa saber da gravidez. Isso é entendimento do STF (Tema 497), e agora aparece assim. A frase sobre contrato por prazo determinado saiu, porque não lemos as decisões dos tribunais sobre isso. Corrigido no site e no app.",
    guias: ["direitos-da-gestante-e-pre-natal"],
  },
  {
    data: "2026-11-29", tipo: "novo",
    titulo: "117 perguntas novas em 28 guias",
    texto: "As perguntas que mais se buscam no Google e que os guias ainda não respondiam, cada uma com a lei ou a página oficial lida no dia: o 13º da pensão por morte, quem paga as dívidas de quem morreu, os dias de folga no trabalho, se o BPC corta o Bolsa Família, como saber se a contestação do Pix foi aprovada, se o nome sujo impede tirar CNH ou passaporte, e mais.",
    guias: ["acidente-de-carro-o-que-fazer", "aluguel-direitos-do-inquilino", "auxilio-por-incapacidade-pericia-inss", "bebe-nasceu-registro-e-documentos", "bpc-loas-quem-tem-direito", "casamento-civil-documentos", "cnh-vencida-o-que-fazer", "como-cancelar-plano-ou-assinatura", "como-dar-entrada-na-aposentadoria", "como-fazer-testamento", "como-recorrer-de-multa", "como-registrar-marca-no-inpi", "diploma-digital-e-consulta-no-emec", "direitos-da-gestante-e-pre-natal", "divorcio-extrajudicial", "fgts-quando-posso-sacar", "golpe-do-pix-o-que-fazer", "inventario-extrajudicial", "mudei-de-endereco", "nome-sujo-negativacao-e-prazo", "o-que-fazer-quando-alguem-morre", "pensao-alimenticia-como-pedir", "perdi-meus-documentos", "rescisao-o-que-receber-e-prazo", "segunda-via-de-certidao", "seguro-desemprego-quem-tem-direito", "uniao-estavel-como-fazer", "virei-autonomo-mei-e-carne-leao"],
  },
  {
    data: "2026-11-29", tipo: "novo",
    titulo: "8 guias novos: 13º, abono, Bolsa Família, identidade e mais",
    texto: "13º salário (quando cai cada parcela), abono salarial do PIS, faltas justificadas pela CLT, prova de vida do INSS, nova carteira de identidade (CIN), cartão do SUS, Bolsa Família e transferência de veículo. Temas escolhidos pelo que as pessoas mais digitam no Google, todos com a norma lida na fonte oficial.",
    guias: ["decimo-terceiro-salario-quando-cai", "abono-salarial-pis-quem-tem-direito", "falta-justificada-licencas-clt", "prova-de-vida-inss", "nova-carteira-de-identidade-cin", "cartao-do-sus-como-tirar", "bolsa-familia-quem-tem-direito", "transferencia-de-veiculo-prazo"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "Bolsa Família: valores novos desde outubro e pagamento antecipado em dezembro",
    texto: "O Decreto 13.120/2026 subiu o benefício pra R$ 164 por pessoa, o complemento até R$ 691 por família, o adicional da primeira infância pra R$ 173 e o variável pra R$ 58, a partir de outubro de 2026. A linha de renda segue em R$ 218 por pessoa. A regra de proteção passou a ser de 18 meses. Segundo o MDS, o pagamento de dezembro de 2026 vai de 10 a 14 de dezembro, pelo final do NIS.",
    guias: ["bolsa-familia-quem-tem-direito"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "Abono salarial de 2026: saque até 30 de dezembro",
    texto: "Segundo o Ministério do Trabalho, o abono do calendário de 2026 fica disponível até 30/12/2026. Depois, há 120 dias pra recorrer. E desde 2026 o limite de renda do abono não acompanha mais o salário mínimo: é corrigido pelo INPC, com piso de 1,5 salário mínimo (Emenda Constitucional 135/2024).",
    guias: ["abono-salarial-pis-quem-tem-direito"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "13º salário: a 2ª parcela vence em 20 de dezembro, que em 2026 é domingo",
    texto: "A lei diz só \"até o dia 20 de dezembro\", e não achamos norma sobre o que muda quando o dia cai em fim de semana. Desde 2026, a redução do imposto de renda de quem ganha até R$ 5 mil também vale no 13º (Lei 15.270/2025).",
    guias: ["decimo-terceiro-salario-quando-cai"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "Transferência de veículo: o Contran trocou a regra em agosto de 2026",
    texto: "A Resolução Contran 1.027/2026, publicada em agosto, substituiu a 809/2020. A ATPV-e não aceita mais assinatura à mão, e quando comprador e vendedor assinam eletronicamente a comunicação de venda sai sozinha. Pela Resolução 1.032/2026, a vistoria é obrigatória na transferência e o laudo vale 30 dias.",
    guias: ["transferencia-de-veiculo-prazo"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "Cartão do SUS: o CPF é o número principal, e falta de documento não barra o atendimento",
    texto: "Portaria do Ministério da Saúde de outubro de 2026: o CPF é o identificador preferencial no SUS, quem não tem CPF nem certidão recebe um número provisório, e a falta de documento ou de endereço fixo não pode impedir o atendimento.",
    guias: ["cartao-do-sus-como-tirar"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "Prova de vida do INSS conta da última prova, não do aniversário",
    texto: "Segundo o INSS, desde a Portaria MPS 723/2024 o prazo de 10 meses conta da última prova de vida processada. A lei ainda fala no mês do aniversário; o guia mostra as duas. O aviso, quando precisa, vem pelo WhatsApp do Governo do Brasil e pelo banco.",
    guias: ["prova-de-vida-inss"],
  },
  {
    data: "2026-11-29", tipo: "correcao",
    titulo: "Licença do pai: 20 dias quando a criança tem deficiência ligada ao Zika",
    texto: "A Lei 15.156/2025 ampliou pra 20 dias a falta do pai no nascimento ou na adoção de criança com deficiência permanente causada pela síndrome congênita do vírus Zika. O guia da licença-paternidade não trazia isso e foi completado. E uma lei de abril de 2026 obriga a empresa a avisar o empregado do direito de faltar pra exames preventivos de câncer.",
    guias: ["licenca-paternidade-quantos-dias", "falta-justificada-licencas-clt"],
  },
  {
    data: "2026-11-29", tipo: "correcao",
    titulo: "Documentos: a 2ª via em São Paulo já sai como CIN, e o CPF na certidão tem lei",
    texto: "O Poupatempo lista 5 isenções da taxa da 2ª via da identidade (o guia listava 4: faltava erro na emissão), e a 2ª via já sai como Carteira de Identidade Nacional. O CPF na certidão de nascimento, que o guia do bebê dava como informação de terceiros, está na Lei 14.534/2023. O app Acervo também foi corrigido.",
    guias: ["perdi-meus-documentos", "bebe-nasceu-registro-e-documentos", "nova-carteira-de-identidade-cin"],
  },
  {
    data: "2026-11-29", tipo: "novo",
    titulo: "7 guias novos: imposto de renda, passaporte, título de eleitor e mais",
    texto: "Quem precisa declarar imposto de renda, financiamento e consórcio de imóvel (documentos e prazos), Carteira de Trabalho Digital e primeiro emprego, licença-paternidade (5 dias hoje e o que muda em 2027), passaporte, título de eleitor (tirar e regularizar) e plano de saúde que negou cobertura. Os temas saíram do que as pessoas mais digitam no Google. Todos com a norma lida na fonte oficial.",
    guias: ["imposto-de-renda-quem-precisa-declarar", "financiamento-e-consorcio-de-imovel", "carteira-de-trabalho-digital-primeiro-emprego", "licenca-paternidade-quantos-dias", "como-tirar-passaporte", "titulo-de-eleitor-tirar-e-regularizar", "plano-de-saude-negou-cobertura"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "Imposto de renda: o que a isenção até R$ 5 mil muda na declaração de 2027",
    texto: "Pela Lei 15.270/2025, desde janeiro de 2026 quem recebe até R$ 5 mil por mês em rendimentos tributáveis tem o imposto do mês zerado. Na declaração de 2027, sobre 2026, a redução zera o imposto até R$ 60 mil no ano (parcial até R$ 88,2 mil), e quem somar mais de R$ 600 mil passa a ter imposto mínimo. As regras de quem é obrigado a declarar em 2027 ainda não saíram.",
    guias: ["imposto-de-renda-quem-precisa-declarar"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "Consórcio: regras novas do Banco Central desde julho de 2024",
    texto: "A Resolução BCB 285/2023 substituiu a Circular 3.432/2009 pros grupos formados a partir de 1º de julho de 2024. A exclusão por falta de pagamento passou a ser por três vencimentos, sem a palavra \"consecutivos\", e a taxa de administração não pode ser cobrada depois da exclusão. Grupo antigo segue a regra antiga em quase tudo.",
    guias: ["financiamento-e-consorcio-de-imovel"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "Plano de saúde: a negativa agora segue a RN 623/2024 da ANS",
    texto: "Desde 1º de julho de 2025, a RN 623/2024 substituiu a RN 395/2016. O plano tem de dar a negativa por escrito, com o motivo e a cláusula, mesmo sem a pessoa pedir, responder em até 5 ou 10 dias úteis e reanalisar pela Ouvidoria em até 7 dias úteis. E desde 1º de maio de 2026 a falta do protocolo do plano não impede a reclamação na ANS (NIP).",
    guias: ["plano-de-saude-negou-cobertura"],
  },
  {
    data: "2026-11-29", tipo: "correcao",
    titulo: "Licença-paternidade: a condição dos 15 dias do Empresa Cidadã",
    texto: "Os 15 dias a mais do Empresa Cidadã valem se o pedido for feito em até 2 dias úteis depois do parto, com participação em orientação sobre paternidade responsável (Lei 11.770/2008). O guia do bebê e o app Acervo não diziam isso e foram corrigidos. A Lei 15.371/2026 já traz os dias de cada ano a partir de 2027; o que ainda depende de regulamento é o pagamento.",
    guias: ["bebe-nasceu-registro-e-documentos", "licenca-paternidade-quantos-dias"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "Faltou no 1º turno de 2026? A justificativa vai até 3 de dezembro",
    texto: "A Lei 6.091/1974 dá 60 dias pra justificar a falta de quem estava fora do seu domicílio eleitoral, e cada turno conta separado. Segundo a Agência Senado, citando a resolução do TSE, o prazo do 1º turno vai até 3 de dezembro de 2026 e o do 2º turno até 8 de janeiro de 2027. E a Lei 14.690/2023 tirou da lista o impedimento de pegar empréstimo em banco público sem quitação eleitoral.",
    guias: ["titulo-de-eleitor-tirar-e-regularizar"],
  },
  {
    data: "2026-11-29", tipo: "novo",
    titulo: "8 guias novos: trabalho, dinheiro, casa e família",
    texto: "Rescisão (o que receber e o prazo de 10 dias), FGTS (quando dá pra sacar), nome sujo (5 anos e 5 dias úteis pra limpar depois de pagar), aluguel (direitos do inquilino), auxílio por incapacidade e perícia do INSS, BPC/LOAS, testamento e pensão alimentícia. Todos com a lei lida na fonte oficial.",
    guias: ["rescisao-o-que-receber-e-prazo", "fgts-quando-posso-sacar", "nome-sujo-negativacao-e-prazo", "aluguel-direitos-do-inquilino", "auxilio-por-incapacidade-pericia-inss", "bpc-loas-quem-tem-direito", "como-fazer-testamento", "pensao-alimenticia-como-pedir"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "Auxílio pelo Atestmed: a lei fala em 30 dias, o INSS informa até 90",
    texto: "A Lei 15.265/2025 limitou o auxílio por incapacidade concedido só pelo atestado (Atestmed) a 30 dias e permitiu ao governo ampliar por tempo determinado. A página do INSS hoje informa até 90 dias. O guia mostra as duas, cada uma com a fonte.",
    guias: ["auxilio-por-incapacidade-pericia-inss"],
  },
  {
    data: "2026-11-29", tipo: "correcao",
    titulo: "Inventário em cartório com herdeiro menor e com testamento",
    texto: "Uma resolução do CNJ de 2024 passou a permitir inventário em cartório quando há herdeiro menor (com o Ministério Público de acordo) ou testamento (com autorização do juiz). E desde agosto de 2026 o cartório não exige mais o imposto da herança pago antes da escritura. Os guias diziam \"sempre na Justiça\" e foram corrigidos.",
    guias: ["inventario-extrajudicial", "o-que-fazer-quando-alguem-morre"],
  },
  {
    data: "2026-11-29", tipo: "prazo",
    titulo: "CNH vencida em 2026 ganhou prorrogação até 9 de dezembro",
    texto: "Quem tem CNH com vencimento entre 5 de junho e 8 de dezembro de 2026 pode dirigir com ela até 9 de dezembro, e tem mais 30 dias pra renovar. Não vale pra quem está com o direito de dirigir suspenso ou cassado.",
    guias: ["cnh-vencida-o-que-fazer"],
  },
  {
    data: "2026-11-29", tipo: "correcao",
    titulo: "Prazo pra terminar o inventário conta da abertura",
    texto: "O CPC diz que o inventário termina \"nos 12 meses subsequentes\" à abertura, não ao óbito. O guia já dizia certo; o app Acervo foi corrigido.",
    guias: ["inventario-extrajudicial"],
  },
  {
    data: "2026-11-29", tipo: "novo",
    titulo: "Os primeiros 20 guias no ar",
    texto: "Morte na família, inventário, bebê, documentos perdidos, golpe do Pix, multa, mudança, cancelar plano, autônomo e MEI, aposentadoria, acidente de carro, gestante, marca no INPI, diploma digital, seguro-desemprego, CNH vencida, união estável, casamento, divórcio e segunda via de certidão.",
  },
];
