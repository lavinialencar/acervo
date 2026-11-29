// "O que mudou": cada correção ou guia novo, com data. É a prova de que o site é vivo
// (pedido dela, 29/11/2026: conferência semanal em tudo). Entrada nova no topo.
export interface Novidade { data: string; titulo: string; texto: string; guias?: string[]; tipo: "correcao" | "novo" | "prazo" }

export const novidades: Novidade[] = [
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
