// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { type CorDeBloco, ehEscura, textoSobre } from '../logic/cores';
import { cor, fonte, raio } from '../theme/tokens';
import { marcaAberta } from '../navigation/PilhaDividida';

// Bloco de cor (DESIGN.md seção 7, parte 139): a peça da Central, do Acervo e dos
// Guias. Cor inteira, canto de 26, sem contorno e sem sombra. O bloco todo é o
// botão. A borda de 3 px existe sempre, na cor do fundo, e escurece no item aberto
// ao lado (computador): assim ninguém muda de tamanho ao abrir.
export function Bloco({
  fundo,
  rotulo,
  aoTocar,
  aberto,
  style,
  children,
}: {
  fundo: CorDeBloco;
  rotulo: string;
  aoTocar: () => void;
  // No computador, o item que está aberto à direita. Fora dele, indefinido.
  aberto?: boolean;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      {...marcaAberta(aberto)}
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

// A etiqueta dentro do bloco ("14 no total"): véu branco sobre a cor.
export function Etiqueta({ fundo, texto, style }: { fundo: CorDeBloco; texto: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[estilos.etiqueta, ehEscura(fundo) && estilos.etiquetaNoAzul, style]}>
      <Text style={[estilos.etiquetaTexto, { color: textoSobre(fundo) }]}>{texto}</Text>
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
          {fileira}
          {Array.from({ length: colunas - fileira.length }, (_, i) => (
            <View key={`vaga${i}`} style={estilos.vaga} />
          ))}
        </View>
      ))}
    </View>
  );
}

export const tituloDoBloco: TextStyle = { fontFamily: fonte.titulo, letterSpacing: -0.2 };

const estilos = StyleSheet.create({
  bloco: { borderRadius: raio.blocoCor, borderWidth: 3, overflow: 'hidden' },
  apertado: { opacity: 0.88 },
  etiqueta: { alignSelf: 'flex-start', borderRadius: 10, paddingHorizontal: 11, paddingVertical: 6, backgroundColor: 'rgba(255,255,255,0.6)' },
  etiquetaNoAzul: { backgroundColor: 'rgba(255,255,255,0.18)' },
  etiquetaTexto: { fontSize: 13, lineHeight: 17, fontFamily: fonte.semiNegrito, fontVariant: ['tabular-nums'] },
  fileira: { flexDirection: 'row' },
  vaga: { flex: 1 },
});
