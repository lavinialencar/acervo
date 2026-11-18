import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { listarPendencias, concluirPendencia, PendenciaRow } from '../db';
import { BadgeTipoPrazo } from '../components/BadgeTipoPrazo';
import { RootStackParamList } from '../navigation/types';

// Tela principal, decisão de 05/10/2026: "central de pendências e datas é a
// tela principal". Funciona sozinha, sem depender só de notificação.
export function CentralScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [pendencias, setPendencias] = useState<PendenciaRow[]>([]);
  const [carregando, setCarregando] = useState(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    try {
      setPendencias(await listarPendencias());
    } finally {
      setCarregando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Acervo</Text>
        <Text style={styles.subtitulo}>O que vence, ordenado por data</Text>
      </View>

      <FlatList
        data={pendencias}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={carregando} onRefresh={carregar} />}
        contentContainerStyle={pendencias.length === 0 ? styles.listaVazia : undefined}
        ListEmptyComponent={
          <View style={styles.vazio}>
            <Text style={styles.vazioTexto}>Nada pendente ainda.</Text>
            <Text style={styles.vazioSubtexto}>
              Abra um guia por evento pra começar a preencher sua central.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable style={styles.cartao} onPress={() => concluirPendencia(item.id).then(carregar)}>
            <View style={styles.cartaoTexto}>
              <Text style={styles.cartaoTitulo}>{item.titulo}</Text>
              {item.descricao ? <Text style={styles.cartaoDescricao}>{item.descricao}</Text> : null}
              <Text style={styles.cartaoData}>vence em {formatarData(item.data_vencimento)}</Text>
            </View>
            <BadgeTipoPrazo tipo={item.tipo_prazo} />
          </Pressable>
        )}
      />

      <View style={styles.rodape}>
        <Pressable style={styles.botao} onPress={() => navigation.navigate('Guias')}>
          <Text style={styles.botaoTexto}>Guias por evento</Text>
        </Pressable>
        <Pressable
          style={[styles.botao, styles.botaoSecundario]}
          onPress={() => navigation.navigate('FichaEmergencia')}
        >
          <Text style={[styles.botaoTexto, styles.botaoTextoSecundario]}>Ficha de emergência</Text>
        </Pressable>
      </View>
    </View>
  );
}

function formatarData(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR');
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  cabecalho: { padding: 20, paddingTop: 56 },
  titulo: { fontSize: 28, fontWeight: '700' },
  subtitulo: { fontSize: 14, color: '#666', marginTop: 4 },
  listaVazia: { flexGrow: 1, justifyContent: 'center' },
  vazio: { alignItems: 'center', padding: 32 },
  vazioTexto: { fontSize: 16, fontWeight: '600' },
  vazioSubtexto: { fontSize: 13, color: '#777', marginTop: 6, textAlign: 'center' },
  cartao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
  },
  cartaoTexto: { flex: 1, paddingRight: 12 },
  cartaoTitulo: { fontSize: 16, fontWeight: '600' },
  cartaoDescricao: { fontSize: 13, color: '#555', marginTop: 2 },
  cartaoData: { fontSize: 12, color: '#888', marginTop: 6 },
  rodape: { padding: 16, gap: 10 },
  botao: {
    backgroundColor: '#1B5E20',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  botaoSecundario: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#B3261E' },
  botaoTexto: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 },
  botaoTextoSecundario: { color: '#B3261E' },
});
