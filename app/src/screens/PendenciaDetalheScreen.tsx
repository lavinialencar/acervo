import React, { useCallback, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { alerta } from '../logic/alerta';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps, NativeStackNavigationProp } from '@react-navigation/native-stack';
import { buscarPendencia, concluirPendencia, adiarPendencia, apagarPendencia, PendenciaRow } from '../db';
import { atualizarAvisos } from '../avisos';
import { getGuia } from '../data/guias';
import { BadgeTipoPrazo } from '../components/BadgeTipoPrazo';
import { TelaErro } from '../components/TelaErro';
import { RootStackParamList } from '../navigation/types';
import { botaoPadrao, botaoPadraoTexto, cor, fonte, raio, tituloDeTela } from '../theme/tokens';
import { semViuva } from '../logic/texto';
import { situacaoPrazo } from '../logic/prazo';
import { comMaiuscula } from '../logic/central';

type Props = NativeStackScreenProps<RootStackParamList, 'PendenciaDetalhe'>;

// Mapa de navegação, 24/11/2026: "hoje só tocar e sumir; sem editar, desfazer
// ou ver de qual guia veio". Esta tela resolve isso, chamada da Central em
// vez de concluir na hora.
export function PendenciaDetalheScreen({ route }: Props) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [pendencia, setPendencia] = useState<PendenciaRow | null>(null);
  const [erro, setErro] = useState(false);

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const encontrada = await buscarPendencia(route.params.id);
      // Sumiu enquanto esta tela estava embaixo (ex.: o documento dela foi
      // apagado): volta em vez de ficar uma tela em branco.
      if (!encontrada && navigation.canGoBack()) {
        navigation.goBack();
        return;
      }
      setPendencia(encontrada);
    } catch {
      setErro(true);
    }
  }, [route.params.id, navigation]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  if (!pendencia) return <View style={styles.container} />;

  const guia = pendencia.origem_guia_id ? getGuia(pendencia.origem_guia_id) : null;

  async function marcarConcluida() {
    await concluirPendencia(pendencia!.id);
    await atualizarAvisos();
    navigation.goBack();
  }

  async function adiarUmaSemana() {
    const nova = new Date(pendencia!.data_vencimento);
    nova.setDate(nova.getDate() + 7);
    await adiarPendencia(pendencia!.id, nova.toISOString());
    await atualizarAvisos();
    carregar();
  }

  function apagarConfirmando() {
    alerta('Apagar esta pendência?', 'Não dá pra desfazer.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Apagar',
        style: 'destructive',
        onPress: async () => {
          await apagarPendencia(pendencia!.id);
          await atualizarAvisos();
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{semViuva(pendencia.titulo)}</Text>
      <BadgeTipoPrazo tipo={pendencia.tipo_prazo} />
      <Text style={styles.data}>{comMaiuscula(situacaoPrazo(pendencia.data_vencimento).texto)}</Text>

      {/* A fonte manda (DESIGN.md V2, seção 10): sempre à vista. */}
      {pendencia.descricao ? <Text style={styles.descricao}>{semViuva(pendencia.descricao)}</Text> : null}

      {/* Validade anotada num documento (doc:<id>:validade) leva de volta a
          ele, pra conferir a foto ou trocar a data depois de renovar. */}
      {pendencia.id.startsWith('doc:') && pendencia.origem_no_id ? (
        <Pressable
          style={styles.cartaoGuia}
          onPress={() => navigation.navigate('Documento', { id: pendencia.origem_no_id! })}
        >
          <Text style={styles.cartaoGuiaRotulo}>De qual documento veio</Text>
          <Text style={styles.cartaoGuiaTexto}>{semViuva(pendencia.titulo.replace(/^Vence: /, ''))}</Text>
        </Pressable>
      ) : null}

      {guia ? (
        <Pressable
          style={styles.cartaoGuia}
          onPress={() => navigation.navigate('GuiaDetalhe', { guiaId: guia.id })}
        >
          <Text style={styles.cartaoGuiaRotulo}>De qual guia veio</Text>
          <Text style={styles.cartaoGuiaTexto}>{semViuva(guia.titulo)}</Text>
        </Pressable>
      ) : null}

      <View style={{ flex: 1 }} />

      <Pressable style={styles.botaoCheio} onPress={marcarConcluida}>
        <Text style={styles.botaoChetoTexto}>Marcar concluída</Text>
      </Pressable>
      <Pressable style={styles.botaoFundoFraco} onPress={adiarUmaSemana}>
        <Text style={styles.botaoFundoFracoTexto}>Adiar 7 dias</Text>
      </Pressable>
      <Pressable style={styles.botaoPerigo} onPress={apagarConfirmando}>
        <Text style={styles.botaoPerigoTexto}>Apagar</Text>
      </Pressable>
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel, paddingHorizontal: 24, paddingTop: 24, gap: 8 },
  titulo: { ...tituloDeTela, fontSize: 24, lineHeight: 28 },
  data: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.tinta, marginTop: 4, fontVariant: ['tabular-nums'] },
  descricao: { fontSize: 14, color: cor.fraco, marginTop: 4, lineHeight: 20 },
  cartaoGuia: { marginTop: 16, backgroundColor: cor.card, borderRadius: raio.card, borderWidth: 1, borderColor: cor.linha, padding: 14 },
  cartaoGuiaRotulo: { fontSize: 11, fontFamily: fonte.negrito, letterSpacing: 1.2, textTransform: 'uppercase', color: cor.fraco, marginBottom: 6 },
  cartaoGuiaTexto: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.no },
  botaoCheio: botaoPadrao,
  botaoChetoTexto: botaoPadraoTexto,
  botaoFundoFraco: { minHeight: 48, borderRadius: raio.botao, borderWidth: 1, borderColor: cor.linha, backgroundColor: cor.papel, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  botaoFundoFracoTexto: { color: cor.tinta, fontFamily: fonte.semiNegrito, fontSize: 15 },
  botaoPerigo: { paddingVertical: 14, alignItems: 'center' },
  botaoPerigoTexto: { color: cor.ambarTexto, fontFamily: fonte.semiNegrito, fontSize: 14 },
});
