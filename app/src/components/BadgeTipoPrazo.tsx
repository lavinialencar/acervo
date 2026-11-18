import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TipoPrazo } from '../types/modelo';

// Decisão de 05/10/2026: "o app nunca trata recomendação como obrigação".
// Esse selo é o que torna essa regra visível na tela, não só no dado.
const ROTULO: Record<TipoPrazo, string> = {
  legal: 'Prazo legal',
  regulamento: 'Norma',
  pratica: 'Recomendação',
  sem_prazo: 'Sem prazo',
};

const COR: Record<TipoPrazo, string> = {
  legal: '#B3261E',
  regulamento: '#8A5300',
  pratica: '#1B5E20',
  sem_prazo: '#555555',
};

export function BadgeTipoPrazo({ tipo }: { tipo: TipoPrazo }) {
  return (
    <View style={[styles.badge, { borderColor: COR[tipo] }]}>
      <Text style={[styles.texto, { color: COR[tipo] }]}>{ROTULO[tipo]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: 'flex-start',
  },
  texto: {
    fontSize: 11,
    fontWeight: '600',
  },
});
