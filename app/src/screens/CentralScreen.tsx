import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, SectionList, Pressable, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { listarPendencias, PendenciaRow } from '../db';
import { BadgeTipoPrazo } from '../components/BadgeTipoPrazo';
import { TelaErro } from '../components/TelaErro';
import { IconeMais } from '../components/Icones';
import { NavegacaoAba } from '../navigation/types';
import { cor, corResumoCentral, fonte, raio, tituloDeTela } from '../theme/tokens';
import { semViuva } from '../logic/texto';
import { contarQuePassaram, situacaoPrazo, subtituloCentral } from '../logic/prazo';
import {
  comMaiuscula,
  diaNaLinha,
  hojePorExtenso,
  proximoPrazo,
  ROTULO_GRUPO,
  separarEmGrupos,
  GrupoCentral,
} from '../logic/central';

// Tela principal, decisão de 05/10/2026: "central de pendências e datas é a
// tela principal". Funciona sozinha, sem depender só de notificação.
//
// Desde 01/12/2026, a Central da camada "Cartões com Traço" (DESIGN.md seção
// 7, M1, e a tela final aprovada): a data por extenso acima do título, os
// atalhos logo abaixo, o resumo do próximo prazo da lei num cartão da cor da
// identidade e os dias em grupos, cada um com o número do dia grande. O que
// passou diz "Passou há 6 dias, em 24/11/2026", sem vermelho.
export function CentralScreen() {
  const navigation = useNavigation<NavegacaoAba<'Central'>>();
  const [pendencias, setPendencias] = useState<PendenciaRow[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [carregado, setCarregado] = useState(false);
  const [erro, setErro] = useState(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(false);
    try {
      setPendencias(await listarPendencias());
    } catch {
      setErro(true);
    } finally {
      setCarregando(false);
      setCarregado(true);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const secoes = useMemo(
    () => separarEmGrupos(pendencias).map((g) => ({ grupo: g.grupo, data: g.itens })),
    [pendencias]
  );
  const resumo = useMemo(() => proximoPrazo(pendencias), [pendencias]);

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;

  const passaram = contarQuePassaram(pendencias.map((p) => p.data_vencimento));

  const cabecalho = (
    <View>
      <View style={styles.cabecalho}>
        <Text style={styles.data}>{hojePorExtenso()}</Text>
        <Text style={styles.titulo}>Central</Text>
        <Text style={styles.subtitulo}>{subtituloCentral(pendencias.length, passaram)}</Text>
      </View>

      <View style={styles.atalhos}>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.atalho, styles.atalhoPrimario, pressed && styles.atalhoPrimarioApertado]}
          onPress={() => navigation.navigate('Guias')}
        >
          <Text style={styles.atalhoTextoPrimario}>Guias por evento</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.atalho, styles.atalhoSecundario, pressed && styles.atalhoSecundarioApertado]}
          onPress={() => navigation.navigate('Documentos')}
        >
          <Text style={styles.atalhoTextoSecundario}>Documentos</Text>
        </Pressable>
      </View>

      {resumo ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${resumo.rotulo}: ${resumo.pendencia.titulo}, ${
            resumo.dias === 0 ? 'vence hoje' : `faltam ${resumo.dias} ${resumo.dias === 1 ? 'dia' : 'dias'}`
          }`}
          style={({ pressed }) => [styles.resumo, pressed && styles.resumoApertado]}
          onPress={() => navigation.navigate('PendenciaDetalhe', { id: resumo.pendencia.id })}
        >
          <Text style={styles.resumoRotulo}>{resumo.rotulo}</Text>
          <Text style={styles.resumoPasso}>{semViuva(resumo.pendencia.titulo)}</Text>
          <View style={styles.resumoDias}>
            {resumo.dias === 0 ? (
              <Text style={styles.resumoNumero}>hoje</Text>
            ) : (
              <>
                <Text style={styles.resumoNumero}>{resumo.dias}</Text>
                <Text style={styles.resumoUnidade}>{resumo.dias === 1 ? 'dia' : 'dias'}</Text>
              </>
            )}
          </View>
          {resumo.pendencia.descricao ? (
            <Text style={styles.resumoFonte}>{semViuva(resumo.pendencia.descricao)}</Text>
          ) : null}
        </Pressable>
      ) : null}
    </View>
  );

  return (
    <View style={styles.container}>
      <SectionList
        sections={secoes}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled={false}
        refreshControl={<RefreshControl refreshing={carregando} onRefresh={carregar} />}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={cabecalho}
        ListEmptyComponent={
          carregado ? (
            <View style={styles.vazio}>
              <Text style={styles.vazioTexto}>Nada pendente ainda.</Text>
              <Text style={styles.vazioSubtexto}>
                {semViuva('Abra um guia por evento pra começar a preencher sua central.')}
              </Text>
            </View>
          ) : undefined
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.grupo}>{ROTULO_GRUPO[(section as { grupo: GrupoCentral }).grupo].toUpperCase()}</Text>
        )}
        renderItem={({ item, section }) => {
          const grupo = (section as { grupo: GrupoCentral }).grupo;
          const dia = diaNaLinha(item.data_vencimento, grupo);
          const passou = grupo === 'passou';
          return (
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.linha, pressed && styles.linhaApertada]}
              onPress={() => navigation.navigate('PendenciaDetalhe', { id: item.id })}
            >
              <View style={styles.dia}>
                <Text style={[styles.diaNumero, passou && styles.diaNumeroPassou]}>{dia.numero}</Text>
                <Text style={styles.diaEmbaixo}>{dia.embaixo}</Text>
              </View>
              <View style={styles.linhaTexto}>
                <Text style={styles.passo}>{semViuva(item.titulo)}</Text>
                {passou ? (
                  <Text style={styles.passouTexto}>{comMaiuscula(situacaoPrazo(item.data_vencimento).texto)}</Text>
                ) : null}
                <View style={styles.selo}>
                  <BadgeTipoPrazo tipo={item.tipo_prazo} />
                </View>
              </View>
            </Pressable>
          );
        }}
      />

      {/* O + é a marca em ação (DESIGN.md seções 7 e 9): marcar o que
          aconteceu. Azul cheio, sem sombra, o único botão cheio da tela, com o
          + desenhado à mão em branco. */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Marcar algo que aconteceu"
        style={({ pressed }) => [styles.mais, pressed && { backgroundColor: cor.noEscuro }]}
        onPress={() => navigation.navigate('Guias')}
      >
        <IconeMais corTraco={cor.papel} tamanho={30} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  lista: { paddingBottom: 104, flexGrow: 1 },
  cabecalho: { paddingHorizontal: 24, paddingTop: 48, paddingBottom: 4 },
  data: { fontSize: 12, fontFamily: fonte.semiNegrito, color: cor.fraco, letterSpacing: 0.2, marginBottom: 4 },
  titulo: tituloDeTela,
  subtitulo: { fontSize: 14, color: cor.fraco, marginTop: 6, fontFamily: fonte.regular },
  atalhos: { flexDirection: 'row', gap: 10, paddingHorizontal: 24, paddingTop: 16 },
  atalho: {
    flex: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 52,
    justifyContent: 'flex-end',
  },
  atalhoPrimario: { backgroundColor: cor.papel, borderWidth: 1.5, borderColor: cor.no },
  atalhoPrimarioApertado: { backgroundColor: cor.noClaro },
  atalhoSecundario: { backgroundColor: cor.card, borderWidth: 1, borderColor: cor.linha },
  atalhoSecundarioApertado: { backgroundColor: cor.fosco },
  atalhoTextoPrimario: { color: cor.noEscuro, fontFamily: fonte.semiNegrito, fontSize: 13.5 },
  atalhoTextoSecundario: { color: cor.tinta, fontFamily: fonte.semiNegrito, fontSize: 13.5 },
  // Resumo do próximo prazo (DESIGN.md seção 7): raio 20, a cor da identidade,
  // texto em tinta; os dias em Rubik 600 48 tabular.
  resumo: {
    marginHorizontal: 24,
    marginTop: 14,
    borderRadius: raio.bloco,
    backgroundColor: corResumoCentral,
    padding: 16,
    gap: 2,
  },
  resumoApertado: { opacity: 0.92 },
  resumoRotulo: { fontSize: 12, fontFamily: fonte.semiNegrito, color: cor.tinta2 },
  resumoPasso: { fontSize: 17, fontFamily: fonte.negrito, color: cor.tinta, lineHeight: 22 },
  resumoDias: { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: 6 },
  resumoNumero: {
    fontSize: 48,
    lineHeight: 50,
    fontFamily: fonte.titulo,
    color: cor.tinta,
    fontVariant: ['tabular-nums'],
  },
  resumoUnidade: { fontSize: 15, fontFamily: fonte.medio, color: cor.tinta },
  resumoFonte: { fontSize: 12, fontFamily: fonte.regular, color: cor.tinta2, marginTop: 2 },
  grupo: {
    fontSize: 11,
    fontFamily: fonte.negrito,
    letterSpacing: 1.3,
    color: cor.fraco,
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 4,
  },
  // Dia na Central (DESIGN.md seção 7): número do dia em Rubik 600 30 à
  // esquerda, o passo e o selo à direita, separados por linha reta.
  linha: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: 24,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: cor.linha,
  },
  linhaApertada: { backgroundColor: cor.card },
  dia: { width: 58 },
  diaNumero: {
    fontSize: 30,
    lineHeight: 32,
    fontFamily: fonte.titulo,
    color: cor.tinta,
    fontVariant: ['tabular-nums'],
  },
  diaNumeroPassou: { color: cor.fraco },
  diaEmbaixo: { fontSize: 12, fontFamily: fonte.semiNegrito, color: cor.fraco },
  linhaTexto: { flex: 1, gap: 4, paddingTop: 2 },
  passo: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.tinta, lineHeight: 20 },
  passouTexto: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.tinta, fontVariant: ['tabular-nums'] },
  selo: { flexDirection: 'row' },
  vazio: { alignItems: 'center', padding: 32, paddingTop: 72 },
  vazioTexto: { fontSize: 16, fontFamily: fonte.semiNegrito, color: cor.tinta },
  vazioSubtexto: { fontSize: 14, color: cor.fraco, marginTop: 6, textAlign: 'center', lineHeight: 20 },
  mais: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: cor.no,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
