// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { desenhoDoTipo } from '../logic/acervo';
import { MARGEM_DO_BLOCO, MARGEM_DO_TEXTO } from '../logic/blocos';
import { corDoDocumento } from '../logic/cores';
import { DA_CASA } from '../logic/pessoas';
import { notaQueCabe, semViuva } from '../logic/texto';
import { validadeNaFrase } from '../logic/validadeDocumento';
import type { PessoaGuardada } from '../db/pessoas';
import { cor, fonte, raio } from '../theme/tokens';
import { Avatar } from './Avatar';
import { Desenho } from './Desenhos';

// A capa do documento guardado (31/12/2026, parte 154): a cor da família dele, o desenho do
// tipo e, no cartão branco, o nome, de quem é e a validade. Usa sempre o desenho, nunca a
// foto: quem olha a tela por cima do ombro não vê o documento.
export function CapaDoDocumento({ tipo, nome, dono, validade }: { tipo: string; nome: string; dono: PessoaGuardada | null; validade: string | null }) {
  // "até 14/03/2031" precisa do verbo quando vem depois do nome da pessoa.
  const quando = validadeNaFrase(validade).replace(/^até /, 'vence em ');
  return (
    <View style={[estilos.capa, { backgroundColor: cor[corDoDocumento(tipo)] }]}>
      <View style={estilos.desenho} aria-hidden pointerEvents="none">
        <Desenho nome={desenhoDoTipo(tipo)} tamanho={128} corpo />
      </View>
      <View style={estilos.cartao}>
        <View style={estilos.textos}>
          <Text style={estilos.nome} accessibilityRole="header">
            {semViuva(nome)}
          </Text>
          <Text style={estilos.apoio}>{notaQueCabe(`${dono?.nome ?? DA_CASA}, ${quando}`)}</Text>
        </View>
        {dono ? <Avatar pessoa={dono} tamanho={40} /> : null}
      </View>
    </View>
  );
}

const RESPIRO = 12;
const estilos = StyleSheet.create({
  // Sai do recuo do texto pra encostar na margem dos blocos, como nas outras telas.
  capa: {
    alignItems: 'center',
    marginHorizontal: MARGEM_DO_BLOCO - MARGEM_DO_TEXTO,
    borderRadius: raio.blocoCor,
    paddingTop: 22,
    paddingHorizontal: RESPIRO,
    paddingBottom: RESPIRO,
  },
  desenho: { marginBottom: 18 },
  cartao: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: cor.papel,
    borderRadius: raio.blocoCor - RESPIRO + 4,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  textos: { flex: 1, minWidth: 0 },
  nome: { fontSize: 22, lineHeight: 27, fontFamily: fonte.titulo, letterSpacing: -0.45, color: cor.tinta },
  apoio: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.fraco, marginTop: 3, fontVariant: ['tabular-nums'] },
});
