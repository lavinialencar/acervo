import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Simbolo } from '../components/Simbolo';
import { botaoPadrao, botaoPadraoTexto, cor, fonte } from '../theme/tokens';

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
    titulo: 'Tudo fica\nneste aparelho.',
    texto: 'Nada vai pra nuvem por padrão. Sincronizar entre aparelhos é opcional e pago.',
  },
];

export function OnboardingScreen({ onConcluir }: { onConcluir: () => void }) {
  const [passo, setPasso] = useState(0);
  const ultimo = passo === PASSOS.length - 1;

  return (
    <View style={styles.container}>
      <View style={styles.conteudo}>
        {passo === 0 ? (
          <View style={styles.simbolo}>
            <Simbolo tamanho={88} />
          </View>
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
          style={({ pressed }) => [styles.botaoCheio, pressed && { backgroundColor: cor.noClaro }]}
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
  simbolo: { marginBottom: 12 },
  titulo: { fontSize: 27, lineHeight: 31, fontFamily: fonte.titulo, color: cor.tinta, textAlign: 'center', letterSpacing: -0.4, maxWidth: 270 },
  texto: { fontSize: 15, color: cor.fraco, textAlign: 'center', lineHeight: 22, maxWidth: 300 },
  pontos: { flexDirection: 'row', gap: 6, marginTop: 10 },
  ponto: { width: 6, height: 6, borderRadius: 3, backgroundColor: cor.linha },
  pontoAtivo: { backgroundColor: cor.no },
  rodape: { gap: 10 },
  botaoCheio: botaoPadrao,
  botaoChetoTexto: botaoPadraoTexto,
  botaoFraco: { alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  botaoFracoTexto: { color: cor.fraco, fontFamily: fonte.semiNegrito, fontSize: 14 },
});
