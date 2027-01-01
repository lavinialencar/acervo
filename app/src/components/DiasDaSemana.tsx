// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MARGEM_DO_BLOCO, MARGEM_DO_TEXTO } from '../logic/blocos';
import type { DiaDaFila } from '../logic/dataTresCampos';
import { dataBr } from '../logic/validadeDocumento';
import { cor, fonte } from '../theme/tokens';

// Os últimos sete dias numa fila (proposta 40, 01/01/2027, parte 168): quase tudo que se marca aconteceu nesta semana, e
// assim ninguém digita a data. O escolhido fica em azul e a data dele aparece escrita embaixo.
export function DiasDaSemana({ dias, valor, aoEscolher }: { dias: DiaDaFila[]; valor: string | undefined; aoEscolher: (iso: string) => void }) {
  return (
    <View style={estilos.fila} accessibilityRole="radiogroup" accessibilityLabel="O dia">
      {dias.map((d) => {
        const ativo = d.iso === valor;
        return (
          <Pressable
            key={d.iso}
            accessibilityRole="radio"
            accessibilityLabel={`${d.extenso}, ${dataBr(d.iso)}`}
            accessibilityState={{ checked: ativo }}
            aria-checked={ativo}
            style={({ pressed }) => [estilos.dia, ativo && estilos.escolhido, pressed && estilos.apertado]}
            onPress={() => aoEscolher(d.iso)}
          >
            <Text style={[estilos.semana, ativo && estilos.noAzul]}>{d.curto}</Text>
            <Text style={[estilos.numero, ativo && estilos.noAzul]}>{d.dia}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', gap: 5, maxWidth: 480, marginHorizontal: MARGEM_DO_BLOCO - MARGEM_DO_TEXTO },
  dia: { flex: 1, minWidth: 0, height: 76, borderRadius: 16, alignItems: 'center', justifyContent: 'center', gap: 2, backgroundColor: cor.fosco },
  escolhido: { backgroundColor: cor.no },
  apertado: { opacity: 0.85 },
  semana: { fontSize: 12.5, lineHeight: 17, fontFamily: fonte.semiNegrito, color: cor.tinta2 },
  numero: { fontSize: 21, lineHeight: 27, fontFamily: fonte.titulo, letterSpacing: -0.4, color: cor.tinta, fontVariant: ['tabular-nums'] },
  noAzul: { color: cor.papel },
});
