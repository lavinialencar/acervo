// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useEffect, useMemo, useState } from 'react';
import { Image, Modal, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { buscarDocumento } from '../db/documentos';
import type { PendenciaRow } from '../db';
import { alerta } from '../logic/alerta';
import { cartaoDoPrazo, textoDoCartao } from '../logic/cartaoDoPrazo';
import { imagemDoPrazo, type ImagemPronta } from '../logic/imagemDoPrazo';
import { semViuva } from '../logic/texto';
import { botaoPrincipal, botaoPrincipalApertado, botaoPrincipalTexto, cor, fonte, raio } from '../theme/tokens';

// Mandar um prazo como imagem (01/01/2027, parte 156, escolha dela): a prévia é a própria
// imagem que vai. O nome de quem é começa desligado. Nada passa por servidor: a imagem nasce
// no aparelho, e quem escolhe pra onde ela vai é a pessoa.
export function MandarPrazo({ visivel, pendencia, dono, aoFechar }: { visivel: boolean; pendencia: PendenciaRow; dono: string | null; aoFechar: () => void }) {
  return (
    <Modal visible={visivel} transparent animationType="fade" onRequestClose={aoFechar}>
      {visivel ? <Folha pendencia={pendencia} dono={dono} aoFechar={aoFechar} /> : null}
    </Modal>
  );
}

function Folha({ pendencia, dono, aoFechar }: { pendencia: PendenciaRow; dono: string | null; aoFechar: () => void }) {
  const margens = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const solta = width >= 700;
  const [comNome, setComNome] = useState(false);
  // Indefinido: ainda lendo o tipo do documento.
  const [tipo, setTipo] = useState<string | null | undefined>(pendencia.origem_no_id ? undefined : null);
  const [imagem, setImagem] = useState<ImagemPronta | null>(null);
  const [falhou, setFalhou] = useState(false);
  const [mandando, setMandando] = useState(false);

  useEffect(() => {
    if (!pendencia.origem_no_id) return;
    buscarDocumento(pendencia.origem_no_id).then(
      (d) => setTipo(d?.tipoDocumento ?? null),
      () => setTipo(null)
    );
  }, [pendencia.origem_no_id]);

  const cartao = useMemo(
    () => (tipo === undefined ? null : cartaoDoPrazo(pendencia, { dono: comNome ? dono : null, tipoDoDocumento: tipo })),
    [pendencia, comNome, dono, tipo]
  );

  useEffect(() => {
    if (!cartao) return;
    let vivo = true;
    let feita: ImagemPronta | null = null;
    setImagem(null);
    setFalhou(false);
    imagemDoPrazo(cartao).then(
      (i) => {
        feita = i;
        if (vivo) setImagem(i);
        else i.soltar();
      },
      () => vivo && setFalhou(true)
    );
    return () => {
      vivo = false;
      feita?.soltar();
    };
  }, [cartao]);

  async function mandar() {
    if (!imagem || mandando) return;
    setMandando(true);
    try {
      if ((await imagem.entregar()) === 'foi') aoFechar();
    } catch {
      alerta('Não deu pra mandar', 'Tente de novo.');
    } finally {
      setMandando(false);
    }
  }

  const manda = imagem?.manda ?? true;
  return (
    <View style={[estilos.tela, solta && estilos.telaLarga]}>
      <Pressable style={estilos.fundo} onPress={aoFechar} aria-hidden tabIndex={-1} />
      <View style={[estilos.folha, solta ? estilos.folhaSolta : { paddingBottom: 18 + margens.bottom }, { marginTop: margens.top + 20 }]}>
        <ScrollView contentContainerStyle={estilos.dentro}>
          <View style={estilos.alto}>
            <Text style={estilos.titulo} accessibilityRole="header">
              Mandar este prazo
            </Text>
            <Pressable accessibilityRole="button" style={({ pressed }) => [estilos.fechar, pressed && estilos.apertado]} onPress={aoFechar}>
              <Text style={estilos.fecharTexto}>Fechar</Text>
            </Pressable>
          </View>
          <Text style={estilos.frase}>{semViuva(manda ? 'Vai como imagem, pelo app que você escolher.' : 'A imagem fica no seu aparelho, e você manda por onde quiser.')}</Text>

          <View style={[estilos.previa, { aspectRatio: imagem?.proporcao ?? 350 / 300 }]}>
            {imagem && cartao ? <Image source={{ uri: imagem.uri }} style={estilos.imagem} accessibilityLabel={`A imagem que vai: ${textoDoCartao(cartao)}`} /> : null}
            {falhou ? <Text style={estilos.falhou}>{semViuva('A imagem não saiu. Feche e abra de novo.')}</Text> : null}
          </View>

          {dono ? (
            <Pressable accessibilityRole="switch" accessibilityState={{ checked: comNome }} aria-checked={comNome} style={estilos.chave} onPress={() => setComNome((c) => !c)}>
              <View style={estilos.chaveTextos}>
                <Text style={estilos.chaveTitulo}>Dizer de quem é</Text>
                <Text style={estilos.chaveFrase}>{semViuva(comNome ? `Vai com o nome: ${dono}` : 'Desligado, o nome fica com você')}</Text>
              </View>
              <View pointerEvents="none" aria-hidden>
                <Switch
                  trackColor={{ false: cor.fracoMais, true: cor.no }}
                  ios_backgroundColor={cor.fracoMais}
                  thumbColor={cor.papel}
                  value={comNome}
                  {...(Platform.OS === 'web' ? ({ activeThumbColor: cor.papel, tabIndex: -1 } as object) : null)}
                />
              </View>
            </Pressable>
          ) : null}

          <Pressable
            accessibilityRole="button"
            aria-disabled={!imagem}
            style={({ pressed }) => [botaoPrincipal, estilos.botao, pressed && botaoPrincipalApertado]}
            onPress={mandar}
          >
            <Text style={botaoPrincipalTexto}>{manda ? 'Mandar' : 'Baixar a imagem'}</Text>
          </Pressable>
        </ScrollView>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, justifyContent: 'flex-end' },
  telaLarga: { justifyContent: 'center', alignItems: 'center', padding: 24 },
  fundo: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(21, 23, 28, 0.42)' },
  folha: { flexShrink: 1, backgroundColor: cor.papel, borderTopLeftRadius: 32, borderTopRightRadius: 32, overflow: 'hidden' },
  folhaSolta: { width: 430, maxWidth: '100%', borderRadius: 32, paddingBottom: 8 },
  dentro: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 6 },
  alto: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingLeft: 4 },
  titulo: { flex: 1, fontSize: 24, lineHeight: 29, fontFamily: fonte.titulo, letterSpacing: -0.5, color: cor.tinta },
  fechar: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 4 },
  fecharTexto: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  apertado: { opacity: 0.7 },
  frase: { fontSize: 15, lineHeight: 21, fontFamily: fonte.regular, color: cor.fraco, paddingHorizontal: 4 },
  previa: { marginTop: 16, width: '100%', borderRadius: 26, overflow: 'hidden', backgroundColor: cor.fosco, alignItems: 'center', justifyContent: 'center' },
  imagem: { width: '100%', height: '100%' },
  falhou: { fontSize: 15, lineHeight: 21, fontFamily: fonte.regular, color: cor.tinta2, textAlign: 'center', padding: 24 },
  chave: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 56, marginTop: 14, paddingHorizontal: 4, borderRadius: raio.card },
  chaveTextos: { flex: 1, minWidth: 0 },
  chaveTitulo: { fontSize: 15.5, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  chaveFrase: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.fraco },
  botao: { minHeight: 56, marginTop: 16 },
});
