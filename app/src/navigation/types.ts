// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type TabParamList = {
  Central: undefined;
  Guias: undefined;
  FichaEmergencia: undefined;
  Ajustes: undefined;
};

export type RootStackParamList = {
  Abas: { screen?: keyof TabParamList } | undefined;
  GuiaDetalhe: { guiaId: string };
  PendenciaDetalhe: { id: string };
  Sincronizacao: undefined;
  Documentos: undefined;
  Documento: { id?: string };
};

// Tela dentro de uma aba precisa navegar tanto pra outra aba (mesmo nível)
// quanto pra tela empilhada por cima das abas (GuiaDetalhe, PendenciaDetalhe,
// Sincronizacao) — por isso o tipo composto, em vez de só BottomTabNavigationProp.
export type NavegacaoAba<T extends keyof TabParamList> = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, T>,
  NativeStackNavigationProp<RootStackParamList>
>;
