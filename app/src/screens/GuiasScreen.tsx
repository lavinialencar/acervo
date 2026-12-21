import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, FlatList, Pressable, TextInput, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { marcaAberta, usePainelDaLista } from '../navigation/PilhaDividida';
import { guias } from '../data/guias';
import { salvarPedidoGuia } from '../db';
import { NavegacaoAba } from '../navigation/types';
import { botaoApertado, botaoPadrao, botaoPadraoTexto, cor, fonte, raio, tituloDeTela } from '../theme/tokens';
import { hifenQueNaoQuebra, semViuva } from '../logic/texto';
import { buscarGuias, guiaMaisPerto, prepararBusca } from '../logic/buscaGuias';
import { Desenho } from '../components/Desenhos';
import { IconeTema, temaDoGuia } from '../components/IconeTema';

// Decisão de 05/10/2026: motor de guias com os 3 que já têm pesquisa com
// fonte na v0.1: filho, sinistro e multa. "Guia sem fonte é pior que guia nenhum."
// Busca e pedido de guia novo: mapa de navegação de 24/11/2026.
export function GuiasScreen() {
  const navigation = useNavigation<NavegacaoAba<'Guias'>>();
  const [busca, setBusca] = useState('');
  const [pedidoEnviado, setPedidoEnviado] = useState(false);
  // Até 400 px o ícone do cartão fica a 12 do título, e não a 14, como no site.
  const estreito = useWindowDimensions().width <= 400;

  const indexados = useMemo(() => prepararBusca(guias), []);
  const filtrados = useMemo(() => buscarGuias(indexados, busca), [indexados, busca]);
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

  // O pedido leva o que a pessoa buscou, nas palavras dela.
  async function guardarPedido() {
    if (!busca.trim()) return;
    await salvarPedidoGuia(busca.trim());
    setPedidoEnviado(true);
  }

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Guias por evento</Text>
        <Text style={styles.subtitulo}>O que fazer e em que prazo, por evento.</Text>
      </View>

      <TextInput
        accessibilityLabel="Buscar guia por evento"
        style={styles.busca}
        value={busca}
        onChangeText={(t) => {
          setBusca(t);
          setPedidoEnviado(false);
        }}
        placeholder="buscar por evento (ex. casei)"
        placeholderTextColor={cor.textoFracoMais}
        autoCorrect={false}
      />

      {filtrados.length === 0 ? (
        <ScrollView contentContainerStyle={styles.vazio} keyboardShouldPersistTaps="handled">
          {/* Busca sem resultado (DESIGN.md seção 7, X4): o desenho da lupa,
              o guia mais perto em contorno azul e o pedido do guia. Tudo à
              esquerda, num eixo só (auditoria de 21/12/2026, item 18). */}
          <View style={styles.vazioTopo}>
            <View style={styles.vazioDesenho}>
              <Desenho nome="lupa" tamanho={150} />
            </View>
            <Text style={styles.vazioTitulo}>{semViuva('Nenhum guia com essas palavras.')}</Text>
          </View>
          {maisPerto ? (
            <>
              <Text style={styles.vazioTexto}>O mais perto do que você escreveu:</Text>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.sugestao, pressed && { backgroundColor: cor.noClaro }]}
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
        </ScrollView>
      ) : (
        <FlatList
          data={filtrados}
          keyExtractor={(g) => g.id}
          renderItem={({ item }) => (
            <Pressable
              accessibilityRole="button"
              {...marcaAberta(painel ? item.id === abertoId : undefined)}
              style={[styles.cartao, item.id === abertoId && styles.cartaoAberto]}
              onPress={() => navigation.navigate('GuiaDetalhe', { guiaId: item.id })}
            >
              {/* Ícone do tema à esquerda do título, como no cartão de guia do
                  site (DESIGN.md seção 7, partes 69 e 70; no app desde
                  21/12/2026, parte 111): 44 px, alinhado pelo topo, e só o
                  título divide a linha com ele. O resumo e os passos voltam
                  pra largura toda do cartão. Com o título mais estreito, o
                  "e-MEC" partia no hífen e deixava "MEC" sozinho a 390: o
                  hífen do título não quebra. */}
              <View style={[styles.cartaoCabeca, estreito && styles.cartaoCabecaEstreita]}>
                {temaDoGuia(item.id) ? (
                  <View aria-hidden>
                    <IconeTema tema={temaDoGuia(item.id)!} tamanho={44} />
                  </View>
                ) : null}
                <Text style={[styles.cartaoTitulo, styles.cartaoTituloAoLado]}>{semViuva(hifenQueNaoQuebra(item.titulo))}</Text>
              </View>
              <Text style={styles.cartaoResumo}>{semViuva(item.resumo)}</Text>
              <Text style={styles.cartaoPassos}>{item.passos.length} passos</Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  cabecalho: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 10 },
  titulo: tituloDeTela,
  subtitulo: { fontSize: 14, color: cor.fraco, marginTop: 6 },
  // Busca e cartões na borda de 24 do título (auditoria de 21/12/2026, item
  // 13; eram 16). Contorno da busca em fracoMais, 4,1:1: borda de campo pede
  // 3:1, e linha dava 1,27:1 (item 11).
  busca: { marginHorizontal: 24, marginBottom: 8, borderWidth: 1, borderColor: cor.fracoMais, borderRadius: raio.botao, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: cor.tinta, backgroundColor: cor.papel },
  cartao: { padding: 16, marginHorizontal: 24, marginVertical: 6, borderRadius: raio.card, backgroundColor: cor.card, borderWidth: 1, borderColor: cor.linha },
  cartaoAberto: { backgroundColor: cor.noClaro, borderColor: cor.no },
  cartaoTitulo: { fontSize: 16, fontFamily: fonte.semiNegrito, color: cor.tinta, lineHeight: 21 },
  cartaoResumo: { fontSize: 14, color: cor.fraco, marginTop: 4, lineHeight: 20 },
  cartaoPassos: { fontSize: 12, fontFamily: fonte.semiNegrito, color: cor.fraco, marginTop: 8 },
  cartaoCabeca: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, marginBottom: 2 },
  cartaoCabecaEstreita: { gap: 12 },
  cartaoTituloAoLado: { flex: 1 },
  vazio: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 40, gap: 10 },
  vazioTopo: { alignItems: 'flex-start', gap: 4 },
  // O -10 da primeira entrada, que tira parte do respiro do próprio desenho.
  vazioDesenho: { marginLeft: -10 },
  vazioTitulo: { fontSize: 19, lineHeight: 24, fontFamily: fonte.titulo, color: cor.tinta },
  vazioTexto: { fontSize: 13, color: cor.fraco, fontFamily: fonte.regular },
  sugestao: { borderWidth: 1.5, borderColor: cor.no, borderRadius: raio.card, padding: 12, gap: 2 },
  sugestaoTitulo: { fontSize: 15, fontFamily: fonte.negrito, color: cor.noEscuro, lineHeight: 20 },
  sugestaoResumo: { fontSize: 12.5, color: cor.fraco, lineHeight: 18 },
  pedir: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 4 },
  pedirTexto: { flex: 1, fontSize: 13, color: cor.tinta2, fontFamily: fonte.regular },
  botaoPedir: { ...botaoPadrao, minHeight: 44 },
  botaoPedirTexto: botaoPadraoTexto,
  pedidoConfirmado: { fontSize: 14, color: cor.verdeTexto, paddingVertical: 8 },
});
