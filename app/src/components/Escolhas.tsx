// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { Avatar } from './Avatar';
import { cor, fonte, raio } from '../theme/tokens';

type Opcao<T extends string> = {
  valor: T;
  rotulo: string;
  // O nome inteiro, pro leitor de tela, quando na tela vai só o primeiro.
  falado?: string;
  // Opção que é uma pessoa ou um pet: o rosto vai na frente do nome (parte 142).
  pessoa?: React.ComponentProps<typeof Avatar>['pessoa'];
};

// Uma escolha entre poucas, em chips (o desenho do tipo do documento): de quem
// é, quem é a pessoa, e o filtro por perfil da Central e da carteira. 44 de
// toque, em pílula e sem contorno: cinza claro, e o escolhido em azul claro com o
// texto em azul (parte 153; antes era azul cheio, e brigava com o bloco do prazo). `deLado`: numa linha só, que passa de lado quando não cabe.
export function Escolhas<T extends string>({
  opcoes,
  valor,
  aoEscolher,
  rotulo,
  deLado,
  sobreCinza,
  style,
}: {
  opcoes: readonly Opcao<T>[];
  valor: T | '';
  aoEscolher: (valor: T) => void;
  // O que se escolhe, pro leitor de tela.
  rotulo: string;
  deLado?: boolean;
  // Dentro de um grupo cinza, a pílula é branca.
  sobreCinza?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const chips = opcoes.map((o) => {
    const ativo = o.valor === valor;
    return (
      <Pressable
        key={o.valor}
        accessibilityRole="radio"
        accessibilityLabel={o.falado ?? o.rotulo}
        accessibilityState={{ checked: ativo }}
        aria-checked={ativo}
        style={[estilos.chip, o.pessoa && estilos.chipComRosto, sobreCinza && estilos.chipBranco, ativo && estilos.chipAtivo]}
        onPress={() => aoEscolher(o.valor)}
      >
        {o.pessoa ? <Avatar pessoa={o.pessoa} tamanho={30} /> : null}
        <Text style={[estilos.texto, ativo && estilos.textoAtivo]} numberOfLines={1}>
          {o.rotulo}
        </Text>
      </Pressable>
    );
  });
  if (deLado) {
    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={estilos.trilho}>
        <View style={[estilos.grupo, estilos.grupoDeLado, style]} accessibilityRole="radiogroup" accessibilityLabel={rotulo}>
          {chips}
        </View>
      </ScrollView>
    );
  }
  return (
    <View style={[estilos.grupo, style]} accessibilityRole="radiogroup" accessibilityLabel={rotulo}>
      {chips}
    </View>
  );
}

const estilos = StyleSheet.create({
  trilho: { flexGrow: 0 },
  grupo: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chipBranco: { backgroundColor: cor.papel },
  grupoDeLado: { flexWrap: 'nowrap', gap: 6 },
  chip: {
    minHeight: 44,
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: raio.botao,
    backgroundColor: cor.fosco,
    paddingHorizontal: 16,
  },
  // O rosto de 30 fica a 7 da borda em cima, embaixo e do lado.
  chipComRosto: { paddingLeft: 7, paddingRight: 15 },
  chipAtivo: { backgroundColor: cor.blocoClaro },
  texto: { flexShrink: 1, fontSize: 14, fontFamily: fonte.semiNegrito, color: cor.tinta },
  textoAtivo: { color: cor.noEscuro },
});
