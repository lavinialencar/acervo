# Desenhos do Acervo

A fonte única dos desenhos do site e do app: traço de pincel preto com uma parte pintada de azul. A regra de uso está na seção 8 do [`DESIGN.md`](../DESIGN.md).

| Arquivo | O que tem |
|---|---|
| `colecao.mjs` | que ícone da coleção Freehand faz cada papel no Acervo, e o que sai dele (o cifrão do cofrinho, por exemplo) |
| `proprios.mjs` | os desenhos que a coleção não tem, um gesto da mão por linha, na grade de 48 |
| `pincel.mjs` | transforma cada gesto no contorno de um traço de pincel |
| `cenas/` | as cenas com gente, já nas cores do Acervo |
| `gerar.mjs` | junta tudo e grava em `site/src/data/` e em `app/src/components/` |

## Mudar ou acrescentar um desenho

O site e o app usam os arquivos já gerados, então só precisa instalar aqui quem for mexer num desenho:

```bash
cd desenhos && npm install && npm run gerar
```

No app, o desenho novo também entra na lista `NO_APP` do `gerar.mjs`: lá tudo vai no pacote, e só entra o que é usado.

## Crédito e licença

- **Ícones:** [Freehand](https://www.streamlinehq.com/icons/freehand-sets), da [Streamline](https://streamlinehq.com), sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-BR), como diz o [repositório oficial](https://github.com/webalys-hq/streamline-vectors/tree/main/freehand) (conferido em 24/12/2026). As cores foram trocadas, e o cofrinho e o recibo perderam o cifrão. São 28; ao passar de 50, conferir a licença de novo.
- **Cenas:** [Open Doodles](https://www.opendoodles.com), de Pablo Stanley, em domínio público (CC0). As cores foram trocadas.
- **Os outros** foram desenhados aqui e seguem a licença do código, GPL-3.0.
