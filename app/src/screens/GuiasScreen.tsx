import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, FlatList, Pressable, TextInput, StyleSheet, ScrollView } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { CabecalhoDeAba } from '../components/CabecalhoDeAba';
import { MARGEM_DO_BLOCO, medidasDosBlocos } from '../logic/blocos';
import { corDoGuia } from '../logic/cores';
import type { Guia } from '../types/modelo';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { marcaAberta, useLarguraDaTela, usePainelDaLista } from '../navigation/PilhaDividida';
import { guias } from '../data/guias';
import { salvarPedidoGuia } from '../db';
import { NavegacaoAba } from '../navigation/types';
import { botaoApertado, botaoPadrao, botaoPadraoTexto, campoDeBusca, cor, fonte, raio } from '../theme/tokens';
import { hifenQueNaoQuebra, semViuva } from '../logic/texto';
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
  const emDupla = medidas.colunas === 3;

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
          data={paresDeGuias(filtrados)}
          keyExtractor={(f) => f.map((g) => g.id).join(' ')}
          contentContainerStyle={{ paddingHorizontal: medidas.margem, paddingTop: 8 }}
          ListHeaderComponent={
            buscando ? undefined : (
              <View style={styles.quadros}>
                <QuadrosDeAssunto valor={assunto} aoEscolher={escolherAssunto} medidas={medidas} />
              </View>
            )
          }
          ListFooterComponent={<EspacoDaBarra />}
          keyboardShouldPersistTaps="handled"
          initialNumToRender={8}
          renderItem={({ item: par }) => (
            <View style={emDupla && [styles.fileira, { gap: medidas.vao }]}>
              {par.map((g) => (
                <LinhaDoGuia
                  key={g.id}
                  guia={g}
                  emDupla={emDupla}
                  aberto={painel ? g.id === abertoId : undefined}
                  aoTocar={() => navigation.navigate('GuiaDetalhe', { guiaId: g.id })}
                />
              ))}
              {/* O último não estica: o lugar que sobra fica vazio. */}
              {emDupla && par.length === 1 ? <View style={styles.vaga} /> : null}
            </View>
          )}
        />
      )}
    </View>
  );
}

// Sempre de dois em dois: no celular e ao lado de um guia aberto o par fica um embaixo do outro; com espaço, lado a lado, pra
// contagem não ficar longe do nome. O par não muda com a largura, e é por isso que girar a tela não perde o ponto da lista.
function paresDeGuias(lista: Guia[]): Guia[][] {
  return Array.from({ length: Math.ceil(lista.length / 2) }, (_, i) => lista.slice(i * 2, i * 2 + 2));
}

const passosEscritos = (g: Guia) => `${g.passos.length} ${g.passos.length === 1 ? 'passo' : 'passos'}`;

// O guia na lista é só texto (01/01/2027, parte 170, pedido dela: "tá ícone demais"). O desenho mora nos quadros de
// assunto, em cima, e dentro do guia. No computador, o que está aberto ao lado fica em azul claro; o de luto, em cinza.
function LinhaDoGuia({ guia, emDupla, aberto, aoTocar }: { guia: Guia; emDupla: boolean; aberto?: boolean; aoTocar: () => void }) {
  const passos = passosEscritos(guia);
  const deLuto = corDoGuia(guia.id) === 'blocoCinza';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${guia.titulo}, ${passos}`}
      {...marcaAberta(aberto)}
      style={({ pressed }) => [styles.guia, emDupla && styles.vaga, aberto && { backgroundColor: deLuto ? cor.blocoCinza : cor.blocoClaro }, pressed && styles.guiaApertado]}
      onPress={aoTocar}
    >
      <Text style={styles.guiaTitulo}>{semViuva(hifenQueNaoQuebra(guia.titulo))}</Text>
      <Text style={styles.guiaPassos}>{passos}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  // Busca branca em pílula (parte 142); embaixo, os quadros de assunto e a lista em texto (parte 170).
  busca: { marginBottom: 8, ...campoDeBusca },
  quadros: { marginBottom: 10 },
  fileira: { flexDirection: 'row' },
  vaga: { flex: 1 },
  guia: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 48, borderRadius: 18, paddingHorizontal: 12, paddingVertical: 10 },
  guiaApertado: { backgroundColor: cor.fosco },
  guiaTitulo: { flex: 1, fontSize: 16, lineHeight: 21, fontFamily: fonte.semiNegrito, color: cor.tinta },
  guiaPassos: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.fraco, fontVariant: ['tabular-nums'] },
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
