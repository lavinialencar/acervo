import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Linking, Pressable, TextInput, Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getGuia } from '../data/guias';
import { BadgeTipoPrazo } from '../components/BadgeTipoPrazo';
import { RootStackParamList } from '../navigation/types';
import { marcarEvento } from '../logic/marcarEvento';

type Props = NativeStackScreenProps<RootStackParamList, 'GuiaDetalhe'>;

export function GuiaDetalheScreen({ route }: Props) {
  const guia = getGuia(route.params.guiaId);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [marcando, setMarcando] = useState(false);
  const [dataEvento, setDataEvento] = useState('');

  if (!guia) {
    return (
      <View style={styles.container}>
        <Text>Guia não encontrado.</Text>
      </View>
    );
  }

  const temPassoComPrazo = guia.passos.some((p) => p.prazoDiasAPartirDoEvento != null);

  async function confirmarMarcacao() {
    try {
      const quantidade = await marcarEvento(guia!, dataEvento.trim());
      setMarcando(false);
      setDataEvento('');
      Alert.alert(
        'Pendências criadas',
        `${quantidade} pendência(s) adicionada(s) à central, com data calculada a partir de ${formatarDataBR(dataEvento.trim())}.`,
        [{ text: 'Ver central', onPress: () => navigation.navigate('Central') }]
      );
    } catch (e) {
      Alert.alert('Data inválida', 'Use o formato AAAA-MM-DD, por exemplo 2026-11-18.');
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>{guia.titulo}</Text>
      <Text style={styles.resumo}>{guia.resumo}</Text>

      {temPassoComPrazo ? (
        <View style={styles.marcarBloco}>
          {!marcando ? (
            <Pressable style={styles.botaoMarcar} onPress={() => setMarcando(true)}>
              <Text style={styles.botaoMarcarTexto}>Marcar que isso aconteceu</Text>
            </Pressable>
          ) : (
            <View>
              <Text style={styles.marcarRotulo}>Data do evento (AAAA-MM-DD)</Text>
              <TextInput
                style={styles.marcarInput}
                value={dataEvento}
                onChangeText={setDataEvento}
                placeholder="2026-11-18"
                autoFocus
              />
              <View style={styles.marcarBotoes}>
                <Pressable style={styles.botaoMarcarSecundario} onPress={() => setMarcando(false)}>
                  <Text style={styles.botaoMarcarSecundarioTexto}>Cancelar</Text>
                </Pressable>
                <Pressable style={[styles.botaoMarcar, { flex: 1 }]} onPress={confirmarMarcacao}>
                  <Text style={styles.botaoMarcarTexto}>Confirmar</Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>
      ) : null}

      {guia.passos.map((passo, i) => (
        <View key={i} style={styles.passo}>
          <View style={styles.passoCabecalho}>
            <Text style={styles.passoTitulo}>
              {i + 1}. {passo.titulo}
            </Text>
            <BadgeTipoPrazo tipo={passo.tipoPrazo} />
          </View>
          <Text style={styles.passoDescricao}>{passo.descricao}</Text>
          {passo.documentos && passo.documentos.length > 0 ? (
            <Text style={styles.passoDocumentos}>Documentos: {passo.documentos.join(', ')}</Text>
          ) : null}
          <View style={styles.fonteLinha}>
            <Text style={styles.fonteTexto}>
              Fonte: {passo.fonte} · consultado em {formatarData(passo.consultadoEm)}
            </Text>
            {passo.url ? (
              <Pressable onPress={() => Linking.openURL(passo.url!)}>
                <Text style={styles.fonteLink}>abrir</Text>
              </Pressable>
            ) : null}
          </View>
          {passo.naoVerificado ? (
            <Text style={styles.aviso}>Ponto ainda não totalmente verificado, conferir antes de agir.</Text>
          ) : null}
        </View>
      ))}

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Documentos que este guia procura</Text>
        {guia.documentosProcurados.map((d, i) => (
          <Text key={i} style={styles.item}>
            • {d}
          </Text>
        ))}
      </View>

      {guia.naoVerificado.length > 0 ? (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Não verificado</Text>
          {guia.naoVerificado.map((d, i) => (
            <Text key={i} style={styles.itemAviso}>
              • {d}
            </Text>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}

function formatarData(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR');
}

function formatarDataBR(isoCurto: string): string {
  const d = new Date(isoCurto + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return isoCurto;
  return d.toLocaleDateString('pt-BR');
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  conteudo: { padding: 20, paddingBottom: 48 },
  titulo: { fontSize: 24, fontWeight: '700' },
  resumo: { fontSize: 14, color: '#555', marginTop: 6, marginBottom: 20 },
  passo: {
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingVertical: 14,
  },
  passoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  passoTitulo: { fontSize: 15, fontWeight: '600', flex: 1 },
  passoDescricao: { fontSize: 13, color: '#333', marginTop: 6, lineHeight: 19 },
  passoDocumentos: { fontSize: 12, color: '#666', marginTop: 6 },
  fonteLinha: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  fonteTexto: { fontSize: 11, color: '#888', flex: 1 },
  fonteLink: { fontSize: 11, color: '#1B5E20', fontWeight: '600' },
  aviso: { fontSize: 11, color: '#8A5300', marginTop: 6, fontStyle: 'italic' },
  secao: { marginTop: 24 },
  secaoTitulo: { fontSize: 15, fontWeight: '700', marginBottom: 8 },
  item: { fontSize: 13, color: '#444', marginBottom: 4 },
  itemAviso: { fontSize: 13, color: '#8A5300', marginBottom: 4 },
  marcarBloco: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  botaoMarcar: {
    backgroundColor: '#1B5E20',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  botaoMarcarTexto: { color: '#FFF', fontWeight: '600', fontSize: 14 },
  botaoMarcarSecundario: {
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    flex: 1,
  },
  botaoMarcarSecundarioTexto: { color: '#555', fontWeight: '600', fontSize: 14 },
  marcarRotulo: { fontSize: 12, color: '#666', marginBottom: 6 },
  marcarInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: '#FFF',
    marginBottom: 10,
  },
  marcarBotoes: { flexDirection: 'row', gap: 10 },
});
