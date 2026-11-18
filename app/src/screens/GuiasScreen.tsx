import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { guias } from '../data/guias';
import { RootStackParamList } from '../navigation/types';
import { cor, raio } from '../theme/tokens';

// Decisão de 05/10/2026: motor de guias com os 3 que já têm pesquisa com
// fonte na v0.1: filho, sinistro e multa. "Guia sem fonte é pior que guia nenhum."
export function GuiasScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Guias por evento</Text>
        <Text style={styles.subtitulo}>Marque o que aconteceu, veja os passos e os prazos</Text>
      </View>
      <FlatList
        data={guias}
        keyExtractor={(g) => g.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.cartao}
            onPress={() => navigation.navigate('GuiaDetalhe', { guiaId: item.id })}
          >
            <Text style={styles.cartaoTitulo}>{item.titulo}</Text>
            <Text style={styles.cartaoResumo}>{item.resumo}</Text>
            <Text style={styles.cartaoPassos}>{item.passos.length} passos</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  cabecalho: { padding: 20, paddingTop: 24 },
  titulo: { fontSize: 24, fontWeight: '800', letterSpacing: -0.2, color: cor.tinta },
  subtitulo: { fontSize: 13, color: cor.textoFraco, marginTop: 4 },
  cartao: {
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: raio.card,
    backgroundColor: cor.papelFosco,
    borderWidth: 1,
    borderColor: cor.linha,
  },
  cartaoTitulo: { fontSize: 17, fontWeight: '600', color: cor.tinta },
  cartaoResumo: { fontSize: 13, color: cor.textoFraco, marginTop: 4 },
  cartaoPassos: { fontSize: 12, color: cor.textoFracoMais, marginTop: 8 },
});
