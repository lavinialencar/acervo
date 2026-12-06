import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Desenho } from '../components/Desenhos';
import { NomeDesenho } from '../components/desenhosGerados';
import { semViuva } from '../logic/texto';
import { botaoPadrao, botaoPadraoTexto, cor, fonte } from '../theme/tokens';

// Primeira abertura (mapa de navegação, 24/11/2026: "hoje cai direto numa
// Central vazia, sem explicar nada"). 3 passos, sem conta, sem permissão
// pedida aqui; só explica o que o app faz antes de mostrar a Central vazia.
// Desde 01/12/2026, a primeira entrada da camada "Cartões com Traço"
// (DESIGN.md seção 7, M5): desenho grande em cima, título em Rubik 600 30
// alinhado à esquerda, uma frase, os pontos de progresso, o botão de contorno
// e "Pular". A primeira tela usa o texto da tela final aprovada.
const PASSOS: { titulo: string; texto: string; desenho: NomeDesenho }[] = [
  {
    titulo: 'Os prazos da vida adulta, com a lei de cada um.',
    texto: 'Marque o que aconteceu. O Acervo mostra o que fazer, até quando e onde está escrito.',
    desenho: 'calendario',
  },
  {
    titulo: 'Prazo com fonte, não achismo.',
    texto: 'Cada passo vem de lei, decreto ou site oficial, com data de conferência.',
    desenho: 'documento',
  },
  {
    titulo: 'Tudo fica neste aparelho.',
    texto: 'Nada vai pra nuvem por padrão. Sincronizar entre aparelhos vai ser opcional e pago.',
    desenho: 'celular',
  },
];

export function OnboardingScreen({ onConcluir }: { onConcluir: () => void }) {
  const [passo, setPasso] = useState(0);
  const ultimo = passo === PASSOS.length - 1;
  const atual = PASSOS[passo];

  return (
    <View style={styles.container}>
      <View style={styles.conteudo}>
        <View style={styles.desenho}>
          <Desenho nome={atual.desenho} tamanho={200} />
        </View>
        <Text style={styles.titulo}>{semViuva(atual.titulo)}</Text>
        <Text style={styles.texto}>{semViuva(atual.texto)}</Text>
      </View>

      <View style={styles.rodape}>
        <View style={styles.pontos} accessibilityRole="image" accessibilityLabel={`Tela ${passo + 1} de ${PASSOS.length}`}>
          {PASSOS.map((_, i) => (
            <View key={i} style={[styles.ponto, i === passo && styles.pontoAtivo]} />
          ))}
        </View>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.botao, pressed && { backgroundColor: cor.noClaro }]}
          onPress={() => (ultimo ? onConcluir() : setPasso((p) => p + 1))}
        >
          <Text style={styles.botaoTexto}>{ultimo ? 'Começar' : 'Continuar'}</Text>
        </Pressable>
        {!ultimo ? (
          <Pressable accessibilityRole="button" style={styles.pular} onPress={onConcluir}>
            <Text style={styles.pularTexto}>Pular</Text>
          </Pressable>
        ) : (
          <View style={styles.pular} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel, paddingHorizontal: 24, paddingTop: 56, paddingBottom: 32 },
  conteudo: { flex: 1, justifyContent: 'center', gap: 14 },
  desenho: { marginLeft: -10, marginBottom: 6 },
  titulo: { fontSize: 30, lineHeight: 33, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.5 },
  texto: { fontSize: 16, lineHeight: 24, fontFamily: fonte.regular, color: cor.tinta2, maxWidth: 340 },
  rodape: { gap: 12 },
  pontos: { flexDirection: 'row', gap: 6, marginBottom: 6 },
  ponto: { width: 6, height: 6, borderRadius: 3, backgroundColor: cor.linha },
  pontoAtivo: { width: 18, backgroundColor: cor.no },
  botao: botaoPadrao,
  botaoTexto: botaoPadraoTexto,
  pular: { alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  pularTexto: { color: cor.fraco, fontFamily: fonte.semiNegrito, fontSize: 14 },
});
