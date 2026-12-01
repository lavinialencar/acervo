import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { listarPendencias, PendenciaRow } from '../db';
import { BadgeTipoPrazo } from '../components/BadgeTipoPrazo';
import { TelaErro } from '../components/TelaErro';
import { IconeMais } from '../components/Icones';
import { NavegacaoAba } from '../navigation/types';
import { cor, corNoPrazo, fonte, raio, tituloDeTela } from '../theme/tokens';
import { semViuva } from '../logic/texto';
import { contarAtrasadas, situacaoPrazo } from '../logic/prazo';

// Tela principal, decisão de 05/10/2026: "central de pendências e datas é a
// tela principal". Funciona sozinha, sem depender só de notificação.
export function CentralScreen() {
  const navigation = useNavigation<NavegacaoAba<'Central'>>();
  const [pendencias, setPendencias] = useState<PendenciaRow[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(false);
    try {
      setPendencias(await listarPendencias());
    } catch {
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;

  const atrasadas = contarAtrasadas(pendencias.map((p) => p.data_vencimento));

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Sua papelada, em dia.</Text>
        <Text style={styles.subtitulo}>
          {pendencias.length > 0
            ? `${pendencias.length} coisa${pendencias.length > 1 ? 's' : ''} pra resolver` +
              (atrasadas > 0 ? `, ${atrasadas} atrasada${atrasadas > 1 ? 's' : ''}` : '')
            : 'O que vence, ordenado por data'}
        </Text>
      </View>

      <View style={styles.atalhos}>
        <Pressable
          style={({ pressed }) => [styles.atalho, styles.atalhoPrimario, pressed && styles.atalhoPrimarioApertado]}
          onPress={() => navigation.navigate('Guias')}
        >
          <Text style={styles.atalhoTextoPrimario}>Guias por evento</Text>
        </Pressable>
        {/* Segundo atalho: Documentos (29/11/2026). A Ficha de emergência
            tem aba própria logo abaixo; Documentos não tinha outra entrada. */}
        <Pressable
          style={({ pressed }) => [styles.atalho, styles.atalhoSecundario, pressed && styles.atalhoSecundarioApertado]}
          onPress={() => navigation.navigate('Documentos')}
        >
          <Text style={styles.atalhoTextoSecundario}>Documentos</Text>
        </Pressable>
      </View>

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
          <Pressable
            style={styles.cartao}
            onPress={() => navigation.navigate('PendenciaDetalhe', { id: item.id })}
          >
            <View style={[styles.cartaoPonto, { backgroundColor: corNoPrazo[item.tipo_prazo] }]} />
            <View style={styles.cartaoTexto}>
              <Text style={styles.cartaoTitulo}>{semViuva(item.titulo)}</Text>
              {item.descricao ? <Text style={styles.cartaoFonte}>{semViuva(item.descricao)}</Text> : null}
              <View style={styles.cartaoRodape}>
                <Text style={styles.cartaoData}>{situacaoPrazo(item.data_vencimento).texto}</Text>
                <BadgeTipoPrazo tipo={item.tipo_prazo} />
              </View>
            </View>
          </Pressable>
        )}
      />

      {/* O + é a marca em ação (DESIGN.md V2, seções 7 e 9): marcar o que
          aconteceu. Azul cheio, sem sombra, o único botão cheio da tela, com o
          + desenhado à mão em branco. */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Marcar algo que aconteceu"
        style={({ pressed }) => [styles.mais, pressed && { backgroundColor: cor.noEscuro }]}
        onPress={() => navigation.navigate('Guias')}
      >
        <IconeMais corTraco={cor.papel} tamanho={30} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  cabecalho: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 4 },
  titulo: tituloDeTela,
  subtitulo: { fontSize: 14, color: cor.fraco, marginTop: 6 },
  atalhos: { flexDirection: 'row', gap: 10, paddingHorizontal: 24, paddingTop: 20, paddingBottom: 8 },
  atalho: { flex: 1, borderRadius: raio.card, padding: 16, minHeight: 72, justifyContent: 'flex-end' },
  atalhoPrimario: { backgroundColor: cor.papel, borderWidth: 1.5, borderColor: cor.no },
  atalhoPrimarioApertado: { backgroundColor: cor.noClaro },
  atalhoSecundario: { backgroundColor: cor.card, borderWidth: 1, borderColor: cor.linha },
  atalhoSecundarioApertado: { backgroundColor: cor.fosco },
  atalhoTextoPrimario: { color: cor.no, fontFamily: fonte.semiNegrito, fontSize: 14 },
  atalhoTextoSecundario: { color: cor.tinta, fontFamily: fonte.semiNegrito, fontSize: 14 },
  lista: { paddingTop: 8, paddingBottom: 104 },
  listaVazia: { flexGrow: 1, justifyContent: 'center', paddingBottom: 80 },
  vazio: { alignItems: 'center', padding: 32 },
  vazioTexto: { fontSize: 16, fontFamily: fonte.semiNegrito, color: cor.tinta },
  vazioSubtexto: { fontSize: 14, color: cor.fraco, marginTop: 6, textAlign: 'center', lineHeight: 20 },
  cartao: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: raio.card,
    backgroundColor: cor.card,
    borderWidth: 1,
    borderColor: cor.linha,
  },
  cartaoPonto: { width: 10, height: 10, borderRadius: 5, marginTop: 5 },
  cartaoTexto: { flex: 1 },
  cartaoTitulo: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.tinta, lineHeight: 20 },
  cartaoFonte: { fontSize: 13, color: cor.fraco, marginTop: 3, lineHeight: 18 },
  cartaoRodape: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  cartaoData: { fontSize: 12, fontFamily: fonte.semiNegrito, color: cor.tinta, fontVariant: ['tabular-nums'] },
  mais: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: cor.no,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
