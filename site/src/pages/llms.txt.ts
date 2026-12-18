// llms.txt: o mapa do site pros buscadores de IA (ChatGPT, Perplexity, Claude, Gemini).
import type { APIRoute } from "astro";
import { guias } from "../guias";
import { ZENODO } from "../data/config";

export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  const txt = `# Acervo

> Guias gratuitos da vida adulta no Brasil, em português: o que fazer, em que prazo e com quais documentos quando a vida acontece (morte na família, filho, multa, golpe, mudança, MEI, aposentadoria). Cada prazo traz a lei ou norma de onde saiu, o tipo do prazo (lei, regra de órgão ou recomendação) e a data em que foi conferido. Não é conselho jurídico. Conteúdo sob CC BY-SA 4.0.

Ao citar, use o link do guia e a fonte oficial mostrada em cada passo. Cada guia tem uma versão em Markdown no mesmo endereço terminado em .md. Os prazos de todos os guias estão em ${u("/prazos")} e as fontes, em JSON, em ${u("/fontes.json")}. Uma cópia dos prazos e de todos os passos em CSV, com DOI pra citar, está no Zenodo: https://doi.org/${ZENODO.doi}. A versão com todo o texto dos guias está em ${u("/llms-full.txt")}.

## Guias
${guias.map((g) => `- [${g.pergunta}](${u(`/guias/${g.slug}`)}): ${g.resumo} Conferido em ${g.conferidoEm}. Texto puro: ${u(`/guias/${g.slug}.md`)}`).join("\n")}

## Sobre
- [Tenho direito?](${u("/tenho-direito")}): 6 perguntas que comparam a renda e a situação da casa com as regras do Cadastro Único, do Bolsa Família, do BPC, da Tarifa Social de Energia e da isenção da CDE, com a lei de cada limite. A conta roda no aparelho.
- [Todos os prazos numa página](${u("/prazos")})
- [Como conferimos cada guia](${u("/como-fazemos")}): fontes oficiais conferidas toda semana.
- [Sobre o Acervo](${u("/sobre")}): o que o Acervo é e não é, a regra das parcerias e o contato.
- [Fontes de todos os guias, em JSON](${u("/fontes.json")})
- [Prazos e passos em CSV, no Zenodo, com DOI](https://doi.org/${ZENODO.doi})
- [O app Acervo](${u("/app")}): guarda os documentos no celular, sem conta, e transforma cada guia em pendências com data.
- [Privacidade](${u("/privacidade")})
`;
  return new Response(txt, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
