import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { alerta } from '../logic/alerta';
import { useFocusEffect } from '@react-navigation/native';
import {
  estaPareado,
  parearComoPrimeiroAparelho,
  parearComCodigo,
  sincronizar,
  desparear,
} from '../sync/clienteSync';
import { atualizarAvisos } from '../avisos';
import { cor, fonte, raio } from '../theme/tokens';

type Modo = 'carregando' | 'nao_pareado' | 'escolher_entrar' | 'pareado';

export function SincronizacaoScreen() {
  const [modo, setModo] = useState<Modo>('carregando');
  const [codigoGerado, setCodigoGerado] = useState<string | null>(null);
  const [codigoDigitado, setCodigoDigitado] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [ultimoResultado, setUltimoResultado] = useState<string | null>(null);

  const checar = useCallback(async () => {
    setModo((await estaPareado()) ? 'pareado' : 'nao_pareado');
  }, []);

  useFocusEffect(
    useCallback(() => {
      checar();
    }, [checar])
  );

  async function serPrimeiroAparelho() {
    setOcupado(true);
    try {
      const { codigoParaCompartilhar } = await parearComoPrimeiroAparelho();
      setCodigoGerado(codigoParaCompartilhar);
      setModo('pareado');
    } catch (e) {
      alerta('Não deu', (e as Error).message);
    } finally {
      setOcupado(false);
    }
  }

  async function entrarComCodigo() {
    setOcupado(true);
    try {
      await parearComCodigo(codigoDigitado);
      setCodigoDigitado('');
      setModo('pareado');
    } catch (e) {
      alerta('Código não funcionou', (e as Error).message);
    } finally {
      setOcupado(false);
    }
  }

  async function sincronizarAgora() {
    setOcupado(true);
    try {
      const resultado = await sincronizar();
      await atualizarAvisos();
      setUltimoResultado(
        `Enviado ${resultado.enviadas}, recebido ${resultado.recebidas}, agora mesmo.`
      );
    } catch (e) {
      alerta('Não sincronizou', (e as Error).message);
    } finally {
      setOcupado(false);
    }
  }

  async function desparearConfirmando() {
    alerta('Desparear este aparelho?', 'Ele para de sincronizar até você parear de novo.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Desparear',
        style: 'destructive',
        onPress: async () => {
          await desparear();
          setCodigoGerado(null);
          setUltimoResultado(null);
          setModo('nao_pareado');
        },
      },
    ]);
  }

  if (modo === 'carregando') {
    return (
      <View style={styles.container}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Sincronização entre aparelhos</Text>
      <Text style={styles.explicacao}>
        O Acervo funciona sozinho, sem conta e sem internet. Sincronizar é opcional e pago (ver a
        ficha de loja): deixa a mesma pendência aparecendo em mais de um aparelho da família.
      </Text>

      {modo === 'nao_pareado' ? (
        <View style={styles.bloco}>
          <Pressable style={styles.botaoPrimario} onPress={serPrimeiroAparelho} disabled={ocupado}>
            <Text style={styles.botaoPrimarioTexto}>Sou o primeiro aparelho</Text>
          </Pressable>
          <Pressable style={styles.botaoSecundario} onPress={() => setModo('escolher_entrar')} disabled={ocupado}>
            <Text style={styles.botaoSecundarioTexto}>Já tenho um código</Text>
          </Pressable>
        </View>
      ) : null}

      {modo === 'escolher_entrar' ? (
        <View style={styles.bloco}>
          <Text style={styles.rotulo}>Código do outro aparelho</Text>
          <TextInput
            style={styles.input}
            value={codigoDigitado}
            onChangeText={setCodigoDigitado}
            placeholder="ACV-XXXXXXXX-..."
            autoCapitalize="characters"
            autoCorrect={false}
          />
          <Pressable style={styles.botaoPrimario} onPress={entrarComCodigo} disabled={ocupado}>
            <Text style={styles.botaoPrimarioTexto}>Entrar</Text>
          </Pressable>
        </View>
      ) : null}

      {modo === 'pareado' ? (
        <View style={styles.bloco}>
          {codigoGerado ? (
            <View style={styles.cartaoCodigo}>
              <Text style={styles.cartaoCodigoRotulo}>Mostre esse código pro outro aparelho</Text>
              <Text style={styles.cartaoCodigoTexto} selectable>
                {codigoGerado}
              </Text>
              <Text style={styles.cartaoCodigoAviso}>
                Guarde esse código: sem ele, ninguém recupera o acesso à sincronização.
              </Text>
            </View>
          ) : null}

          <Pressable style={styles.botaoPrimario} onPress={sincronizarAgora} disabled={ocupado}>
            <Text style={styles.botaoPrimarioTexto}>{ocupado ? 'Sincronizando…' : 'Sincronizar agora'}</Text>
          </Pressable>
          {ultimoResultado ? <Text style={styles.resultado}>{ultimoResultado}</Text> : null}

          <Pressable style={styles.botaoPerigo} onPress={desparearConfirmando} disabled={ocupado}>
            <Text style={styles.botaoPerigoTexto}>Desparear este aparelho</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel, padding: 20, paddingTop: 32 },
  titulo: { fontSize: 22, fontFamily: fonte.extraNegrito, color: cor.tinta, letterSpacing: -0.2 },
  explicacao: { fontSize: 13, color: cor.textoFraco, marginTop: 8, marginBottom: 24, lineHeight: 19 },
  bloco: { gap: 12 },
  rotulo: { fontSize: 12, color: cor.textoFraco },
  input: {
    borderWidth: 1,
    borderColor: cor.linha,
    borderRadius: raio.pequeno,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: cor.tinta,
    backgroundColor: cor.papelFosco,
  },
  botaoPrimario: {
    backgroundColor: cor.tinta,
    borderRadius: raio.pequeno,
    paddingVertical: 14,
    alignItems: 'center',
  },
  botaoPrimarioTexto: { color: cor.papel, fontFamily: fonte.semiNegrito, fontSize: 14 },
  botaoSecundario: {
    backgroundColor: cor.papelFoscoForte,
    borderRadius: raio.pequeno,
    paddingVertical: 14,
    alignItems: 'center',
  },
  botaoSecundarioTexto: { color: cor.tinta, fontFamily: fonte.semiNegrito, fontSize: 14 },
  botaoPerigo: { paddingVertical: 14, alignItems: 'center' },
  botaoPerigoTexto: { color: '#B9801E', fontFamily: fonte.semiNegrito, fontSize: 13 },
  cartaoCodigo: {
    backgroundColor: cor.tinta,
    borderRadius: raio.card,
    padding: 16,
  },
  cartaoCodigoRotulo: { color: '#9DA0A8', fontSize: 11, marginBottom: 8 },
  cartaoCodigoTexto: { color: cor.papel, fontSize: 16, fontFamily: fonte.negrito, letterSpacing: 0.5 },
  cartaoCodigoAviso: { color: '#9DA0A8', fontSize: 11, marginTop: 10 },
  resultado: { fontSize: 12.5, color: cor.textoFraco, textAlign: 'center' },
});
