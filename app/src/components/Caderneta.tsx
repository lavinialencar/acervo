// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import type { CorDeBloco, CorDeDocumento } from '../logic/cores';
import { cor, fonte, raio } from '../theme/tokens';
import { DesenhoDocumento } from './Desenhos';
import { IconeMais } from './Icones';
import { useFoto, type FotoDaTela } from './useFoto';

export type Pagina = {
  chave: string;
  nome: string;
  // Nulo é página vazia, à espera da foto.
  foto: FotoDaTela | null;
  rotulo: string;
  // Sem ação, a página vazia só mostra que falta (na importação, sem outro arquivo pra juntar).
  aoTocar?: () => void;
};

// Frente e verso como caderneta aberta (proposta 41, 01/01/2027, parte 168): duas páginas brancas coladas na dobra, dentro
// de um bloco de cor. Vazia, a página tem as linhas e o +; com foto, a foto ocupa a página. Da terceira em diante, outra
// caderneta aberta embaixo, no mesmo bloco, e a página que sobra não estica.
// `baixa`: só o convite pra pôr a foto, sem as linhas, na tela em que ela divide espaço com o resto.
export function Caderneta({ paginas, fundo = 'blocoCeu', baixa, style }: { paginas: Pagina[]; fundo?: CorDeBloco | CorDeDocumento; baixa?: boolean; style?: StyleProp<ViewStyle> }) {
  const abertas: Pagina[][] = [];
  for (let i = 0; i < paginas.length; i += 2) abertas.push(paginas.slice(i, i + 2));
  return (
    <View style={[estilos.capa, { backgroundColor: cor[fundo] }, style]}>
      {abertas.map((par) => (
        <View key={par[0].chave} style={estilos.aberta}>
          {par.map((p, i) => (p.foto ? <ComFoto key={p.chave} pagina={p} lado={i} /> : <Vazia key={p.chave} pagina={p} lado={i} baixa={baixa} />))}
          {par.length === 1 ? <View style={estilos.sobra} /> : null}
        </View>
      ))}
    </View>
  );
}

function Vazia({ pagina, lado, baixa }: { pagina: Pagina; lado: number; baixa?: boolean }) {
  const dentro = (
    <>
      <View>
        <Text style={estilos.nome}>{pagina.nome}</Text>
        {(baixa ? [] : LINHAS).map((width) => (
          <View key={width} style={[estilos.linha, { width }]} />
        ))}
      </View>
      {pagina.aoTocar ? (
        <View style={estilos.mais}>
          <IconeMais corTraco={cor.noEscuro} tamanho={22} />
        </View>
      ) : null}
    </>
  );
  const forma = [estilos.pagina, estilos.vazia, baixa && estilos.baixa, lado ? estilos.direita : estilos.esquerda];
  if (!pagina.aoTocar) return <View style={forma}>{dentro}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={pagina.rotulo} style={({ pressed }) => [...forma, pressed && estilos.apertada]} onPress={pagina.aoTocar}>
      {dentro}
    </Pressable>
  );
}

function ComFoto({ pagina, lado }: { pagina: Pagina; lado: number }) {
  const uri = useFoto(pagina.foto);
  const [falhou, setFalhou] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={pagina.rotulo}
      style={({ pressed }) => [estilos.pagina, lado ? estilos.direita : estilos.esquerda, pressed && estilos.apertada]}
      onPress={pagina.aoTocar}
    >
      <View style={estilos.foto}>
        {uri && !falhou ? (
          <Image source={{ uri }} style={estilos.imagem} resizeMode="cover" onError={() => setFalhou(true)} />
        ) : (
          <DesenhoDocumento corTraco={cor.fraco} corNo={cor.fracoMais} tamanho={64} />
        )}
      </View>
      <Text style={[estilos.nome, estilos.nomeDaFoto]}>{pagina.nome}</Text>
    </Pressable>
  );
}

const LINHAS = ['86%', '70%', '78%'] as const;
const FORA = 18;
const DOBRA = 6;
const estilos = StyleSheet.create({
  capa: { borderRadius: raio.blocoCor, padding: 12, gap: 10 },
  aberta: { flexDirection: 'row', gap: 4 },
  pagina: { flex: 1, minWidth: 0, height: 216, backgroundColor: cor.papel, overflow: 'hidden' },
  esquerda: { borderTopLeftRadius: FORA, borderBottomLeftRadius: FORA, borderTopRightRadius: DOBRA, borderBottomRightRadius: DOBRA },
  direita: { borderTopLeftRadius: DOBRA, borderBottomLeftRadius: DOBRA, borderTopRightRadius: FORA, borderBottomRightRadius: FORA },
  sobra: { flex: 1 },
  vazia: { justifyContent: 'space-between', padding: 14 },
  baixa: { height: 104, paddingTop: 11, paddingBottom: 10, paddingRight: 10 },
  apertada: { opacity: 0.85 },
  nome: { fontSize: 17, lineHeight: 22, fontFamily: fonte.titulo, letterSpacing: -0.25, color: cor.tinta },
  nomeDaFoto: { paddingHorizontal: 14, paddingVertical: 10 },
  linha: { height: 1.5, backgroundColor: cor.linha, marginTop: 13 },
  mais: { alignSelf: 'flex-end', width: 44, height: 44, borderRadius: 22, backgroundColor: cor.noClaro, alignItems: 'center', justifyContent: 'center' },
  foto: { flex: 1, minHeight: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: cor.fosco },
  imagem: { width: '100%', height: '100%' },
});
