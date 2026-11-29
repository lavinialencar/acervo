# Acervo

Um app brasileiro, **local, gratuito e de código aberto** que guarda a papelada da vida adulta, avisa o que vence e, a cada evento da vida (filho, sinistro, multa, divórcio, mudança...), diz o que fazer, em que prazo e com quais documentos, apontando sempre o app ou órgão oficial.

**Site de guias:** https://acervo-1ys.pages.dev, gratuito, sem cadastro e sem rastreador. Os guias do site e do app saem da mesma fonte (`app/src/data/guias/`).

**Status:** primeiro código no ar desde 18/11/2026 (`app/`). Recorte da v0.1 aprovado em 05/10/2026.

## O que há aqui

| Caminho | O que é |
|---|---|
| [`app/`](app/) | o app: Expo, React Native, TypeScript, SQLite local |
| [`site/`](site/) | o site de guias da vida adulta (Astro): cada guia com prazo e fonte oficial lida, no ar em https://acervo-1ys.pages.dev |
| [`docs/pesquisa/boas-praticas-dev.md`](docs/pesquisa/boas-praticas-dev.md) | pesquisa de workflow e arquitetura pra quando o código começou |
| [`DECISOES.md`](DECISOES.md) | decisões tomadas, com data |
| [`AGENTS.md`](AGENTS.md) | regras para quem trabalha neste repositório (pessoas e agentes de IA) |
| `docs/pesquisa/` | a pesquisa de cada guia, lida na fonte oficial, com a data da consulta |
| `docs/seo/` | plano de crescimento orgânico do site (busca e IAs) e os dados da pesquisa de palavra-chave |

## Princípios

1. Facilitar o máximo: centralizar o que der e apontar pro oficial quando ele é melhor.
2. Dados locais por padrão; nada pessoal sobe pra nuvem sem a pessoa optar. Exceção: sync pago entre aparelhos (decisão de 12/11/2026), opcional, autohospedável, e que nunca leva ficha de emergência nem dado de saúde.
3. O app nunca guarda senha.
4. Não vira controle financeiro (só overview de onde estão bancos e investimentos).
5. Informa, não aconselha. Toda regra mostra norma, fonte e data. Guia sem fonte não entra.
6. Sem afiliado e sem ganho com indicação. Nunca empurra compra.
7. Guardar não basta, como preferência: sempre que der, função nova vira saída útil (pacote, aviso, guia). Guardar simples também é válido quando é só isso que a pessoa precisa.

## Licenças

- **Código:** GPL-3.0 no app, AGPL-3.0 no servidor de sync, sem CLA (decisão de 05/10/2026, revisada em 12/11/2026).
- **Dados dos guias** (passos, prazos, resumos e a curadoria das fontes oficiais em `docs/pesquisa/guia-*.md` e `app/src/data/`): **CC BY-SA 4.0** (decisão de 20/11/2026, ver `DECISOES.md`). A lei, decreto ou norma citada não tem dono (ato oficial não é objeto de direito de autor, LDA art. 8º, IV); a licença protege só o trabalho de seleção, resumo e organização feito pelo Acervo. Texto completo: [creativecommons.org/licenses/by-sa/4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-BR).

## Aviso de privacidade deste repositório

O conteúdo de `docs/pesquisa/` nasceu de conversas de trabalho e menciona o contexto e as ferramentas da autora. **Este repositório é privado. Antes de torná-lo público, revisar dado pessoal e contexto pessoal em todos os arquivos.**
