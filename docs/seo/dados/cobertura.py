#!/usr/bin/env python3
"""Cruza o autocompletar com o texto de cada guia publicado (dist/guias/<slug>.html).
Sugestão 'coberta' = todas as palavras de conteúdo dela aparecem no texto do guia.
Heurística, não prova: serve pra achar o que o guia não fala."""
import json, re, sys, unicodedata
from collections import Counter
from html.parser import HTMLParser

AC, DIST, SAIDA = sys.argv[1], sys.argv[2], sys.argv[3]
PARE = set("""a o e de da do das dos em no na nos nas um uma uns umas para pra por com sem que se
como quando quanto quantos quantas qual quais quem pode posso precisa preciso prazo onde o que é
ser ter tem meu minha meus minhas seu sua ao aos à às ou mais menos depois antes ate até vou vai
faz fazer fazendo sobre entre via""".split())


def norm(t):
    t = unicodedata.normalize("NFD", t.lower())
    return "".join(c for c in t if unicodedata.category(c) != "Mn")


def raiz(w):
    return w[:5] if len(w) > 5 else w


class T(HTMLParser):
    def __init__(self):
        super().__init__(); self.skip = 0; self.txt = []
    def handle_starttag(self, tag, a):
        if tag in ("script", "style", "svg"): self.skip += 1
    def handle_endtag(self, tag):
        if tag in ("script", "style", "svg"): self.skip -= 1
    def handle_data(self, d):
        if not self.skip: self.txt.append(d)


ac = json.load(open(AC))
rel = {}
for slug, dado in ac.items():
    try:
        p = T(); p.feed(open(f"{DIST}/guias/{slug}.html", encoding="utf-8").read())
    except FileNotFoundError:
        continue
    texto = norm(" ".join(p.txt))
    raizes = {raiz(w) for w in re.findall(r"[a-z0-9]+", texto)}
    sem = {raiz(w) for s in dado["sementes"] for w in re.findall(r"[a-z0-9]+", norm(s))}
    fora, mods = [], Counter()
    for s in dado["sugestoes"]:
        ws = [w for w in re.findall(r"[a-z0-9]+", norm(s)) if w not in PARE]
        conteudo = [w for w in ws if raiz(w) not in sem]
        for w in conteudo: mods[w] += 1
        if conteudo and not all(raiz(w) in raizes for w in conteudo):
            fora.append(s)
    rel[slug] = {"n": dado["n"], "cobertas": dado["n"] - len(fora), "fora": fora,
                 "modificadores": mods.most_common(25)}

json.dump(rel, open(SAIDA, "w"), ensure_ascii=False, indent=1)
for slug, r in sorted(rel.items(), key=lambda x: x[1]["cobertas"] / max(x[1]["n"], 1)):
    print(f"{slug:45s} {r['n']:4d} sugestões  {100*r['cobertas']//max(r['n'],1):3d}% cobertas  | top: {', '.join(w for w,_ in r['modificadores'][:12])}")
