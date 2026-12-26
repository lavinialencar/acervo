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
// é alarme. Lei na etiqueta branca dos blocos (parte 142; o selo só aparece dentro de
// cartão com cor); regulamento em âmbar; recomendação em verde; sem prazo em cinza.
export const corSeloPrazo = {
  legal: { texto: cor.tinta, fundo: cor.papel },
  regulamento: { texto: cor.ambarTexto, fundo: cor.ambarClaro },
  pratica: { texto: cor.verdeTexto, fundo: cor.verdeClaro },
  sem_prazo: { texto: cor.fraco, fundo: cor.papel },
} as const;

// Cor do nó de cada tipo de passo (linha do tempo do guia, card da Central).
export const corNoPrazo = {
  legal: cor.tinta,
  regulamento: cor.ambar,
  pratica: cor.verde,
  sem_prazo: cor.fracoMais,
} as const;

export const raio = {
  ...raioBase,
  mockup: 36,
} as const;

// Tipografia V2 (DESIGN.md seção 3): título em DM Sans 700 (parte 142, era Rubik 600); corpo, número e
// rótulo em Inter. Pesos carregados em App.tsx; cada peso é um arquivo de
// fonte, por isso fontFamily substitui fontWeight em vez de somar a ele.
export const fonte = {
  titulo: 'DMSans_700Bold',
  regular: 'Inter_400Regular',
  medio: 'Inter_500Medium',
  semiNegrito: 'Inter_600SemiBold',
  negrito: 'Inter_700Bold',
  extraNegrito: 'Inter_800ExtraBold',
} as const;

// Título de tela no app (DESIGN.md seção 3): DM Sans 700, 26 a 28.
export const tituloDeTela = {
  fontFamily: 'DMSans_700Bold',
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
  paddingHorizontal: 22,
};
export const botaoPadraoTexto = { color: cor.noEscuro, fontFamily: 'Inter_600SemiBold', fontSize: 15 };
export const botaoApertado = { backgroundColor: cor.noClaro2 };

// Botão principal (parte 144): azul cheio, um por tela no máximo. Fecha o que a pessoa
// veio fazer: marcar concluída, continuar o formulário, marcar o que aconteceu. Era só
// do Começar da abertura (parte 94).
export const botaoPrincipal = { ...botaoPadrao, minHeight: 52, backgroundColor: cor.no };
export const botaoPrincipalTexto = { color: cor.papel, fontFamily: 'Inter_600SemiBold', fontSize: 16 };
export const botaoPrincipalApertado = { backgroundColor: cor.noEscuro };

// Botão pequeno, dentro de cartão (DESIGN.md seção 7: altura 30 a 36): o mesmo
// desenho do padrão, menor. Era o miniBotao dos Ajustes, de 17/12/2026.
export const botaoPequeno = {
  minHeight: 36,
  paddingHorizontal: 15,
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

// Campo de texto (parte 142): pílula enquanto tem uma linha e, com várias, canto de
// 26. Contorno em fracoMais (4,1:1): borda de campo pede 3:1, e linha dava 1,27:1
// (auditoria de 21/12/2026, item 11).
export const campoDeTexto = {
  borderWidth: 1,
  borderColor: cor.fracoMais,
  borderRadius: raio.campo,
  paddingHorizontal: 18,
  paddingVertical: 12,
  fontSize: 15,
  color: cor.tinta,
  backgroundColor: cor.papel,
  fontFamily: 'Inter_400Regular',
};
// Campo de busca: a mesma pílula com o contorno mais fino à vista, que a lupa e o
// exemplo escrito já dizem o que ele é (o mesmo do site).
export const campoDeBusca = { ...campoDeTexto, minHeight: 50, borderColor: cor.contorno, borderRadius: raio.botao, fontSize: 16 };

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
  paddingHorizontal: 22,
};
export const botaoNeutroTexto = { color: cor.tinta, fontFamily: 'Inter_600SemiBold', fontSize: 15 };
export const botaoNeutroApertado = { backgroundColor: cor.linha };
