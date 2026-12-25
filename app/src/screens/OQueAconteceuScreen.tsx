// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { useNavigation } from '@react-navigation/native';
import { Desenho } from '../components/Desenhos';
import { NavegacaoAba } from '../navigation/types';
import { Bloco, Grade } from '../components/Bloco';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import { corDoGuia, ehEscura, textoSobre } from '../logic/cores';
import { getGuia } from '../data/guias';
import { acaoDoEvento, EVENTOS_DA_GRADE, EventoDaGrade } from '../logic/eventosGrade';
import { semViuva } from '../logic/texto';
import { useComputador } from '../navigation/PilhaDividida';
import { botaoApertado, botaoNoComputador, botaoPadrao, botaoPadraoTexto, cor, fonte, raio, tituloDeTela } from '../theme/tokens';

// O + abre a grade do que aconteceu (DESIGN.md seção 7, X1). Desde 24/12/2026
// (parte 139) os seis momentos são blocos na cor do assunto, com o objeto dentro,
// como o "Escolha o momento" do site ("tá maravilhoso isso"): o nome em cima, a
// frase embaixo dele e o desenho no canto. O bloco inteiro é o botão. Embaixo,
// guardar um documento e o caminho pros outros guias.
export function OQueAconteceuScreen() {
  const navigation = useNavigation<NavegacaoAba>();
  const computador = useComputador();
  const estreito = useWindowDimensions().width < 375;

  function cartao(evento: EventoDaGrade) {
    const guia = getGuia(evento.guiaId)!;
    const acao = acaoDoEvento(guia);
    const fundo = corDoGuia(evento.guiaId);
    const sobre = { color: textoSobre(fundo) };
    return (
      <Bloco
        key={evento.guiaId}
        fundo={fundo}
        rotulo={`${evento.nome}, ${evento.frase}. ${acao}`}
        aoTocar={() =>
          acao === 'Marcar'
            ? navigation.navigate('MarcarEvento', { guiaId: guia.id })
            : navigation.navigate('GuiaDetalhe', { guiaId: guia.id })
        }
        style={estilos.momento}
      >
        <Text style={[estilos.momentoNome, estreito && estilos.momentoNomeEstreito, sobre]}>{evento.nome}</Text>
        <Text style={[estilos.momentoFrase, sobre]}>{evento.frase}</Text>
        <View style={estilos.momentoDesenho} aria-hidden pointerEvents="none">
          <Desenho nome={evento.desenho} tamanho={74} corNo={ehEscura(fundo) ? cor.amarelo : undefined} corpo />
        </View>
      </Bloco>
    );
  }

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo}>
      <Text style={estilos.titulo}>O que aconteceu?</Text>
      <Text style={estilos.subtitulo}>{semViuva('Escolha e marque a data. O Acervo calcula cada prazo.')}</Text>

      <Grade colunas={2} vao={10}>
        {EVENTOS_DA_GRADE.map(cartao)}
      </Grade>

      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [estilos.linhaDoc, pressed && estilos.linhaApertada]}
        onPress={() => navigation.navigate('Documento', {})}
      >
        <Desenho nome="documento" tamanho={40} />
        <View style={estilos.linhaDocTexto}>
          <Text style={estilos.linhaDocTitulo}>Guardar um documento</Text>
          <Text style={estilos.linhaDocFrase}>Foto e validade, só neste aparelho</Text>
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [estilos.outros, computador && botaoNoComputador, pressed && botaoApertado]}
        onPress={() => navigation.navigate('Guias')}
      >
        <Text style={estilos.outrosTexto}>Ver todos os guias</Text>
      </Pressable>
      <EspacoDaBarra />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  // Borda de 24, a mesma do título (auditoria de 21/12/2026, item 13; eram 18
  // com 6 a mais só no título).
  conteudo: { paddingHorizontal: MARGEM_DO_BLOCO, paddingTop: 8, paddingBottom: 24 },
  titulo: { ...tituloDeTela, paddingHorizontal: 24 - MARGEM_DO_BLOCO },
  subtitulo: { fontSize: 14, lineHeight: 20, color: cor.fraco, fontFamily: fonte.regular, marginTop: 6, marginBottom: 16, paddingHorizontal: 24 - MARGEM_DO_BLOCO },
  momento: { flex: 1, minHeight: 150, paddingHorizontal: 13, paddingTop: 12, paddingBottom: 10 },
  momentoNome: { fontSize: 18, lineHeight: 22, fontFamily: fonte.titulo, letterSpacing: -0.2 },
  momentoNomeEstreito: { fontSize: 16, lineHeight: 20 },
  momentoFrase: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, marginTop: 2 },
  momentoDesenho: { flexGrow: 1, alignItems: 'flex-end', justifyContent: 'flex-end', marginTop: 4 },
  linhaDoc: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: raio.blocoCor,
    backgroundColor: cor.blocoLilasClaro,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginTop: 10,
  },
  linhaApertada: { backgroundColor: cor.noClaro2 },
  linhaDocTexto: { flex: 1 },
  linhaDocTitulo: { fontSize: 15, lineHeight: 20, fontFamily: fonte.negrito, color: cor.tinta },
  linhaDocFrase: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco },
  outros: { ...botaoPadrao, marginTop: 18 },
  outrosTexto: botaoPadraoTexto,
});
