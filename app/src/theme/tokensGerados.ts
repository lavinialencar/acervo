// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Gerado por design/gerar-tokens.mjs a partir de design/tokens.json. Não edite aqui: mude o JSON e rode o gerador.
export const corBase = {
  tinta: '#15171C', // texto, linha, contorno do símbolo, prazo da lei
  tinta2: '#33363D', // texto de apoio em parágrafo
  papel: '#FFFFFF', // fundo, sempre
  card: '#FAFAFB', // fundo de card
  fosco: '#F4F4F6', // fundo padrão do desenho, chamada pro app, selo de lei
  linha: '#E4E4E8', // borda de card, divisor
  contorno: '#C9CAD1', // contorno de campo de texto e de busca, 1 px
  fraco: '#5B5F68', // legenda, data, fonte do prazo, aba inativa
  fracoMais: '#7A7D85', // só forma (ícone, separador): reprova como texto (4,1:1)
  no: '#4051B5', // marca: ponto do símbolo, botão principal do site, ícone ativo, o +
  noEscuro: '#2D3980', // texto do botão secundário, hover do principal, texto sobre no-claro
  noClaro: '#ECEEF8', // fundo do botão secundário, desenho de guia de coisa boa
  noClaro2: '#DFE2F4', // botão secundário apertado; fundo dele em bloco fosco
  verde: '#1F9D6C', // nó de recomendação, documento conferido (só forma)
  verdeClaro: '#E4F5EE', // fundo do selo de recomendação
  verdeTexto: '#13714D', // texto do selo de recomendação
  ambar: '#E2A33B', // nó de evento, regulamento (só forma)
  ambarClaro: '#FBF1DE', // fundo do selo de regulamento
  ambarTexto: '#8A5A0B', // texto do selo de regulamento
  amarelo: '#FFC93C', // a parte pintada do desenho e o adesivo inclinado (um por tela); nunca fundo de bloco
  blocoNoite: '#1B2148', // bloco de cor inteira; texto em branco
  blocoMedio: '#97ACF3', // bloco de cor inteira; texto em tinta
  blocoCeu: '#C0CEF9', // bloco de cor inteira; texto em tinta
  blocoClaro: '#D6DFFB', // bloco de cor inteira; texto em tinta
  blocoLilasClaro: '#E9ECFB', // bloco de cor inteira; texto em tinta
  blocoCinza: '#E3E5EE', // bloco de luto e de espera; texto em tinta
  docIdentidade: '#C3CBF5', // só cartão de documento; texto em tinta
  docTransito: '#BFE3CF', // só cartão de documento; texto em tinta
  docViagem: '#F5B3CB', // só cartão de documento; texto em tinta
  docRegistro: '#FFC93C', // só cartão de documento; texto em tinta
  docOutros: '#E9ECFB', // só cartão de documento; texto em tinta
} as const;

export const raioBase = {
  botao: 999, // botão de uma linha: pílula
  botaoPequeno: 999, // botão pequeno dentro de cartão, 30 a 36 px: pílula
  selo: 999, // selo de prazo e etiqueta: pílula
  campo: 26, // campo de texto e opção que pode ir pra 2 linhas: em 48 a 52 px já é pílula, mais alto não vira ovo
  card: 16, // card do app
  bloco: 20, // bloco grande, cartão de guia na lista do site
  blocoCor: 26, // bloco de cor inteira (temas da home, Central e Acervo)
} as const;

// O nome da cor de cada tema da vida, a mesma no site e no app (logic/cores.ts).
export const corTema = {
  'familia': 'no',
  'trabalho-e-renda': 'blocoNoite',
  'casa': 'blocoCeu',
  'documentos-e-golpe': 'blocoMedio',
  'carro-e-transito': 'blocoClaro',
  'consumo': 'blocoLilasClaro',
  'perda-e-luto': 'blocoCinza',
  'prazos': 'noEscuro',
} as const;
