import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { listarPendencias, concluirPendencia, PendenciaRow } from '../db';
import { BadgeTipoPrazo } from '../components/BadgeTipoPrazo';
import { RootStackParamList } from '../navigation/types';
import { cor, raio } from '../theme/tokens';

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
        <Text style={styles.titulo}>Sua papelada, em dia.</Text>
        <Text style={styles.subtitulo}>
          {pendencias.length > 0
            ? `${pendencias.length} coisa${pendencias.length > 1 ? 's' : ''} pra resolver`
            : 'O que vence, ordenado por data'}
        </Text>
      </View>

      <View style={styles.atalhos}>
        <Pressable
          style={[styles.atalho, styles.atalhoPrimario]}
          onPress={() => navigation.navigate('Guias')}
        >
          <Text style={styles.atalhoTextoPrimario}>Guias por evento</Text>
        </Pressable>
        <Pressable
          style={[styles.atalho, styles.atalhoSecundario]}
          onPress={() => navigation.navigate('FichaEmergencia')}
        >
          <Text style={styles.atalhoTextoSecundario}>Ficha de emergência</Text>
        </Pressable>
      </View>

      <Pressable style={styles.linkSincronizacao} onPress={() => navigation.navigate('Sincronizacao')}>
        <Text style={styles.linkSincronizacaoTexto}>Sincronização entre aparelhos</Text>
      </Pressable>

      <FlatList
        data={pendencias}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={carregando} onRefresh={carregar} />}
        contentContainerStyle={pendencias.length === 0 ? styles.listaVazia : styles.lista}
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
            <View style={styles.cartaoPonto} />
            <View style={styles.cartaoTexto}>
              <Text style={styles.cartaoTitulo}>{item.titulo}</Text>
              {item.descricao ? <Text style={styles.cartaoDescricao}>{item.descricao}</Text> : null}
              <Text style={styles.cartaoData}>vence em {formatarData(item.data_vencimento)}</Text>
            </View>
            <BadgeTipoPrazo tipo={item.tipo_prazo} />
          </Pressable>
        )}
      />
    </View>
  );
}

function formatarData(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR');
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  cabecalho: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 4 },
  titulo: { fontSize: 28, fontWeight: '800', letterSpacing: -0.3, color: cor.tinta },
  subtitulo: { fontSize: 14, color: cor.textoFraco, marginTop: 4 },
  atalhos: { flexDirection: 'row', gap: 10, paddingHorizontal: 24, paddingTop: 18, paddingBottom: 6 },
  atalho: { flex: 1, borderRadius: raio.card, padding: 16, minHeight: 72, justifyContent: 'flex-end' },
  atalhoPrimario: { backgroundColor: cor.no },
  atalhoSecundario: { backgroundColor: cor.papelFoscoForte },
  atalhoTextoPrimario: { color: cor.papel, fontWeight: '600', fontSize: 14 },
  atalhoTextoSecundario: { color: cor.tinta, fontWeight: '600', fontSize: 14 },
  linkSincronizacao: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 4 },
  linkSincronizacaoTexto: { fontSize: 12.5, color: cor.textoFraco, fontWeight: '600' },
  lista: { paddingTop: 8, paddingBottom: 24 },
  listaVazia: { flexGrow: 1, justifyContent: 'center' },
  vazio: { alignItems: 'center', padding: 32 },
  vazioTexto: { fontSize: 16, fontWeight: '600', color: cor.tinta },
  vazioSubtexto: { fontSize: 13, color: cor.textoFraco, marginTop: 6, textAlign: 'center' },
  cartao: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 14,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: raio.card,
    backgroundColor: cor.papelFosco,
    borderWidth: 1,
    borderColor: cor.linha,
  },
  cartaoPonto: { width: 10, height: 10, borderRadius: 5, backgroundColor: cor.no, marginTop: 5 },
  cartaoTexto: { flex: 1 },
  cartaoTitulo: { fontSize: 15, fontWeight: '600', color: cor.tinta },
  cartaoDescricao: { fontSize: 12.5, color: cor.textoFracoMais, marginTop: 2 },
  cartaoData: { fontSize: 12.5, color: cor.textoFracoMais, marginTop: 4 },
});
