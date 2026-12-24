// Quem mora em cada bloco de cor (DESIGN.md seção 8, 24/12/2026, DECISOES.md parte 138). Os temas mais procurados levam
// gente; os outros, o objeto do tema. `pintura` é a cor da parte pintada: a que mais se separa do fundo do bloco.
// Tema novo sem linha aqui entra com o desenho dele (categorias.ts), então o bloco nunca nasce vazio.
import type { NomeCena } from "./cenas";
import type { NomeTraco } from "./tracos";
import tokens from "../../../design/tokens.json";
export type Arte = { cena: NomeCena; pintura: string } | { traco: NomeTraco; pintura: string };
const AZUL = "#4051B5", AMARELO = "#FFC93C", ROSA = "#F5B3CB";
export const ARTE_DO_TEMA: Record<string, Arte> = {
  familia: { cena: "bicho", pintura: AZUL },
  "trabalho-e-renda": { cena: "leitura", pintura: AMARELO },
  casa: { cena: "planta", pintura: AZUL },
  "documentos-e-golpe": { cena: "guardar", pintura: AZUL },
  "carro-e-transito": { traco: "carro", pintura: AZUL },
  consumo: { traco: "sacola", pintura: AZUL },
  "perda-e-luto": { traco: "flor", pintura: AZUL },
  prazos: { traco: "calendario", pintura: ROSA },
};
/** Ordem na home, do bloco maior pro menor. O que não estiver aqui vai pro fim, no bloco pequeno. */
export const ORDEM_DOS_BLOCOS = ["familia", "trabalho-e-renda", "casa", "documentos-e-golpe", "carro-e-transito", "consumo", "perda-e-luto"];

/** A cor do tema (design/tokens.json, a mesma no app). `escuro`: o texto e o traço em cima dele são brancos. */
export const temaDe = (slug: string) => {
  const nome = (tokens.tema as Record<string, string>)[slug] ?? "bloco-lilas-claro";
  return { classe: nome === "no" || nome === "no-escuro" ? "tema tema-escuro" : "tema", estilo: `--fundo:var(--${nome})` };
};
