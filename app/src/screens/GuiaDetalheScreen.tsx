import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Linking, Pressable, Platform } from 'react-native';
import { alerta } from '../logic/alerta';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getGuia } from '../data/guias';
import { BadgeTipoPrazo } from '../components/BadgeTipoPrazo';
import { RootStackParamList } from '../navigation/types';
import { marcarEvento } from '../logic/marcarEvento';
import { atualizarAvisos, pedirPermissaoAvisos } from '../avisos';
import { cor, fonte, raio } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'GuiaDetalhe'>;

export function GuiaDetalheScreen({ route }: Props) {
  const guia = getGuia(route.params.guiaId);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [marcando, setMarcando] = useState(false);
  const [dataEvento, setDataEvento] = useState<Date>(new Date());
  const [mostrarPicker, setMostrarPicker] = useState(Platform.OS === 'ios');

  if (!guia) {
    return (
      <View style={styles.container}>
        <Text>Guia não encontrado.</Text>
      </View>
    );
  }

  // Quando a data que conta não é "o dia do evento" (ex.: validade da CNH),
  // ela pode estar no futuro; nos outros guias, o evento já aconteceu.
  const dataPodeSerFutura = guia.perguntaData != null;
  const temPassoComPrazo = guia.passos.some(
    (p) => p.prazoDiasAPartirDoEvento != null || p.prazoMesesAPartirDoEvento != null
  );

  function aoMudarData(_evento: DateTimePickerEvent, novaData?: Date) {
    setMostrarPicker(Platform.OS === 'ios');
    if (novaData) setDataEvento(novaData);
  }

  async function confirmarMarcacao() {
    const dataIso = paraDataIso(dataEvento);
    try {
      const quantidade = await marcarEvento(guia!, dataIso);
      setMarcando(false);
      // Permissão de aviso só agora, quando acabou de nascer prazo com data.
      await pedirPermissaoAvisos();
      await atualizarAvisos();
      alerta(
        'Pendências criadas',
        `${quantidade} pendência(s) adicionada(s) à central, com data calculada a partir de ${dataEvento.toLocaleDateString('pt-BR')}.`,
        [{ text: 'Ver central', onPress: () => navigation.navigate('Abas', { screen: 'Central' }) }]
      );
    } catch (e) {
      alerta('Data inválida', 'Escolha uma data pelo calendário.');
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
              <Text style={styles.marcarRotulo}>{guia.perguntaData ?? 'Data do evento'}</Text>
              {Platform.OS === 'web' ? (
                // No navegador o seletor nativo do React Native não aparece
                // (29/11/2026): usa o campo de data do próprio navegador.
                <input
                  type="date"
                  aria-label={guia.perguntaData ?? 'Data do evento'}
                  value={paraDataIso(dataEvento)}
                  max={dataPodeSerFutura ? undefined : paraDataIso(new Date())}
                  onChange={(e) => {
                    const d = new Date(e.currentTarget.value + 'T00:00:00');
                    if (!Number.isNaN(d.getTime())) setDataEvento(d);
                  }}
                  style={{
                    fontFamily: 'inherit',
                    fontSize: 15,
                    padding: 12,
                    borderRadius: 10,
                    border: `1px solid ${cor.linha}`,
                    color: cor.tinta,
                    backgroundColor: cor.papel,
                    marginBottom: 12,
                  }}
                />
              ) : null}
              {Platform.OS === 'android' ? (
                <Pressable style={styles.marcarInput} onPress={() => setMostrarPicker(true)}>
                  <Text style={styles.marcarInputTexto}>{dataEvento.toLocaleDateString('pt-BR')}</Text>
                </Pressable>
              ) : null}
              {mostrarPicker ? (
                <DateTimePicker
                  value={dataEvento}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'inline' : 'default'}
                  maximumDate={dataPodeSerFutura ? undefined : new Date()}
                  locale="pt-BR"
                  onChange={aoMudarData}
                />
              ) : null}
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

function paraDataIso(data: Date): string {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { padding: 20, paddingBottom: 48 },
  titulo: { fontSize: 24, fontFamily: fonte.extraNegrito, letterSpacing: -0.2, color: cor.tinta },
  resumo: { fontSize: 14, color: cor.textoFraco, marginTop: 6, marginBottom: 20 },
  passo: {
    borderTopWidth: 1,
    borderTopColor: cor.linha,
    paddingVertical: 14,
  },
  passoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  passoTitulo: { fontSize: 15, fontFamily: fonte.semiNegrito, flex: 1, color: cor.tinta },
  passoDescricao: { fontSize: 13, color: '#3A3D42', marginTop: 6, lineHeight: 19 },
  passoDocumentos: { fontSize: 12, color: cor.textoFraco, marginTop: 6 },
  fonteLinha: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  fonteTexto: { fontSize: 11, color: cor.textoFracoMais, flex: 1 },
  fonteLink: { fontSize: 11, color: cor.no, fontFamily: fonte.semiNegrito },
  aviso: { fontSize: 11, color: '#B9801E', marginTop: 6, fontStyle: 'italic' },
  secao: { marginTop: 24 },
  secaoTitulo: { fontSize: 15, fontFamily: fonte.negrito, marginBottom: 8, color: cor.tinta },
  item: { fontSize: 13, color: '#3A3D42', marginBottom: 4 },
  itemAviso: { fontSize: 13, color: '#B9801E', marginBottom: 4 },
  marcarBloco: {
    backgroundColor: cor.papelFosco,
    borderRadius: raio.card,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: cor.linha,
  },
  botaoMarcar: {
    backgroundColor: cor.tinta,
    borderRadius: raio.pequeno,
    paddingVertical: 12,
    alignItems: 'center',
  },
  botaoMarcarTexto: { color: cor.papel, fontFamily: fonte.semiNegrito, fontSize: 14 },
  botaoMarcarSecundario: {
    borderRadius: raio.pequeno,
    paddingVertical: 12,
    alignItems: 'center',
    flex: 1,
  },
  botaoMarcarSecundarioTexto: { color: cor.textoFraco, fontFamily: fonte.semiNegrito, fontSize: 14 },
  marcarRotulo: { fontSize: 12, color: cor.textoFraco, marginBottom: 6 },
  marcarInput: {
    borderWidth: 1,
    borderColor: cor.linha,
    borderRadius: raio.pequeno,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: cor.papel,
    marginBottom: 10,
    color: cor.tinta,
  },
  marcarInputTexto: { fontSize: 14, color: cor.tinta },
  marcarBotoes: { flexDirection: 'row', gap: 10 },
});
