// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Desenho } from '../components/Desenhos';
import { NavegacaoAba } from '../navigation/types';
import { getGuia } from '../data/guias';
import { acaoDoEvento, EVENTOS_DA_GRADE, EventoDaGrade } from '../logic/eventosGrade';
import { semViuva } from '../logic/texto';
import { useComputador } from '../navigation/PilhaDividida';
import { botaoApertado, botaoNoComputador, botaoPadrao, botaoPadraoTexto, botaoPequeno, botaoPequenoTexto, cor, fonte, raio, tituloDeTela } from '../theme/tokens';

// Com 2 palavras o semViuva colaria as duas numa só, que partiria no meio no
// cartão estreito de 360; só junta as últimas quando há 3 ou mais (como o
// bloco da aba Acervo).
const semViuvaSeCouber = (t: string) => (t.split(' ').length > 2 ? semViuva(t) : t);

// Os cartões de 2 em 2, numa fileira cada par (auditoria de 21/12/2026, item
// 1): com a largura em porcentagem e flexGrow, a 360 o par não cabia, cada
// cartão ia pra uma linha e esticava na largura toda.
function emPares<T>(lista: readonly T[]): T[][] {
  const pares: T[][] = [];
  for (let i = 0; i < lista.length; i += 2) pares.push(lista.slice(i, i + 2));
  return pares;
}

// O + abre a grade do que aconteceu (DESIGN.md seção 7, X1, tela final
// aprovada em 01/12/2026): duas colunas de cartões com o desenho pequeno, o
// nome, uma frase e o botão secundário pequeno. Desde 21/12/2026 (auditoria,
// item 5) o desenho fica à esquerda do nome, alinhado pelo topo, nunca em
// cima. Embaixo, guardar um documento e o caminho pros outros guias.
export function OQueAconteceuScreen() {
  const navigation = useNavigation<NavegacaoAba>();
  const computador = useComputador();
  // A 360 a coluna do nome tinha 93 px e "Alguém morreu" (106 px) partia em
  // "Alguém / morreu"; a 375 e a 390, "Saí do emprego" cabia com 2 px de
  // folga. Abaixo de 400 px o desenho vai a 28, o vão a 6 e o nome a 13 px;
  // abaixo de 375 o cartão também perde 2 px de respiro de cada lado. Assim
  // todo nome cabe numa linha com folga de 4 px ou mais, menos "Recebi uma
  // multa", que quebra em "Recebi / uma multa" abaixo de 390 (21/12/2026).
  const largura = useWindowDimensions().width;
  const compacto = largura < 400;
  const estreito = largura < 375;

  function cartao(evento: EventoDaGrade) {
    const guia = getGuia(evento.guiaId)!;
    const acao = acaoDoEvento(guia);
    const abrir = () =>
      acao === 'Marcar'
        ? navigation.navigate('MarcarEvento', { guiaId: guia.id })
        : navigation.navigate('GuiaDetalhe', { guiaId: guia.id });
    return (
      <Pressable
        key={evento.guiaId}
        accessibilityRole="button"
        accessibilityLabel={`${evento.nome}, ${evento.frase}. ${acao}`}
        style={({ pressed }) => [estilos.tipo, estreito && { paddingHorizontal: 6 }, pressed && estilos.tipoApertado]}
        onPress={abrir}
      >
        <View style={[estilos.tipoTopo, compacto && { gap: 6 }]}>
          <Desenho nome={evento.desenho} tamanho={compacto ? 28 : 32} />
          <View style={estilos.tipoTexto}>
            <Text style={[estilos.tipoNome, compacto && estilos.tipoNomeEstreito]}>{semViuvaSeCouber(evento.nome)}</Text>
            <Text style={estilos.tipoFrase}>{semViuvaSeCouber(evento.frase)}</Text>
          </View>
        </View>
        <View style={estilos.miniBotao}>
          <Text style={estilos.miniBotaoTexto}>{acao}</Text>
        </View>
      </Pressable>
    );
  }

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo}>
      <Text style={estilos.titulo}>O que aconteceu?</Text>
      <Text style={estilos.subtitulo}>{semViuva('Escolha e marque a data. O Acervo calcula cada prazo.')}</Text>

      <View style={estilos.grade}>
        {emPares(EVENTOS_DA_GRADE).map((par) => (
          <View key={par[0].guiaId} style={estilos.fileira}>
            {par.map(cartao)}
            {/* O que sobra sozinho na última fileira fica do tamanho dos
                outros, nunca na largura toda. */}
            {par.length === 1 ? <View style={estilos.vaga} /> : null}
          </View>
        ))}
      </View>

      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [estilos.linhaDoc, pressed && estilos.tipoApertado]}
        onPress={() => navigation.navigate('Documento', {})}
      >
        <Desenho nome="documento" tamanho={40} />
        <View style={estilos.linhaDocTexto}>
          <Text style={estilos.linhaDocTitulo}>Guardar um documento</Text>
          <Text style={estilos.linhaDocFrase}>Foto e validade, só neste aparelho</Text>
        </View>
        <Text style={estilos.seta}>›</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [estilos.outros, computador && botaoNoComputador, pressed && botaoApertado]}
        onPress={() => navigation.navigate('Guias')}
      >
        <Text style={estilos.outrosTexto}>Ver todos os guias</Text>
      </Pressable>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  // Borda de 24, a mesma do título (auditoria de 21/12/2026, item 13; eram 18
  // com 6 a mais só no título).
  conteudo: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 48, gap: 8 },
  titulo: { ...tituloDeTela, fontSize: 24, lineHeight: 28 },
  subtitulo: { fontSize: 13, color: cor.fraco, fontFamily: fonte.regular, marginBottom: 4 },
  grade: { gap: 10 },
  fileira: { flexDirection: 'row', gap: 10 },
  vaga: { flex: 1 },
  tipo: {
    flex: 1,
    borderWidth: 1,
    borderColor: cor.linha,
    borderRadius: raio.card,
    // 8 dos lados: a 390 o nome mais largo ("Alguém morreu", 106 px) cabe numa
    // linha ao lado do desenho.
    paddingHorizontal: 8,
    paddingTop: 10,
    paddingBottom: 12,
    alignItems: 'flex-start',
    backgroundColor: cor.papel,
  },
  tipoApertado: { backgroundColor: cor.card },
  // O desenho à esquerda do nome e da frase, alinhado pelo topo; o Marcar
  // embaixo, à esquerda, no pé do cartão (os dois da fileira têm a mesma
  // altura).
  tipoTopo: { flexGrow: 1, alignSelf: 'stretch', flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  tipoTexto: { flex: 1, gap: 2 },
  tipoNome: { fontSize: 14, lineHeight: 18, fontFamily: fonte.negrito, color: cor.tinta },
  tipoNomeEstreito: { fontSize: 13, lineHeight: 17 },
  tipoFrase: { fontSize: 12, fontFamily: fonte.regular, color: cor.fraco, lineHeight: 16 },
  miniBotao: { ...botaoPequeno, marginTop: 8, minHeight: 30 },
  miniBotaoTexto: { ...botaoPequenoTexto, fontSize: 12.5 },
  linhaDoc: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: cor.linha,
    borderRadius: raio.card,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 4,
  },
  linhaDocTexto: { flex: 1 },
  linhaDocTitulo: { fontSize: 14, fontFamily: fonte.negrito, color: cor.tinta },
  linhaDocFrase: { fontSize: 12, fontFamily: fonte.regular, color: cor.fraco },
  seta: { fontSize: 22, color: cor.tinta, fontFamily: fonte.regular },
  outros: { ...botaoPadrao, marginTop: 8 },
  outrosTexto: botaoPadraoTexto,
});
