// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { cor, fonte, raio } from '../theme/tokens';

// Uma escolha entre poucas, em chips (o desenho do tipo do documento): de quem
// é, quem é a pessoa, e o filtro por perfil da Central e da carteira. 44 de
// toque. Desde a parte 139 sem contorno: lilás claro, e o escolhido em azul cheio.
export function Escolhas<T extends string>({
  opcoes,
  valor,
  aoEscolher,
  rotulo,
  style,
}: {
  opcoes: readonly { valor: T; rotulo: string }[];
  valor: T | '';
  aoEscolher: (valor: T) => void;
  // O que se escolhe, pro leitor de tela.
  rotulo: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[estilos.grupo, style]} accessibilityRole="radiogroup" accessibilityLabel={rotulo}>
      {opcoes.map((o) => {
        const ativo = o.valor === valor;
        return (
          <Pressable
            key={o.valor}
            accessibilityRole="radio"
            accessibilityLabel={o.rotulo}
            accessibilityState={{ checked: ativo }}
            aria-checked={ativo}
            style={[estilos.chip, ativo && estilos.chipAtivo]}
            onPress={() => aoEscolher(o.valor)}
          >
            <Text style={[estilos.texto, ativo && estilos.textoAtivo]} numberOfLines={1}>
              {o.rotulo}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    minHeight: 44,
    maxWidth: '100%',
    justifyContent: 'center',
    borderRadius: raio.botao,
    backgroundColor: cor.blocoLilasClaro,
    paddingHorizontal: 14,
  },
  chipAtivo: { backgroundColor: cor.no },
  texto: { fontSize: 14, fontFamily: fonte.semiNegrito, color: cor.tinta },
  textoAtivo: { color: cor.papel },
});
