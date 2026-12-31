// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import type { CorDeDocumento } from '../logic/cores';
import { notaQueCabe } from '../logic/texto';
import { marcaAberta } from '../navigation/PilhaDividida';
import { cor, fonte, raio } from '../theme/tokens';

// A pasta de uma família de documentos (31/12/2026, parte 154): a cor é a dos cartões
// daquela família, a aba fica à esquerda e a pilha deixa à vista o nome, o que tem dentro
// e quantos são. Tocar abre a lista de cartões daquela família, que não mudou.
const ABA = 14;
const CANTO = raio.blocoCor;
const CORPO = 128;
// À vista de cada pasta: a mesma faixa de 92 dos cartões.
const SOBE = CORPO + ABA - 92;

const forma = (l: number, h: number) =>
  `M0 ${CANTO}A${CANTO} ${CANTO} 0 0 1 ${CANTO} 0H118C130 0 134 4 140 ${ABA / 2}S150 ${ABA} 162 ${ABA}H${l - CANTO}` +
  `A${CANTO} ${CANTO} 0 0 1 ${l} ${ABA + CANTO}V${h - CANTO}A${CANTO} ${CANTO} 0 0 1 ${l - CANTO} ${h}H${CANTO}A${CANTO} ${CANTO} 0 0 1 0 ${h - CANTO}Z`;

export function PastaDeDocumentos({
  nome,
  resumo,
  quantos,
  fundo,
  largura,
  primeira,
  aberta,
  aoTocar,
}: {
  nome: string;
  resumo: string;
  quantos: number;
  fundo: CorDeDocumento;
  // A da tela; a pasta tira a margem.
  largura: number;
  primeira: boolean;
  // No computador, a pasta do documento aberto à direita. Fora dele, indefinido.
  aberta?: boolean;
  aoTocar: () => void;
}) {
  const l = largura - 2 * MARGEM_DO_BLOCO;
  const h = CORPO + ABA;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${nome}, ${quantos} ${quantos === 1 ? 'documento' : 'documentos'}: ${resumo}`}
      {...marcaAberta(aberta)}
      style={({ pressed }) => [estilos.pasta, { height: h }, !primeira && estilos.empilhada, pressed && estilos.apertada]}
      onPress={aoTocar}
    >
      <Svg width={l} height={h} viewBox={`0 0 ${l} ${h}`} style={estilos.forma}>
        {/* Metade do traço cai fora do desenho: 4 mostra os 2 do cartão aberto. */}
        <Path d={forma(l, h)} fill={cor[fundo]} stroke={aberta ? cor.no : 'none'} strokeWidth={4} />
      </Svg>
      <View style={estilos.dentro}>
        <View style={estilos.textos}>
          <Text style={estilos.nome} numberOfLines={1}>
            {nome}
          </Text>
          <Text style={estilos.resumo} numberOfLines={2}>
            {notaQueCabe(resumo)}
          </Text>
        </View>
        <Text style={estilos.quantos}>{quantos}</Text>
      </View>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  pasta: { marginHorizontal: MARGEM_DO_BLOCO },
  empilhada: { marginTop: -SOBE },
  apertada: { opacity: 0.92 },
  forma: { position: 'absolute', left: 0, top: 0 },
  dentro: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingTop: 15, paddingHorizontal: 18 },
  textos: { flex: 1, minWidth: 0 },
  nome: { fontSize: 20, lineHeight: 24, fontFamily: fonte.titulo, letterSpacing: -0.4, color: cor.tinta },
  resumo: { fontSize: 13.5, lineHeight: 18, fontFamily: fonte.medio, color: cor.tinta2, marginTop: 3, fontVariant: ['tabular-nums'] },
  // Desce da aba pro corpo, onde a pasta tem a largura toda.
  quantos: { fontSize: 24, lineHeight: 28, fontFamily: fonte.titulo, letterSpacing: -0.5, color: cor.tinta, marginTop: 11, fontVariant: ['tabular-nums'] },
});
