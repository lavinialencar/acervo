"""Autocompletar do Google (pt-BR, Brasil) pros temas candidatos da leva 4.

Sinais, nenhum é volume de busca (o Google não dá isso aqui):
1. cauda: quantas sugestões distintas aparecem pra semente + cada letra de a a z.
2. genericos: em que posição o tema aparece sob prefixos genéricos ("como tirar", "quem precisa").
3. frases: as sugestões da semente pura, pra virar pergunta e FAQ.
"""
import json, string, sys, time, urllib.parse, urllib.request

URL = "https://suggestqueries.google.com/complete/search?client=firefox&hl=pt-BR&gl=br&q="

def sug(q):
    req = urllib.request.Request(URL + urllib.parse.quote(q), headers={"User-Agent": "Mozilla/5.0"})
    for t in range(3):
        try:
            with urllib.request.urlopen(req, timeout=10) as r:
                return json.loads(r.read().decode("utf-8", "replace"))[1]
        except Exception as e:
            time.sleep(1.5 * (t + 1))
    return []

TEMAS = {
    "imposto de renda": ["quem precisa declarar imposto de renda", "imposto de renda quem"],
    "passaporte": ["como tirar passaporte", "passaporte"],
    "titulo de eleitor": ["titulo de eleitor", "como regularizar titulo de eleitor"],
    "plano de saude negou": ["plano de saude negou", "reclamar plano de saude ans"],
    "carteira de trabalho digital": ["carteira de trabalho digital", "primeiro emprego"],
    "licenca-paternidade": ["licença paternidade", "licença paternidade quantos dias"],
    "conta e pix pra menor": ["conta bancaria para menor de idade", "pix menor de idade"],
    "consorcio e financiamento de imovel": ["financiamento de imovel documentos", "consorcio de imovel"],
}

GENERICOS = ["como tirar", "como fazer", "quem precisa", "como regularizar", "o que fazer quando o plano", "quantos dias de licença", "como abrir conta", "documentos para financiamento", "como declarar", "como emitir"]
CHAVES = {
    "imposto de renda": ["imposto de renda", "irpf", "declarar"],
    "passaporte": ["passaporte"],
    "titulo de eleitor": ["titulo", "título", "eleitor"],
    "plano de saude negou": ["plano"],
    "carteira de trabalho digital": ["carteira de trabalho", "ctps"],
    "licenca-paternidade": ["paternidade"],
    "conta e pix pra menor": ["menor", "criança", "crianca", "adolescente"],
    "consorcio e financiamento de imovel": ["financiamento", "consorcio", "consórcio", "imovel", "imóvel"],
}

out = {"temas": {}, "genericos": {}}
for tema, sementes in TEMAS.items():
    cauda, frases = set(), {}
    for s in sementes:
        base = sug(s)
        frases[s] = base
        cauda.update(base)
        for letra in string.ascii_lowercase:
            cauda.update(sug(f"{s} {letra}"))
            time.sleep(0.15)
    out["temas"][tema] = {"cauda": len(cauda), "frases": frases, "amostra": sorted(cauda)[:400]}
    print(f"{tema}: cauda {len(cauda)}", file=sys.stderr, flush=True)

for g in GENERICOS:
    lista = sug(g)
    out["genericos"][g] = lista
    time.sleep(0.15)

ranking = {}
for g, lista in out["genericos"].items():
    for i, s in enumerate(lista):
        for tema, ks in CHAVES.items():
            if any(k in s.lower() for k in ks):
                ranking.setdefault(tema, []).append(f"{g!r} #{i+1}: {s}")
out["aparece_em_genericos"] = ranking

json.dump(out, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", file=sys.stderr)
