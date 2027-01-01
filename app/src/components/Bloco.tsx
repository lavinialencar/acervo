// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { ALTURA_EM, LADO_EM, SOBRA_EM, recorteDoAdesivo } from '../logic/adesivo';
import type { FundoDeBloco } from '../logic/cores';
import { cor, fonte, raio } from '../theme/tokens';
import { marcaAberta } from '../navigation/PilhaDividida';

// O bloco (DESIGN.md seção 7, partes 139 e 153): a peça do Acervo, do perfil e dos
// Guias. Cinza claro, com um só de cor por tela; canto de 26, sem contorno e sem sombra.
// O bloco todo é o botão. A borda de 3 px existe sempre, na cor do fundo, e escurece no item aberto
// ao lado (computador): assim ninguém muda de tamanho ao abrir.
export function Bloco({
  fundo,
  rotulo,
  aoTocar,
  aberto,
  expandido,
  style,
  children,
}: {
  fundo: FundoDeBloco;
  rotulo: string;
  aoTocar: () => void;
  // No computador, o item que está aberto à direita. Fora dele, indefinido.
  aberto?: boolean;
  // Abre alguma coisa logo embaixo dele (os passos de instalar).
  expandido?: boolean;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      {...marcaAberta(aberto)}
      aria-expanded={expandido}
      style={({ pressed }) => [
        estilos.bloco,
        { backgroundColor: cor[fundo], borderColor: aberto ? cor.tinta : cor[fundo] },
        style,
        pressed && estilos.apertado,
      ]}
      onPress={aoTocar}
    >
      {children}
    </Pressable>
  );
}

// A etiqueta dentro do bloco ("14 no total"): branca com texto em tinta em qualquer
// cor (parte 142; antes era um véu branco). `pequena` é a do tipo do prazo, na Central.
export function Etiqueta({ texto, pequena, style }: { texto: string; pequena?: boolean; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[estilos.etiqueta, pequena && estilos.etiquetaPequena, style]}>
      <Text style={[estilos.etiquetaTexto, pequena && estilos.etiquetaPequenaTexto]} numberOfLines={1}>
        {texto}
      </Text>
    </View>
  );
}

// O adesivo: recado amarelo recortado à mão, com papel branco e traço de pincel (parte 166). O de tipo de
// prazo vai reto desde a parte 154, escolha dela. Um por tela, senão deixa de chamar.
export function Adesivo({ texto, style }: { texto: string; style?: StyleProp<ViewStyle> }) {
  const r = recorteDoAdesivo(texto);
  return (
    <View style={[estilos.adesivo, style]}>
      <View style={estilos.recorte} aria-hidden pointerEvents="none">
        <Svg width="100%" height="100%" viewBox={r.caixa} preserveAspectRatio="none">
          <Path d={r.papel} fill={cor.tinta} opacity={0.16} transform="translate(0.3 1.1)" />
          <Path d={r.papel} fill={cor.papel} />
          <Path d={r.tinta} fill={cor.tinta} />
          <Path d={r.cor} fill={cor.amarelo} />
        </Svg>
      </View>
      <Text style={estilos.adesivoTexto} numberOfLines={1}>
        {texto}
      </Text>
    </View>
  );
}

// A fileira do último item não estica: o lugar que sobra fica vazio, do tamanho dos outros.
export function Grade({ colunas, vao, children }: { colunas: number; vao: number; children: React.ReactNode }) {
  const itens = React.Children.toArray(children);
  const fileiras: React.ReactNode[][] = [];
  for (let i = 0; i < itens.length; i += colunas) fileiras.push(itens.slice(i, i + colunas));
  return (
    <View style={{ gap: vao }}>
      {fileiras.map((fileira, f) => (
        <View key={f} style={[estilos.fileira, { gap: vao }]}>
          {/* Cada um na sua vaga: soltos na fileira, o bloco com mais respiro por dentro saía mais largo. */}
          {Array.from({ length: colunas }, (_, i) => (
            <View key={i} style={estilos.vaga}>
              {fileira[i]}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

export const tituloDoBloco: TextStyle = { fontFamily: fonte.titulo, letterSpacing: -0.2 };

const LETRA_DO_ADESIVO = 13.5;
const PASSA = LETRA_DO_ADESIVO * SOBRA_EM;

const estilos = StyleSheet.create({
  bloco: { borderRadius: raio.blocoCor, borderWidth: 3, overflow: 'hidden' },
  apertado: { opacity: 0.88 },
  etiqueta: { alignSelf: 'flex-start', maxWidth: '100%', borderRadius: raio.selo, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: cor.papel },
  etiquetaTexto: { fontSize: 13, lineHeight: 17, fontFamily: fonte.semiNegrito, color: cor.tinta, fontVariant: ['tabular-nums'] },
  // Puxada 2 pra fora, pra o texto dela não ficar mais recuado que o de cima.
  etiquetaPequena: { paddingHorizontal: 9, paddingVertical: 3, marginLeft: -2, marginTop: 5 },
  etiquetaPequenaTexto: { fontSize: 12.5, lineHeight: 16 },
  adesivo: { alignSelf: 'flex-start', maxWidth: '100%', marginTop: 14, marginBottom: 4, marginLeft: 4, paddingHorizontal: LETRA_DO_ADESIVO * LADO_EM },
  recorte: { position: 'absolute', left: -PASSA, right: -PASSA, top: -PASSA, bottom: -PASSA },
  adesivoTexto: { fontSize: LETRA_DO_ADESIVO, lineHeight: Math.round(LETRA_DO_ADESIVO * ALTURA_EM), fontFamily: fonte.semiNegrito, color: cor.tinta },
  fileira: { flexDirection: 'row' },
  vaga: { flex: 1 },
});
