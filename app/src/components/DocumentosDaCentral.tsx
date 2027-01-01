// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { desenhoDoTipo } from '../logic/acervo';
import { corDoDocumento } from '../logic/cores';
import { tituloQueCabe } from '../logic/texto';
import { documentosDaCentral, validadeNaFrase, validadeNoPe } from '../logic/validadeDocumento';
import { cor, fonte } from '../theme/tokens';
import { Desenho } from './Desenhos';
import { RECUO_DA_LINHA, TituloDaLista } from './LinhaComQuadro';

// Os documentos embaixo do bloco azul, na Central do computador (01/01/2027, parte 164,
// escolha dela), onde sobrava metade da tela: os que vencem primeiro, na cor de cada um. Todos
// têm sempre a mesma largura; com um só, ele não estica.
const VAO = 12;
// Abaixo disso a data não cabe numa linha: entram dois.
const MENOR_CARTAO = 138;

type DocumentoDaCentral = { id: string; nome: string; tipoDocumento: string; validade?: string | null };

export function DocumentosDaCentral({
  documentos,
  largura,
  aoAbrir,
  aoVerTodos,
}: {
  documentos: DocumentoDaCentral[];
  largura: number;
  aoAbrir: (id: string) => void;
  aoVerTodos: () => void;
}) {
  if (documentos.length === 0) return null;
  const daLargura = (n: number) => Math.floor((largura - VAO * (n - 1)) / n);
  const quantos = daLargura(3) >= MENOR_CARTAO ? 3 : 2;
  const cada = daLargura(quantos);
  const sobra = documentos.length > quantos;
  return (
    <View style={estilos.tudo}>
      <View style={estilos.titulo}>
        <TituloDaLista
          titulo="Seus documentos"
          acao={sobra ? `Ver os ${documentos.length}` : undefined}
          falado={sobra ? `Ver os ${documentos.length} documentos` : undefined}
          aoTocar={aoVerTodos}
        />
      </View>
      <View style={estilos.fila}>
        {documentosDaCentral(documentos).slice(0, quantos).map((d) => {
          const { texto, letra } = tituloQueCabe(d.nome, cada - 30, 18.5);
          const { rotulo, data } = validadeNoPe(d.validade);
          return (
            <Pressable
              key={d.id}
              accessibilityRole="button"
              accessibilityLabel={`${d.nome}, ${validadeNaFrase(d.validade)}`}
              style={({ pressed }) => [estilos.cartao, { width: cada, backgroundColor: cor[corDoDocumento(d.tipoDocumento)] }, pressed && estilos.apertado]}
              onPress={() => aoAbrir(d.id)}
            >
              <Text style={[estilos.nome, { fontSize: letra, lineHeight: Math.round(letra * 1.18) }]} numberOfLines={2}>
                {texto}
              </Text>
              <View style={estilos.desenho} aria-hidden pointerEvents="none">
                <Desenho nome={desenhoDoTipo(d.tipoDocumento)} tamanho={Math.min(54, Math.round(cada * 0.38))} corpo />
              </View>
              <View>
                <Text style={estilos.rotulo}>{rotulo}</Text>
                {data ? <Text style={estilos.data}>{data}</Text> : null}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tudo: { marginTop: 14 },
  // O título encosta na borda do bloco azul, sem o recuo das linhas.
  titulo: { marginHorizontal: -RECUO_DA_LINHA },
  fila: { flexDirection: 'row', gap: VAO, marginTop: 4 },
  cartao: { height: 168, justifyContent: 'space-between', borderRadius: 24, paddingVertical: 15, paddingHorizontal: 15, overflow: 'hidden' },
  apertado: { opacity: 0.82 },
  nome: { fontFamily: fonte.titulo, letterSpacing: -0.35, color: cor.tinta },
  desenho: { position: 'absolute', right: 10, bottom: 50 },
  rotulo: { fontSize: 13, lineHeight: 17, fontFamily: fonte.regular, color: cor.tinta2 },
  data: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta, fontVariant: ['tabular-nums'] },
});
