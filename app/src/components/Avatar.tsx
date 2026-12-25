// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useFoto } from './useFoto';
import { inicialDoNome } from '../logic/pessoas';
import { corDaPessoa, textoSobre } from '../logic/cores';
import { cor, fonte } from '../theme/tokens';

// O rosto do perfil (24/12/2026, telas 24 e 13 do painel de referências):
// redondo, com a foto ou, sem foto, a inicial do nome. A foto é lida do banco
// aqui, uma por vez; a lista só leva o id dela.
type Dono = { nome: string; fotoId: string | null; vez: number };

export function Avatar({
  pessoa,
  tamanho,
  fundo,
}: {
  pessoa: Dono;
  tamanho: number;
  // Dentro de um bloco de cor, a inicial fica sobre branco.
  fundo?: string;
}) {
  const uri = useFoto(pessoa.fotoId);
  const forma = { width: tamanho, height: tamanho, borderRadius: tamanho / 2 };
  return (
    // O nome já está escrito ao lado: o leitor de tela não precisa ouvir de novo.
    <View
      aria-hidden
      style={[
        estilos.rosto,
        forma,
        { backgroundColor: fundo ?? cor[corDaPessoa(pessoa.vez)] },
      ]}
    >
      {uri ? (
        <Image source={{ uri }} style={estilos.foto} resizeMode="cover" />
      ) : (
        <Text style={[estilos.inicial, { fontSize: Math.round(tamanho * 0.42), lineHeight: Math.round(tamanho * 0.56) }, !fundo && { color: textoSobre(corDaPessoa(pessoa.vez)) }]}>
          {inicialDoNome(pessoa.nome)}
        </Text>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  rosto: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  foto: { width: '100%', height: '100%' },
  inicial: { fontFamily: fonte.titulo, color: cor.tinta },
});
