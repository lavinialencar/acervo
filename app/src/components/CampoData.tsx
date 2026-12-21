// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { cor, fonte, raio } from '../theme/tokens';
import { dataBr, paraDataIso } from '../logic/validadeDocumento';

// Campo de data que pode ficar vazio (validade de documento, 29/11/2026).
// Mesmo jeito do "Marcar que isso aconteceu" do guia: no navegador, o campo
// de data do próprio navegador; no Android, o calendário do sistema num
// toque; no iPhone, o calendário aberto na tela.
export function CampoData({
  valor,
  aoMudar,
  rotulo,
  textoVazio,
}: {
  valor: string | null; // AAAA-MM-DD
  aoMudar: (iso: string | null) => void;
  rotulo: string;
  textoVazio: string;
}) {
  const [aberto, setAberto] = useState(false);
  const data = valor ? new Date(valor + 'T00:00:00') : new Date();

  function aoEscolher(_e: DateTimePickerEvent, nova?: Date) {
    if (Platform.OS !== 'ios') setAberto(false);
    if (nova) aoMudar(paraDataIso(nova));
  }

  return (
    <View>
      {Platform.OS === 'web' ? (
        <input
          type="date"
          aria-label={rotulo}
          value={valor ?? ''}
          onChange={(e) => aoMudar(e.currentTarget.value || null)}
          style={{
            fontFamily: fonte.regular,
            fontSize: 15,
            padding: 12,
            borderRadius: raio.botao,
            border: `1px solid ${cor.linha}`,
            color: cor.tinta,
            backgroundColor: cor.papel,
            minHeight: 48,
            boxSizing: 'border-box',
            width: '100%',
          }}
        />
      ) : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={rotulo}
          style={estilos.campo}
          onPress={() => setAberto((a) => !a)}
        >
          <Text style={[estilos.campoTexto, !valor && estilos.campoVazio]}>{valor ? dataBr(valor) : textoVazio}</Text>
        </Pressable>
      )}
      {aberto && Platform.OS !== 'web' ? (
        <DateTimePicker
          value={data}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          locale="pt-BR"
          onChange={aoEscolher}
        />
      ) : null}
      {valor ? (
        <Pressable accessibilityRole="button" style={estilos.limpar} onPress={() => aoMudar(null)}>
          <Text style={estilos.limparTexto}>Tirar a data</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  campo: {
    minHeight: 48,
    borderRadius: raio.botao,
    borderWidth: 1,
    borderColor: cor.linha,
    backgroundColor: cor.papel,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  campoTexto: { fontSize: 15, color: cor.tinta, fontFamily: fonte.regular },
  campoVazio: { color: cor.fraco },
  // 44 de toque no celular (auditoria de 21/12/2026, item 12; eram 32).
  limpar: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  limparTexto: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.no },
});
