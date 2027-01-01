// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { MARGEM_DO_BLOCO, MARGEM_DO_TEXTO } from '../logic/blocos';
import { dadosDaCarteirinha } from '../logic/carteirinha';
import { podeTirarFoto } from '../logic/escolherArquivo';
import { semViuva, tituloQueCabe } from '../logic/texto';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { botaoNeutroApertado, cor, fonte, raio } from '../theme/tokens';
import { Avatar } from './Avatar';
import { IconeMais } from './Icones';
import { Grupo, Linha } from './Lista';

// A ficha salva, em carteirinha (31/12/2026, parte 155, escolha dela): o tipo sanguíneo e as
// alergias no bloco azul, em letra que se lê de longe; o contato com "Ligar"; e embaixo o que
// ainda falta. Texto comprido desce de linha, nunca sai cortado.
const LARGURA_MAXIMA = 520;

export function Carteirinha({
  dados,
  pessoa,
  telaDeBloqueio,
  aoResponder,
  aoMudar,
}: {
  dados: Record<string, string>;
  // A ficha de outra pessoa da família leva o rosto do perfil dela (parte 159).
  pessoa?: React.ComponentProps<typeof Avatar>['pessoa'];
  // Só no app de loja: se a ficha aparece na tela de bloqueio.
  telaDeBloqueio?: { aparece: boolean; aoTocar: () => void };
  aoResponder: (chave: string) => void;
  aoMudar: () => void;
}) {
  const { nome, tipo, alergias, contato, anotados, faltam } = dadosDaCarteirinha(dados);
  const largura = Math.min(LARGURA_MAXIMA, useLarguraDaTela() - 2 * MARGEM_DO_BLOCO);
  // Ao lado do rosto e do nome; sozinho, a linha toda.
  const doTipo = (largura - 40) * (nome ? 0.6 : 1);
  const curto = tipo.length <= 3;
  const { texto: tipoEscrito, letra } = curto
    ? { texto: tipo, letra: Math.min(84, Math.floor(doTipo / (Math.max(2, tipo.length) * 0.66))) }
    : tituloQueCabe(tipo, doTipo, 30, 17);
  // No computador não tem o que ligar: o mesmo teste que decide se há câmera à mão.
  const liga = Platform.OS !== 'web' || podeTirarFoto();
  const rosto = nome ? (pessoa ?? { nome, fotoId: null, vez: 0 }) : null;
  return (
    <View style={estilos.tudo}>
      {nome || tipo || alergias ? (
        <View style={estilos.cartao}>
          {nome || tipo ? (
            <View style={estilos.alto}>
              {tipo ? (
                <View style={estilos.doTipo}>
                  <Text style={estilos.rotuloNoAzul}>Tipo sanguíneo</Text>
                  <Text style={[estilos.tipo, { fontSize: letra, lineHeight: Math.round(letra * (curto ? 1.04 : 1.16)), letterSpacing: -letra * (curto ? 0.05 : 0.02) }]}>{tipoEscrito}</Text>
                </View>
              ) : null}
              {rosto ? (
                <View style={tipo ? estilos.quem : estilos.soQuem}>
                  <Avatar pessoa={rosto} tamanho={48} fundo={cor.papel} />
                  <Text style={tipo ? estilos.nome : estilos.nomeGrande}>{semViuva(nome)}</Text>
                </View>
              ) : null}
            </View>
          ) : null}
          {alergias ? (
            <View style={estilos.faixa}>
              <Text style={estilos.rotulo}>Alergias</Text>
              <Text style={[estilos.valor, alergias.length > 24 && estilos.valorComprido]}>{alergias}</Text>
            </View>
          ) : null}
        </View>
      ) : null}

      {contato ? (
        <View style={[estilos.bloco, estilos.contato]}>
          <View style={estilos.doContato}>
            <Text style={estilos.rotulo}>Contato de emergência</Text>
            {contato.nome ? <Text style={estilos.contatoNome}>{semViuva(contato.nome)}</Text> : null}
            {contato.telefone ? <Text style={[estilos.telefone, !contato.nome && estilos.contatoNome]}>{contato.telefone}</Text> : null}
          </View>
          {contato.discar && liga ? (
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={`Ligar para ${contato.nome || contato.telefone}`}
              style={({ pressed }) => [estilos.ligar, pressed && botaoNeutroApertado]}
              onPress={() => Linking.openURL(`tel:${contato.discar}`)}
            >
              <Text style={estilos.ligarTexto}>Ligar</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {anotados.length > 0 ? (
        <View style={estilos.bloco}>
          {anotados.map((a, i) => (
            <View key={a.chave} style={[estilos.anotado, i > 0 && estilos.anotadoComFio]}>
              <Text style={estilos.rotulo}>{a.rotulo}</Text>
              <Text style={[estilos.valor, estilos.valorComprido]}>{a.texto}</Text>
            </View>
          ))}
        </View>
      ) : null}

      <View style={estilos.lista}>
        <Grupo>
          {faltam.map((f, i) => (
            <Linha
              key={f.chave}
              primeira={i === 0}
              icone={
                <View style={estilos.falta}>
                  <IconeMais corTraco={cor.no} tamanho={18} />
                </View>
              }
              titulo={f.rotulo}
              indicador="nenhum"
              aoTocar={() => aoResponder(f.chave)}
            />
          ))}
          {telaDeBloqueio ? (
            <Linha primeira={faltam.length === 0} titulo="Tela de bloqueio" frase={telaDeBloqueio.aparece ? 'Aparece' : 'Não aparece'} aoTocar={telaDeBloqueio.aoTocar} />
          ) : null}
          <Linha primeira={faltam.length === 0 && !telaDeBloqueio} titulo="Mudar as respostas" aoTocar={aoMudar} />
        </Grupo>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  // Encosta na margem dos blocos, um degrau pra fora do texto da tela.
  tudo: { marginHorizontal: MARGEM_DO_BLOCO - MARGEM_DO_TEXTO, marginTop: 6, gap: 10, maxWidth: LARGURA_MAXIMA },
  cartao: { borderRadius: raio.blocoCor, backgroundColor: cor.no, paddingHorizontal: 12, paddingTop: 18, paddingBottom: 12, gap: 12 },
  alto: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingHorizontal: 8 },
  doTipo: { flexShrink: 1 },
  rotuloNoAzul: { fontSize: 15, lineHeight: 20, fontFamily: fonte.medio, color: cor.papel },
  tipo: { fontFamily: fonte.titulo, color: cor.papel },
  quem: { flexShrink: 1, maxWidth: '42%', alignItems: 'flex-end', gap: 8 },
  nome: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.papel, textAlign: 'right' },
  soQuem: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14, paddingBottom: 6 },
  nomeGrande: { flex: 1, fontSize: 24, lineHeight: 29, letterSpacing: -0.5, fontFamily: fonte.titulo, color: cor.papel },
  faixa: { borderRadius: 18, backgroundColor: cor.papel, paddingHorizontal: 16, paddingVertical: 12 },
  rotulo: { fontSize: 13.5, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco },
  valor: { fontSize: 23, lineHeight: 28, letterSpacing: -0.4, fontFamily: fonte.titulo, color: cor.tinta },
  valorComprido: { fontSize: 17, lineHeight: 23, letterSpacing: -0.2, marginTop: 1 },
  bloco: { borderRadius: 24, backgroundColor: cor.fosco },
  contato: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 15, paddingLeft: 16, paddingRight: 14 },
  doContato: { flex: 1, minWidth: 0 },
  contatoNome: { fontSize: 19, lineHeight: 24, letterSpacing: -0.3, fontFamily: fonte.titulo, color: cor.tinta, marginTop: 2 },
  telefone: { fontSize: 14.5, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta, marginTop: 2, fontVariant: ['tabular-nums'] },
  ligar: { minHeight: 46, justifyContent: 'center', borderRadius: raio.botao, backgroundColor: cor.papel, paddingHorizontal: 22 },
  ligarTexto: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  anotado: { paddingHorizontal: 16, paddingVertical: 13 },
  anotadoComFio: { borderTopWidth: 1.5, borderTopColor: cor.papel },
  // O Grupo já tem a margem dos blocos dele.
  lista: { marginHorizontal: -MARGEM_DO_BLOCO },
  falta: { width: 30, height: 30, borderRadius: 15, borderWidth: 1.5, borderStyle: 'dashed', borderColor: cor.no, alignItems: 'center', justifyContent: 'center' },
});
