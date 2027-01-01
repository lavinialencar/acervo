// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getGuia } from '../data/guias';
import { acaoDoEvento, EVENTOS_DO_COMECO } from '../logic/eventosGrade';
import { cor, fonte } from '../theme/tokens';
import { Desenho } from './Desenhos';
import { IconeMais } from './Icones';

// Os momentos mais comuns na Central sem prazo (01/01/2027, parte 156, escolha dela): três por
// fileira, e o último abre a lista inteira. A vaga é em porcentagem, como nos assuntos dos
// guias, pra não remontar ao girar o aparelho.
export function QuadrosDoQueAconteceu({ aoMarcar, aoAbrirGuia, aoVerTodos }: { aoMarcar: (guiaId: string) => void; aoAbrirGuia: (guiaId: string) => void; aoVerTodos: () => void }) {
  return (
    <View style={estilos.grade}>
      {EVENTOS_DO_COMECO.map((e) => {
        const guia = getGuia(e.guiaId)!;
        const acao = acaoDoEvento(guia);
        return (
          <View key={e.guiaId} style={estilos.vaga}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${e.nome}. ${acao}`}
              style={({ pressed }) => [estilos.quadro, pressed && estilos.apertado]}
              onPress={() => (acao === 'Marcar' ? aoMarcar(guia.id) : aoAbrirGuia(guia.id))}
            >
              <Desenho nome={e.desenho} tamanho={46} corpo />
              <Text style={estilos.nome}>{e.curto ?? e.nome}</Text>
            </Pressable>
          </View>
        );
      })}
      <View style={estilos.vaga}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ver tudo o que dá pra marcar"
          style={({ pressed }) => [estilos.quadro, estilos.todos, pressed && estilos.apertado]}
          onPress={aoVerTodos}
        >
          <View style={estilos.mais}>
            <IconeMais corTraco={cor.noEscuro} tamanho={22} />
          </View>
          <Text style={[estilos.nome, estilos.nomeDeTodos]}>Ver todos</Text>
        </Pressable>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  // Quatro e meio de cada lado da vaga fazem o vão de nove; a margem devolve os da ponta.
  grade: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 9, marginHorizontal: -4.5 },
  vaga: { width: `${100 / 3}%`, paddingHorizontal: 4.5 },
  quadro: { flexGrow: 1, minHeight: 112, borderRadius: 22, backgroundColor: cor.fosco, alignItems: 'center', justifyContent: 'space-between', gap: 6, paddingHorizontal: 4, paddingTop: 14, paddingBottom: 13 },
  todos: { backgroundColor: cor.papel, borderWidth: 1.5, borderStyle: 'dashed', borderColor: cor.fracoMais },
  apertado: { opacity: 0.85 },
  mais: { width: 44, height: 44, borderRadius: 22, backgroundColor: cor.blocoLilasClaro, alignItems: 'center', justifyContent: 'center' },
  nome: { fontSize: 13.5, lineHeight: 17, fontFamily: fonte.semiNegrito, color: cor.tinta, textAlign: 'center' },
  nomeDeTodos: { color: cor.noEscuro },
});
