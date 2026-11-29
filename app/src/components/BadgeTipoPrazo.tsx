import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TipoPrazo } from '../types/modelo';
import { corSeloPrazo, fonte, raio } from '../theme/tokens';

// Decisão de 05/10/2026: "o app nunca trata recomendação como obrigação".
// Esse selo é o que torna essa regra visível na tela, não só no dado.
// V2 (29/11/2026, DESIGN.md seção 2, regra 4): mesmos rótulos do site, sem
// vermelho; a lei vai em tinta com contorno.
export const ROTULO_PRAZO: Record<TipoPrazo, string> = {
  legal: 'prazo da lei',
  regulamento: 'regra do órgão',
  pratica: 'recomendação',
  sem_prazo: 'sem prazo',
};

export function BadgeTipoPrazo({ tipo }: { tipo: TipoPrazo }) {
  const paleta = corSeloPrazo[tipo];
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: paleta.fundo },
        paleta.borda ? { borderWidth: 1, borderColor: paleta.borda } : null,
      ]}
    >
      <Text style={[styles.texto, { color: paleta.texto }]}>{ROTULO_PRAZO[tipo]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: raio.selo,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  texto: {
    fontSize: 11,
    fontFamily: fonte.negrito,
  },
});
