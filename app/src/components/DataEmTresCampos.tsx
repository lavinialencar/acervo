// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, Text, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';
import type { CampoDaData } from '../logic/dataTresCampos';
import { cor, fonte, raio } from '../theme/tokens';

// Data em três campos (DESIGN.md seção 7, X2, 30/11/2026): dia, mês e ano
// (64, 64 e 96 px), pílula com contorno fino (parte 142), teclado de número e, embaixo, o
// exemplo ou o erro. Um componente só desde 21/12/2026, pra Marcar evento e a
// validade do documento no navegador terem o mesmo campo. O teclado nunca
// pula de campo sozinho: quem passa pro próximo é a pessoa.
// O campo que o erro aponta ganha contorno de 2,5 em tinta (sem vermelho) e
// aria-invalid, ligado à frase do erro (auditoria de 21/12/2026, item 17).

const NOME: Record<CampoDaData, string> = { dia: 'Dia', mes: 'Mês', ano: 'Ano' };
const LARGURA: Record<CampoDaData, number> = { dia: 64, mes: 64, ano: 96 };
const ORDEM: CampoDaData[] = ['dia', 'mes', 'ano'];

export function DataEmTresCampos({
  valores,
  aoMudar,
  erro,
  campoErrado,
  dica,
  rotulo,
  idDoErro,
  refDia,
  style,
}: {
  valores: Record<CampoDaData, string>;
  aoMudar: (campo: CampoDaData, valor: string) => void;
  // Frase do erro, quando a tela decide mostrar; sem erro, vai a dica.
  erro?: string;
  campoErrado?: CampoDaData;
  dica?: string;
  // Começo do nome falado de cada campo ("Validade do documento, dia").
  rotulo?: string;
  idDoErro: string;
  refDia?: React.Ref<React.ComponentRef<typeof TextInput>>;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[estilos.bloco, style]}>
      <View style={estilos.campos}>
        {ORDEM.map((campo) => {
          const errado = Boolean(erro) && campoErrado === campo;
          return (
            <View key={campo} style={estilos.campo}>
              <Text style={estilos.rotulo}>{NOME[campo]}</Text>
              <TextInput
                ref={campo === 'dia' ? refDia : undefined}
                accessibilityLabel={rotulo ? `${rotulo}, ${NOME[campo].toLowerCase()}` : NOME[campo]}
                {...((errado ? { 'aria-invalid': true, 'aria-describedby': idDoErro } : {}) as object)}
                style={[estilos.entrada, { width: LARGURA[campo] }, errado && estilos.entradaErrada]}
                value={valores[campo]}
                onChangeText={(v) => aoMudar(campo, v.replace(/\D/g, ''))}
                keyboardType="number-pad"
                inputMode="numeric"
                maxLength={campo === 'ano' ? 4 : 2}
              />
            </View>
          );
        })}
      </View>
      {erro ? (
        <Text nativeID={idDoErro} style={estilos.erro} accessibilityLiveRegion="polite">
          {erro}
        </Text>
      ) : dica ? (
        <Text style={estilos.dica}>{dica}</Text>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  bloco: { gap: 10 },
  campos: { flexDirection: 'row', gap: 10 },
  campo: { gap: 4 },
  rotulo: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.tinta },
  // 44 de toque no celular (auditoria de 21/12/2026, item 12; eram 43).
  entrada: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: cor.fracoMais,
    borderRadius: raio.botao,
    paddingHorizontal: 10,
    paddingVertical: 10,
    textAlign: 'center',
    fontSize: 18,
    fontFamily: fonte.medio,
    color: cor.tinta,
    fontVariant: ['tabular-nums'],
  },
  // O ponto e meio a mais de contorno sai do respiro, pra o número não andar.
  entradaErrada: { borderWidth: 2.5, borderColor: cor.tinta, paddingHorizontal: 8.5, paddingVertical: 8.5 },
  dica: { fontSize: 12.5, color: cor.fraco, fontFamily: fonte.regular },
  erro: { fontSize: 13, color: cor.tinta, fontFamily: fonte.semiNegrito },
});
