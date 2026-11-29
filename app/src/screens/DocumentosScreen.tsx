// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Documento, listarDocumentos } from '../db/documentos';
import { TelaErro } from '../components/TelaErro';
import { IconeMais } from '../components/Icones';
import { RootStackParamList } from '../navigation/types';
import { situacaoValidade, TomValidade } from '../logic/validadeDocumento';
import { semViuva } from '../logic/texto';
import { cor, fonte, raio, tituloDeTela } from '../theme/tokens';

// Área Documentos (29/11/2026, pedido dela: avisos e Documentos antes da
// loja; o título da loja virou "Documentos e Prazos"). Lista do que está
// guardado, com a validade dita em palavra. O nó segue a ponte do DESIGN.md:
// verde é documento em dia, âmbar é o que pede atenção, cinza é sem validade.
const COR_DO_NO: Record<TomValidade | 'sem', string> = {
  neutro: cor.verde,
  atencao: cor.ambar,
  vencido: cor.ambar,
  sem: cor.fracoMais,
};

export function DocumentosScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [carregado, setCarregado] = useState(false);
  const [erro, setErro] = useState(false);

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      setDocumentos(await listarDocumentos());
    } catch {
      setErro(true);
    } finally {
      setCarregado(true);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;

  return (
    <View style={estilos.container}>
      <FlatList
        data={documentos}
        keyExtractor={(d) => d.id}
        contentContainerStyle={estilos.lista}
        ListHeaderComponent={
          <View style={estilos.cabecalho}>
            <Text style={estilos.titulo}>Seus documentos.</Text>
            <Text style={estilos.subtitulo}>{semViuva('Foto, PDF e validade, guardados só neste aparelho.')}</Text>
          </View>
        }
        ListEmptyComponent={
          carregado ? (
            <View style={estilos.vazio}>
              <Text style={estilos.vazioTexto}>Nenhum documento guardado.</Text>
              <Text style={estilos.vazioSubtexto}>
                {semViuva('Toque no + pra guardar a foto do RG, da CNH ou de uma certidão. Com a validade anotada, o Acervo avisa 30 dias antes.')}
              </Text>
            </View>
          ) : undefined
        }
        renderItem={({ item }) => {
          const situacao = situacaoValidade(item.validade);
          const tom = situacao?.tom ?? 'sem';
          const qtd = item.arquivos.length;
          return (
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [estilos.cartao, pressed && estilos.cartaoApertado]}
              onPress={() => navigation.navigate('Documento', { id: item.id })}
            >
              <View style={[estilos.no, { backgroundColor: COR_DO_NO[tom] }]} />
              <View style={estilos.cartaoTexto}>
                <Text style={estilos.cartaoTitulo}>{semViuva(item.nome)}</Text>
                {item.tipoDocumento && item.tipoDocumento !== item.nome && item.tipoDocumento !== 'Outro' ? (
                  <Text style={estilos.cartaoTipo}>{item.tipoDocumento}</Text>
                ) : null}
                <View style={estilos.cartaoRodape}>
                  {situacao ? (
                    tom === 'neutro' ? (
                      <Text style={estilos.validade}>{situacao.texto}</Text>
                    ) : (
                      <View style={estilos.selo}>
                        <Text style={estilos.seloTexto}>{situacao.texto}</Text>
                      </View>
                    )
                  ) : (
                    <Text style={estilos.validade}>sem validade</Text>
                  )}
                  <Text style={estilos.anexos}>{qtd === 0 ? 'sem arquivo' : qtd === 1 ? '1 arquivo' : `${qtd} arquivos`}</Text>
                </View>
              </View>
            </Pressable>
          );
        }}
      />

      {/* O + desta tela guarda um documento novo (DESIGN.md V2, seção 7: um
          por tela, o único botão cheio). */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Guardar documento"
        style={({ pressed }) => [estilos.mais, pressed && { backgroundColor: cor.noEscuro }]}
        onPress={() => navigation.navigate('Documento', {})}
      >
        <IconeMais corTraco={cor.papel} tamanho={30} />
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  lista: { paddingBottom: 104, flexGrow: 1 },
  cabecalho: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 12 },
  titulo: tituloDeTela,
  subtitulo: { fontSize: 14, color: cor.fraco, marginTop: 6, lineHeight: 20 },
  vazio: { alignItems: 'center', paddingHorizontal: 32, paddingTop: 96 },
  vazioTexto: { fontSize: 16, fontFamily: fonte.semiNegrito, color: cor.tinta },
  vazioSubtexto: { fontSize: 14, color: cor.fraco, marginTop: 6, textAlign: 'center', lineHeight: 20 },
  cartao: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: raio.card,
    backgroundColor: cor.card,
    borderWidth: 1,
    borderColor: cor.linha,
  },
  cartaoApertado: { backgroundColor: cor.fosco },
  no: { width: 10, height: 10, borderRadius: 5, marginTop: 5 },
  cartaoTexto: { flex: 1 },
  cartaoTitulo: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.tinta, lineHeight: 20 },
  cartaoTipo: { fontSize: 13, color: cor.fraco, marginTop: 2, lineHeight: 18 },
  cartaoRodape: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8, flexWrap: 'wrap' },
  validade: { fontSize: 12, fontFamily: fonte.semiNegrito, color: cor.fraco, fontVariant: ['tabular-nums'] },
  selo: { backgroundColor: cor.ambarClaro, borderRadius: raio.selo, paddingHorizontal: 8, paddingVertical: 3 },
  seloTexto: { fontSize: 11, fontFamily: fonte.negrito, color: cor.ambarTexto, fontVariant: ['tabular-nums'] },
  anexos: { fontSize: 12, color: cor.fraco },
  mais: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: cor.no,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
