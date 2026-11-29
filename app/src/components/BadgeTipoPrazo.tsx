import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TipoPrazo } from '../types/modelo';
import { corSeloPrazo, fonte } from '../theme/tokens';

// Decisão de 05/10/2026: "o app nunca trata recomendação como obrigação".
// Esse selo é o que torna essa regra visível na tela, não só no dado.
// Paleta própria (DESIGN.md secção 2): semântica de conteúdo, não cor de marca.
const ROTULO: Record<TipoPrazo, string> = {
  legal: 'Legal',
  regulamento: 'Norma',
  pratica: 'Recomend.',
  sem_prazo: 'Sem prazo',
};

export function BadgeTipoPrazo({ tipo }: { tipo: TipoPrazo }) {
  const paleta = corSeloPrazo[tipo];
  return (
    <View style={[styles.badge, { backgroundColor: paleta.fundo }]}>
      <Text style={[styles.texto, { color: paleta.texto }]}>{ROTULO[tipo]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  texto: {
    fontSize: 10,
    fontFamily: fonte.negrito,
    letterSpacing: 0.04,
  },
});
