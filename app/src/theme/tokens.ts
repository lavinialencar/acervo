// Tokens de identidade do Acervo. Fonte da verdade: DESIGN.md, na raiz do
// repositório. Mudou a cor? Muda lá primeiro, depois aqui.
export const cor = {
  tinta: '#15171C',
  papel: '#FFFFFF',
  papelFosco: '#FAFAFB',
  papelFoscoForte: '#F4F4F6',
  linha: '#ECECEF',
  textoFraco: '#5B5F68',
  textoFracoMais: '#8A8D94',
  no: '#3A4DE8',
  noConfirmado: '#1F9D6C',
  noAtencao: '#E2A33B',
} as const;

// Paleta do selo de tipo de prazo: semântica de conteúdo, não cor de marca
// (DESIGN.md, seção 2, "Isto não substitui o selo de tipo de prazo").
export const corSeloPrazo = {
  legal: { texto: '#B9801E', fundo: '#FBEDD4' },
  regulamento: { texto: '#8A5300', fundo: '#F6E9D4' },
  pratica: { texto: '#16794F', fundo: '#E1F3EA' },
  sem_prazo: { texto: '#5B5F68', fundo: '#ECECEF' },
} as const;

export const raio = {
  pequeno: 10,
  card: 14,
  mockup: 36,
} as const;
