// Busca do cabeçalho: sem acento, sem diferença de maiúscula, todas as palavras precisam aparecer
// e o título do guia pesa mais. Usada pelo painel (src/components/Busca.astro) e pelos testes.
export const tira = (x) => String(x).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function preparar(itens) {
  return itens.map((d) => ({ ...d, x: tira(`${d.t} ${d.c} ${d.r} ${d.k}`), tt: tira(d.t) }));
}

// quantos guias o painel mostra de uma vez
export const LIMITE = 8;

export function buscar(preparados, texto, limite = LIMITE) {
  const termos = tira(texto).trim().split(/\s+/).filter(Boolean);
  if (!termos.length) return [];
  return preparados
    .filter((it) => termos.every((t) => it.x.includes(t)))
    .map((it) => ({ it, pontos: termos.reduce((n, t) => n + 1 + (it.tt.includes(t) ? 2 : 0), 0) }))
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, limite)
    .map((a) => a.it);
}

// Os que cabem no painel e quantos guias acharam ao todo (21/12/2026, item 16 da revisão de design): com mais do que
// os mostrados, o painel termina na linha "Ver os N guias com ..." que abre Todos os guias já filtrado.
export function buscarComTotal(preparados, texto, limite = LIMITE) {
  const todos = buscar(preparados, texto, Infinity);
  return { achados: todos.slice(0, limite), total: todos.length };
}

// Todos os guias já filtrado pelo que a pessoa digitou (a página lê o ?q= e filtra com os mesmos campos)
export const linkDaLista = (texto) => `/guias?q=${encodeURIComponent(String(texto).trim())}`;
