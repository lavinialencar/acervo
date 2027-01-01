// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import type { PessoaGuardada } from '../db/pessoas';
import { desenhoDoTipo } from '../logic/acervo';
import { tempoDoPrazo } from '../logic/central';
import { corDoDocumento } from '../logic/cores';
import { tituloQueCabe } from '../logic/texto';
import { lerDataIso, validadeNoPe } from '../logic/validadeDocumento';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { cor, fonte, raio } from '../theme/tokens';
import { Desenho } from './Desenhos';

// O documento novo tomando forma (01/01/2027, parte 164, escolha dela): o cartão na cor da
// família fica no alto das perguntas e mostra o que já foi respondido. Enquanto a validade
// não vem, o lugar dela fica tracejado. O número nunca aparece aqui, só que foi anotado. É
// enfeite: quem usa leitor de tela ouve a pergunta, não o cartão.
const TELA_BAIXA = 740;
// Menor que isto, o cartão empurraria o "Continuar" pra baixo da barra: fica só a pergunta.
const TELA_CURTA = 600;
const LARGURA_MAXIMA = 420;

export function CartaoEmCriacao({
  tipo,
  nome,
  dono,
  validade,
  semValidade,
  detalhes,
}: {
  tipo: string;
  nome: string;
  dono: string | null;
  validade: string | null;
  // A pergunta da validade já passou e ficou em branco.
  semValidade: boolean;
  detalhes: string[];
}) {
  // A altura da tela ao abrir, não a de agora: o teclado encolhe a janela, e o cartão
  // mudaria de tamanho debaixo do dedo.
  const [altura] = useState(() => Dimensions.get('window').height);
  const baixa = altura < TELA_BAIXA;
  const { rotulo, data, dias } = validadeNoPe(validade);
  // A coluna da direita é da etiqueta e do desenho: o texto nunca passa por cima dele.
  const coluna = baixa ? 78 : 100;
  const doTexto = Math.min(LARGURA_MAXIMA, useLarguraDaTela() - 48) - 36 - 12 - coluna;
  const escrito = nome.trim() || tipo;
  const cheia = baixa ? 18 : 24;
  const { texto, letra } = tituloQueCabe(escrito, doTexto, escrito.length * cheia * 0.54 > doTexto * 1.8 ? cheia - 5 : cheia, 15);
  if (altura < TELA_CURTA) return null;
  return (
    <View style={[estilos.cartao, { backgroundColor: cor[corDoDocumento(tipo)] }, baixa && estilos.baixo]} aria-hidden pointerEvents="none">
      <View style={estilos.desenho}>
        <Desenho nome={desenhoDoTipo(tipo)} tamanho={baixa ? 54 : 92} corpo />
      </View>
      <View style={estilos.alto}>
        <View style={estilos.textos}>
          <Text style={[estilos.nome, { fontSize: letra, lineHeight: Math.round(letra * 1.17) }]} numberOfLines={2}>
            {texto}
          </Text>
          {!baixa && (dono || detalhes.length > 0) ? (
            <Text style={estilos.apoio} numberOfLines={1}>
              {[dono, ...detalhes].filter(Boolean).join(', ')}
            </Text>
          ) : null}
        </View>
        <View style={{ minWidth: coluna, alignItems: 'flex-end' }}>
          {dias !== null && dias >= 0 ? (
            <View style={estilos.etiqueta}>
              <Text style={estilos.etiquetaTexto}>{tempoDoPrazo(lerDataIso(validade!)!.toISOString())}</Text>
            </View>
          ) : null}
        </View>
      </View>
      <View>
        <Text style={estilos.rotulo}>{data || semValidade ? rotulo : 'vale até'}</Text>
        {data ? <Text style={[estilos.data, baixa && estilos.dataBaixa]}>{data}</Text> : semValidade ? null : <View style={estilos.vazio} />}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    height: 172,
    maxWidth: LARGURA_MAXIMA,
    justifyContent: 'space-between',
    borderRadius: raio.blocoCor - 4,
    marginTop: 14,
    marginBottom: 10,
    paddingVertical: 16,
    paddingHorizontal: 18,
    overflow: 'hidden',
  },
  baixo: { height: 106, marginTop: 10, marginBottom: 4, paddingVertical: 11, borderRadius: 24 },
  dataBaixa: { fontSize: 18, lineHeight: 22 },
  desenho: { position: 'absolute', right: 14, bottom: 10 },
  alto: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  textos: { flex: 1, minWidth: 0 },
  nome: { letterSpacing: -0.5, fontFamily: fonte.titulo, color: cor.tinta },
  apoio: { fontSize: 14, lineHeight: 19, fontFamily: fonte.medio, color: cor.tinta2, marginTop: 2 },
  etiqueta: { height: 30, justifyContent: 'center', paddingHorizontal: 12, borderRadius: raio.botao, backgroundColor: cor.papel },
  etiquetaTexto: { fontSize: 13.5, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta, fontVariant: ['tabular-nums'] },
  rotulo: { fontSize: 13.5, lineHeight: 18, fontFamily: fonte.regular, color: cor.tinta2 },
  data: { fontSize: 22, lineHeight: 28, letterSpacing: -0.4, fontFamily: fonte.titulo, color: cor.tinta, fontVariant: ['tabular-nums'] },
  vazio: { width: 118, height: 24, marginTop: 4, borderRadius: 8, borderWidth: 1.5, borderStyle: 'dashed', borderColor: cor.fraco },
});
