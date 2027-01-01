// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { PessoaGuardada } from '../db/pessoas';
import { MARGEM_DO_BLOCO, MARGEM_DO_TEXTO } from '../logic/blocos';
import { DA_CASA, idadeEmTexto, parentescoNaTela } from '../logic/pessoas';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { cor, fonte } from '../theme/tokens';
import { Avatar } from './Avatar';
import { Grade } from './Bloco';
import { Desenho } from './Desenhos';
import { IconeMais } from './Icones';

// "De quem é?" em quadros (proposta 39, 01/01/2027, parte 168): um quadro por pessoa, com o rosto, o nome e a idade, e a
// casa pra "Da família". Continua sendo uma escolha só: cada quadro é um rádio, com o nome da pessoa.
export function QuadrosDePessoa({
  pessoas,
  valor,
  aoEscolher,
  apoio,
  aoCadastrar,
}: {
  pessoas: PessoaGuardada[];
  // Nulo é "Da família"; indefinido, ninguém escolhido ainda.
  valor: string | null | undefined;
  aoEscolher: (id: string | null) => void;
  // No lugar da idade, o que a pessoa precisa saber antes de tocar ("já tem data").
  apoio?: (id: string | null) => string | undefined;
  aoCadastrar?: () => void;
}) {
  const tela = useLarguraDaTela();
  const quadro = (id: string | null, nome: string, linha: string | null, rosto: React.ReactNode) => {
    const ativo = valor === id;
    return (
      <Pressable
        key={id ?? 'casa'}
        accessibilityRole="radio"
        accessibilityLabel={nome}
        accessibilityState={{ checked: ativo }}
        aria-checked={ativo}
        style={({ pressed }) => [estilos.quadro, ativo && estilos.escolhido, pressed && estilos.apertado]}
        onPress={() => aoEscolher(id)}
      >
        {rosto}
        <View>
          <Text style={estilos.nome} numberOfLines={2}>
            {nome}
          </Text>
          <Text style={estilos.linha}>{apoio?.(id) ?? linha}</Text>
        </View>
      </Pressable>
    );
  };
  return (
    <View style={estilos.grade} accessibilityRole="radiogroup" accessibilityLabel="De quem é">
      <Grade colunas={tela < 560 ? 2 : 3} vao={10}>
        {pessoas.map((p) => quadro(p.id, p.nome, idadeEmTexto(p.nascimento) ?? parentescoNaTela(p), <Avatar pessoa={p} tamanho={ROSTO} />))}
        {quadro(
          null,
          DA_CASA,
          'todo mundo',
          <View style={estilos.casa} aria-hidden>
            <Desenho nome="casa" tamanho={42} corpo />
          </View>
        )}
        {aoCadastrar ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Cadastrar outra pessoa" style={({ pressed }) => [estilos.quadro, estilos.outra, pressed && estilos.apertado]} onPress={aoCadastrar}>
            <View style={estilos.mais}>
              <IconeMais corTraco={cor.noEscuro} tamanho={26} />
            </View>
            <View>
              <Text style={estilos.nome}>Outra pessoa</Text>
              <Text style={estilos.linha}>cadastrar agora</Text>
            </View>
          </Pressable>
        ) : null}
      </Grade>
    </View>
  );
}

const ROSTO = 64;
const estilos = StyleSheet.create({
  // Encosta na margem dos blocos, um degrau pra fora do texto.
  grade: { marginHorizontal: MARGEM_DO_BLOCO - MARGEM_DO_TEXTO },
  quadro: { flex: 1, minHeight: 164, justifyContent: 'space-between', gap: 14, borderRadius: 26, borderWidth: 1.5, borderColor: cor.fosco, backgroundColor: cor.fosco, padding: 16 },
  escolhido: { backgroundColor: cor.blocoClaro, borderColor: cor.blocoClaro },
  apertado: { opacity: 0.85 },
  nome: { fontSize: 20, lineHeight: 24, fontFamily: fonte.titulo, letterSpacing: -0.4, color: cor.tinta },
  linha: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.tinta2, marginTop: 2 },
  casa: { width: ROSTO, height: ROSTO, borderRadius: ROSTO / 2, backgroundColor: cor.papel, alignItems: 'center', justifyContent: 'center' },
  outra: { backgroundColor: cor.papel, borderStyle: 'dashed', borderColor: cor.fracoMais },
  mais: { width: ROSTO, height: ROSTO, borderRadius: ROSTO / 2, backgroundColor: cor.noClaro, alignItems: 'center', justifyContent: 'center' },
});
