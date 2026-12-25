"""Gera a DM Sans dos títulos do site e do app (SIL OFL 1.1, licença em src/fontes/OFL-dm-sans.txt; DECISOES.md parte 142).

Em src/fontes/:
  dm-sans-titulo.woff2     700 só com as letras do português, com o eixo opsz de 14 a 40 (17 KB). Vai dentro do HTML
  dm-sans-latin-700.woff2  700 com o latim inteiro: só desce se aparecer letra de fora da lista
  dm-sans-latin-700.woff   700 parada em opsz 28, pras imagens de compartilhar (src/lib/marca.ts lê .woff)
  dm-sans-numeros.woff2    400 só com os algarismos, pros números do "Por que confiar"
No app: assets/fontes/DMSans-Bold.ttf e public/fonts/dm-sans-latin-700-normal.woff2 (700, opsz 28).

Só rodar quando a DM Sans mudar de versão ou faltar letra. Precisa do fonttools:
  python3 -m venv v && v/bin/pip install fonttools brotli
  v/bin/python scripts/fonte-titulo.py caminho/da/dm-sans-latin.woff2   (a variável do Google Fonts, com wght e opsz)
"""
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ORIGEM = sys.argv[1]
SITE = Path(__file__).resolve().parent.parent
FONTES, APP = SITE / "src/fontes", SITE.parent / "app"
PORTUGUES = (
    "U+0020-007E,U+00A0,U+00A7,U+00AA,U+00B0,U+00B7,U+00BA,U+00C0-00C3,U+00C7,U+00C9,U+00CA,U+00CD,U+00D3-00D5,U+00DA,U+00DC,"
    "U+00E0-00E3,U+00E7,U+00E9,U+00EA,U+00ED,U+00F1,U+00F3-00F5,U+00FA,U+00FC,U+2013,U+2019,U+201C,U+201D,U+2022,U+2026"
)


def corte(peso, opsz):
    """A fonte variável presa num peso; `opsz` pode ser um número ou a faixa (mínimo, padrão, máximo)."""
    f = instancer.instantiateVariableFont(TTFont(ORIGEM), {"wght": peso, "opsz": opsz})
    f["OS/2"].usWeightClass = peso
    nomes = {2: "Bold" if peso == 700 else "Regular", 4: "DM Sans Bold" if peso == 700 else "DM Sans", 6: "DMSans-Bold" if peso == 700 else "DMSans-Regular"}
    for n in f["name"].names:
        if n.nameID in nomes:
            n.string = nomes[n.nameID]
    return f


def salva(f, arq, sabor=None):
    f.flavor = sabor
    f.save(arq)


def recorta(arq, letras, saida):
    subset.main([str(arq), f"--unicodes={letras}", "--flavor=woff2", "--layout-features=kern,ccmp,locl", "--no-hinting", "--desubroutinize", f"--output-file={saida}"])


salva(corte(700, (14, 14, 40)), FONTES / "dm-sans-latin-700.woff2", "woff2")
recorta(FONTES / "dm-sans-latin-700.woff2", PORTUGUES, FONTES / "dm-sans-titulo.woff2")
parada = corte(700, 28)
salva(parada, FONTES / "dm-sans-latin-700.woff", "woff")
salva(parada, APP / "public/fonts/dm-sans-latin-700-normal.woff2", "woff2")
salva(parada, APP / "assets/fontes/DMSans-Bold.ttf")
numeros = FONTES / "dm-sans-numeros.woff2"
salva(corte(400, 28), numeros, "woff2")
recorta(numeros, "U+0020,U+002C-002E,U+0030-0039", numeros)
for p in sorted(FONTES.glob("dm-sans*")):
    print(p.name, p.stat().st_size)
