import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, FlatList, Pressable, TextInput, StyleSheet, ScrollView, useWindowDimensions, type TextStyle } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { CabecalhoDeAba } from '../components/CabecalhoDeAba';
import { ArteDoAssunto } from '../components/ArteDoAssunto';
import { Bloco, Etiqueta, tituloDoBloco } from '../components/Bloco';
import { desenhoDoGuia } from '../logic/acervo';
import { desenhoAoLado, MARGEM_DO_BLOCO, medidasDosBlocos, type MedidasDosBlocos } from '../logic/blocos';
import { corDoGuia, ehEscura, textoSobre, type FundoDeBloco } from '../logic/cores';
import type { Guia } from '../types/modelo';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useLarguraDaTela, usePainelDaLista } from '../navigation/PilhaDividida';
import { guias } from '../data/guias';
import { salvarPedidoGuia } from '../db';
import { NavegacaoAba } from '../navigation/types';
import { botaoApertado, botaoPadrao, botaoPadraoTexto, campoDeBusca, cor, fonte, raio } from '../theme/tokens';
import { hifenQueNaoQuebra, semViuva, tituloQueCabe } from '../logic/texto';
import { buscarGuias, guiaMaisPerto, prepararBusca } from '../logic/buscaGuias';
import { Desenho } from '../components/Desenhos';
import { QuadrosDeAssunto } from '../components/QuadrosDeAssunto';
import { guiasDoAssunto, type Assunto } from '../logic/assuntos';

// Decisão de 05/10/2026: motor de guias com os 3 que já têm pesquisa com
// fonte na v0.1: filho, sinistro e multa. "Guia sem fonte é pior que guia nenhum."
// Busca e pedido de guia novo: mapa de navegação de 24/11/2026.
export function GuiasScreen() {
  const navigation = useNavigation<NavegacaoAba<'Guias'>>();
  const [busca, setBusca] = useState('');
  const [pedidoEnviado, setPedidoEnviado] = useState(false);
  const [assunto, setAssunto] = useState<Assunto>('todos');
  const medidas = medidasDosBlocos(useLarguraDaTela());

  const indexados = useMemo(() => prepararBusca(guias), []);
  // Buscando, o assunto sai da conta: a busca é em todos os guias, e o pedido de guia novo só
  // aparece quando ele não existe em assunto nenhum.
  const buscando = busca.trim().length > 0;
  const filtrados = useMemo(
    () => (buscando ? buscarGuias(indexados, busca) : guiasDoAssunto(guias, assunto)),
    [indexados, busca, buscando, assunto]
  );
  const maisPerto = useMemo(
    () => (filtrados.length === 0 ? guiaMaisPerto(indexados, busca) : null),
    [filtrados, indexados, busca]
  );

  // No computador (D3): o guia tocado abre à direita; sem nada aberto, o primeiro.
  const painel = usePainelDaLista();
  const focada = useIsFocused();
  const primeiroId = filtrados[0]?.id;
  const abertoId =
    painel?.aberto?.nome === 'GuiaDetalhe' ? (painel.aberto.params?.guiaId as string | undefined) : undefined;
  useEffect(() => {
    if (focada && painel && !painel.aberto && primeiroId) navigation.navigate('GuiaDetalhe', { guiaId: primeiroId });
  }, [focada, painel, primeiroId, navigation]);

  // Trocar de assunto com um guia aberto à direita que sai da lista: abre o primeiro dos que
  // ficaram, como no filtro dos documentos.
  function escolherAssunto(novo: Assunto) {
    setAssunto(novo);
    if (!abertoId) return;
    const ficam = guiasDoAssunto(guias, novo);
    if (!ficam.some((g) => g.id === abertoId)) navigation.navigate('GuiaDetalhe', { guiaId: ficam[0].id });
  }

  // O pedido leva o que a pessoa buscou, nas palavras dela.
  async function guardarPedido() {
    if (!busca.trim()) return;
    await salvarPedidoGuia(busca.trim());
    setPedidoEnviado(true);
  }

  return (
    <View style={styles.container}>
      <CabecalhoDeAba titulo="Guias," destaque="por evento" margem={medidas.margemDoTexto} />

      <TextInput
        accessibilityLabel="Buscar guia por evento"
        style={[styles.busca, { marginHorizontal: medidas.margem }]}
        value={busca}
        onChangeText={(t) => {
          setBusca(t);
          setPedidoEnviado(false);
        }}
        placeholder="Ex.: casei, mudei de casa"
        placeholderTextColor={cor.textoFracoMais}
        autoCorrect={false}
      />

      {filtrados.length === 0 ? (
        <ScrollView contentContainerStyle={styles.vazio} keyboardShouldPersistTaps="handled">
          {/* Busca sem resultado (DESIGN.md seção 7, X4): o desenho da lupa,
              o guia mais perto em contorno azul e o pedido do guia. Tudo à
              esquerda, num eixo só (auditoria de 21/12/2026, item 18). */}
          <View style={styles.vazioTopo}>
            <Desenho nome="lupa" tamanho={150} />
            <Text style={styles.vazioTitulo}>{semViuva('Nenhum guia com essas palavras.')}</Text>
          </View>
          {maisPerto ? (
            <>
              <Text style={styles.vazioTexto}>O mais perto do que você escreveu:</Text>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.sugestao, pressed && { backgroundColor: cor.noClaro2 }]}
                onPress={() => navigation.navigate('GuiaDetalhe', { guiaId: maisPerto.id })}
              >
                <Text style={styles.sugestaoTitulo}>{semViuva(maisPerto.titulo)}</Text>
                <Text style={styles.sugestaoResumo} numberOfLines={2}>
                  {maisPerto.resumo}
                </Text>
              </Pressable>
            </>
          ) : null}
          {pedidoEnviado ? (
            <Text style={styles.pedidoConfirmado}>Pedido guardado neste aparelho, obrigado.</Text>
          ) : (
            <View style={styles.pedir}>
              <Text style={styles.pedirTexto}>{maisPerto ? 'Não é isso?' : semViuva('Ainda não temos esse guia.')}</Text>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.botaoPedir, pressed && botaoApertado]}
                onPress={guardarPedido}
              >
                <Text style={styles.botaoPedirTexto}>Pedir esse guia</Text>
              </Pressable>
            </View>
          )}
          <EspacoDaBarra />
        </ScrollView>
      ) : (
        <FlatList
          data={fileirasDeGuias(filtrados, medidas.colunas)}
          keyExtractor={(f) => f.map((g) => g.id).join(' ')}
          contentContainerStyle={{ paddingHorizontal: medidas.margem, paddingTop: 8, gap: medidas.vao }}
          ListHeaderComponent={buscando ? undefined : <QuadrosDeAssunto valor={assunto} aoEscolher={escolherAssunto} medidas={medidas} />}
          ListFooterComponent={<EspacoDaBarra />}
          keyboardShouldPersistTaps="handled"
          initialNumToRender={6}
          renderItem={({ item: fileira, index }) => {
            const bloco = (g: Guia) => (
              <BlocoDoGuia
                key={g.id}
                guia={g}
                medidas={medidas}
                aberto={painel ? g.id === abertoId : undefined}
                aoTocar={() => navigation.navigate('GuiaDetalhe', { guiaId: g.id })}
              />
            );
            if (index > 0) {
              return (
                <View style={[styles.fileira, { gap: medidas.vao }]}>
                  {fileira.map(bloco)}
                  {/* O último não estica: o lugar que sobra fica vazio. */}
                  {Array.from({ length: medidas.colunas - fileira.length }, (_, i) => (
                    <View key={`vaga${i}`} style={styles.vaga} />
                  ))}
                </View>
              );
            }
            const [primeiro, ...aoLado] = fileira;
            return (
              <View style={[styles.fileira, { gap: medidas.vao }]}>
                <GuiaGrande
                  guia={primeiro}
                  medidas={medidas}
                  aberto={painel ? primeiro.id === abertoId : undefined}
                  aoTocar={() => navigation.navigate('GuiaDetalhe', { guiaId: primeiro.id })}
                />
                {aoLado.length > 0 ? <View style={[styles.vaga, { gap: medidas.vao }]}>{aoLado.map(bloco)}</View> : null}
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

// A primeira fileira é o bloco grande; com três colunas, mais dois ao lado dele.
export function fileirasDeGuias(lista: Guia[], colunas: number): Guia[][] {
  const daPrimeira = colunas === 3 ? 3 : 1;
  const fileiras = [lista.slice(0, daPrimeira)];
  for (let i = daPrimeira; i < lista.length; i += colunas) fileiras.push(lista.slice(i, i + colunas));
  return fileiras;
}

type PropsDoBloco = { guia: Guia; medidas: MedidasDosBlocos; aberto?: boolean; aoTocar: () => void };
const passosEscritos = (g: Guia) => `${g.passos.length} ${g.passos.length === 1 ? 'passo' : 'passos'}`;

// O primeiro da lista, que na busca é o que mais bate: azul, com quem mora no assunto.
// Luto fica no cinza, com a flor, sem gente. No computador, com um guia aberto ao lado, o
// azul é o do prazo dele, e aqui o primeiro fica neutro.
function GuiaGrande({ guia, medidas, aberto, aoTocar }: PropsDoBloco) {
  const largo = medidas.colunas === 3;
  const fundo: FundoDeBloco = corDoGuia(guia.id) === 'blocoCinza' ? 'blocoCinza' : aberto === undefined ? 'no' : 'fosco';
  const altura = largo ? medidas.altura : Math.round(medidas.altura * 0.82);
  const { texto, letra } = tituloQueCabe(hifenQueNaoQuebra(guia.titulo), (medidas.largura - 40) * 0.54, largo ? 36 : guia.titulo.length > 34 ? 20 : 25);
  return (
    <Bloco
      fundo={fundo}
      rotulo={`${guia.titulo}, ${passosEscritos(guia)}`}
      aberto={aberto}
      aoTocar={aoTocar}
      style={[styles.grande, largo && styles.grandeLargo, largo && { width: medidas.largura }, { minHeight: altura }]}
    >
      <View style={styles.arte} aria-hidden pointerEvents="none">
        <ArteDoAssunto guiaId={guia.id} altura={altura * 0.86} largura={medidas.largura * 0.44} noAzul={ehEscura(fundo)} />
      </View>
      <Text style={[tituloDoBloco, styles.grandeTitulo, { color: textoSobre(fundo), fontSize: letra, lineHeight: Math.round(letra * 1.12) }]}>{texto}</Text>
      <View style={styles.cresce} />
      <Etiqueta texto={passosEscritos(guia)} />
    </Bloco>
  );
}

function BlocoDoGuia({ guia, medidas, aberto, aoTocar }: PropsDoBloco) {
  const { width: janela } = useWindowDimensions();
  const largo = medidas.colunas === 3;
  const passos = passosEscritos(guia);
  const { texto, letra } = tituloQueCabe(hifenQueNaoQuebra(guia.titulo), medidas.coluna - (largo ? 40 : 32), guia.titulo.length > 40 ? 16 : 18);
  return (
    <Bloco
      fundo={corDoGuia(guia.id) === 'blocoCinza' ? 'blocoCinza' : 'fosco'}
      rotulo={`${guia.titulo}, ${passos}`}
      aberto={aberto}
      aoTocar={aoTocar}
      style={[styles.bloco, largo && styles.blocoLargo, { minHeight: medidas.pequeno }]}
    >
      <Text style={[tituloDoBloco, styles.blocoTitulo, { fontSize: letra, lineHeight: Math.round(letra * 1.2) }]}>{texto}</Text>
      <View style={styles.cresce} />
      {/* A etiqueta e o desenho na mesma linha: título comprido empurra os dois, nunca passa por baixo.
          Aqui o desenho para no respiro do bloco, não na borda: a conta desconta a diferença. */}
      <View style={styles.pe}>
        <Etiqueta texto={passos} pequena={medidas.coluna < 165} />
        {/* Em 320 não cabem os dois com folga: fica a etiqueta. */}
        {medidas.coluna >= 150 && (
          <View aria-hidden pointerEvents="none">
            <Desenho nome={desenhoDoGuia(guia.id)} tamanho={Math.max(28, desenhoAoLado(medidas.coluna - (largo ? 20 : 10), passos, largo ? 76 : 62, janela))} corpo />
          </View>
        )}
      </View>
    </Bloco>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  // Busca branca em pílula (parte 142) e a lista em blocos, só o primeiro de cor (parte 153).
  busca: { marginBottom: 8, ...campoDeBusca },
  fileira: { flexDirection: 'row' },
  vaga: { flex: 1 },
  cresce: { flexGrow: 1, minHeight: 10 },
  grande: { flexGrow: 1, flexShrink: 1, paddingHorizontal: 17, paddingVertical: 16 },
  grandeLargo: { flexGrow: 0, paddingHorizontal: 25, paddingVertical: 23 },
  // No navegador as linhas se equilibram, sem palavra curta sozinha no meio ("ao").
  grandeTitulo: { width: '56%', letterSpacing: -0.5, textWrap: 'balance' } as TextStyle,
  arte: { position: 'absolute', right: 2, bottom: -2 },
  bloco: { flex: 1, paddingHorizontal: 13, paddingTop: 12, paddingBottom: 10 },
  blocoLargo: { paddingHorizontal: 17, paddingTop: 15, paddingBottom: 13 },
  blocoTitulo: { color: cor.tinta },
  pe: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 6 },
  vazio: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 40, gap: 10 },
  vazioTopo: { alignItems: 'flex-start', gap: 4 },
  vazioTitulo: { fontSize: 19, lineHeight: 24, fontFamily: fonte.titulo, color: cor.tinta },
  vazioTexto: { fontSize: 13, color: cor.fraco, fontFamily: fonte.regular },
  sugestao: { borderRadius: raio.blocoCor, backgroundColor: cor.fosco, padding: 16, gap: 2, marginHorizontal: MARGEM_DO_BLOCO - 24 },
  sugestaoTitulo: { fontSize: 15, fontFamily: fonte.negrito, color: cor.noEscuro, lineHeight: 20 },
  sugestaoResumo: { fontSize: 12.5, color: cor.fraco, lineHeight: 18 },
  pedir: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 4 },
  pedirTexto: { flex: 1, fontSize: 13, color: cor.tinta2, fontFamily: fonte.regular },
  botaoPedir: { ...botaoPadrao, minHeight: 44 },
  botaoPedirTexto: botaoPadraoTexto,
  pedidoConfirmado: { fontSize: 14, color: cor.verdeTexto, paddingVertical: 8 },
});
