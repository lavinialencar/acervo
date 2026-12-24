// Os prazos que entram na página /prazos: todo passo com prazo escrito. A home mostra a mesma conta no bloco "Todos os
// prazos", então a regra mora num lugar só.
import { guias } from "../guias";
import { resolverPasso } from "./tipos";
export const linhasDePrazo = guias.flatMap((g) =>
  g.secoes.flatMap((s) =>
    s.passos.map((p) => ({ g, s, r: resolverPasso(g, p) })).filter((x) => x.r.prazo && x.r.tipoPrazo !== "sem_prazo"),
  ),
);
export const prazosNaTabela = linhasDePrazo.length;
