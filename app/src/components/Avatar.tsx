// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useFoto } from './useFoto';
import { inicialDoNome } from '../logic/pessoas';
import { cor, fonte } from '../theme/tokens';

// O rosto do perfil (24/12/2026, telas 24 e 13 do painel de referências):
// redondo, com a foto ou, sem foto, a inicial do nome. A foto é lida do banco
// aqui, uma por vez; a lista só leva o id dela.
type Dono = { nome: string; fotoId: string | null };

export function Avatar({
  pessoa,
  tamanho,
  contorno,
  fundo,
}: {
  pessoa: Dono;
  tamanho: number;
  contorno?: string;
  // Num cartão já azul (o aberto no computador), a inicial fica sobre branco.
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
        fundo ? { backgroundColor: fundo } : null,
        contorno ? { borderWidth: 2, borderColor: contorno } : null,
      ]}
    >
      {uri ? (
        <Image source={{ uri }} style={estilos.foto} resizeMode="cover" />
      ) : (
        <Text style={[estilos.inicial, { fontSize: Math.round(tamanho * 0.42), lineHeight: Math.round(tamanho * 0.56) }]}>
          {inicialDoNome(pessoa.nome)}
        </Text>
      )}
    </View>
  );
}

// Até três rostos, um por cima do outro, na linha "Pessoas e pets" da aba Acervo.
export function PilhaDeAvatares({ pessoas, fundo }: { pessoas: (Dono & { id: string })[]; fundo: string }) {
  return (
    <View style={estilos.pilha}>
      {pessoas.slice(0, 3).map((p, i) => (
        <View key={p.id} style={i > 0 && estilos.porCima}>
          <Avatar pessoa={p} tamanho={32} contorno={fundo} />
        </View>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  rosto: { backgroundColor: cor.noClaro, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  foto: { width: '100%', height: '100%' },
  inicial: { fontFamily: fonte.titulo, color: cor.noEscuro },
  pilha: { flexDirection: 'row' },
  porCima: { marginLeft: -10 },
});
