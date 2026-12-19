// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

// As abas que não estão na frente continuam montadas atrás da que está (o
// React Navigation guarda a rolagem e o que estava aberto). No navegador elas
// ficavam no Tab do teclado: o foco caía em botões invisíveis de outra aba.
// Achado no teste da parte 96, corrigido na parte 98 (19/12/2026): a aba que
// não está na frente fica `inert`, fora do Tab, do clique e do leitor de tela.
// Só no navegador; no app instalado o sistema já esconde as abas de trás.

type Navegacao = {
  isFocused: () => boolean;
  addListener: (evento: 'focus' | 'blur', f: () => void) => () => void;
};

export function SoNaFrente({ navigation, children }: { navigation: Navegacao; children: React.ReactNode }) {
  const ref = useRef<React.ComponentRef<typeof View>>(null);
  const [naFrente, setNaFrente] = useState(() => navigation.isFocused());

  useEffect(() => {
    const parar = [
      navigation.addListener('focus', () => setNaFrente(true)),
      navigation.addListener('blur', () => setNaFrente(false)),
    ];
    return () => parar.forEach((f) => f());
  }, [navigation]);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const el = ref.current as unknown as HTMLElement | null;
    if (!el || typeof el.toggleAttribute !== 'function') return;
    el.toggleAttribute('inert', !naFrente);
  }, [naFrente]);

  return (
    <View ref={ref} style={estilos.aba}>
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({ aba: { flex: 1 } });
