import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ActivityIndicator, Linking } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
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
import { lerConfig, salvarConfig } from '../db';
import { Desenho } from '../components/Desenhos';
import { semViuva } from '../logic/texto';
import { botaoNeutro, botaoNeutroTexto, botaoPadrao, botaoPadraoTexto, cor, fonte, raio } from '../theme/tokens';

// Desde 14/12/2026, no padrão do reel de tela de entrada (helvio.dev, 13/12):
// desenho de verdade em cima, nada de texto de bastidor, as ações embaixo ao
// alcance do polegar, a etiqueta "você entrou assim da última vez" e o link
// de privacidade no pé. O Acervo não tem conta: esta é a única tela de entrar.
const CHAVE_ULTIMO_JEITO = 'sync_ultimo_jeito';
type Jeito = 'primeiro' | 'codigo';
const URL_PRIVACIDADE = 'https://acervodocs.com/privacidade';

type Modo = 'carregando' | 'nao_pareado' | 'escolher_entrar' | 'pareado';

export function SincronizacaoScreen() {
  const [modo, setModo] = useState<Modo>('carregando');
  const [codigoGerado, setCodigoGerado] = useState<string | null>(null);
  const [codigoDigitado, setCodigoDigitado] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [ultimoResultado, setUltimoResultado] = useState<string | null>(null);
  const [ultimoJeito, setUltimoJeito] = useState<Jeito | null>(null);

  const checar = useCallback(async () => {
    const jeito = await lerConfig(CHAVE_ULTIMO_JEITO);
    setUltimoJeito(jeito === 'primeiro' || jeito === 'codigo' ? jeito : null);
    setModo((await estaPareado()) ? 'pareado' : 'nao_pareado');
  }, []);

  async function lembrarJeito(jeito: Jeito) {
    setUltimoJeito(jeito);
    await salvarConfig(CHAVE_ULTIMO_JEITO, jeito);
  }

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
      await lembrarJeito('primeiro');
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
      await lembrarJeito('codigo');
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

  const etiqueta = (jeito: Jeito) =>
    ultimoJeito === jeito ? <Text style={styles.etiqueta}>Você entrou assim da última vez</Text> : null;

  return (
    <View style={styles.container}>
      <View style={styles.palco}>
        {modo === 'pareado' && codigoGerado ? (
          <View style={styles.cartaoCodigo}>
            <Text style={styles.cartaoCodigoRotulo}>Mostre esse código pro outro aparelho</Text>
            <Text style={styles.cartaoCodigoTexto} selectable>
              {codigoGerado}
            </Text>
            <Text style={styles.cartaoCodigoAviso}>
              {semViuva('Guarde esse código: sem ele, ninguém recupera o acesso à sincronização.')}
            </Text>
          </View>
        ) : (
          <View style={styles.dupla} accessibilityRole="image" accessibilityLabel="Dois celulares com os mesmos prazos">
            <View style={styles.celularAtras}>
              <Desenho nome="celular" tamanho={190} />
            </View>
            <View style={styles.celularFrente}>
              <Desenho nome="celular" tamanho={190} />
            </View>
          </View>
        )}
      </View>

      <Text style={styles.titulo}>{semViuva('Os mesmos prazos em mais de um aparelho.')}</Text>

      <View style={styles.rodape}>
        {modo === 'nao_pareado' ? (
          <>
            <View style={styles.opcao}>
              {etiqueta('primeiro')}
              <Pressable accessibilityRole="button" style={styles.botaoPrimario} onPress={serPrimeiroAparelho} disabled={ocupado}>
                <Text style={styles.botaoPrimarioTexto}>Sou o primeiro aparelho</Text>
              </Pressable>
            </View>
            <View style={styles.opcao}>
              {etiqueta('codigo')}
              <Pressable accessibilityRole="button" style={styles.botaoSecundario} onPress={() => setModo('escolher_entrar')} disabled={ocupado}>
                <Text style={styles.botaoSecundarioTexto}>Já tenho um código</Text>
              </Pressable>
            </View>
          </>
        ) : null}

        {modo === 'escolher_entrar' ? (
          <>
            <TextInput
              accessibilityLabel="Código do outro aparelho"
              style={styles.input}
              value={codigoDigitado}
              onChangeText={setCodigoDigitado}
              placeholder="Código do outro aparelho"
              placeholderTextColor={cor.fraco}
              autoCapitalize="characters"
              autoCorrect={false}
              autoFocus
            />
            <Pressable accessibilityRole="button" style={styles.botaoPrimario} onPress={entrarComCodigo} disabled={ocupado}>
              <Text style={styles.botaoPrimarioTexto}>Entrar</Text>
            </Pressable>
            <Pressable accessibilityRole="button" style={styles.linkPe} onPress={() => setModo('nao_pareado')}>
              <Text style={styles.linkPeTexto}>Voltar</Text>
            </Pressable>
          </>
        ) : null}

        {modo === 'pareado' ? (
          <>
            {ultimoResultado ? <Text style={styles.resultado}>{ultimoResultado}</Text> : null}
            <Pressable accessibilityRole="button" style={styles.botaoPrimario} onPress={sincronizarAgora} disabled={ocupado}>
              <Text style={styles.botaoPrimarioTexto}>{ocupado ? 'Sincronizando…' : 'Sincronizar agora'}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" style={styles.botaoPerigo} onPress={desparearConfirmando} disabled={ocupado}>
              <Text style={styles.botaoPerigoTexto}>Desparear este aparelho</Text>
            </Pressable>
          </>
        ) : null}

        <Text style={styles.pe}>
          {'Opcional e pago, sem conta. '}
          <Text accessibilityRole="link" style={styles.privacidade} onPress={() => Linking.openURL(URL_PRIVACIDADE)}>
            Privacidade
          </Text>
        </Text>
      </View>
      <EspacoDaBarra />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 24 },
  palco: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  dupla: { width: 260, height: 210 },
  celularAtras: { position: 'absolute', left: 0, top: 0, opacity: 0.35, transform: [{ rotate: '-8deg' }] },
  celularFrente: { position: 'absolute', right: 0, top: 18, transform: [{ rotate: '6deg' }] },
  titulo: { fontSize: 28, lineHeight: 32, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.5, marginBottom: 20 },
  pe: { fontSize: 12, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco, textAlign: 'center', marginTop: 4 },
  rodape: { gap: 12 },
  opcao: { gap: 6 },
  etiqueta: { alignSelf: 'center', fontSize: 12, fontFamily: fonte.semiNegrito, color: cor.no },
  linkPe: { alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  linkPeTexto: { color: cor.fraco, fontFamily: fonte.semiNegrito, fontSize: 14 },
  privacidade: { textDecorationLine: 'underline' },
  // Contorno em fracoMais (4,1:1): borda de campo pede 3:1, e linha dava
  // 1,27:1 (auditoria de 21/12/2026, item 11).
  input: { borderWidth: 1, borderColor: cor.fracoMais, borderRadius: raio.botao, paddingHorizontal: 12, paddingVertical: 12, fontSize: 15, color: cor.tinta, backgroundColor: cor.papel },
  botaoPrimario: botaoPadrao,
  botaoPrimarioTexto: botaoPadraoTexto,
  botaoSecundario: botaoNeutro,
  botaoSecundarioTexto: botaoNeutroTexto,
  botaoPerigo: { paddingVertical: 14, alignItems: 'center' },
  botaoPerigoTexto: { color: cor.ambarTexto, fontFamily: fonte.semiNegrito, fontSize: 14 },
  cartaoCodigo: { backgroundColor: cor.fosco, borderRadius: raio.card, padding: 16 },
  cartaoCodigoRotulo: { color: cor.fraco, fontSize: 13, fontFamily: fonte.semiNegrito, marginBottom: 8 },
  cartaoCodigoTexto: { color: cor.tinta, fontSize: 18, fontFamily: fonte.negrito, letterSpacing: 0.5, fontVariant: ['tabular-nums'] },
  cartaoCodigoAviso: { color: cor.fraco, fontSize: 12, marginTop: 10, lineHeight: 17 },
  resultado: { fontSize: 13, color: cor.fraco, textAlign: 'center' },
});
