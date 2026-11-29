import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Svg, { Line, Circle } from 'react-native-svg';
import { cor, fonte } from '../theme/tokens';

// Primeira abertura (mapa de navegação, 24/11/2026: "hoje cai direto numa
// Central vazia, sem explicar nada"). 3 passos, sem conta, sem permissão
// pedida aqui — só explica o que o app faz antes de mostrar a Central vazia.
const PASSOS = [
  {
    titulo: 'Prazo com fonte, não achismo.',
    texto: 'Cada passo vem de lei, decreto ou site oficial, com data de conferência.',
  },
  {
    titulo: 'Sua papelada, sempre à mão.',
    texto: 'Marque o que aconteceu e o Acervo calcula os prazos e organiza na sua central.',
  },
  {
    titulo: 'Tudo fica neste aparelho.',
    texto: 'Nada vai pra nuvem por padrão. Sincronizar entre aparelhos é opcional e pago, separado disto.',
  },
];

export function OnboardingScreen({ onConcluir }: { onConcluir: () => void }) {
  const [passo, setPasso] = useState(0);
  const ultimo = passo === PASSOS.length - 1;

  return (
    <View style={styles.container}>
      <View style={styles.conteudo}>
        {passo === 0 ? (
          <Svg width={72} height={72} viewBox="0 0 100 100" style={styles.simbolo}>
            <Line x1="27" y1="33" x2="55" y2="21" stroke={cor.tinta} strokeWidth={5} strokeLinecap="round" />
            <Line x1="27" y1="33" x2="31" y2="67" stroke={cor.tinta} strokeWidth={5} strokeLinecap="round" />
            <Line x1="31" y1="67" x2="67" y2="75" stroke={cor.tinta} strokeWidth={5} strokeLinecap="round" />
            <Line x1="55" y1="21" x2="75" y2="47" stroke={cor.tinta} strokeWidth={5} strokeLinecap="round" />
            <Line x1="75" y1="47" x2="67" y2="75" stroke={cor.tinta} strokeWidth={5} strokeLinecap="round" />
            <Circle cx={27} cy={33} r={11} fill={cor.no} />
            <Circle cx={55} cy={21} r={8} fill={cor.noConfirmado} />
            <Circle cx={75} cy={47} r={9} fill={cor.noAtencao} />
            <Circle cx={31} cy={67} r={7} fill={cor.tinta} />
            <Circle cx={67} cy={75} r={13} fill={cor.no} />
          </Svg>
        ) : null}
        <Text style={styles.titulo}>{PASSOS[passo].titulo}</Text>
        <Text style={styles.texto}>{PASSOS[passo].texto}</Text>
        <View style={styles.pontos}>
          {PASSOS.map((_, i) => (
            <View key={i} style={[styles.ponto, i === passo && styles.pontoAtivo]} />
          ))}
        </View>
      </View>

      <View style={styles.rodape}>
        <Pressable
          style={styles.botaoCheio}
          onPress={() => (ultimo ? onConcluir() : setPasso((p) => p + 1))}
        >
          <Text style={styles.botaoChetoTexto}>{ultimo ? 'Começar' : 'Avançar'}</Text>
        </Pressable>
        {!ultimo ? (
          <Pressable style={styles.botaoFraco} onPress={onConcluir}>
            <Text style={styles.botaoFracoTexto}>Pular</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel, paddingHorizontal: 28, paddingTop: 100, paddingBottom: 40 },
  conteudo: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  simbolo: { marginBottom: 8 },
  titulo: { fontSize: 24, fontFamily: fonte.extraNegrito, color: cor.tinta, textAlign: 'center', letterSpacing: -0.2 },
  texto: { fontSize: 14, color: cor.textoFraco, textAlign: 'center', lineHeight: 20, maxWidth: 280 },
  pontos: { flexDirection: 'row', gap: 6, marginTop: 10 },
  ponto: { width: 6, height: 6, borderRadius: 3, backgroundColor: cor.linha },
  pontoAtivo: { backgroundColor: cor.tinta },
  rodape: { gap: 10 },
  botaoCheio: { backgroundColor: cor.tinta, borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
  botaoChetoTexto: { color: cor.papel, fontFamily: fonte.semiNegrito, fontSize: 15 },
  botaoFraco: { alignItems: 'center', paddingVertical: 6 },
  botaoFracoTexto: { color: cor.textoFraco, fontFamily: fonte.semiNegrito, fontSize: 13 },
});
