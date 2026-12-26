// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { PessoaGuardada } from '../../db/pessoas';
import { MARGEM_DO_BLOCO } from '../../logic/blocos';
import { parentescoNaTela } from '../../logic/pessoas';
import { semViuva } from '../../logic/texto';
import { dataBr } from '../../logic/validadeDocumento';
import { cor, fonte, raio, tituloDeTela } from '../../theme/tokens';
import { Avatar } from '../Avatar';

// O título da tela e, embaixo, de quem ela é: o cartão da carteirinha (tela 9 do painel).
export function TopoDoPerfil({ titulo, pessoa }: { titulo: string; pessoa: PessoaGuardada }) {
  const linha = [
    pessoa.perfil === 'titular' ? null : parentescoNaTela(pessoa),
    pessoa.nascimento ? `nascimento em ${dataBr(pessoa.nascimento)}` : null,
  ]
    .filter(Boolean)
    .join(', ');
  return (
    <View style={estilos.topo}>
      <Text style={estilos.titulo} accessibilityRole="header">
        {titulo}
      </Text>
      <View style={estilos.cartao}>
        <Avatar pessoa={pessoa} tamanho={56} fundo={cor.papel} />
        <View style={estilos.textos}>
          <Text style={estilos.nome}>{semViuva(pessoa.nome)}</Text>
          {linha ? <Text style={estilos.linha}>{semViuva(linha[0].toUpperCase() + linha.slice(1))}</Text> : null}
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  topo: { paddingHorizontal: MARGEM_DO_BLOCO, paddingTop: 16 },
  titulo: { ...tituloDeTela, paddingHorizontal: 24 - MARGEM_DO_BLOCO },
  // Na mesma margem dos cartões de baixo (até 25/12/2026 era 8 px mais estreito).
  cartao: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 16, padding: 16, borderRadius: raio.blocoCor, backgroundColor: cor.blocoLilasClaro },
  textos: { flex: 1, gap: 2 },
  nome: { fontSize: 18, lineHeight: 23, fontFamily: fonte.titulo, color: cor.tinta },
  linha: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.tinta2 },
});
