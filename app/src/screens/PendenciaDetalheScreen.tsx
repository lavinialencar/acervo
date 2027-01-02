import React, { useCallback, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, LayoutChangeEvent, useWindowDimensions } from 'react-native';
import { alerta } from '../logic/alerta';
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { buscarPendencia, concluirPendencia, adiarPendencia, apagarPendencia, PendenciaRow } from '../db';
import { atualizarAvisos } from '../avisos';
import { getGuia } from '../data/guias';
import { Avatar } from '../components/Avatar';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { ROTULO_PRAZO } from '../components/BadgeTipoPrazo';
import { Adesivo, Etiqueta } from '../components/Bloco';
import { ArteDoAssunto } from '../components/ArteDoAssunto';
import { Cena, Desenho } from '../components/Desenhos';
import { MandarPrazo } from '../components/MandarPrazo';
import { ehValidadeDeDocumento } from '../logic/acervo';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import { podeMandar } from '../logic/cartaoDoPrazo';
import { FAZ_IMAGEM } from '../logic/imagemDoPrazo';
import { corDoGuia } from '../logic/cores';
import { nomeCurto } from '../logic/pessoas';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { TelaErro } from '../components/TelaErro';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { buscarPessoa, PessoaGuardada } from '../db/pessoas';
import { comNomeDaDose } from '../db/saude';
import { botaoPrincipal, botaoPrincipalApertado, botaoPrincipalTexto, cor, fonte, raio } from '../theme/tokens';
import { hifenQueNaoQuebra, semViuva, tituloQueCabe } from '../logic/texto';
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
  const [erro, setErro] = useState(false);
  const [mandando, setMandando] = useState(false);
  // Com largura (computador, tablet, celular deitado) as três ações ficam numa linha só
  // (pedido dela em 18/12/2026: "poderia ser linha única"). No celular, o botão principal
  // na largura toda e as duas menores embaixo, em texto (parte 144).
  const [largura, setLargura] = useState(0);
  const larguraDaTela = useLarguraDaTela();
  const { height: alturaDaJanela } = useWindowDimensions();
  const emLinha = (largura || larguraDaTela) >= LARGURA_ACOES_EM_LINHA;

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
  const abrirDose = (id?: string) =>
    navigation.navigate('Acervo', {
      screen: 'RegistroDeSaude',
      params: { id, pessoaId: pendencia.pessoa_id!, tipo: 'vacina' },
      initial: false,
    });

  // Documento renovado não só conclui: pergunta a validade nova e troca o aviso (parte 170). No lugar desta tela, que o aviso
  // dela deixa de existir.
  const renovar = () => navigation.dispatch(StackActions.replace('RenovarDocumento', { id: pendencia!.origem_no_id! }));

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

  // De onde ele veio, num cartão só: o guia com a lei, o documento ou a dose.
  const origem = guia
    ? { desenho: 'livro' as const, titulo: guia.titulo, frase: pendencia.descricao, falado: 'De qual guia veio', abrir: () => navigation.navigate('GuiaDetalhe', { guiaId: guia.id, donoId: pendencia.pessoa_id ?? null }) }
    : deDocumento && pendencia.origem_no_id
      ? { desenho: 'documento' as const, titulo: pendencia.titulo.replace(/^Vence: /, ''), frase: pendencia.descricao || 'Conferir a foto ou trocar a validade', falado: 'De qual documento veio', abrir: () => navigation.navigate('Documento', { id: pendencia.origem_no_id! }) }
      : dose
        ? { desenho: 'estetoscopio' as const, titulo: pendencia.titulo.replace(/^Próxima dose: /, ''), frase: pendencia.descricao || 'A dose anotada na carteira', falado: 'De qual dose veio', abrir: () => abrirDose(dose) }
        : null;
  // Prazo de luto vai sem gente, sem bicho e sem adesivo.
  const deLuto = guia ? corDoGuia(guia.id) === 'blocoCinza' : false;
  const doBloco = (largura || larguraDaTela) - 2 * MARGEM_DO_BLOCO;
  const respiro = emLinha ? 30 : 22;
  const tempo = tempoDoPrazo(pendencia.data_vencimento);
  // O número e a unidade no mesmo corpo, do tamanho que couber numa linha.
  const letra = Math.floor(Math.min(emLinha ? 104 : 76, (doBloco - 2 * respiro) / (tempo.length * 0.53)));
  const nome = tituloQueCabe(hifenQueNaoQuebra(pendencia.titulo), doBloco - 2 * respiro, emLinha ? 32 : pendencia.titulo.length > 60 ? 22 : 27);
  // A cena cresce com a altura da tela, sem empurrar os botões pra fora dela.
  const alturaDaArte = Math.round(Math.min(emLinha ? 250 : 208, Math.max(120, alturaDaJanela * 0.25)));
  const selo = dose || deDocumento ? null : ROTULO_PRAZO[pendencia.tipo_prazo];

  return (
    <View style={styles.container} onLayout={medir}>
      <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
        {/* O bloco grande da Central, aberto (parte 144): o tempo em letra gigante. */}
        <View style={[styles.bloco, { padding: respiro }, deLuto && styles.blocoDeLuto]}>
          {dono ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`De quem é: ${dono.nome}`}
              style={({ pressed }) => [styles.dono, pressed && styles.apertado]}
              // O perfil mora na aba Acervo; a volta leva pro começo dela.
              onPress={() => navigation.navigate('Acervo', { screen: 'Pessoa', params: { id: dono.id }, initial: false })}
            >
              <View style={styles.donoPilula}>
                <Avatar pessoa={dono} tamanho={28} />
                <Text style={styles.donoNome} numberOfLines={1}>
                  {nomeCurto(dono.nome)}
                </Text>
              </View>
            </Pressable>
          ) : null}
          <Text style={[styles.titulo, { fontSize: nome.letra, lineHeight: Math.round(nome.letra * 1.14) }]} accessibilityRole="header">
            {nome.texto}
          </Text>
          <Text style={[styles.tempo, { fontSize: letra, lineHeight: Math.round(letra * 1.06), letterSpacing: -letra * 0.035 }]}>{tempo}</Text>
          <Text style={styles.data}>
            {dose ? semViuva(textoDaProxima(pendencia.data_vencimento)) : dataDoPrazo(pendencia.data_vencimento, deDocumento ? 'documento' : 'prazo')}
          </Text>
          <View style={styles.blocoPe}>
            <View style={[styles.quando, { paddingBottom: respiro }]}>
              {selo ? deLuto ? <Etiqueta texto={selo} style={styles.selo} /> : <Adesivo texto={selo} style={styles.selo} /> : null}
            </View>
            {deLuto ? null : (
              <View style={{ marginRight: 12 - respiro, maxWidth: '58%' }} aria-hidden pointerEvents="none">
                {guia ? (
                  <ArteDoAssunto guiaId={guia.id} altura={alturaDaArte} largura={doBloco * 0.56} noAzul />
                ) : dose ? (
                  <View style={styles.objeto}>
                    <Desenho nome="estetoscopio" tamanho={Math.round(alturaDaArte * 0.7)} corTraco={cor.papel} corNo={cor.amarelo} />
                  </View>
                ) : (
                  <Cena nome="guardar" largura={doBloco * 0.56} altura={alturaDaArte} corNo={cor.amarelo} />
                )}
              </View>
            )}
          </View>
        </View>

        {/* A fonte manda (DESIGN.md V2, seção 10): sempre à vista. */}
        {origem ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${origem.falado}: ${origem.titulo}`}
            style={({ pressed }) => [styles.origem, pressed && styles.origemApertada]}
            onPress={origem.abrir}
          >
            <Desenho nome={origem.desenho} tamanho={40} corpo />
            <View style={styles.origemTextos}>
              <Text style={styles.origemTitulo}>{semViuva(origem.titulo)}</Text>
              {origem.frase ? <Text style={styles.origemFrase}>{semViuva(origem.frase)}</Text> : null}
            </View>
          </Pressable>
        ) : pendencia.descricao ? (
          <Text style={styles.descricao}>{semViuva(pendencia.descricao)}</Text>
        ) : null}

        <View style={emLinha ? styles.acoesEmLinha : styles.acoes}>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [botaoPrincipal, emLinha && styles.concluirNaLinha, pressed && botaoPrincipalApertado]}
            onPress={deDocumento && pendencia.origem_no_id ? renovar : marcarConcluida}
          >
            <Text style={botaoPrincipalTexto}>{deDocumento ? 'Já renovei' : 'Marcar concluída'}</Text>
          </Pressable>
          <View style={styles.menores}>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.menor, pressed && styles.apertado]}
              onPress={dose ? () => abrirDose() : adiarUmaSemana}
            >
              <Text style={styles.menorTexto}>{dose ? 'Anotar a dose nova' : 'Adiar 7 dias'}</Text>
            </Pressable>
            {FAZ_IMAGEM && podeMandar(pendencia) ? (
              <Pressable accessibilityRole="button" accessibilityLabel="Mandar este prazo" style={({ pressed }) => [styles.menor, pressed && styles.apertado]} onPress={() => setMandando(true)}>
                <Text style={styles.menorTexto}>Mandar</Text>
              </Pressable>
            ) : null}
            <Pressable accessibilityRole="button" style={({ pressed }) => [styles.menor, pressed && styles.apertado]} onPress={apagarConfirmando}>
              <Text style={[styles.menorTexto, styles.perigo]}>Apagar</Text>
            </Pressable>
          </View>
        </View>
        <EspacoDaBarra />
      </ScrollView>
      <MandarPrazo visivel={mandando} pendencia={pendencia} dono={dono ? nomeCurto(dono.nome) : null} aoFechar={() => setMandando(false)} />
    </View>
  );
}

// Largura da tela (com o respiro de 24 dos lados) a partir da qual as três ações cabem
// numa linha só: o botão principal e, ao lado, as duas menores em texto.
export const LARGURA_ACOES_EM_LINHA = 540;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { flexGrow: 1, paddingHorizontal: MARGEM_DO_BLOCO, paddingTop: 8, paddingBottom: 24 },
  bloco: { borderRadius: raio.blocoCor, backgroundColor: cor.no, overflow: 'hidden' },
  blocoDeLuto: { backgroundColor: cor.blocoNoite },
  dono: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center', marginTop: -6, marginBottom: 6, maxWidth: '100%' },
  donoPilula: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: raio.selo, backgroundColor: cor.papel, paddingVertical: 4, paddingLeft: 4, paddingRight: 13 },
  donoNome: { flexShrink: 1, fontSize: 14.5, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.tinta },
  titulo: { fontFamily: fonte.titulo, letterSpacing: -0.5, color: cor.papel },
  tempo: { fontFamily: fonte.titulo, color: cor.papel, marginTop: 14 },
  // O pé do bloco: a data e o selo à esquerda, quem mora no assunto à direita, sentado na borda.
  blocoPe: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8, marginBottom: -24, flexGrow: 1 },
  quando: { flex: 1, alignSelf: 'stretch' },
  data: { marginTop: 6, fontSize: 17, lineHeight: 23, fontFamily: fonte.regular, color: cor.papel, fontVariant: ['tabular-nums'] },
  selo: { marginTop: 14 },
  objeto: { paddingBottom: 26 },
  origem: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 10, backgroundColor: cor.fosco, borderRadius: 24, paddingVertical: 15, paddingHorizontal: 20 },
  origemApertada: { backgroundColor: cor.noClaro2 },
  origemTextos: { flex: 1, gap: 2 },
  origemTitulo: { fontSize: 16, lineHeight: 21, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  origemFrase: { fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta2 },
  descricao: { fontSize: 15, lineHeight: 22, fontFamily: fonte.regular, color: cor.tinta2, marginTop: 14, paddingHorizontal: 24 - MARGEM_DO_BLOCO },
  acoes: { marginTop: 14 },
  acoesEmLinha: { marginTop: 18, flexDirection: 'row', alignItems: 'center', gap: 28 },
  concluirNaLinha: { minWidth: 280 },
  menores: { flexDirection: 'row', justifyContent: 'center', gap: 36, marginTop: 4 },
  menor: { minHeight: 48, justifyContent: 'center' },
  menorTexto: { fontSize: 15.5, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  perigo: { color: cor.ambarTexto },
  apertado: { opacity: 0.7 },
});
