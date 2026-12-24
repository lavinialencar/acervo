#!/bin/sh
# Gera src/fontes/rubik-titulo.woff2: a Rubik 600 (SIL OFL 1.1, do @fontsource/rubik) só com as letras do português, uns
# 12 KB no lugar de 19. Ela vai dentro do HTML (styles/fontes.css), pra o título já nascer na letra certa.
# Só rodar quando a Rubik mudar de versão ou faltar letra. Precisa do fonttools: python3 -m venv v && v/bin/pip install fonttools brotli
# uso: PYFTSUBSET=v/bin/pyftsubset sh scripts/fonte-titulo.sh
cd "$(dirname "$0")/.." || exit 1
"${PYFTSUBSET:-pyftsubset}" node_modules/@fontsource/rubik/files/rubik-latin-600-normal.woff2 \
  --unicodes="U+0020-007E,U+00A0,U+00A7,U+00AA,U+00B0,U+00B7,U+00BA,U+00C0-00C3,U+00C7,U+00C9,U+00CA,U+00CD,U+00D3-00D5,U+00DA,U+00DC,U+00E0-00E3,U+00E7,U+00E9,U+00EA,U+00ED,U+00F1,U+00F3-00F5,U+00FA,U+00FC,U+2013,U+2019,U+201C,U+201D,U+2022,U+2026" \
  --flavor=woff2 --layout-features='kern,tnum,ccmp,locl' --no-hinting --desubroutinize --output-file=src/fontes/rubik-titulo.woff2
