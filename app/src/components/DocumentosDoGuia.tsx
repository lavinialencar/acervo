// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { desenhoDoTipo } from '../logic/acervo';
import { MARGEM_DO_BLOCO, MARGEM_DO_TEXTO } from '../logic/blocos';
import { textoDosProcurados, type ItemDoGuia } from '../logic/documentosDoGuia';
import { semViuva } from '../logic/texto';
import { cor, fonte } from '../theme/tokens';
import { Desenho } from './Desenhos';
import { IconeCerto, IconeMais } from './Icones';
import { Progresso } from './Progresso';

// Os documentos do guia que dá pra conferir com o Acervo (01/01/2027, parte 156, escolha
// dela): o guardado com o visto, o que falta com o + tracejado, que já abre o documento novo
// com o tipo respondido.
export function DocumentosDoGuia<D extends { id: string; tipoDocumento?: string | null }>({
  itens,
  aoAbrir,
  aoGuardar,
}: {
  itens: ItemDoGuia<D>[];
  aoAbrir: (documentoId: string) => void;
  aoGuardar: (item: ItemDoGuia<D>) => void;
}) {
  const tem = itens.filter((i) => i.documento).length;
  return (
    <View style={estilos.secao}>
      <Text style={estilos.titulo} accessibilityRole="header">
        Documentos deste guia
      </Text>
      <Text style={estilos.conta}>{semViuva(textoDosProcurados(tem, itens.length))}</Text>
      {itens.length > 1 ? <Progresso feitos={tem} total={itens.length} style={estilos.barra} /> : null}
      <View style={[estilos.cartao, itens.length === 1 && estilos.barra]}>
        {itens.map((item, i) => {
          const { documento } = item;
          return (
            <Pressable
              key={item.nome}
              accessibilityRole="button"
              accessibilityLabel={documento ? `${item.nome}, ${item.situacao}` : `Guardar: ${item.nome}`}
              style={({ pressed }) => [estilos.linha, i > 0 && estilos.comFio, pressed && estilos.apertada]}
              onPress={() => (documento ? aoAbrir(documento.id) : aoGuardar(item))}
            >
              <Desenho nome={desenhoDoTipo(documento?.tipoDocumento ?? item.tipos[0])} tamanho={36} corpo />
              <View style={estilos.textos}>
                <Text style={estilos.nome}>{semViuva(item.nome)}</Text>
                <Text style={[estilos.situacao, !documento && estilos.falta]}>{semViuva(item.situacao)}</Text>
              </View>
              <View style={documento ? estilos.visto : estilos.mais} aria-hidden>
                {documento ? <IconeCerto corTraco={cor.noEscuro} tamanho={18} /> : <IconeMais corTraco={cor.no} tamanho={18} />}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const redondo = { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' } as const;
const estilos = StyleSheet.create({
  secao: { marginTop: 26 },
  titulo: { fontSize: 21, lineHeight: 26, fontFamily: fonte.titulo, letterSpacing: -0.4, color: cor.tinta },
  conta: { fontSize: 14.5, lineHeight: 20, fontFamily: fonte.regular, color: cor.fraco, marginTop: 4, fontVariant: ['tabular-nums'] },
  barra: { marginTop: 12 },
  cartao: { marginTop: 12, marginHorizontal: MARGEM_DO_BLOCO - MARGEM_DO_TEXTO, borderRadius: 24, backgroundColor: cor.fosco, overflow: 'hidden' },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 13, minHeight: 60, paddingHorizontal: 14, paddingVertical: 12 },
  comFio: { borderTopWidth: 1.5, borderTopColor: cor.papel },
  apertada: { backgroundColor: cor.noClaro2 },
  textos: { flex: 1, minWidth: 0 },
  nome: { fontSize: 15.5, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  situacao: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.fraco, marginTop: 1, fontVariant: ['tabular-nums'] },
  falta: { fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  visto: { ...redondo, backgroundColor: cor.blocoClaro },
  mais: { ...redondo, borderWidth: 1.5, borderStyle: 'dashed', borderColor: cor.no },
});
