// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { marcaAberta } from '../navigation/PilhaDividida';
import type { FundoDeBloco } from '../logic/cores';
import { hifenQueNaoQuebra, notaQueCabe, tituloQueCabe } from '../logic/texto';
import { cor, fonte } from '../theme/tokens';
import { Desenho } from './Desenhos';
import type { NomeDesenho } from './desenhosGerados';

// A linha da lista (31/12/2026, parte 153): o desenho num quadro claro, o nome, uma
// linha de apoio, o tipo do prazo e, na ponta, quanto falta. É a peça da Central e dos
// passos do guia, onde se compara data com data e o nome é comprido. Lugar que se abre
// (o Acervo, o perfil) continua em blocos.

// O quanto a linha entra pra dentro da lista: o fundo do apertado passa um pouco do texto.
export const RECUO_DA_LINHA = 10;
const VAO = 14;
const PONTA = 64;

export function Quadro({ desenho, fundo, tamanho }: { desenho: NomeDesenho; fundo: FundoDeBloco | 'papel'; tamanho: number }) {
  return (
    <View
      style={[estilos.quadro, { width: tamanho, height: tamanho, borderRadius: Math.round(tamanho * 0.28), backgroundColor: cor[fundo] }]}
      aria-hidden
      pointerEvents="none"
    >
      <Desenho nome={desenho} tamanho={Math.round(tamanho * 0.66)} corpo />
    </View>
  );
}

export function TextosDaLinha({
  titulo,
  nota,
  tipo,
  largura,
  quieto,
}: {
  titulo: string;
  nota?: string | null;
  // "prazo da lei", "regra do órgão", "recomendação": fica sempre escrito.
  tipo?: string | null;
  // O que sobra pro texto, pra última palavra não ficar sozinha nem estourar.
  largura: number;
  quieto?: boolean;
}) {
  const nome = tituloQueCabe(hifenQueNaoQuebra(titulo), largura, 16.5, 14);
  return (
    <View style={estilos.textos}>
      <Text style={[estilos.titulo, { fontSize: nome.letra }, quieto && estilos.quieto]}>{nome.texto}</Text>
      {nota ? <Text style={estilos.nota}>{notaQueCabe(nota, largura)}</Text> : null}
      {tipo ? <Text style={estilos.tipo}>{tipo}</Text> : null}
    </View>
  );
}

export function LinhaComQuadro({
  desenho,
  fundo,
  tamanho,
  largura,
  titulo,
  nota,
  tipo,
  ponta,
  rotulo,
  aberto,
  aoTocar,
}: {
  desenho: NomeDesenho;
  fundo: FundoDeBloco;
  tamanho: number;
  // A largura da lista inteira, com os recuos.
  largura: number;
  titulo: string;
  nota?: string | null;
  tipo?: string | null;
  // O número em cima e a unidade embaixo; "hoje" e "amanhã" vão sozinhos.
  ponta?: { numero: string; unidade: string | null };
  rotulo: string;
  // No computador, o item que está aberto à direita. Fora dele, indefinido.
  aberto?: boolean;
  aoTocar: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      {...marcaAberta(aberto)}
      style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
        estilos.linha,
        (pressed || hovered) && estilos.apertada,
        aberto && estilos.aberta,
      ]}
      onPress={aoTocar}
    >
      <Quadro desenho={desenho} fundo={aberto ? 'papel' : fundo} tamanho={tamanho} />
      <TextosDaLinha titulo={titulo} nota={nota} tipo={tipo} largura={larguraDoTexto(largura, tamanho, ponta ? PONTA : 0)} />
      {ponta ? (
        <View style={estilos.ponta}>
          <Text style={ponta.unidade ? estilos.numero : estilos.palavra}>{ponta.numero}</Text>
          {ponta.unidade ? <Text style={estilos.unidade}>{ponta.unidade}</Text> : null}
        </View>
      ) : null}
    </Pressable>
  );
}

// O que sobra pro texto ao lado do quadro e do que fica na ponta.
export function larguraDoTexto(largura: number, tamanho: number, ponta: number): number {
  return largura - 2 * RECUO_DA_LINHA - tamanho - VAO - (ponta ? ponta + VAO : 0);
}

// O nome de um pedaço da lista, com a ação dele à direita ("Ver os 5").
// `lado` é uma peça no lugar da ação (o alternador "Lista / Mês").
export function TituloDaLista({ titulo, acao, falado, aberto, aoTocar, nota, lado }: { titulo: string; acao?: string; falado?: string; aberto?: boolean; aoTocar?: () => void; nota?: string; lado?: React.ReactNode }) {
  return (
    <View style={estilos.cabeca}>
      <Text style={estilos.cabecaTitulo} accessibilityRole="header">
        {titulo}
      </Text>
      {lado ?? (acao ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={falado}
          aria-expanded={aberto}
          style={({ pressed }) => [estilos.cabecaToque, pressed && estilos.cabecaApertada]}
          onPress={aoTocar}
        >
          <Text style={estilos.cabecaAcao}>{acao}</Text>
        </Pressable>
      ) : nota ? (
        <Text style={estilos.cabecaNota}>{nota}</Text>
      ) : null)}
    </View>
  );
}

export const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'center', gap: VAO, paddingHorizontal: RECUO_DA_LINHA, paddingVertical: 9, borderRadius: 24 },
  apertada: { backgroundColor: cor.fosco },
  aberta: { backgroundColor: cor.blocoClaro },
  quadro: { alignItems: 'center', justifyContent: 'center' },
  textos: { flex: 1, minWidth: 0 },
  titulo: { fontSize: 16.5, lineHeight: 21, fontFamily: fonte.titulo, letterSpacing: -0.15, color: cor.tinta },
  quieto: { color: cor.fraco },
  nota: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.fraco, marginTop: 2, fontVariant: ['tabular-nums'] },
  tipo: { fontSize: 13, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta2, marginTop: 1 },
  ponta: { minWidth: 40, alignItems: 'flex-end' },
  numero: { fontSize: 25, lineHeight: 28, fontFamily: fonte.titulo, letterSpacing: -0.5, color: cor.tinta, fontVariant: ['tabular-nums'] },
  palavra: { fontSize: 17, lineHeight: 22, fontFamily: fonte.titulo, letterSpacing: -0.2, color: cor.tinta },
  unidade: { fontSize: 13, lineHeight: 17, fontFamily: fonte.regular, color: cor.fraco },
  // 44 de altura com ou sem ação, pra os títulos da tela terem todos o mesmo respiro.
  cabeca: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 44, paddingHorizontal: RECUO_DA_LINHA },
  cabecaTitulo: { flexShrink: 1, fontSize: 21, lineHeight: 26, fontFamily: fonte.titulo, letterSpacing: -0.4, color: cor.tinta },
  cabecaToque: { minHeight: 44, justifyContent: 'center' },
  cabecaApertada: { opacity: 0.7 },
  cabecaAcao: { fontSize: 14.5, fontFamily: fonte.semiNegrito, color: cor.noEscuro, fontVariant: ['tabular-nums'] },
  cabecaNota: { flexShrink: 1, fontSize: 13.5, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco, textAlign: 'right' },
});
