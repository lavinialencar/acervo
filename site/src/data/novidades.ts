// "O que mudou": cada correção ou guia novo, com data. É a prova de que o site é vivo
// (pedido dela, 29/11/2026: conferência semanal em tudo). Entrada nova no topo.
export interface Novidade { data: string; titulo: string; texto: string; guias?: string[]; tipo: "correcao" | "novo" | "prazo" }

export const novidades: Novidade[] = [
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
    titulo: "20 guias no ar",
    texto: "Morte na família, inventário, bebê, documentos perdidos, golpe do Pix, multa, mudança, cancelar plano, autônomo e MEI, aposentadoria, acidente de carro, gestante, marca no INPI, diploma digital, seguro-desemprego, CNH vencida, união estável, casamento, divórcio e segunda via de certidão.",
  },
];
