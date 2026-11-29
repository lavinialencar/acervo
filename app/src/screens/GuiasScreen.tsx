import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, Pressable, TextInput, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { guias } from '../data/guias';
import { salvarPedidoGuia } from '../db';
import { NavegacaoAba } from '../navigation/types';
import { cor, fonte, raio } from '../theme/tokens';

// Decisão de 05/10/2026: motor de guias com os 3 que já têm pesquisa com
// fonte na v0.1: filho, sinistro e multa. "Guia sem fonte é pior que guia nenhum."
// Busca e pedido de guia novo: mapa de navegação de 24/11/2026.
export function GuiasScreen() {
  const navigation = useNavigation<NavegacaoAba<'Guias'>>();
  const [busca, setBusca] = useState('');
  const [pedido, setPedido] = useState('');
  const [pedidoEnviado, setPedidoEnviado] = useState(false);

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return guias;
    return guias.filter(
      (g) =>
        g.titulo.toLowerCase().includes(termo) ||
        g.resumo.toLowerCase().includes(termo) ||
        g.evento.toLowerCase().includes(termo)
    );
  }, [busca]);

  async function guardarPedido() {
    if (!pedido.trim()) return;
    await salvarPedidoGuia(pedido.trim());
    setPedidoEnviado(true);
    setPedido('');
  }

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Guias por evento</Text>
        <Text style={styles.subtitulo}>Marque o que aconteceu, veja os passos e os prazos</Text>
      </View>

      <TextInput
        style={styles.busca}
        value={busca}
        onChangeText={(t) => {
          setBusca(t);
          setPedidoEnviado(false);
        }}
        placeholder="buscar por evento (ex. casei)"
        placeholderTextColor={cor.textoFracoMais}
        autoCorrect={false}
      />

      {filtrados.length === 0 ? (
        <View style={styles.vazio}>
          <View style={styles.vazioCartao}>
            <Text style={styles.vazioTitulo}>Ainda não temos esse guia</Text>
            <Text style={styles.vazioTexto}>
              Guia sem fonte legal conferida é pior que guia nenhum, por isso só os guias já checados
              estão aqui.
            </Text>
          </View>
          {pedidoEnviado ? (
            <Text style={styles.pedidoConfirmado}>Pedido guardado neste aparelho, obrigado.</Text>
          ) : (
            <>
              <TextInput
                style={styles.busca}
                value={pedido}
                onChangeText={setPedido}
                placeholder="conta o que aconteceu"
                placeholderTextColor={cor.textoFracoMais}
                multiline
              />
              <Pressable style={styles.botaoCheio} onPress={guardarPedido}>
                <Text style={styles.botaoChetoTexto}>Guardar pedido</Text>
              </Pressable>
            </>
          )}
        </View>
      ) : (
        <FlatList
          data={filtrados}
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
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  cabecalho: { padding: 20, paddingTop: 24, paddingBottom: 8 },
  titulo: { fontSize: 24, fontFamily: fonte.extraNegrito, letterSpacing: -0.2, color: cor.tinta },
  subtitulo: { fontSize: 13, color: cor.textoFraco, marginTop: 4 },
  busca: {
    marginHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: cor.linha,
    borderRadius: raio.pequeno,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: cor.tinta,
    backgroundColor: cor.papelFosco,
  },
  cartao: {
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: raio.card,
    backgroundColor: cor.papelFosco,
    borderWidth: 1,
    borderColor: cor.linha,
  },
  cartaoTitulo: { fontSize: 17, fontFamily: fonte.semiNegrito, color: cor.tinta },
  cartaoResumo: { fontSize: 13, color: cor.textoFraco, marginTop: 4 },
  cartaoPassos: { fontSize: 12, color: cor.textoFracoMais, marginTop: 8 },
  vazio: { paddingHorizontal: 16, gap: 10 },
  vazioCartao: {
    backgroundColor: cor.papelFosco,
    borderWidth: 1,
    borderColor: cor.linha,
    borderRadius: raio.card,
    padding: 16,
    gap: 6,
  },
  vazioTitulo: { fontSize: 14.5, fontFamily: fonte.semiNegrito, color: cor.tinta },
  vazioTexto: { fontSize: 12.5, color: cor.textoFraco, lineHeight: 18 },
  pedidoConfirmado: { fontSize: 13, color: cor.noConfirmado, textAlign: 'center', paddingVertical: 8 },
  botaoCheio: { backgroundColor: cor.tinta, borderRadius: raio.pequeno, paddingVertical: 13, alignItems: 'center' },
  botaoChetoTexto: { color: cor.papel, fontFamily: fonte.semiNegrito, fontSize: 14 },
});
