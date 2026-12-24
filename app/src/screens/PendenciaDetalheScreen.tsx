import React, { useCallback, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, LayoutChangeEvent } from 'react-native';
import { alerta } from '../logic/alerta';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { buscarPendencia, concluirPendencia, adiarPendencia, apagarPendencia, PendenciaRow } from '../db';
import { atualizarAvisos } from '../avisos';
import { getGuia } from '../data/guias';
import { buscarDocumento } from '../db/documentos';
import { Avatar } from '../components/Avatar';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { ROTULO_PRAZO } from '../components/BadgeTipoPrazo';
import { Etiqueta } from '../components/Bloco';
import { ehValidadeDeDocumento } from '../logic/acervo';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import { corDoPrazo, textoSobre, type CorDeBloco } from '../logic/cores';
import { TelaErro } from '../components/TelaErro';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { buscarPessoa, PessoaGuardada } from '../db/pessoas';
import { comNomeDaDose } from '../db/saude';
import { botaoNeutro, botaoNeutroTexto, botaoPadrao, botaoPadraoTexto, cor, fonte, raio } from '../theme/tokens';
import { semViuva } from '../logic/texto';
import { dataDoPrazo, tempoDoPrazo } from '../logic/central';
import { doseDaProxima, textoDaProxima } from '../logic/saude';

type Props = NativeStackScreenProps<RootStackParamList, 'PendenciaDetalhe'>;

// Mapa de navegação, 24/11/2026: "hoje só tocar e sumir; sem editar, desfazer
// ou ver de qual guia veio". Esta tela resolve isso, chamada da Central em
// vez de concluir na hora.
export function PendenciaDetalheScreen({ route }: Props) {
  const navigation = useNavigation<NavegacaoAba>();
  const [pendencia, setPendencia] = useState<PendenciaRow | null>(null);
  const [dono, setDono] = useState<PessoaGuardada | null>(null);
  const [fundo, setFundo] = useState<CorDeBloco>('blocoLilasClaro');
  const [erro, setErro] = useState(false);
  // Com largura (computador, tablet, celular deitado), as três ações ficam
  // numa linha só, logo depois do conteúdo, em três colunas iguais. No
  // celular em pé "Marcar concluída" não cabe num terço da tela, e elas
  // continuam uma embaixo da outra, no pé, perto do polegar (pedido dela em
  // 18/12/2026: "poderia ser linha única com 3 colunas").
  const [largura, setLargura] = useState(0);
  const emLinha = largura >= LARGURA_ACOES_EM_LINHA;

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const encontrada = await buscarPendencia(route.params.id);
      // Sumiu enquanto esta tela estava embaixo (ex.: o documento dela foi
      // apagado): volta em vez de ficar uma tela em branco.
      // Prazo de quem morreu saiu da Central: a tela dele também sai.
      const deQuem = encontrada?.pessoa_id ? await buscarPessoa(encontrada.pessoa_id) : null;
      if ((!encontrada || deQuem?.falecimento) && navigation.canGoBack()) {
        navigation.goBack();
        return;
      }
      // A cor do prazo é a mesma da Central e do guia. Só o próximo, lá, é azul.
      const documento = encontrada && ehValidadeDeDocumento(encontrada) ? await buscarDocumento(encontrada.origem_no_id!) : null;
      if (encontrada) setFundo(corDoPrazo(encontrada, () => documento?.tipoDocumento));
      setDono(deQuem);
      setPendencia(encontrada && (await comNomeDaDose([encontrada]))[0]);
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
  // O onLayout vai também na tela vazia do carregamento: no navegador
  // (react-native-web) a medida só é observada se o onLayout já existe
  // quando a View nasce, e esta View é a mesma depois de carregar.
  const medir = (e: LayoutChangeEvent) => setLargura(e.nativeEvent.layout.width);
  if (!pendencia) return <View style={styles.container} onLayout={medir} />;

  const guia = pendencia.origem_guia_id ? getGuia(pendencia.origem_guia_id) : null;
  // A próxima dose anotada (DECISOES parte 135): sem selo de prazo, sem "Adiar" (a data é a do papel) e sem "vence".
  const dose = doseDaProxima(pendencia.id);
  const deDocumento = ehValidadeDeDocumento(pendencia);
  const sobre = { color: textoSobre(fundo) };
  const abrirDose = (id?: string) =>
    navigation.navigate('Acervo', {
      screen: 'RegistroDeSaude',
      params: { id, pessoaId: pendencia.pessoa_id!, tipo: 'vacina' },
      initial: false,
    });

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
    alerta('Apagar esta pendência?', dose ? 'Só o aviso sai. A dose continua anotada.' : 'Não dá pra desfazer.', [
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
    <View style={styles.container} onLayout={medir}>
      <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
        {/* O bloco da Central, aberto (parte 139): a mesma cor e o tempo em letra grande. */}
        <View style={[styles.bloco, { backgroundColor: cor[fundo] }]}>
          <Text style={[styles.titulo, sobre]} accessibilityRole="header">
            {semViuva(pendencia.titulo)}
          </Text>
          <Text style={[styles.tempo, sobre]}>{tempoDoPrazo(pendencia.data_vencimento)}</Text>
          <Text style={[styles.data, sobre]}>
            {dose
              ? semViuva(textoDaProxima(pendencia.data_vencimento))
              : dataDoPrazo(pendencia.data_vencimento, deDocumento ? 'documento' : 'prazo')}
          </Text>
          {dono || !(dose || deDocumento) ? (
            <View style={styles.blocoPe}>
              {dono ? (
                <View style={styles.dono}>
                  <Avatar pessoa={dono} tamanho={26} fundo={cor.papel} />
                  <Text style={[styles.donoNome, sobre]}>{semViuva(dono.nome)}</Text>
                </View>
              ) : null}
              {dose || deDocumento ? null : <Etiqueta fundo={fundo} texto={ROTULO_PRAZO[pendencia.tipo_prazo]} />}
            </View>
          ) : null}
        </View>

        {/* A fonte manda (DESIGN.md V2, seção 10): sempre à vista. */}
        {pendencia.descricao ? <Text style={styles.descricao}>{semViuva(pendencia.descricao)}</Text> : null}

        {/* O perfil mora na aba Acervo; a volta leva pro começo dela. */}
        {dono ? (
          <Pressable
            accessibilityRole="button"
            style={styles.cartaoGuia}
            onPress={() => navigation.navigate('Acervo', { screen: 'Pessoa', params: { id: dono.id }, initial: false })}
          >
            <Text style={styles.cartaoGuiaRotulo}>De quem é</Text>
            <Text style={styles.cartaoGuiaTexto}>{semViuva(dono.nome)}</Text>
          </Pressable>
        ) : null}

        {/* Validade anotada num documento (doc:<id>:validade) leva de volta a
            ele, pra conferir a foto ou trocar a data depois de renovar. */}
        {pendencia.id.startsWith('doc:') && pendencia.origem_no_id ? (
          <Pressable
            accessibilityRole="button"
            style={styles.cartaoGuia}
            onPress={() => navigation.navigate('Documento', { id: pendencia.origem_no_id! })}
          >
            <Text style={styles.cartaoGuiaRotulo}>De qual documento veio</Text>
            <Text style={styles.cartaoGuiaTexto}>{semViuva(pendencia.titulo.replace(/^Vence: /, ''))}</Text>
          </Pressable>
        ) : null}

        {dose ? (
          <Pressable accessibilityRole="button" style={styles.cartaoGuia} onPress={() => abrirDose(dose)}>
            <Text style={styles.cartaoGuiaRotulo}>De qual dose veio</Text>
            <Text style={styles.cartaoGuiaTexto}>{semViuva(pendencia.titulo.replace(/^Próxima dose: /, ''))}</Text>
          </Pressable>
        ) : null}

        {guia ? (
          <Pressable
            accessibilityRole="button"
            style={styles.cartaoGuia}
            onPress={() => navigation.navigate('GuiaDetalhe', { guiaId: guia.id, donoId: pendencia.pessoa_id ?? null })}
          >
            <Text style={styles.cartaoGuiaRotulo}>De qual guia veio</Text>
            <Text style={styles.cartaoGuiaTexto}>{semViuva(guia.titulo)}</Text>
          </Pressable>
        ) : null}

        {emLinha ? null : <View style={styles.cresce} />}

        <View style={emLinha ? styles.acoesEmLinha : undefined}>
          {/* Papel de botão: o leitor de tela diz "botão" e o Tab ganha o anel
              da marca (auditoria de 21/12/2026, item 4). */}
          <Pressable accessibilityRole="button" style={[styles.botaoCheio, emLinha && styles.naLinha]} onPress={marcarConcluida}>
            <Text style={styles.botaoChetoTexto}>Marcar concluída</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            style={[styles.botaoFundoFraco, emLinha && styles.naLinha]}
            onPress={dose ? () => abrirDose() : adiarUmaSemana}
          >
            <Text style={styles.botaoFundoFracoTexto}>{dose ? 'Anotar a dose nova' : 'Adiar 7 dias'}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={emLinha ? [styles.botaoPerigoNaLinha, styles.naLinha] : styles.botaoPerigo} onPress={apagarConfirmando}>
            <Text style={styles.botaoPerigoTexto}>Apagar</Text>
          </Pressable>
        </View>
        <EspacoDaBarra />
      </ScrollView>
    </View>
  );
}


// Largura da tela (com o respiro de 24 dos lados) a partir da qual as três
// ações cabem lado a lado sem quebrar "Marcar concluída" em duas linhas.
export const LARGURA_ACOES_EM_LINHA = 540;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 8, paddingBottom: 24, gap: 8 },
  bloco: { marginHorizontal: MARGEM_DO_BLOCO - 24, borderRadius: raio.blocoCor, padding: 18 },
  titulo: { fontSize: 20, lineHeight: 25, fontFamily: fonte.titulo, letterSpacing: -0.2 },
  tempo: { fontSize: 46, lineHeight: 52, fontFamily: fonte.titulo, letterSpacing: -1, marginTop: 14 },
  data: { fontSize: 15, lineHeight: 21, fontFamily: fonte.regular, fontVariant: ['tabular-nums'] },
  blocoPe: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginTop: 14 },
  dono: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 },
  donoNome: { flexShrink: 1, fontSize: 14, lineHeight: 19, fontFamily: fonte.semiNegrito },
  cresce: { flexGrow: 1, minHeight: 16 },
  descricao: { fontSize: 15, fontFamily: fonte.regular, color: cor.tinta2, marginTop: 10, lineHeight: 22 },
  cartaoGuia: { marginTop: 8, marginHorizontal: MARGEM_DO_BLOCO - 24, backgroundColor: cor.blocoLilasClaro, borderRadius: 20, paddingVertical: 14, paddingHorizontal: 18 },
  cartaoGuiaRotulo: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.fraco, marginBottom: 4 },
  cartaoGuiaTexto: { fontSize: 15, lineHeight: 21, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  botaoCheio: botaoPadrao,
  botaoChetoTexto: botaoPadraoTexto,
  botaoFundoFraco: { ...botaoNeutro, marginTop: 8 },
  botaoFundoFracoTexto: botaoNeutroTexto,
  botaoPerigo: { paddingVertical: 14, alignItems: 'center' },
  // Na linha, o Apagar vira botão neutro como o Adiar, com o texto âmbar.
  botaoPerigoNaLinha: botaoNeutro,
  acoesEmLinha: { flexDirection: 'row', gap: 8, marginTop: 24, paddingBottom: 24 },
  naLinha: { flex: 1, marginTop: 0, paddingHorizontal: 10 },
  botaoPerigoTexto: { color: cor.ambarTexto, fontFamily: fonte.semiNegrito, fontSize: 14 },
});
