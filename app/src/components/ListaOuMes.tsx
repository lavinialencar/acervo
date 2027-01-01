// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { cor, fonte, raio } from '../theme/tokens';

export type Visao = 'lista' | 'mes';
const OPCOES: { valor: Visao; rotulo: string }[] = [
  { valor: 'lista', rotulo: 'Lista' },
  { valor: 'mes', rotulo: 'Mês' },
];

// O alternador da Central (parte 156): numa pílula cinza, ao lado de "Vem aí". A parte
// pintada tem 36 e o toque, 44.
export function ListaOuMes({ valor, aoEscolher }: { valor: Visao; aoEscolher: (v: Visao) => void }) {
  return (
    <View style={estilos.pilula} accessibilityRole="radiogroup" accessibilityLabel="Ver os prazos em">
      {OPCOES.map((o) => {
        const ativo = o.valor === valor;
        return (
          <Pressable
            key={o.valor}
            accessibilityRole="radio"
            accessibilityState={{ checked: ativo }}
            aria-checked={ativo}
            style={estilos.toque}
            onPress={() => aoEscolher(o.valor)}
          >
            <View style={[estilos.opcao, ativo && estilos.ativa]}>
              <Text style={[estilos.texto, ativo && estilos.textoAtivo]}>{o.rotulo}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  pilula: { flexDirection: 'row', height: 44, paddingHorizontal: 4, borderRadius: raio.botao, backgroundColor: cor.fosco },
  toque: { height: 44, justifyContent: 'center' },
  opcao: { height: 36, minWidth: 52, paddingHorizontal: 15, borderRadius: raio.botao, alignItems: 'center', justifyContent: 'center' },
  ativa: { backgroundColor: cor.blocoClaro },
  texto: { fontSize: 14, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta },
  textoAtivo: { color: cor.noEscuro },
});
