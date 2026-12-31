// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useEffect, useState } from 'react';
import { Keyboard, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconeBarra, type NomeIconeBarra } from './IconeBarra';
import { useBarraLateral } from '../navigation/PilhaDividida';
import { cor, fonte, raio } from '../theme/tokens';

// A barra de baixo (24/12/2026, parte 139): branca, solta da borda, por cima da
// tela. A aba aberta é uma cápsula azul clara (parte 153) com o ícone cheio e o nome; as outras têm
// só o ícone clássico, e o nome vai pro leitor de tela. É o único lugar do app com
// sombra, porque é o único que fica por cima do conteúdo.
const ALTURA = 66;
const FOLGA = 12;

export function BarraFlutuante({
  state,
  navigation,
  icones,
  nomes,
}: BottomTabBarProps & { icones: Record<string, NomeIconeBarra>; nomes: Record<string, string> }) {
  const embaixo = useSafeAreaInsets().bottom;
  const teclado = useTecladoAberto();
  // Em 320 as cinco abas de 44 e o nome da aberta só cabem com menos borda.
  const estreito = useWindowDimensions().width < 350;
  if (teclado) return null;
  return (
    <View style={[estilos.fora, { bottom: Math.max(FOLGA, embaixo) }, estreito && estilos.foraEstreito]} pointerEvents="box-none">
      <View style={estilos.barra} accessibilityRole="tablist">
        {state.routes.map((rota, i) => {
          const aberta = state.index === i;
          return (
            <Pressable
              key={rota.key}
              accessibilityRole="tab"
              accessibilityLabel={nomes[rota.name]}
              aria-selected={aberta}
              style={({ pressed }) => [estilos.aba, aberta && estilos.abaAberta, aberta && estreito && estilos.abaAbertaEstreita, pressed && !aberta && estilos.abaApertada]}
              onPress={() => {
                const evento = navigation.emit({ type: 'tabPress', target: rota.key, canPreventDefault: true });
                if (!aberta && !evento.defaultPrevented) {
                  navigation.dispatch({ ...CommonActions.navigate(rota.name, rota.params), target: state.key });
                }
              }}
              onLongPress={() => navigation.emit({ type: 'tabLongPress', target: rota.key })}
            >
              <IconeBarra nome={icones[rota.name]} corTraco={aberta ? cor.noEscuro : cor.tinta} cheio={aberta} />
              {aberta ? (
                <Text style={estilos.nome} numberOfLines={1}>
                  {nomes[rota.name]}
                </Text>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

// No app de loja o teclado empurra a barra pra cima dele: ela sai enquanto se
// digita. No navegador o teclado abre por cima da página, e a barra fica onde está.
function useTecladoAberto(): boolean {
  const [aberto, setAberto] = useState(false);
  useEffect(() => {
    if (Platform.OS === 'web') return;
    const abriu = Keyboard.addListener('keyboardDidShow', () => setAberto(true));
    const fechou = Keyboard.addListener('keyboardDidHide', () => setAberto(false));
    return () => {
      abriu.remove();
      fechou.remove();
    };
  }, []);
  return aberto;
}

// A barra cobre o pé da tela. Isto vai no fim de toda tela que rola, pra o último
// item parar acima dela; com a barra lateral não há o que cobrir.
export function EspacoDaBarra() {
  const embaixo = useSafeAreaInsets().bottom;
  if (useBarraLateral()) return null;
  return <View style={{ height: ALTURA + Math.max(FOLGA, embaixo) + 4 }} />;
}

const estilos = StyleSheet.create({
  fora: { position: 'absolute', left: 0, right: 0, alignItems: 'center', paddingHorizontal: 14 },
  foraEstreito: { paddingHorizontal: 8 },
  barra: {
    width: '100%',
    // Deitado ou em tela larga a barra fica do tamanho de um celular, no meio.
    maxWidth: 440,
    height: ALTURA,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 8,
    borderRadius: raio.botao,
    backgroundColor: cor.papel,
    boxShadow: '0 6px 24px rgba(21, 23, 28, 0.16), 0 1px 3px rgba(21, 23, 28, 0.08)',
  },
  aba: { flexGrow: 1, minWidth: 44, height: 50, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', borderRadius: raio.botao },
  abaAberta: { flexGrow: 0, paddingHorizontal: 16, backgroundColor: cor.blocoClaro },
  abaAbertaEstreita: { paddingHorizontal: 12 },
  abaApertada: { backgroundColor: cor.fosco },
  nome: { fontSize: 14, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
});
