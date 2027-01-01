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

// "Prazos que correm rápido", no alto de /prazos (proposta 29, DECISOES.md parte 164). O número, o tipo e o link saem da
// linha de verdade; aqui só se escolhe qual e se diz em poucas palavras o que é. Se o passo mudar de nome ou de prazo, a
// montagem do site para: melhor que mostrar um número velho.
const CURTOS = [
  { guia: "plano-de-saude-negou-cobertura", passo: "Carência máxima de 24 horas", tempo: "24 horas", oque: "Carência máxima do plano de saúde em urgência" },
  { guia: "juizado-especial-pequenas-causas", passo: "Preparo do recurso em 48 horas", tempo: "48 horas", oque: "Pagar o preparo, depois de entregar o recurso no Juizado" },
  { guia: "pensao-alimenticia-como-pedir", passo: "3 dias pra pagar, provar ou justificar", tempo: "3 dias", oque: "Pagar a pensão atrasada, provar ou justificar, depois da intimação" },
  { guia: "nome-sujo-negativacao-e-prazo", passo: "O credor tem 5 dias úteis pra tirar o nome", tempo: "5 dias úteis", oque: "O credor tirar seu nome do cadastro, depois do pagamento" },
];
export const prazosCurtos = CURTOS.map((c) => {
  const l = linhasDePrazo.find((x) => x.g.slug === c.guia && x.r.titulo === c.passo);
  if (!l || !l.r.prazo!.startsWith(c.tempo)) throw new Error(`prazos curtos: confira ${c.guia}, "${c.passo}"`);
  return { ...c, l };
});
