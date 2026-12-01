// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Tokens de identidade do Acervo, V2 (29/11/2026). Fonte da verdade: DESIGN.md,
// na raiz do repositório. Mudou a cor? Muda lá primeiro, depois aqui.
export const cor = {
  tinta: '#15171C', // texto, linha, contorno, prazo da lei
  tinta2: '#33363D', // texto de apoio em parágrafo
  papel: '#FFFFFF', // fundo, sempre
  card: '#FAFAFB', // fundo de card
  fosco: '#F4F4F6', // fundo de desenho, bloco de chamada
  linha: '#E4E4E8', // borda de card, divisor
  fraco: '#5B5F68', // legenda, fonte do prazo, aba inativa
  fracoMais: '#7A7D85', // SÓ forma (ícone): reprova como texto (4,1:1)
  // Azul de 01/12/2026 (DESIGN.md seção 2): mesmo matiz, menos saturado.
  // Era #3A4DE8, #2433B8 e #E9ECFD.
  no: '#4051B5', // marca: ponto do símbolo, contorno de botão, ícone ativo, o +
  noEscuro: '#2D3980', // texto sobre noClaro, aba ativa, botão apertado
  noClaro: '#ECEEF8', // pílula da aba ativa, botão apertado, desenho de guia de coisa boa
  verde: '#1F9D6C', // nó de recomendação, documento conferido (só forma)
  verdeClaro: '#E4F5EE',
  verdeTexto: '#13714D',
  ambar: '#E2A33B', // nó de evento, regulamento (só forma)
  ambarClaro: '#FBF1DE',
  ambarTexto: '#8A5A0B',

  // Nomes da V1, mantidos como apelido pra não quebrar tela que ainda usa.
  // Todos apontam pra um valor da V2; texto nunca usa fracoMais.
  papelFosco: '#FAFAFB',
  papelFoscoForte: '#F4F4F6',
  textoFraco: '#5B5F68',
  textoFracoMais: '#5B5F68',
  noConfirmado: '#1F9D6C',
  noAtencao: '#E2A33B',
} as const;

// Selo de tipo de prazo (DESIGN.md, seção 2, regra 4): sem vermelho, prazo não
// é alarme. Lei em tinta com contorno; regulamento em âmbar; recomendação em
// verde; sem prazo em cinza.
export const corSeloPrazo = {
  legal: { texto: '#15171C', fundo: '#F4F4F6', borda: '#15171C' },
  regulamento: { texto: '#8A5A0B', fundo: '#FBF1DE', borda: null },
  pratica: { texto: '#13714D', fundo: '#E4F5EE', borda: null },
  sem_prazo: { texto: '#5B5F68', fundo: '#F4F4F6', borda: null },
} as const;

// Cor do nó de cada tipo de passo (linha do tempo do guia, card da Central).
export const corNoPrazo = {
  legal: '#15171C',
  regulamento: '#E2A33B',
  pratica: '#1F9D6C',
  sem_prazo: '#7A7D85',
} as const;

// Cartão de documento pela família (DESIGN.md seção 2, regra 6, 01/12/2026):
// tons claros e sólidos, texto em tinta, apoio em tinta2 (nunca fraco) e o
// nó na cor forte da família. Os outros ficam em papel com contorno.
export const corFamiliaDocumento = {
  identidade: { fundo: '#C8D2EA', no: '#5B6478', contorno: null },
  transito: { fundo: '#EADEC8', no: '#8A5A0B', contorno: null },
  viagem: { fundo: '#EAD1C8', no: '#9A5B44', contorno: null },
  registro: { fundo: '#C8EAD2', no: '#5A7562', contorno: null },
  outros: { fundo: '#FFFFFF', no: '#7A7D85', contorno: '#E4E4E8' },
} as const;

// Resumo do próximo prazo na Central (DESIGN.md seção 7): a cor da
// identidade nos cartões, com texto em tinta.
export const corResumoCentral = '#C8D2EA';

export const raio = {
  botao: 12,
  selo: 6,
  card: 16,
  bloco: 20,
  // V1
  pequeno: 12,
  mockup: 36,
} as const;

// Tipografia V2 (DESIGN.md seção 3): título em Rubik 600; corpo, número e
// rótulo em Inter. Pesos carregados em App.tsx; cada peso é um arquivo de
// fonte, por isso fontFamily substitui fontWeight em vez de somar a ele.
export const fonte = {
  titulo: 'Rubik_600SemiBold',
  regular: 'Inter_400Regular',
  medio: 'Inter_500Medium',
  semiNegrito: 'Inter_600SemiBold',
  negrito: 'Inter_700Bold',
  extraNegrito: 'Inter_800ExtraBold',
} as const;

// Título de tela no app (DESIGN.md seção 3): Rubik 600, 26 a 28.
export const tituloDeTela = {
  fontFamily: 'Rubik_600SemiBold',
  fontSize: 27,
  letterSpacing: -0.4,
  lineHeight: 30,
  color: '#15171C',
};

// Botão padrão (DESIGN.md seção 7): contorno azul, fundo papel. O único botão
// cheio da tela é o +.
export const botaoPadrao = {
  minHeight: 48,
  borderRadius: 12,
  borderWidth: 1.5,
  borderColor: cor.no,
  backgroundColor: '#FFFFFF',
  alignItems: 'center' as const,
  justifyContent: 'center' as const,
  paddingHorizontal: 18,
};
export const botaoPadraoTexto = { color: cor.no, fontFamily: 'Inter_600SemiBold', fontSize: 15 };
