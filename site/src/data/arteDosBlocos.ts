// Quem mora em cada bloco de cor (DESIGN.md seção 8, 24/12/2026, DECISOES.md parte 138). Os temas mais procurados levam
// gente; os outros, o objeto do tema. `pintura` é a cor da parte pintada: amarela onde o traço preto fecha a forma, azul
// onde a cor é o próprio traço (a sacola, a flor), porque linha amarela some no azul-claro (25/12/2026, parte 141).
// Tema novo sem linha aqui entra com o desenho dele (categorias.ts), então o bloco nunca nasce vazio.
import type { NomeCena } from "./cenas";
import type { NomeTraco } from "./tracos";
import tokens from "../../../design/tokens.json";
/** `adesivo`: o recado amarelo inclinado, colado no bloco (parte 142). Um por página, só pra assunto de época, e só aparece
    enquanto o guia dele existir. Passou a época, tira a linha. */
type Adesivo = { adesivo?: { texto: string; guia: string } };
export type Arte = ({ cena: NomeCena; pintura: string } | { traco: NomeTraco; pintura: string }) & Adesivo;
const AZUL = tokens.cor.no.valor, AMARELO = tokens.cor.amarelo.valor;
export const ARTE_DO_TEMA: Record<string, Arte> = {
  familia: { cena: "bicho", pintura: AMARELO },
  "trabalho-e-renda": { cena: "leitura", pintura: AMARELO },
  casa: { cena: "planta", pintura: AMARELO },
  "documentos-e-golpe": { cena: "guardar", pintura: AMARELO },
  "carro-e-transito": { traco: "carro", pintura: AMARELO, adesivo: { texto: "IPVA 2027", guia: "ipva-2027-calendario-por-estado" } },
  consumo: { traco: "sacola", pintura: AZUL },
  "perda-e-luto": { traco: "flor", pintura: AZUL },
  prazos: { traco: "calendario", pintura: AMARELO },
};
/** Ordem na home, do bloco maior pro menor. O que não estiver aqui vai pro fim, no bloco pequeno. */
export const ORDEM_DOS_BLOCOS = ["familia", "trabalho-e-renda", "casa", "documentos-e-golpe", "carro-e-transito", "consumo", "perda-e-luto"];

/** A cor do tema (design/tokens.json, a mesma no app). `escuro`: o texto e o traço em cima dele são brancos. */
const ESCUROS = ["no", "no-escuro", "bloco-noite"];
export const temaDe = (slug: string) => {
  const nome = (tokens.tema as Record<string, string>)[slug] ?? "bloco-lilas-claro";
  return { classe: ESCUROS.includes(nome) ? "tema tema-escuro" : "tema", estilo: `--fundo:var(--${nome})` };
};
