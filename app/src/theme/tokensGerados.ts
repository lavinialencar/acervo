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
  blocoAmarelo: '#FFC93C', // bloco de cor inteira; texto em tinta
  blocoRosa: '#F5B3CB', // bloco de cor inteira; texto em tinta
  blocoVerde: '#BFE3CF', // bloco de cor inteira; texto em tinta
  blocoLilas: '#C3CBF5', // bloco de cor inteira; texto em tinta
  blocoLilasClaro: '#E9ECFB', // bloco de cor inteira e campo; texto em tinta
  blocoCinza: '#E3E5EE', // bloco de luto e de espera; texto em tinta
} as const;

export const raioBase = {
  botao: 12, // botão de 48 px
  botaoPequeno: 10, // botão pequeno dentro de cartão, 30 a 36 px
  selo: 6, // selo de prazo
  card: 16, // card do app
  bloco: 20, // bloco grande, cartão de guia na lista do site
  blocoCor: 26, // bloco de cor inteira (temas da home, Central e Acervo)
} as const;

// A cor de cada tema da vida, a mesma no site e no app.
export const corTema = {
  'familia': corBase.blocoAmarelo,
  'trabalho-e-renda': corBase.no,
  'casa': corBase.blocoRosa,
  'documentos-e-golpe': corBase.blocoLilas,
  'carro-e-transito': corBase.blocoVerde,
  'consumo': corBase.blocoLilasClaro,
  'perda-e-luto': corBase.blocoCinza,
  'prazos': corBase.noEscuro,
} as const;
