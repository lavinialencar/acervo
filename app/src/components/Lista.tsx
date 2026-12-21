// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { semViuva } from '../logic/texto';
import { cor, fonte } from '../theme/tokens';
import { marcaAberta } from '../navigation/PilhaDividida';

// Lista agrupada do app (DESIGN.md seção 7): a da aba Acervo (17/12/2026,
// direção 2) e a dos Ajustes (17/12/2026, R54 e R56). Um grupo `card` raio
// 14, fio reto de 1 px `linha` entre as linhas, o desenho de 30 px à esquerda
// do nome e o valor de agora à direita.
//
// O que vem na ponta direita (17/12/2026, parte 87, revisão do impeccable):
// a seta "›" só quando o toque abre outra tela do app, como no iPhone; nada
// quando a linha faz a ação ali mesmo (baixa o arquivo, importa, apaga). A
// linha que sai do app (abre o navegador) também vai sem nada desde 21/12/2026
// (parte 111, "nenhum botão leva seta"): a seta pra fora saiu, e o "fora" só
// diz ao leitor de tela que ela é um link.
export type Indicador = 'tela' | 'fora' | 'nenhum';

// Título do grupo em Rubik 600 18 px e caixa normal (nunca o rótulo miúdo em
// caixa alta). Com frase, ela diz em uma linha o que o grupo faz, como nos
// avisos do Craft (R56).
export function TituloDeGrupo({ titulo, frase }: { titulo: string; frase?: string }) {
  return (
    <View style={estilos.titulo}>
      <Text style={estilos.tituloTexto} accessibilityRole="header">
        {titulo}
      </Text>
      {frase ? <Text style={estilos.tituloFrase}>{semViuva(frase)}</Text> : null}
    </View>
  );
}

export function Grupo({ children }: { children: React.ReactNode }) {
  return <View style={estilos.grupo}>{children}</View>;
}

export function Linha({
  icone,
  titulo,
  frase,
  valor,
  aoTocar,
  primeira,
  perigo,
  indicador,
  aberta,
}: {
  icone?: React.ReactNode;
  titulo: string;
  frase?: string;
  valor?: string;
  aoTocar?: () => void;
  primeira?: boolean;
  // Só "Apagar todos os dados": título em âmbar, nunca vermelho (seção 2).
  perigo?: boolean;
  // Sem dizer, a linha que se toca abre outra tela (a aba Acervo inteira).
  indicador?: Indicador;
  // No computador (D3), a linha do item aberto no painel da direita.
  aberta?: boolean;
}) {
  const ponta: Indicador = indicador ?? (aoTocar ? 'tela' : 'nenhum');
  const conteudo = (
    <>
      {icone}
      <View style={estilos.linhaTexto}>
        <Text style={[estilos.linhaTitulo, perigo && estilos.linhaTituloPerigo]}>{semViuva(titulo)}</Text>
        {frase ? <Text style={estilos.linhaFrase}>{semViuva(frase)}</Text> : null}
      </View>
      {valor ? <Text style={estilos.linhaValor}>{valor}</Text> : null}
      {ponta === 'tela' ? <Text style={estilos.linhaSeta}>›</Text> : null}
    </>
  );
  const fio = !primeira && estilos.linhaComFio;
  return aoTocar ? (
    <Pressable
      accessibilityRole={ponta === 'fora' ? 'link' : 'button'}
      {...marcaAberta(aberta)}
      style={({ pressed }) => [estilos.linha, fio, pressed && estilos.linhaApertada, aberta && estilos.linhaAberta]}
      onPress={aoTocar}
    >
      {conteudo}
    </Pressable>
  ) : (
    <View style={[estilos.linha, fio]}>{conteudo}</View>
  );
}

const estilos = StyleSheet.create({
  titulo: { paddingHorizontal: 24, paddingTop: 28, paddingBottom: 10, gap: 2 },
  tituloTexto: { fontSize: 18, lineHeight: 22, fontFamily: fonte.titulo, color: cor.tinta },
  tituloFrase: { fontSize: 13.5, lineHeight: 19, fontFamily: fonte.regular, color: cor.fraco },
  grupo: {
    marginHorizontal: 24,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cor.linha,
    backgroundColor: cor.card,
    overflow: 'hidden',
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 56,
    paddingVertical: 11,
    paddingLeft: 14,
    paddingRight: 12,
  },
  linhaComFio: { borderTopWidth: 1, borderTopColor: cor.linha },
  linhaApertada: { backgroundColor: cor.fosco },
  linhaAberta: { backgroundColor: cor.noClaro },
  linhaTexto: { flex: 1, gap: 1 },
  linhaTitulo: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  linhaTituloPerigo: { color: cor.ambarTexto },
  linhaFrase: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco },
  linhaValor: { fontSize: 14, fontFamily: fonte.medio, color: cor.fraco, fontVariant: ['tabular-nums'] },
  linhaSeta: { fontSize: 20, color: cor.fraco },
});
