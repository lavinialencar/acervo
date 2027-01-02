// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { NAO_SEI_O_TIPO, tipoNoQuadro, TIPOS_SANGUINEOS, tipoSanguineoNaTela } from '../logic/carteirinha';
import { semViuva } from '../logic/texto';
import { botaoNeutro, botaoNeutroTexto, cor, fonte } from '../theme/tokens';

const falado = (t: string) => `${t.slice(0, -1)} ${t.endsWith('+') ? 'positivo' : 'negativo'}`;

// Os oito tipos na tela e "Não sei" (proposta 46, 01/01/2027, parte 170). Tocar já responde e segue.
export function TipoSanguineo({ valor, rotulo, aoEscolher }: { valor: string; rotulo: string; aoEscolher: (tipo: string) => void }) {
  const escolhido = tipoNoQuadro(valor);
  const quadro = (tipo: string, naoSei?: boolean) => {
    const ativo = tipo === escolhido;
    return (
      <Pressable
        key={tipo}
        accessibilityRole="radio"
        accessibilityLabel={naoSei ? tipo : falado(tipo)}
        accessibilityState={{ checked: ativo }}
        aria-checked={ativo}
        style={({ pressed }) => [naoSei ? estilos.naoSei : estilos.tipo, ativo && estilos.escolhido, pressed && estilos.apertado]}
        onPress={() => aoEscolher(tipo)}
      >
        <Text style={[naoSei ? botaoNeutroTexto : estilos.letra, ativo && estilos.noAzul]}>{tipoSanguineoNaTela(tipo)}</Text>
      </Pressable>
    );
  };
  return (
    <View style={estilos.tudo} accessibilityRole="radiogroup" accessibilityLabel={rotulo}>
      {[0, 4].map((i) => (
        <View key={i} style={estilos.fileira}>
          {TIPOS_SANGUINEOS.slice(i, i + 4).map((t) => quadro(t))}
        </View>
      ))}
      {quadro(NAO_SEI_O_TIPO, true)}
      {valor.trim() && !escolhido ? <Text style={estilos.antes}>{semViuva(`Hoje está escrito "${valor.trim()}". Tocar num tipo troca.`)}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  tudo: { gap: 10, maxWidth: 480 },
  fileira: { flexDirection: 'row', gap: 10 },
  tipo: { flex: 1, minWidth: 0, height: 80, borderRadius: 22, backgroundColor: cor.fosco, alignItems: 'center', justifyContent: 'center' },
  naoSei: { ...botaoNeutro, minHeight: 52 },
  letra: { fontSize: 25, lineHeight: 31, fontFamily: fonte.titulo, letterSpacing: -0.6, color: cor.tinta },
  escolhido: { backgroundColor: cor.no },
  noAzul: { color: cor.papel },
  apertado: { opacity: 0.85 },
  antes: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco },
});
