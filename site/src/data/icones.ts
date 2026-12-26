// Ícones de tema dos cartões de guia (Todos os guias e /categoria): um objeto do dia a dia por tema, 18 no total.
// Desde 24/12/2026 (DECISOES.md parte 136) o traço é o de pincel, preto, fino na ponta e grosso no meio, com uma parte
// pintada de azul, em todos (antes eram linha com filtro e um nó, verde ou âmbar em alguns). Os caminhos moram em
// data/tracos.ts, gerado por desenhos/gerar.mjs; o app usa os mesmos.
// O `.ts` no import é de propósito: app/scripts/gerar-icones-tema.mjs abre este arquivo direto no Node.
import { TRACOS, type NomeTraco } from "./tracos.ts";

const TINTA = "#15171C", AZUL = "#4051B5";

// O desenho em caminhos, na grade de 24, sem a tag <svg> em volta. Em cima de um bloco de cor (`--traco` e `--pintura`, no
// styles/global.css) as duas tintas trocam; a imagem de compartilhamento não lê variável, então o padrão é a cor em si.
export const tracoSvg = (nome: NomeTraco, tinta = TINTA, azul = AZUL) => {
  const t = TRACOS[nome], regra = t.regra ? ` fill-rule="${t.regra}"` : "";
  const cam = (l: string[]) => l.map((d) => `<path d="${d}"/>`).join("");
  return `<g fill="${tinta}"${regra}>${cam(t.tinta)}</g><g fill="${azul}"${regra}>${cam(t.cor)}</g>`;
};

export const icones = {
  bebe: { tema: "Bebê e gravidez", traco: "mamadeira" },
  filhos: { tema: "Filhos", traco: "urso" },
  casamento: { tema: "Casamento e divórcio", traco: "aliancas" },
  beneficio: { tema: "Benefício do governo", traco: "moedas" },
  justica: { tema: "Justiça", traco: "martelo" },
  luto: { tema: "Morte e herança", traco: "vela" },
  moradia: { tema: "Moradia", traco: "chave" },
  contas: { tema: "Contas e dívidas", traco: "recibo" },
  emprego: { tema: "Emprego", traco: "maleta" },
  dinheiro: { tema: "Dinheiro do trabalhador", traco: "cofrinho" },
  inss: { tema: "INSS e aposentadoria", traco: "bengala" },
  imposto: { tema: "Imposto e MEI", traco: "calculadora" },
  documentos: { tema: "Documentos", traco: "identidade" },
  golpe: { tema: "Golpe", traco: "alerta" },
  saude: { tema: "Saúde", traco: "estetoscopio" },
  dirigir: { tema: "Dirigir", traco: "volante" },
  acidente: { tema: "Acidente", traco: "triangulo" },
  compras: { tema: "Compras e serviços", traco: "sacola" },
} satisfies Record<string, { tema: string; traco: NomeTraco }>;

export type Tema = keyof typeof icones;
export const temas = Object.keys(icones) as Tema[];

// Guia sem tema, ou com um tema que não existe, quebra o build: nenhum cartão fica sem ícone.
const doTema = (t: Tema) => {
  const ic = icones[t];
  if (!ic) throw new Error(`Guia sem ícone: tema "${t}" não existe em data/icones.ts (temas: ${temas.join(", ")})`);
  return ic.traco;
};

// O ícone inteiro, decorativo (o título do cartão já diz o assunto).
export const iconeSvg = (t: Tema, tam = 44) =>
  `<svg viewBox="0 0 24 24" width="${tam}" height="${tam}" aria-hidden="true" focusable="false">${tracoSvg(doTema(t))}</svg>`;

/** O corpo do objeto em branco, por baixo do traço: quem tem `papel` em data/tracos.ts. */
export const corpoBranco = (nome: NomeTraco) => (TRACOS[nome].papel ? `<path fill="#fff" fill-rule="evenodd" d="${TRACOS[nome].papel}"/>` : "");

// Lista longa: cada desenho entra uma vez só na página (<symbol>) e os cartões apontam pra ele.
export const simbolosDe = (lista: Tema[], prefixo: string) =>
  [...new Set(lista)].map((t) => `<symbol id="${prefixo}-${t}" viewBox="0 0 24 24">${tracoSvg(doTema(t), `var(--traco,${TINTA})`, `var(--pintura,${AZUL})`)}</symbol>`).join("");
export const usoDe = (t: Tema, prefixo: string, tam = 44) =>
  `<svg width="${tam}" height="${tam}" aria-hidden="true" focusable="false"><use href="#${prefixo}-${t}"/></svg>`;

// Cadeado do "Tudo fica no seu celular" (página do app) e do cofre do "Tenho direito?": no cofre a alça, o primeiro
// caminho, sobe e desce (components/CofreDireito.astro).
export const cadeadoSvg = (tam = 56) =>
  `<svg class="cadeado" viewBox="0 0 24 24" width="${tam}" height="${tam}" aria-hidden="true" focusable="false">${tracoSvg("cadeado")}</svg>`;

// Ícone pequeno de interface, desenhado na grade de 24 (faixa de aviso, visto da fonte oficial), com o traço à mão e o
// grão do `seco-fino` (06/12/2026, DECISOES.md parte 77). Cor e espessura vêm do CSS da página.
export const traco24 = (d: string) => `<g filter="url(#seco-fino)"><g transform="scale(2)">${d}</g></g>`;
