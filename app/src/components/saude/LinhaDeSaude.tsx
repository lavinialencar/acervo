// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { fraseDoArquivado, fraseDoRegistro, type RegistroSaude } from '../../logic/saude';
import { semViuva } from '../../logic/texto';
import { dataBr } from '../../logic/validadeDocumento';
import { cor, fonte } from '../../theme/tokens';

// Um registro na lista: o nome, a frase e, na dose, o lote e a próxima data do papel, que é o que se procura no balcão.
// Quem morreu não tem próxima.
export function LinhaDeSaude({
  registro,
  primeira,
  semProxima,
  aoTocar,
}: {
  registro: RegistroSaude;
  primeira?: boolean;
  semProxima?: boolean;
  aoTocar: () => void;
}) {
  const frase = registro.arquivadoEm ? fraseDoArquivado(registro) : fraseDoRegistro(registro);
  const etiqueta = [registro.lote && `Lote ${registro.lote}`, registro.marca].filter(Boolean).join(', ');
  const receita = registro.tipo === 'remedio' ? registro.comoToma : null;
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [estilos.linha, !primeira && estilos.comFio, pressed && estilos.apertada]}
      onPress={aoTocar}
    >
      <View style={estilos.textos}>
        <Text style={estilos.nome}>{semViuva(registro.nome)}</Text>
        {frase ? <Text style={estilos.frase}>{semViuva(frase)}</Text> : null}
        {receita ? <Text style={estilos.frase}>{semViuva(receita)}</Text> : null}
        {etiqueta ? <Text style={estilos.frase}>{semViuva(etiqueta)}</Text> : null}
        {registro.proxima && !semProxima ? <Text style={estilos.proxima}>{`Próxima no papel: ${dataBr(registro.proxima)}`}</Text> : null}
      </View>
      <Text style={estilos.seta}>›</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 11, paddingLeft: 14, paddingRight: 12 },
  comFio: { borderTopWidth: 1, borderTopColor: cor.linha },
  apertada: { backgroundColor: cor.fosco },
  textos: { flex: 1, gap: 1 },
  nome: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  frase: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco, fontVariant: ['tabular-nums'] },
  proxima: { fontSize: 13, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta, fontVariant: ['tabular-nums'], marginTop: 2 },
  seta: { fontSize: 20, color: cor.fraco },
});
