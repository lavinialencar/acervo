// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { CompositeNavigationProp, NavigatorScreenParams } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { FamiliaDocumento } from '../logic/familiaDocumento';

// Desde 01/12/2026 cada aba tem a própria pilha de telas, pra barra de abas
// ficar visível no guia, na pendência e em Documentos (DESIGN.md seção 7).
// Todas as pilhas usam esta lista; cada uma registra só as telas que abre.
export type RootStackParamList = {
  CentralInicio: undefined;
  AcervoInicio: undefined;
  GuiasInicio: undefined;
  FichaInicio: undefined;
  AjustesInicio: undefined;
  GuiaDetalhe: { guiaId: string };
  PendenciaDetalhe: { id: string };
  Sincronizacao: undefined;
  // Documentos abre inteiro, ou só uma família ou só o que vence em breve
  // (blocos e linhas da aba Acervo, 17/12/2026).
  Documentos: { familia?: FamiliaDocumento; vencendo?: boolean } | undefined;
  // A linha do tempo da Central só com os prazos da lei (bloco da aba Acervo).
  Prazos: { filtro: 'legal' };
  Documento: { id?: string };
  // Folha do + e a data em três campos (DESIGN.md seção 7, X1 e X2).
  OQueAconteceu: undefined;
  MarcarEvento: { guiaId: string };
};

export type TabParamList = {
  Central: NavigatorScreenParams<RootStackParamList> | undefined;
  Acervo: NavigatorScreenParams<RootStackParamList> | undefined;
  Guias: NavigatorScreenParams<RootStackParamList> | undefined;
  FichaEmergencia: NavigatorScreenParams<RootStackParamList> | undefined;
  Ajustes: NavigatorScreenParams<RootStackParamList> | undefined;
};

// Tela de qualquer pilha navega pra outra tela da mesma pilha
// (`navigate('PendenciaDetalhe', ...)`) e pra outra aba (`navigate('Guias')`).
// O parâmetro de tipo ficou por compatibilidade com quem já escrevia
// `NavegacaoAba<'Central'>`.
export type NavegacaoAba<_Aba extends string = string> = CompositeNavigationProp<
  NativeStackNavigationProp<RootStackParamList>,
  BottomTabNavigationProp<TabParamList>
>;
