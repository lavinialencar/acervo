// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Desenho } from '../components/Desenhos';
import { NavegacaoAba } from '../navigation/types';
import { getGuia } from '../data/guias';
import { acaoDoEvento, EVENTOS_DA_GRADE } from '../logic/eventosGrade';
import { botaoPadrao, botaoPadraoTexto, cor, fonte, raio, tituloDeTela } from '../theme/tokens';

// O + abre a grade do que aconteceu (DESIGN.md seção 7, X1, tela final
// aprovada em 01/12/2026): duas colunas de cartões com o desenho pequeno, o
// nome, uma frase e o botão de contorno. Embaixo, guardar um documento e o
// caminho pros outros guias.
export function OQueAconteceuScreen() {
  const navigation = useNavigation<NavegacaoAba>();

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo}>
      <Text style={estilos.titulo}>O que aconteceu?</Text>
      <Text style={estilos.subtitulo}>Escolha e marque a data. O Acervo calcula cada prazo.</Text>

      <View style={estilos.grade}>
        {EVENTOS_DA_GRADE.map((evento) => {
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
              style={({ pressed }) => [estilos.tipo, pressed && estilos.tipoApertado]}
              onPress={abrir}
            >
              <Desenho nome={evento.desenho} tamanho={44} />
              <Text style={estilos.tipoNome}>{evento.nome}</Text>
              <Text style={estilos.tipoFrase}>{evento.frase}</Text>
              <View style={estilos.miniBotao}>
                <Text style={estilos.miniBotaoTexto}>{acao}</Text>
              </View>
            </Pressable>
          );
        })}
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
        style={({ pressed }) => [estilos.outros, pressed && { backgroundColor: cor.noClaro }]}
        onPress={() => navigation.navigate('Guias')}
      >
        <Text style={estilos.outrosTexto}>Ver todos os guias</Text>
      </Pressable>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 48, gap: 8 },
  titulo: { ...tituloDeTela, fontSize: 24, lineHeight: 28, paddingHorizontal: 6 },
  subtitulo: { fontSize: 13, color: cor.fraco, fontFamily: fonte.regular, paddingHorizontal: 6, marginBottom: 4 },
  grade: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tipo: {
    width: '48.5%',
    flexGrow: 1,
    borderWidth: 1,
    borderColor: cor.linha,
    borderRadius: raio.card,
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 12,
    gap: 2,
    alignItems: 'flex-start',
    backgroundColor: cor.papel,
  },
  tipoApertado: { backgroundColor: cor.card },
  tipoNome: { fontSize: 14, fontFamily: fonte.negrito, color: cor.tinta, marginTop: 4 },
  tipoFrase: { fontSize: 12, fontFamily: fonte.regular, color: cor.fraco, lineHeight: 16 },
  miniBotao: {
    marginTop: 8,
    minHeight: 30,
    paddingHorizontal: 12,
    borderWidth: 1.5,
    borderColor: cor.no,
    borderRadius: 10,
    justifyContent: 'center',
  },
  miniBotaoTexto: { fontSize: 12.5, fontFamily: fonte.semiNegrito, color: cor.no },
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
