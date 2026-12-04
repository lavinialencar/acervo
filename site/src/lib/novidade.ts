// Peças comuns da lista "O que mudou", da página de cada mudança e da imagem de compartilhamento.
// O tipo `novo` diz só "Novo": nem toda novidade é guia (o domínio novo, as perguntas novas), e o título já diz o que é.
import type { Novidade } from "../data/novidades";

export const rotNovidade: Record<Novidade["tipo"], string> = { correcao: "Correção", novo: "Novo", prazo: "Prazo que mudou" };

// a mesma seta desenhada dos botões do início (index.astro)
export const seta = `<path d="M4.8 12.1c4.6-.1 9.4.1 14.1-.1M13.1 6.2c1.9 2 3.9 3.9 5.9 5.9-2.1 1.9-4 3.8-6 5.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
// espelhada, pra voltar
export const setaVolta = `<path d="M19.2 12.1c-4.6-.1-9.4.1-14.1-.1M10.9 6.2c-1.9 2-3.9 3.9-5.9 5.9 2.1 1.9 4 3.8 6 5.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

// Número nunca fica no fim da linha longe da palavra que vem depois ("2 dias", "R$ 164", "art. 289"): o espaço
// entre eles vira não separável. Nada visível muda; busca e cópia continuam iguais.
// O número termina em dígito, %, º ou ª: em "2026, trocou" a vírgula fica no meio e nada cola.
export const junta = (s: string) => s.replace(/(\d(?:[\d.,/]*[\d%ºª])?|R\$|art\.|Lei|nº) (?=[\p{L}\d])/gu, "$1\u00a0");
