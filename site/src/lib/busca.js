// Busca do cabeçalho: sem acento, sem diferença de maiúscula, todas as palavras precisam aparecer
// e o título do guia pesa mais. Usada pelo painel (src/components/Busca.astro) e pelos testes.
export const tira = (x) => String(x).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function preparar(itens) {
  return itens.map((d) => ({ ...d, x: tira(`${d.t} ${d.c} ${d.r} ${d.k}`), tt: tira(d.t) }));
}

export function buscar(preparados, texto, limite = 8) {
  const termos = tira(texto).trim().split(/\s+/).filter(Boolean);
  if (!termos.length) return [];
  return preparados
    .filter((it) => termos.every((t) => it.x.includes(t)))
    .map((it) => ({ it, pontos: termos.reduce((n, t) => n + 1 + (it.tt.includes(t) ? 2 : 0), 0) }))
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, limite)
    .map((a) => a.it);
}
