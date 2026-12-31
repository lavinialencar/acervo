// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Documento } from '../db/documentos';
import { desenhoDoTipo } from '../logic/acervo';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import { corDoDocumento } from '../logic/cores';
import { essencialNoQuadro, situacaoDoGuardado, type EssencialNaTela } from '../logic/pessoas';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { cor, fonte } from '../theme/tokens';
import { Grade } from './Bloco';
import { Desenho } from './Desenhos';
import { IconeMais } from './Icones';

// Os documentos essenciais do perfil como álbum (31/12/2026, parte 155, escolha dela): o
// guardado na cor da família dele, o que falta em contorno tracejado, com o + e o "Não tem", e
// o que a pessoa não tem quieto, no cinza. Cada um no seu lugar, sempre.
export function AlbumDosEssenciais({
  itens,
  colunas,
  vao,
  aoGuardar,
  aoAbrir,
  aoMudarNaoTem,
}: {
  itens: EssencialNaTela<Documento>[];
  colunas: number;
  vao: number;
  aoGuardar: (item: EssencialNaTela<Documento>) => void;
  aoAbrir: (documentoId: string) => void;
  aoMudarNaoTem: (item: EssencialNaTela<Documento>, naoTem: boolean) => void;
}) {
  // Em 320 px o desenho encolhe pra "guardado" caber inteiro do lado dele.
  const doQuadro = (useLarguraDaTela() - 2 * MARGEM_DO_BLOCO - vao * (colunas - 1)) / colunas;
  const desenho = doQuadro < 154 ? 40 : 54;
  return (
    <Grade colunas={colunas} vao={vao}>
      {itens.map((item) => {
        const nome = <Text style={[estilos.nome, item.estado === 'nao-tem' && estilos.nomeQuieto]}>{essencialNoQuadro(item.nome)}</Text>;
        if (item.estado === 'guardado') {
          const { id, tipoDocumento, validade } = item.documento!;
          const situacao = situacaoDoGuardado(validade);
          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityLabel={`${item.nome}, ${situacao}`}
              style={({ pressed }) => [estilos.quadro, { backgroundColor: cor[corDoDocumento(tipoDocumento)] }, pressed && estilos.apertado]}
              onPress={() => aoAbrir(id)}
            >
              {nome}
              <View style={estilos.cresce} />
              <Text style={[estilos.situacao, { paddingRight: desenho + 2 }]}>{situacao}</Text>
              <View style={estilos.desenho} aria-hidden pointerEvents="none">
                <Desenho nome={desenhoDoTipo(tipoDocumento)} tamanho={desenho} corpo />
              </View>
            </Pressable>
          );
        }
        const falta = item.estado === 'falta';
        // Dois toques no mesmo quadro: o "Não tem" fica por cima do de guardar, nunca dentro dele.
        return (
          <View key={item.id} style={[estilos.quadro, falta ? estilos.vazio : estilos.quieto]}>
            {falta ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Guardar: ${item.nome}`}
                style={({ pressed }) => [estilos.guardar, pressed && estilos.guardarApertado]}
                onPress={() => aoGuardar(item)}
              />
            ) : null}
            <View pointerEvents="none">{nome}</View>
            <View style={estilos.cresce} pointerEvents="none" />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={falta ? `Não tem: ${item.nome}` : `Tem, pôr na conta: ${item.nome}`}
              style={estilos.naoTem}
              onPress={() => aoMudarNaoTem(item, falta)}
            >
              <Text style={estilos.naoTemTexto}>{falta ? 'Não tem' : 'Tem'}</Text>
            </Pressable>
            {falta ? (
              <View style={estilos.mais} aria-hidden pointerEvents="none">
                <IconeMais corTraco={cor.noEscuro} tamanho={18} />
              </View>
            ) : null}
          </View>
        );
      })}
    </Grade>
  );
}

const estilos = StyleSheet.create({
  // A borda existe em todos, na cor do fundo, pra o quadro ter o mesmo tamanho vazio e cheio.
  quadro: { flex: 1, minHeight: 126, borderRadius: 24, paddingHorizontal: 15, paddingTop: 14, paddingBottom: 13 },
  vazio: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: cor.fracoMais, backgroundColor: cor.papel, paddingHorizontal: 13.5, paddingTop: 12.5, paddingBottom: 0 },
  quieto: { backgroundColor: cor.fosco, paddingBottom: 1.5 },
  apertado: { opacity: 0.88 },
  cresce: { flexGrow: 1, minHeight: 6 },
  nome: { fontSize: 15, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.tinta },
  nomeQuieto: { color: cor.fraco },
  situacao: { fontSize: 13.5, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta, fontVariant: ['tabular-nums'] },
  desenho: { position: 'absolute', right: 13, bottom: 11 },
  guardar: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, borderRadius: 22 },
  guardarApertado: { backgroundColor: cor.fosco },
  naoTem: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center', marginLeft: -13.5, paddingLeft: 13.5, paddingRight: 14 },
  naoTemTexto: { fontSize: 13.5, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  mais: { position: 'absolute', right: 11, bottom: 11, width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: cor.blocoLilasClaro },
});
