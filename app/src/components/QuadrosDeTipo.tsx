// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { desenhoDoTipo, tipoNoQuadro } from '../logic/acervo';
import { MARGEM_DO_BLOCO, MARGEM_DO_TEXTO } from '../logic/blocos';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { cor, fonte } from '../theme/tokens';
import { Grade } from './Bloco';
import { Desenho } from './Desenhos';

// "Qual documento é?" em quadros, cada tipo com o desenho dele (31/12/2026, parte 155,
// escolha dela). Continua sendo uma escolha só entre todas: o quadro é um rádio, com o nome
// inteiro do tipo pro leitor de tela.
export function QuadrosDeTipo({
  tipos,
  valor,
  aoEscolher,
  aoVerTodos,
}: {
  tipos: readonly string[];
  valor: string;
  aoEscolher: (tipo: string) => void;
  // Só alguns tipos à vista, os da pasta vazia de onde a pessoa veio: este abre os outros.
  aoVerTodos?: () => void;
}) {
  const tela = useLarguraDaTela();
  const estreita = tela < 350;
  return (
    <View style={estilos.grade}>
      <View accessibilityRole="radiogroup" accessibilityLabel="Qual documento é">
      <Grade colunas={tela < 560 ? 2 : 3} vao={7}>
        {tipos.map((t) => {
          const ativo = t === valor;
          return (
            <Pressable
              key={t}
              accessibilityRole="radio"
              accessibilityLabel={t}
              accessibilityState={{ checked: ativo }}
              // No navegador o accessibilityState não vira aria-checked; quem volta à
              // pergunta pelo leitor de tela precisa ouvir qual está escolhido.
              aria-checked={ativo}
              style={({ pressed }) => [estilos.quadro, estreita && estilos.quadroEstreito, ativo && estilos.escolhido, pressed && estilos.apertado]}
              onPress={() => aoEscolher(t)}
            >
              <Desenho nome={desenhoDoTipo(t)} tamanho={estreita ? 26 : 31} corpo />
              <Text style={[estilos.nome, estreita && estilos.nomeEstreito, ativo && estilos.nomeEscolhido]}>{tipoNoQuadro(t)}</Text>
            </Pressable>
          );
        })}
      </Grade>
      </View>
      {aoVerTodos ? (
        <Pressable accessibilityRole="button" style={({ pressed }) => [estilos.quadro, estilos.todos, pressed && estilos.apertado]} onPress={aoVerTodos}>
          <Text style={[estilos.nome, estilos.nomeEscolhido, estilos.todosTexto]}>Ver todos os tipos</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  // Encosta na margem dos blocos, um degrau pra fora do texto.
  grade: { marginHorizontal: MARGEM_DO_BLOCO - MARGEM_DO_TEXTO },
  quadro: { flex: 1, minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 11, borderRadius: 17, backgroundColor: cor.fosco, paddingLeft: 13, paddingRight: 8, paddingVertical: 8 },
  quadroEstreito: { gap: 8, paddingLeft: 10, paddingRight: 5 },
  escolhido: { backgroundColor: cor.blocoClaro },
  apertado: { opacity: 0.85 },
  nome: { flex: 1, minWidth: 0, fontSize: 14, lineHeight: 17, fontFamily: fonte.semiNegrito, color: cor.tinta },
  nomeEstreito: { fontSize: 13, lineHeight: 16 },
  nomeEscolhido: { color: cor.noEscuro },
  todos: { flexGrow: 0, flexBasis: 'auto', marginTop: 7, backgroundColor: cor.papel, borderWidth: 1, borderColor: cor.contorno },
  todosTexto: { textAlign: 'center' },
});
