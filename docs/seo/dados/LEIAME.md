# Dados da pesquisa de palavra-chave (29/11/2026)

| Arquivo | O que é |
|---|---|
| `autocompletar-guias.json` | autocompletar do Google Brasil pra cada guia: sementes e sugestões únicas (semente, semente + letra a..v, prefixo de pergunta) |
| `autocompletar-lacunas.json` | o mesmo pra assuntos que o site ainda não tem (seção 3.2 do plano) |
| `google-pergunta-tambem.json` | bloco "as pessoas também perguntam" do Google Brasil, por guia |
| `intencoes-por-guia.json` | buscas que o guia ainda não cobre, agrupadas por intenção (rascunho do Gemini, exemplos conferidos contra as buscas reais) |
| `autocompletar.py` | coleta: `python3 autocompletar.py sementes.json saida.json` |
| `cobertura.py` | cruza o autocompletar com o texto de cada guia do build: `python3 cobertura.py autocompletar-guias.json ../../../site/dist saida.json` |

Autocompletar mostra que a procura existe e a cauda longa; **não mede volume**. Volume de verdade vem do Search Console.
