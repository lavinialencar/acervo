// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Tela de bloqueio no iOS: widget nativo de verdade (WidgetKit, família
// accessoryRectangular/accessoryInline), ver targets/widget/widgets.swift.
// Esse módulo só escreve no App Group compartilhado; quem lê e desenha é o
// Swift do widget. Nada daqui roda no Android (ver fichaEmergencia.ts, que
// usa notificação fixa em vez de widget).
import { Platform } from 'react-native';
import { ExtensionStorage } from '@bacons/apple-targets';

const GRUPO_APP = 'group.br.com.lavinialencar.acervo';

export interface DadosFichaParaWidget {
  ativa: boolean;
  nome?: string;
  tipoSanguineo?: string;
  contatoNome?: string;
  contatoTelefone?: string;
}

export function atualizarWidgetFichaEmergencia(dados: DadosFichaParaWidget): void {
  if (Platform.OS !== 'ios') return; // Android usa notificação fixa, ver fichaEmergencia.ts

  const armazenamento = new ExtensionStorage(GRUPO_APP);
  armazenamento.set('fichaAtiva', dados.ativa ? 1 : 0);
  armazenamento.set('fichaNome', dados.nome ?? '');
  armazenamento.set('fichaTipoSanguineo', dados.tipoSanguineo ?? '');
  armazenamento.set('fichaContatoNome', dados.contatoNome ?? '');
  armazenamento.set('fichaContatoTelefone', dados.contatoTelefone ?? '');
  ExtensionStorage.reloadWidget();
}
