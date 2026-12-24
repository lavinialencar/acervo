// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { corBase, raioBase } from './tokensGerados';

// Tokens de identidade do Acervo, V2 (29/11/2026). Desde 18/12/2026 as cores e
// os raios vêm de design/tokens.json, o mesmo arquivo que gera os do site
// (DECISOES.md parte 89): mudou a cor? Muda no JSON e roda
// node design/gerar-tokens.mjs na raiz. O teste tokens.test.ts reprova se
// tokensGerados.ts ficar diferente do JSON.
export const cor = {
  ...corBase,

  // Nomes da V1, mantidos como apelido pra não quebrar tela que ainda usa.
  // Todos apontam pra um valor da V2; texto nunca usa fracoMais.
  papelFosco: corBase.card,
  papelFoscoForte: corBase.fosco,
  textoFraco: corBase.fraco,
  textoFracoMais: corBase.fraco,
  noConfirmado: corBase.verde,
  noAtencao: corBase.ambar,
} as const;

// Selo de tipo de prazo (DESIGN.md, seção 2, regra 4): sem vermelho, prazo não
// é alarme. Lei em tinta com contorno; regulamento em âmbar; recomendação em
// verde; sem prazo em cinza.
export const corSeloPrazo = {
  legal: { texto: cor.tinta, fundo: cor.fosco, borda: cor.tinta },
  regulamento: { texto: cor.ambarTexto, fundo: cor.ambarClaro, borda: null },
  pratica: { texto: cor.verdeTexto, fundo: cor.verdeClaro, borda: null },
  sem_prazo: { texto: cor.fraco, fundo: cor.fosco, borda: null },
} as const;

// Cor do nó de cada tipo de passo (linha do tempo do guia, card da Central).
export const corNoPrazo = {
  legal: cor.tinta,
  regulamento: cor.ambar,
  pratica: cor.verde,
  sem_prazo: cor.fracoMais,
} as const;

// Cartão de documento pela família (DESIGN.md seção 2, regra 6, 01/12/2026):
// tons claros e sólidos, texto em tinta, apoio em tinta2 (nunca fraco) e o
// nó na cor forte da família. Os outros ficam em papel com contorno.
export const corFamiliaDocumento = {
  identidade: { fundo: '#C8D2EA', no: '#5B6478', contorno: null },
  transito: { fundo: '#EADEC8', no: cor.ambarTexto, contorno: null },
  viagem: { fundo: '#EAD1C8', no: '#9A5B44', contorno: null },
  registro: { fundo: '#C8EAD2', no: '#5A7562', contorno: null },
  outros: { fundo: cor.papel, no: cor.fracoMais, contorno: cor.linha },
} as const;

export const raio = {
  ...raioBase,
  // V1
  pequeno: raioBase.botao,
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
  color: cor.tinta,
};

// Botão padrão: o secundário do site (DESIGN.md seção 7, "Botões, sem
// contorno", 04/12/2026), fundo no-claro e texto no-escuro, sem contorno.
// Até 18/12/2026 era contorno azul sobre papel (DECISOES.md parte 89). O único
// botão cheio da tela é o + (na capa de abertura, que não tem +, é o Começar,
// DECISOES.md parte 94).
export const botaoPadrao = {
  minHeight: 48,
  borderRadius: raio.botao,
  backgroundColor: cor.noClaro,
  alignItems: 'center' as const,
  justifyContent: 'center' as const,
  paddingHorizontal: 18,
};
export const botaoPadraoTexto = { color: cor.noEscuro, fontFamily: 'Inter_600SemiBold', fontSize: 15 };
export const botaoApertado = { backgroundColor: cor.noClaro2 };

// Botão pequeno, dentro de cartão (DESIGN.md seção 7: altura 30 a 36): o mesmo
// desenho do padrão, menor. Era o miniBotao dos Ajustes, de 17/12/2026.
export const botaoPequeno = {
  minHeight: 36,
  paddingHorizontal: 12,
  borderRadius: raio.botaoPequeno,
  // Branco desde a parte 139: ele mora dentro de cartão de cor.
  backgroundColor: cor.papel,
  justifyContent: 'center' as const,
};
export const botaoPequenoTexto = { fontSize: 13, fontFamily: 'Inter_600SemiBold', color: cor.noEscuro };
// O toque do botão pequeno (auditoria de 21/12/2026, item 12): a pílula
// continua com 36, e um Pressable de 44 por fora dá a altura de toque do
// celular (o hitSlop não vale no navegador). Ver components/BotaoPequeno.tsx.
export const alvoDoBotaoPequeno = { minHeight: 44, justifyContent: 'center' as const };

// No computador (useComputador), o painel do item vai até 760 e campo e botão
// iam de ponta a ponta (auditoria de 21/12/2026, item 14): campo até 480, botão
// do tamanho do rótulo, com pelo menos 280, à esquerda. Lista continua na
// largura toda.
export const campoNoComputador = { maxWidth: 480 };
export const botaoNoComputador = { alignSelf: 'flex-start' as const, minWidth: 280 };

// Botão neutro, só no app: a segunda ação embaixo do botão padrão ("Adiar 7
// dias", "Anexar foto ou PDF", "Já tenho um código"). Fundo fosco e texto
// tinta, sem contorno, pra ficar um degrau abaixo do azul claro. Era papel com
// contorno linha até 18/12/2026 (DECISOES.md parte 89).
export const botaoNeutro = {
  minHeight: 48,
  borderRadius: raio.botao,
  backgroundColor: cor.fosco,
  alignItems: 'center' as const,
  justifyContent: 'center' as const,
  paddingHorizontal: 18,
};
export const botaoNeutroTexto = { color: cor.tinta, fontFamily: 'Inter_600SemiBold', fontSize: 15 };
export const botaoNeutroApertado = { backgroundColor: cor.linha };
