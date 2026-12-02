// Negrito no que a pessoa procura no texto do passo (pedido dela, 01/12/2026: "poderia usar
// negrito pra palavra-chave"): prazo ("15 dias", "2 dias úteis", "5 anos"), data ("31/12/2026"),
// dinheiro ("R$ 2.275,08") e porcentagem ("90%"). Feito na montagem da página, sem mexer no texto
// do guia, que é o mesmo do app.
const MARCA = new RegExp(
  [
    String.raw`R\$\s?\d[\d.]*(?:,\d{2})?`,
    String.raw`\d{1,2}/\d{1,2}/\d{4}`,
    String.raw`\d+(?:,\d+)?\s?%`,
    String.raw`\d+(?:[.,]\d+)?\s(?:dias?|meses|mês|anos?|horas?|semanas?)(?:\s(?:úteis|corridos|seguidos))?`,
  ].join("|"),
  "g",
);

export type Pedaco = { texto: string; b?: boolean };

export function realce(texto: string): Pedaco[] {
  const saida: Pedaco[] = [];
  let fim = 0;
  for (const m of texto.matchAll(MARCA)) {
    if (m.index! > fim) saida.push({ texto: texto.slice(fim, m.index) });
    saida.push({ texto: m[0], b: true });
    fim = m.index! + m[0].length;
  }
  if (fim < texto.length) saida.push({ texto: texto.slice(fim) });
  return saida;
}
