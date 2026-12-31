# Acervo

[![Checagem](https://github.com/lavinialencar/acervo/actions/workflows/checagem.yml/badge.svg)](https://github.com/lavinialencar/acervo/actions/workflows/checagem.yml)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24671107.svg)](https://doi.org/10.5281/zenodo.24671107)

**A papelada da vida adulta no Brasil, em ordem.** O Acervo é um app grátis e local que guarda seus documentos e avisa o que vence. A cada coisa que acontece na vida (filho, mudança, multa, morte na família), ele mostra o que fazer, em que prazo e com quais documentos. Junto vem um site de guias abertos, com a lei ou a norma oficial de cada prazo e a data em que ela foi conferida.

**Site:** [acervodocs.com](https://acervodocs.com), grátis, sem cadastro e sem rastreador.

<p>
  <img src="docs/vitrine/app-central.png" width="250" alt="Tela Central do app: o registro de nascimento, que vence em 7 dias, num bloco azul, e embaixo, em lista, a CNH, o plano de saúde e o passaporte, cada um com quanto falta">
  <img src="docs/vitrine/app-documentos.png" width="250" alt="Tela Documentos do app em pastas: Trânsito com dois documentos e a CNH vencendo em 21 dias, Viagem com um passaporte até 2031 e Registro civil com uma certidão">
  <img src="docs/vitrine/app-guia.png" width="250" alt="Guia Bebê nasceu no app: o dia do bebê, um de oito passos feito, o próximo prazo em azul e os outros passos em lista, com o tipo de cada um">
</p>

<img src="docs/vitrine/site-guia.png" width="760" alt="Guia do site sobre o que fazer quando alguém da família morre, com a data da conferência e o número de fontes oficiais lidas">

## O que tem aqui

| Pasta | O que é |
|---|---|
| [`app/`](app/) | o app: Expo, React Native e TypeScript, com os dados num SQLite no próprio aparelho |
| [`site/`](site/) | o site de guias, estático, feito em Astro; os passos de cada guia vêm de `app/src/data/guias/`, a mesma fonte do app |
| [`desenhos/`](desenhos/) | a fonte dos desenhos do site e do app, com o crédito de cada coleção |
| [`sync-server/`](sync-server/) | o servidor do sync entre aparelhos (opcional, cifrado de ponta a ponta), em Cloudflare Workers e D1 |
| [`docs/pesquisa/`](docs/pesquisa/) | a pesquisa de cada guia, lida na fonte oficial, com a data da consulta |
| [`docs/seo/`](docs/seo/) | como o site é achado no Google, no Bing e nas IAs |
| [`DECISOES.md`](DECISOES.md) | as decisões do projeto, com data |
| [`DESIGN.md`](DESIGN.md) | a identidade visual: cor, tipo e desenho |
| [`AGENTS.md`](AGENTS.md) | as regras de quem trabalha aqui, pessoas e agentes de IA |

**Dados abertos do site:**
- [`/fontes.json`](https://acervodocs.com/fontes.json): todas as fontes de cada guia.
- [`/prazos`](https://acervodocs.com/prazos): os prazos numa tabela só.
- [Zenodo](https://doi.org/10.5281/zenodo.24671107): os prazos e todos os passos em CSV, com DOI pra citar. O "Cite this repository" daqui usa o mesmo DOI.
- Versão `.md`: cada guia em texto puro, no mesmo endereço terminado em `.md`.
- [`/llms.txt`](https://acervodocs.com/llms.txt): o resumo do site pra IAs.

## Princípios

1. **Informa, não aconselha.** Toda regra mostra a norma, a fonte e a data. Guia sem fonte lida não entra. O Acervo não calcula benefício, multa nem imposto.
2. **Cada prazo com o peso certo:** prazo da lei, regra do órgão ou recomendação. Recomendação nunca aparece como obrigação.
3. **Local por padrão.** O que a pessoa guarda fica no aparelho, e não precisa de conta. O sync entre aparelhos é opcional, cifrado de ponta a ponta, e nunca leva a ficha de emergência nem dado de saúde.
4. **Nunca guarda senha.**
5. **Sem afiliado, sem comissão e sem anúncio.** O Acervo não indica banco, seguro, advogado nem loja. Quando o caso pede alguém de verdade, aponta a Defensoria Pública ou o órgão oficial.
6. **Aponta o oficial quando ele é melhor.** O Acervo reúne, mas quem dita o prazo é a lei ou o órgão.

## Rodar no seu computador

Precisa de Node 24, o mesmo da checagem automática.

**App:**

```bash
cd app
npm ci
npm start
```

No terminal do Expo, `w` abre no navegador, `i` no simulador de iPhone e `a` no emulador de Android. Pra rodar os testes e conferir os tipos:

```bash
cd app
npm test
npx tsc --noEmit
```

**Site:** os guias do site importam os passos do app, então instale primeiro as dependências do `app/`.

```bash
cd app && npm ci && cd ../site
npm ci
npm run dev
```

O `npm run build` gera o site em `site/dist` e roda a trava do projeto (`site/scripts/conferir.mjs`). A trava quebra o build se um guia tiver:
- travessão;
- frase de conselho;
- link pra guia que não existe;
- "prazo da lei" sustentado só por decisão de tribunal.

**Servidor do sync:** veja [`sync-server/README.md`](sync-server/README.md).

## Contribuir

A contribuição que mais ajuda é **avisar que um prazo mudou ou que um guia tem erro**, sempre com a fonte oficial. Não precisa saber programar: abra uma [issue](https://github.com/lavinialencar/acervo/issues/new/choose) com o link do guia e o link da lei ou da página do órgão.

Guia novo, correção de texto e código seguem o [CONTRIBUTING.md](CONTRIBUTING.md). A regra que vale pra tudo é **fonte primária lida, não lembrada.** Resumo de blog, resumo de outra IA ou "todo mundo sabe" não contam.

Achou uma falha de segurança? Não abra issue pública: veja o [SECURITY.md](SECURITY.md). Quem participa segue o [código de conduta](CODE_OF_CONDUCT.md).

## Licenças

- **Código do app e do site:** [GPL-3.0](LICENSE).
- **Servidor do sync:** [AGPL-3.0](sync-server/LICENSE).
- **Conteúdo dos guias:** [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-BR). Vale pra passos, prazos, resumos, perguntas e a curadoria das fontes, em `app/src/data/`, `site/src/guias/` e `docs/pesquisa/`. Pode copiar, imprimir e adaptar, citando o Acervo e mantendo a mesma licença.
- **Desenhos:** ícones da coleção [Freehand](https://www.streamlinehq.com/icons/freehand-sets), da [Streamline](https://streamlinehq.com), sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-BR), com as cores trocadas; cenas da [Open Doodles](https://www.opendoodles.com), de Pablo Stanley, em domínio público (CC0). Os que as duas não têm foram desenhados aqui. A lista está em [`desenhos/`](desenhos/README.md). Os ícones da barra de navegação do app são da [Phosphor](https://phosphoricons.com), sob [licença MIT](LICENSES/phosphor-MIT.txt).

A lei, o decreto e a norma citados não têm dono (Lei 9.610/1998, art. 8º, IV). A licença cobre só a seleção, o resumo e a organização feitos aqui.

Não há CLA (acordo de cessão de direitos). Quem contribui mantém o direito sobre o que escreveu e licencia nos mesmos termos da pasta onde a contribuição entra.
