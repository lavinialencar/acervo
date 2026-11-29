#!/usr/bin/env python3
"""Coleta o autocompletar do Google (pt-BR, Brasil) pra uma lista de sementes.
Uso: autocompletar.py sementes.json saida.json
sementes.json = {"chave": ["semente 1", "semente 2"], ...}
Pra cada semente: a semente sozinha, semente + letra (a..z) e prefixos de pergunta.
Mostra que a procura existe e a cauda longa; não mede volume."""
import json, sys, time, urllib.parse, urllib.request

ENTRADA, SAIDA = sys.argv[1], sys.argv[2]
LETRAS = list("abcdefghijlmnopqrstuv")
PREFIXOS = ["como", "quando", "quanto", "qual", "quem", "pode", "precisa", "prazo"]
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"


def sugestoes(q):
    url = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode(
        {"client": "firefox", "hl": "pt-BR", "gl": "br", "q": q})
    for tentativa in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=10) as r:
                return json.loads(r.read().decode("utf-8", "replace"))[1]
        except urllib.error.HTTPError as e:
            if e.code == 429:
                time.sleep(20 * (tentativa + 1)); continue
            return []
        except Exception:
            time.sleep(2)
    return None  # bloqueado


sementes = json.load(open(ENTRADA))
try:
    saida = json.load(open(SAIDA))
except Exception:
    saida = {}
for chave, lista in sementes.items():
    if chave in saida:
        continue
    achados = []
    for s in lista:
        consultas = [s] + [f"{s} {l}" for l in LETRAS] + [f"{p} {s}" for p in PREFIXOS]
        for q in consultas:
            r = sugestoes(q)
            if r is None:
                print("BLOQUEADO em", q, file=sys.stderr); json.dump(saida, open(SAIDA, "w"), ensure_ascii=False, indent=1); sys.exit(2)
            achados += r
            time.sleep(0.25)
    unicos = list(dict.fromkeys(x.strip().lower() for x in achados))
    saida[chave] = {"sementes": lista, "n": len(unicos), "sugestoes": unicos}
    json.dump(saida, open(SAIDA, "w"), ensure_ascii=False, indent=1)
    print(f"{chave}: {len(unicos)}", flush=True)
