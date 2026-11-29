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
import { cor, fonte, raio } from '../theme/tokens';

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
      setPendencia(await buscarPendencia(route.params.id));
    } catch {
      setErro(true);
    }
  }, [route.params.id]);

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
      <Text style={styles.titulo}>{pendencia.titulo}</Text>
      <BadgeTipoPrazo tipo={pendencia.tipo_prazo} />
      <Text style={styles.data}>vence em {formatarData(pendencia.data_vencimento)}</Text>

      {guia ? (
        <Pressable
          style={styles.cartaoGuia}
          onPress={() => navigation.navigate('GuiaDetalhe', { guiaId: guia.id })}
        >
          <Text style={styles.cartaoGuiaRotulo}>De qual guia veio</Text>
          <Text style={styles.cartaoGuiaTexto}>{guia.titulo} ›</Text>
        </Pressable>
      ) : pendencia.descricao ? (
        <Text style={styles.descricao}>{pendencia.descricao}</Text>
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

function formatarData(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR');
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel, padding: 20, paddingTop: 24, gap: 8 },
  titulo: { fontSize: 22, fontFamily: fonte.extraNegrito, color: cor.tinta, letterSpacing: -0.2 },
  data: { fontSize: 13, color: cor.textoFraco, marginTop: 2 },
  descricao: { fontSize: 13, color: cor.textoFraco, marginTop: 12, lineHeight: 19 },
  cartaoGuia: {
    marginTop: 16,
    backgroundColor: cor.papelFosco,
    borderRadius: raio.card,
    borderWidth: 1,
    borderColor: cor.linha,
    padding: 14,
  },
  cartaoGuiaRotulo: { fontSize: 11, color: cor.textoFraco, marginBottom: 4 },
  cartaoGuiaTexto: { fontSize: 14, fontFamily: fonte.semiNegrito, color: cor.tinta },
  botaoCheio: { backgroundColor: cor.tinta, borderRadius: raio.pequeno, paddingVertical: 14, alignItems: 'center' },
  botaoChetoTexto: { color: cor.papel, fontFamily: fonte.semiNegrito, fontSize: 15 },
  botaoFundoFraco: {
    backgroundColor: cor.papelFoscoForte,
    borderRadius: raio.pequeno,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  botaoFundoFracoTexto: { color: cor.tinta, fontFamily: fonte.semiNegrito, fontSize: 14 },
  botaoPerigo: { paddingVertical: 14, alignItems: 'center' },
  botaoPerigoTexto: { color: '#B9801E', fontFamily: fonte.semiNegrito, fontSize: 13 },
});
