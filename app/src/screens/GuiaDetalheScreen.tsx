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
import { contarPrazos, marcarEvento, rotuloCriarPrazos } from '../logic/marcarEvento';
import { atualizarAvisos, pedirPermissaoAvisos } from '../avisos';
import { botaoPadrao, botaoPadraoTexto, cor, corNoPrazo, fonte, raio, tituloDeTela } from '../theme/tokens';
import { semViuva } from '../logic/texto';
import { TipoPrazo } from '../types/modelo';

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
      <Text style={styles.titulo}>{semViuva(guia.titulo)}</Text>
      <Text style={styles.resumo}>{guia.resumo}</Text>

      {temPassoComPrazo ? (
        <View style={styles.marcarBloco}>
          {!marcando ? (
            <Pressable
              style={({ pressed }) => [styles.botaoMarcar, pressed && styles.botaoApertado]}
              onPress={() => setMarcando(true)}
            >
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
                    borderRadius: 12,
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
                <Pressable
                  style={({ pressed }) => [styles.botaoMarcar, { flex: 1 }, pressed && styles.botaoApertado]}
                  onPress={confirmarMarcacao}
                >
                  <Text style={styles.botaoMarcarTexto}>{rotuloCriarPrazos(contarPrazos(guia))}</Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>
      ) : null}

      {/* Legenda acima da linha do tempo (DESIGN.md V2, seção 7): só os tipos
          que este guia tem, na ordem da lei pra recomendação. */}
      <View style={styles.legenda}>
        {ORDEM_LEGENDA.filter((tipo) => guia.passos.some((p) => p.tipoPrazo === tipo)).map((tipo) => (
          <View key={tipo} style={styles.legendaItem}>
            <View style={[styles.legendaNo, { backgroundColor: corNoPrazo[tipo] }]} />
            <Text style={styles.legendaTexto}>{ROTULO_LEGENDA[tipo]}</Text>
          </View>
        ))}
      </View>

      {/* Linha do tempo vertical: linha reta de 2 px em tinta, nó de 18 px na
          cor do tipo; o tempo numa linha própria acima do passo. */}
      <View style={styles.linhaDoTempo}>
        {guia.passos.map((passo, i) => (
          <View key={i} style={styles.passo}>
            <View style={styles.trilho}>
              <View style={[styles.trilhoLinha, i === 0 && styles.trilhoLinhaInicio, i === guia.passos.length - 1 && styles.trilhoLinhaFim]} />
              <View style={[styles.no, { backgroundColor: corNoPrazo[passo.tipoPrazo] }]} />
            </View>
            <View style={styles.passoCorpo}>
              {quandoDoPasso(passo) ? <Text style={styles.passoQuando}>{quandoDoPasso(passo)}</Text> : null}
              <Text style={styles.passoTitulo}>{semViuva(passo.titulo)}</Text>
              <View style={styles.passoSelo}>
                <BadgeTipoPrazo tipo={passo.tipoPrazo} />
              </View>
              <Text style={styles.passoDescricao}>{semViuva(passo.descricao)}</Text>
              {passo.documentos && passo.documentos.length > 0 ? (
                <Text style={styles.passoDocumentos}>Documentos: {passo.documentos.join(', ')}</Text>
              ) : null}
              <Text style={styles.fonteTexto}>{passo.fonte}</Text>
              <Text style={styles.fonteData}>Conferido em {formatarData(passo.consultadoEm)}</Text>
              {passo.url ? (
                // 44 de altura de toque (auditoria de 30/11/2026: eram 22, e o
                // hitSlop não vale no navegador). O nome falado diz o destino.
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel={`Abrir a fonte oficial: ${passo.fonte}`}
                  style={styles.fonteToque}
                  onPress={() => Linking.openURL(passo.url!)}
                >
                  <Text style={styles.fonteLink}>Abrir a fonte oficial</Text>
                </Pressable>
              ) : null}
              {passo.naoVerificado ? (
                <Text style={styles.aviso}>Orientação, sem lei lida. Confira na fonte antes de agir.</Text>
              ) : null}
            </View>
          </View>
        ))}
      </View>

      <Text style={styles.fonteOficial}>
        Quem dita o prazo é a lei ou o órgão. O Acervo só reúne, com o link de cada um.
      </Text>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Documentos que este guia procura</Text>
        {guia.documentosProcurados.map((d, i) => (
          <View key={i} style={styles.itemLinha}>
            <View style={styles.itemPonto} />
            <Text style={styles.item}>{d}</Text>
          </View>
        ))}
      </View>

      {guia.naoVerificado.length > 0 ? (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>O que ainda não conferimos</Text>
          {guia.naoVerificado.map((d, i) => (
            <View key={i} style={styles.itemLinha}>
              <View style={[styles.itemPonto, { backgroundColor: cor.ambar }]} />
              <Text style={styles.item}>{d}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}

const ORDEM_LEGENDA: TipoPrazo[] = ['legal', 'regulamento', 'pratica', 'sem_prazo'];
const ROTULO_LEGENDA: Record<TipoPrazo, string> = {
  legal: 'Prazo da lei',
  regulamento: 'Regra do órgão',
  pratica: 'Recomendação',
  sem_prazo: 'Sem prazo',
};

function quandoDoPasso(passo: { prazoDiasAPartirDoEvento?: number; prazoMesesAPartirDoEvento?: number }): string | null {
  if (passo.prazoDiasAPartirDoEvento != null) return `Até ${passo.prazoDiasAPartirDoEvento} dias`;
  if (passo.prazoMesesAPartirDoEvento != null) {
    const m = passo.prazoMesesAPartirDoEvento;
    return m % 12 === 0 ? `Até ${m / 12} ano${m > 12 ? 's' : ''}` : `Até ${m} ${m > 1 ? 'meses' : 'mês'}`;
  }
  return null;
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
  conteudo: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 56 },
  titulo: { ...tituloDeTela, fontSize: 26, lineHeight: 30 },
  resumo: { fontSize: 15, color: cor.tinta2, marginTop: 8, marginBottom: 20, lineHeight: 22 },
  legenda: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginTop: 4, marginBottom: 14 },
  legendaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendaNo: { width: 10, height: 10, borderRadius: 5 },
  legendaTexto: { fontSize: 12, fontFamily: fonte.semiNegrito, color: cor.fraco },
  linhaDoTempo: { marginBottom: 8 },
  passo: { flexDirection: 'row' },
  trilho: { width: 28, alignItems: 'center' },
  trilhoLinha: { position: 'absolute', top: 0, bottom: 0, width: 2, backgroundColor: cor.tinta },
  trilhoLinhaInicio: { top: 12 },
  trilhoLinhaFim: { bottom: undefined, height: 12 },
  no: { width: 18, height: 18, borderRadius: 9, marginTop: 3, borderWidth: 3, borderColor: cor.papel },
  passoCorpo: { flex: 1, paddingLeft: 12, paddingBottom: 28 },
  passoQuando: { fontSize: 12, fontFamily: fonte.negrito, color: cor.tinta, marginBottom: 4, fontVariant: ['tabular-nums'] },
  passoTitulo: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.tinta, lineHeight: 21 },
  passoSelo: { marginTop: 6 },
  passoDescricao: { fontSize: 14, color: cor.tinta2, marginTop: 8, lineHeight: 21 },
  passoDocumentos: { fontSize: 13, color: cor.fraco, marginTop: 6, lineHeight: 19 },
  fonteTexto: { fontSize: 12, color: cor.fraco, marginTop: 10, lineHeight: 17 },
  fonteData: { fontSize: 12, color: cor.fraco, marginTop: 2, fontVariant: ['tabular-nums'] },
  fonteToque: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  fonteLink: { fontSize: 13, color: cor.no, fontFamily: fonte.semiNegrito },
  aviso: { fontSize: 12, color: cor.ambarTexto, marginTop: 8, lineHeight: 17 },
  fonteOficial: { fontSize: 13, color: cor.fraco, lineHeight: 19, marginBottom: 8 },
  secao: { marginTop: 24 },
  secaoTitulo: { fontSize: 16, fontFamily: fonte.titulo, marginBottom: 10, color: cor.tinta },
  itemLinha: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  itemPonto: { width: 6, height: 6, borderRadius: 3, backgroundColor: cor.fraco, marginTop: 8 },
  item: { flex: 1, fontSize: 14, color: cor.tinta2, lineHeight: 21 },
  marcarBloco: {
    backgroundColor: cor.fosco,
    borderRadius: raio.bloco,
    padding: 16,
    marginBottom: 20,
  },
  botaoMarcar: botaoPadrao,
  botaoApertado: { backgroundColor: cor.noClaro },
  botaoMarcarTexto: botaoPadraoTexto,
  botaoMarcarSecundario: {
    borderRadius: raio.botao,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  botaoMarcarSecundarioTexto: { color: cor.fraco, fontFamily: fonte.semiNegrito, fontSize: 15 },
  marcarRotulo: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.tinta, marginBottom: 8 },
  marcarInput: {
    borderWidth: 1,
    borderColor: cor.linha,
    borderRadius: raio.botao,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: cor.papel,
    marginBottom: 12,
  },
  marcarInputTexto: { fontSize: 15, color: cor.tinta },
  marcarBotoes: { flexDirection: 'row', gap: 10 },
});
