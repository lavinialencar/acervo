// Desenhos do Acervo usados nas páginas (components/Desenho.astro) e na imagem de compartilhamento de cada guia
// (lib/og.ts). Desde 24/12/2026 (DECISOES.md parte 136) o traço é o de pincel, com uma parte pintada de azul; os
// caminhos moram em data/tracos.ts, gerado por desenhos/gerar.mjs, e o app usa os mesmos. São contornos cheios: a
// espessura acompanha o tamanho, então não existe mais versão pequena nem filtro.
// Aqui fica só o nome que os guias usam no campo `desenho` e o desenho que ele abre (scripts/conferir.mjs lê esta lista).
import { TRACOS, type NomeTraco } from "./tracos.ts";
import { tracoSvg } from "./icones.ts";

export const desenhos: Record<string, [NomeTraco]> = {
  flor: ["flor"],
  berco: ["sapatinho"],
  casa: ["casa"],
  pasta: ["maleta"],
  documento: ["carimbo"],
  carro: ["carro"],
  tesoura: ["tesoura"],
  celular: ["alerta"],
  calendario: ["calendario"],
  diploma: ["diploma"],
  balanca: ["prazo"],
  aliancas: ["aliancas"],
  cartao: ["identidade"],
  passaporte: ["passaporte"],
  urna: ["urna"],
  estetoscopio: ["estetoscopio"],
  recibo: ["recibo"],
  moedas: ["moedas"],
  coracao: ["coracao"],
  sacola: ["sacola"],
  lampada: ["lampada"],
  lupa: ["lupa"],
  casas: ["casas"],
  estante: ["estante"],
  lista: ["lista"],
  conferido: ["conferido"],
  acordo: ["acordo"],
  arquivo: ["arquivo"],
  livro: ["livro"],
};

// O título e os caminhos, encaixados na grade de 400 com um respiro de 32 em volta (a grade que as páginas e o og usam).
export const desenhoSvg = (nome: string, tinta?: string, azul?: string): [string, string] => {
  const [traco] = desenhos[nome] ?? desenhos.documento;
  return [TRACOS[traco].descricao, `<g transform="translate(32 32) scale(14)">${tracoSvg(traco, tinta, azul)}</g>`];
};
