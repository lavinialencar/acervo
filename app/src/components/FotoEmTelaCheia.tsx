// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useEffect, useRef, useState } from 'react';
import { Image, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View, type LayoutChangeEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { alerta } from '../logic/alerta';
import { copiar, podeCopiar } from '../logic/copiar';
import { fotoQueCabe } from '../logic/fotoQueCabe';
import { semViuva } from '../logic/texto';
import { cor, fonte, raio } from '../theme/tokens';
import { useFoto } from './useFoto';

// O que o navegador mostra num <img>. HEIC e PDF continuam abrindo como arquivo.
const MOSTRA = ['image/jpeg', 'image/png', 'image/webp'];
export const ehFotoQueAbre = (a: { mime: string }): boolean => MOSTRA.includes(a.mime);

const TEMPO_DO_COPIADO = 2500;

// A foto do documento na tela inteira (01/01/2027, parte 156, escolha dela), pra ler e copiar
// no balcão. Só abre com toque: a capa continua com o desenho. Foto deitada vira em pé pra
// ocupar a tela do celular. Com frente e verso (parte 168), o alto diz qual das duas está na tela.
export function FotoEmTelaCheia({
  visivel,
  nome,
  fotos,
  numero,
  identifica,
  aoFechar,
}: {
  visivel: boolean;
  nome: string;
  fotos: { id: string; face?: string }[];
  numero: string;
  // Documento com que se identifica alguém: a foto não substitui o papel.
  identifica: boolean;
  aoFechar: () => void;
}) {
  return (
    <Modal visible={visivel} animationType="fade" onRequestClose={aoFechar}>
      {visivel ? <Dentro nome={nome} fotos={fotos} numero={numero} identifica={identifica} aoFechar={aoFechar} /> : null}
    </Modal>
  );
}

function Dentro({ nome, fotos, numero, identifica, aoFechar }: { nome: string; fotos: { id: string; face?: string }[]; numero: string; identifica: boolean; aoFechar: () => void }) {
  const margens = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const trilho = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [vez, setVez] = useState(0);
  const [lugar, setLugar] = useState<{ largura: number; altura: number } | null>(null);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    if (!copiado) return;
    const t = setTimeout(() => setCopiado(false), TEMPO_DO_COPIADO);
    return () => clearTimeout(t);
  }, [copiado]);

  const ir = (i: number) => {
    if (i < 0 || i >= fotos.length || !lugar) return;
    setVez(i);
    trilho.current?.scrollTo({ x: i * lugar.largura, animated: true });
  };
  // No computador não tem como arrastar: as setas do teclado passam a foto.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const janela = globalThis as any;
    const tecla = (e: { key: string }) => (e.key === 'ArrowRight' ? ir(vez + 1) : e.key === 'ArrowLeft' ? ir(vez - 1) : undefined);
    janela.addEventListener('keydown', tecla);
    return () => janela.removeEventListener('keydown', tecla);
  });
  // Girou o aparelho: a mesma foto continua na tela.
  const largura = lugar?.largura;
  useEffect(() => {
    if (largura) trilho.current?.scrollTo({ x: vez * largura, animated: false });
    // Só quando a largura muda.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [largura]);

  async function aoCopiar() {
    if (await copiar(numero)) setCopiado(true);
    else alerta('Não deu pra copiar', 'Segure o dedo no número pra selecionar.');
  }

  const medir = (e: LayoutChangeEvent) => {
    const { width: l, height: a } = e.nativeEvent.layout;
    setLugar((antes) => (antes?.largura === l && antes.altura === a ? antes : { largura: l, altura: a }));
  };

  return (
    <View style={[estilos.tela, { paddingTop: margens.top + 14, paddingBottom: margens.bottom + 18 }]}>
      <View style={estilos.alto}>
        <Text style={estilos.altoTexto} numberOfLines={2} accessibilityRole="header">
          {fotos.length > 1 ? `${nome}, ${fotos[vez].face?.toLowerCase() ?? `${vez + 1} de ${fotos.length}`}` : nome}
        </Text>
        <Pressable accessibilityRole="button" style={({ pressed }) => [estilos.botao, pressed && estilos.botaoApertado]} onPress={aoFechar}>
          <Text style={estilos.botaoTexto}>Fechar</Text>
        </Pressable>
      </View>

      <View style={estilos.lugar} onLayout={medir}>
        {lugar ? (
          <ScrollView
            ref={trilho}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={32}
            onScroll={(e) => setVez(Math.min(fotos.length - 1, Math.max(0, Math.round(e.nativeEvent.contentOffset.x / lugar.largura))))}
          >
            {fotos.map((f, i) => (
              <Foto key={f.id} id={f.id} lugar={lugar} rotulo={fotos.length > 1 ? `Foto ${i + 1} de ${nome}` : `Foto de ${nome}`} />
            ))}
          </ScrollView>
        ) : null}
      </View>

      {fotos.length > 1 ? (
        <View style={estilos.pontos}>
          {fotos.map((f, i) => (
            <Pressable key={f.id} accessibilityRole="button" accessibilityLabel={`Ver a foto ${i + 1}`} aria-pressed={i === vez} style={estilos.pontoToque} onPress={() => ir(i)}>
              <View style={[estilos.ponto, i === vez && estilos.pontoDaVez]} />
            </Pressable>
          ))}
        </View>
      ) : null}

      <View style={[estilos.pe, width >= 700 && estilos.peLargo]}>
        {numero ? (
          <View style={estilos.numeroCaixa}>
            <View style={estilos.numeroTextos}>
              <Text style={estilos.numeroRotulo}>Número</Text>
              <Text style={estilos.numero} selectable>
                {numero}
              </Text>
            </View>
            {podeCopiar() ? (
              <Pressable accessibilityRole="button" accessibilityLabel={copiado ? 'Copiado' : 'Copiar o número'} style={({ pressed }) => [estilos.botao, pressed && estilos.botaoApertado]} onPress={aoCopiar}>
                <Text style={estilos.botaoTexto} aria-live="polite">
                  {copiado ? 'Copiado' : 'Copiar'}
                </Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}
        <Text style={estilos.aviso}>{semViuva(identifica ? 'Pra conferir e preencher. Pra se identificar, vale o papel ou o app oficial.' : 'Pra conferir e preencher.')}</Text>
      </View>
    </View>
  );
}

function Foto({ id, lugar, rotulo }: { id: string; lugar: { largura: number; altura: number }; rotulo: string }) {
  const uri = useFoto(id);
  const [tamanho, setTamanho] = useState<{ largura: number; altura: number } | null>(null);
  const [falhou, setFalhou] = useState(false);
  useEffect(() => {
    if (!uri) return;
    let vivo = true;
    Image.getSize(
      uri,
      (largura, altura) => vivo && setTamanho({ largura, altura }),
      () => vivo && setFalhou(true)
    );
    return () => {
      vivo = false;
    };
  }, [uri]);
  const medida = tamanho ? fotoQueCabe(tamanho, { largura: lugar.largura - 32, altura: lugar.altura - 24 }) : null;
  return (
    <View style={[estilos.pagina, { width: lugar.largura, height: lugar.altura }]}>
      {falhou ? <Text style={estilos.aviso}>Não deu pra mostrar esta foto.</Text> : null}
      {uri && medida ? (
        <Image
          source={{ uri }}
          accessibilityLabel={rotulo}
          resizeMode="contain"
          style={[estilos.foto, { width: medida.largura, height: medida.altura }, medida.girada && estilos.girada]}
        />
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.blocoNoite },
  alto: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16, paddingHorizontal: 20 },
  altoTexto: { flex: 1, fontSize: 16, lineHeight: 21, fontFamily: fonte.semiNegrito, color: cor.papel, fontVariant: ['tabular-nums'] },
  botao: { minHeight: 44, justifyContent: 'center', borderRadius: raio.botao, backgroundColor: cor.papel, paddingHorizontal: 20 },
  botaoApertado: { backgroundColor: cor.noClaro2 },
  botaoTexto: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  lugar: { flex: 1, minHeight: 0, marginTop: 8 },
  pagina: { alignItems: 'center', justifyContent: 'center' },
  foto: { borderRadius: 16 },
  girada: { transform: [{ rotate: '90deg' }] },
  pontos: { flexDirection: 'row', justifyContent: 'center' },
  pontoToque: { minWidth: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  ponto: { width: 8, height: 8, borderRadius: 4, backgroundColor: cor.blocoMedio },
  pontoDaVez: { width: 22, backgroundColor: cor.papel },
  pe: { paddingHorizontal: 20, paddingTop: 6, gap: 14 },
  peLargo: { width: 520, maxWidth: '100%', alignSelf: 'center' },
  numeroCaixa: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 24, backgroundColor: cor.noEscuro, paddingVertical: 10, paddingLeft: 18, paddingRight: 10 },
  numeroTextos: { flex: 1, minWidth: 0 },
  numeroRotulo: { fontSize: 13.5, lineHeight: 18, fontFamily: fonte.regular, color: cor.blocoClaro },
  numero: { fontSize: 19, lineHeight: 25, fontFamily: fonte.titulo, letterSpacing: 0.2, color: cor.papel, fontVariant: ['tabular-nums'] },
  aviso: { fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.blocoClaro, textAlign: 'center' },
});
