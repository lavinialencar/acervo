# Como contribuir com o Acervo

Obrigada por querer ajudar. O Acervo lida com prazo que muda dinheiro e direito de alguém, então a regra principal é uma só: **fonte primária lida, não lembrada.**

## Jeitos de ajudar, do mais simples ao mais trabalhoso

1. **Avisar que um prazo mudou ou que um guia tem erro.** Abra uma issue com o modelo "Erro em guia" ou "Prazo mudou". Mande o link do guia e o link da lei, do decreto ou da página oficial que mostra o certo. Não precisa saber programar.
2. **Sugerir um guia novo.** Use o modelo "Sugestão de guia" e conte qual é a dúvida, do jeito que a pessoa digita no Google.
3. **Corrigir ou escrever um guia** com pull request, seguindo as regras abaixo.
4. **Mexer no código** do app, do site ou do servidor do sync.

## Regras de conteúdo (valem pra todo guia)

1. **Fonte primária, lida inteira.** Lei no Planalto, decreto, resolução, ou página do órgão no gov.br, no INSS, na Receita, no Banco Central, na Anatel, no CNJ e similares. Resumo de blog, de escritório ou de outra IA não conta como leitura.
2. **Data em tudo.** Cada passo diz quando a fonte foi consultada.
3. **Tipo de prazo certo:**
   - **prazo da lei:** escrito em lei;
   - **regra do órgão:** norma de um órgão, abaixo da lei;
   - **recomendação:** orientação sem força de lei, que nunca aparece como obrigação;
   - **sem prazo:** quando nada obriga.
4. **Súmula e decisão de tribunal não são lei.** O texto diz "o STJ entende que...". A trava do build não aceita "prazo da lei" sustentado só por tribunal.
5. **Informa, não aconselha.** Nada de "você deve", "vale a pena", "recomendamos", "o ideal é". O guia mostra a regra e onde conferir.
6. **Nunca calcular valor.** Valor em reais só entra se estiver na norma lida, valer no país todo e valer hoje, sempre com o ano.
7. **Regra que muda por estado ou município:** dizer que muda e apontar onde conferir. Regra que vale só pra um banco, operadora ou cartório: dizer de quem é a regra.
8. **O que não deu pra conferir fica escrito** na lista "O que ainda não conferimos" do guia (`naoVerificado`).
9. **Sem travessão**, o traço longo, em lugar nenhum do texto. Vírgula, dois-pontos ou ponto resolvem.
10. **Sem marca, loja ou link de concorrente**, e sem afiliado.
11. **Nenhum dado pessoal de ninguém**, nem em exemplo: use dado fictício.

## Onde fica cada coisa de um guia

| O quê | Onde |
|---|---|
| Pesquisa, com as fontes abertas, a data da consulta e o que não foi verificado | `docs/pesquisa/guia-<tema>.md` |
| Passos, prazos e fontes (o app e o site usam os mesmos) | `app/src/data/guias/<tema>.ts` |
| Página do site: título, descrição, resumo, seções, perguntas, cuidados, relacionados | `site/src/guias/<slug>.ts` |
| Registro do que mudou, que aparece em `/novidades` | `site/src/data/novidades.ts` (entrada nova no topo) |

Nas perguntas (`faq`) e nos cuidados (`cuidados`) de `site/src/guias/`, dá pra linkar outro guia com `[trecho](/guias/slug)`. O build quebra se o slug não existir.

## Pull request

1. Crie um ramo a partir do `main`.
2. Rode antes de abrir o PR:
   - app: `cd app && npm test && npx tsc --noEmit`
   - site: `cd site && npm run build` (roda a trava do projeto)
3. Preencha o modelo do PR: o que mudou, a fonte lida com a data e o que você conferiu.
4. A checagem automática do GitHub (app e site) precisa passar.
5. Mudou um prazo ou entrou guia novo: acrescente a entrada em `site/src/data/novidades.ts`.
6. Decisão de produto, com data, vai pra `DECISOES.md`.

## Licença da contribuição

Não há CLA (acordo de cessão de direitos). O que você enviar fica sob a licença da pasta onde entra:
- código do app e do site: GPL-3.0;
- servidor do sync: AGPL-3.0;
- conteúdo dos guias: CC BY-SA 4.0.

## Idioma

Português do Brasil, frases curtas e diretas, como se explicasse pra alguém da família.
