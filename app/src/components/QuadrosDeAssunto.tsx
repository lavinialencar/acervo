// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { guias } from '../data/guias';
import { ASSUNTOS, guiasDoAssunto, type Assunto } from '../logic/assuntos';
import type { MedidasDosBlocos } from '../logic/blocos';
import { cor, fonte } from '../theme/tokens';
import { Desenho } from './Desenhos';

// O alto da aba Guias (parte 155): um quadro por assunto, com o desenho dele. Quatro por
// fileira no celular, três na tela muito estreita ("Documentos" não cabe em 66 px) e os oito
// numa fileira só com espaço. O escolhido fica em azul claro, que azul cheio é do primeiro
// guia; o do luto, em cinza.
export function QuadrosDeAssunto({ valor, aoEscolher, medidas }: { valor: Assunto; aoEscolher: (assunto: Assunto) => void; medidas: MedidasDosBlocos }) {
  const colunas = medidas.colunas === 3 ? 8 : medidas.largura < 318 ? 3 : 4;
  // Em três colunas, medidas.largura é a do bloco grande, que ocupa duas.
  const inteira = medidas.colunas === 3 ? medidas.largura + medidas.vao + medidas.coluna : medidas.largura;
  const largura = (inteira - 8 * (colunas - 1)) / colunas;
  // "Documentos" em 13 e meio negrito mede uns 80.
  const letra = medidas.colunas === 3 || largura >= 82 ? 13 : 12;
  return (
    // Uma fileira que quebra sozinha, sem <Grade>: ao girar o aparelho o quadro muda de lugar sem ser montado de novo.
    // A vaga é em porcentagem, que a largura medida pode passar da real em alguns pixels nos dois painéis.
    <View accessibilityRole="radiogroup" accessibilityLabel="Assunto dos guias" style={estilos.grade}>
      {ASSUNTOS.map((a) => {
        const ativo = a.id === valor;
        const quantos = guiasDoAssunto(guias, a.id).length;
        return (
          <View key={a.id} style={[estilos.vaga, { width: `${100 / colunas}%` }]}>
            <Pressable
              accessibilityRole="radio"
              accessibilityLabel={`Assunto ${a.nome}, ${quantos} guias`}
              accessibilityState={{ checked: ativo }}
              aria-checked={ativo}
              style={({ pressed }) => [estilos.quadro, ativo && { backgroundColor: a.luto ? cor.blocoCinza : cor.blocoClaro }, pressed && estilos.apertado]}
              onPress={() => aoEscolher(a.id)}
            >
              <Desenho nome={a.desenho} tamanho={34} corpo />
              <Text style={[estilos.nome, { fontSize: letra }, ativo && [estilos.nomeEscolhido, a.luto && { color: cor.tinta }]]} numberOfLines={1}>
                {a.nome}
              </Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  // Quatro de cada lado da vaga fazem o vão de oito; a margem devolve os da ponta.
  grade: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 8, marginHorizontal: -4 },
  vaga: { paddingHorizontal: 4 },
  quadro: { minHeight: 78, borderRadius: 20, backgroundColor: cor.fosco, alignItems: 'center', justifyContent: 'space-between', paddingVertical: 9 },
  apertado: { opacity: 0.85 },
  nome: { lineHeight: 16, fontFamily: fonte.medio, color: cor.tinta },
  nomeEscolhido: { fontFamily: fonte.semiNegrito, color: cor.noEscuro },
});
