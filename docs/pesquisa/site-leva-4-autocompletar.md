# Leva 4 do site: escolha dos temas pelo autocompletar do Google

Consulta: 29/11/2026. Script: `docs/pesquisa/scripts/autocompletar-google.py` (bate em `suggestqueries.google.com`, `hl=pt-BR`, `gl=br`).

## Método
O autocompletar não dá volume de busca. Usei três sinais, todos `[li na fonte]` (resposta do próprio Google):
1. **Cauda:** quantas sugestões distintas aparecem pra semente do tema mais cada letra de a a z (2 sementes por tema; teto prático perto de 540).
2. **Prefixo genérico:** em que posição o tema aparece sob prefixos como "como tirar", "quem precisa", "como regularizar", "o que fazer quando o plano".
3. **Frases reais:** viram a pergunta (H1), o título e as perguntas frequentes de cada guia.

## Resultado
| Tema | Cauda | Prefixo genérico | Entrou? |
|---|---|---|---|
| Passaporte | 460 | "como tirar" → 2º lugar | sim |
| Carteira de Trabalho Digital e primeiro emprego | 452 | | sim |
| Imposto de renda (quem precisa declarar) | 397 | "quem precisa" → 3º; "como declarar" → 1º | sim |
| Título de eleitor (tirar e regularizar) | 386 | "quem precisa" → 1º; "como regularizar" → 1º | sim |
| Licença-paternidade | 328 | "quantos dias de licença" → 1º | sim |
| Financiamento e consórcio de imóvel | 292 | "documentos para financiamento" → 9 de 10 são de imóvel | sim |
| Plano de saúde negou cobertura | 108 ("reclamação ans") e 76 ("nip ans") | "o que fazer quando o plano" → 9 de 10 sugestões | sim |
| Conta e Pix pra menor | 148 ("conta de menor"), 120 ("pix para menor") | não aparece | **não** |

Conta e Pix pra menor ficou de fora: procura menor e quase toda puxada por marca de banco ("conta de menor nubank", "itau", "santander"); a regra nacional é curta e o resto é prática de cada banco.

## Frases que viraram pergunta
- "quem precisa declarar imposto de renda 2026", "... em 2027", "imposto de renda quem é isento", "como declarar imposto de renda atrasado"
- "como tirar passaporte", "... online", "... de criança", "passaporte valor", "passaporte agendamento"
- "como regularizar titulo de eleitor", "... cancelado", "... por nao votar", "quem precisa regularizar o título de eleitor 2026", "como emitir certidão de quitação eleitoral pelo gov"
- "carteira de trabalho digital como fazer", "... nao entra", "... serve como documento de identificação", "primeiro emprego jovem aprendiz"
- "licença paternidade quantos dias", "... 2027", "começa a contar a partir de quando", "5 dias úteis ou corridos"
- "o que fazer quando o plano nao cobre um exame", "... não autoriza cirurgia", "... demora para autorizar uma cirurgia", "reclamação ans nip"
- "documentos necessários para financiamento de imóvel", "documentos para financiamento imobiliário caixa", "consorcio de imovel como funciona", "consorcio de imovel contemplado"

"consorcio de imovel vale a pena" e "plano de saude é bom" aparecem, mas o site não responde: informa a regra, não aconselha.

## Não verificado
- Volume real de busca de cada tema (o autocompletar não informa; precisaria do Search Console, que pede login dela).
