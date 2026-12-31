// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import { contornoDaPasta } from '../logic/contornoDaPasta';
import type { PastaVazia } from '../logic/pessoas';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { cor, fonte } from '../theme/tokens';
import { IconeMais } from './Icones';
import { FORMA_DA_PASTA } from './PastaDeDocumentos';

// O perfil sem documento nenhum (parte 155): as pastas dele, empilhadas como as cheias e em
// contorno tracejado. A pasta toda é o botão, e abre o documento novo já nos tipos dela.
const ALTURA = 142;
const A_VISTA = 96;
const DA_ULTIMA = 106;
const TRACO = 1.5;

export function PastasVazias({ pastas, aoTocar }: { pastas: PastaVazia[]; aoTocar: (pasta: PastaVazia) => void }) {
  const l = useLarguraDaTela() - 2 * MARGEM_DO_BLOCO;
  return (
    <View style={estilos.pilha}>
      {pastas.map((pasta, i) => {
        const h = i === pastas.length - 1 ? DA_ULTIMA : ALTURA;
        return (
          <Pressable
            key={pasta.nome}
            accessibilityRole="button"
            accessibilityLabel={`Guardar em ${pasta.nome}: ${pasta.frase}`}
            style={[{ height: h }, i > 0 && estilos.empilhada]}
            onPress={() => aoTocar(pasta)}
          >
            {({ pressed }) => (
              <>
                <Svg width={l} height={h} viewBox={`0 0 ${l} ${h}`} style={estilos.forma}>
                  <Path
                    d={contornoDaPasta(l, h, { ...FORMA_DA_PASTA, folga: TRACO / 2 })}
                    fill={pressed ? cor.fosco : cor.papel}
                    stroke={cor.fracoMais}
                    strokeWidth={TRACO}
                    strokeDasharray="5 5"
                  />
                </Svg>
                <View style={estilos.dentro}>
                  <View style={estilos.textos}>
                    <Text style={estilos.nome} numberOfLines={1}>
                      {pasta.nome}
                    </Text>
                    <Text style={estilos.frase} numberOfLines={2}>
                      {pasta.frase}
                    </Text>
                  </View>
                  <View style={estilos.mais} aria-hidden>
                    <IconeMais corTraco={cor.noEscuro} tamanho={18} />
                  </View>
                </View>
              </>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  pilha: { marginHorizontal: MARGEM_DO_BLOCO, marginTop: 4 },
  empilhada: { marginTop: A_VISTA - ALTURA },
  forma: { position: 'absolute', left: 0, top: 0 },
  dentro: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingTop: 18, paddingLeft: 18, paddingRight: 16 },
  textos: { flex: 1, minWidth: 0 },
  nome: { fontSize: 20, lineHeight: 24, fontFamily: fonte.titulo, letterSpacing: -0.4, color: cor.tinta },
  frase: { fontSize: 14, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco, marginTop: 4 },
  // Desce da aba pro corpo, onde a pasta tem a largura toda.
  mais: { width: 36, height: 36, borderRadius: 18, marginTop: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: cor.blocoLilasClaro },
});
