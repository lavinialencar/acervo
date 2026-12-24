// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { StyleSheet } from 'react-native';
import { cor, fonte } from '../../theme/tokens';

// O que as telas de vacina e de saúde têm igual (DECISOES parte 133).
export const estilosDaSaude = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingBottom: 48 },
  respiro: { marginTop: 24 },
  texto: { fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta2, paddingHorizontal: 24 },
  acao: { marginHorizontal: 24, marginTop: 12 },
});
