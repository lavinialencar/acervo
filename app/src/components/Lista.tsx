// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import { semViuva } from '../logic/texto';
import { cor, fonte } from '../theme/tokens';
import { marcaAberta } from '../navigation/PilhaDividida';

// Lista agrupada do app (DESIGN.md seção 7): a da aba Acervo (17/12/2026,
// direção 2) e a dos Ajustes (17/12/2026, R54 e R56). Um grupo em cinza claro
// (parte 153), canto de 20, sem contorno, fio entre as linhas, o desenho de 30 px à esquerda
// do nome e o valor de agora à direita.
//
// O que vem na ponta direita (17/12/2026, parte 87, revisão do impeccable):
// a seta "›" só quando o toque abre outra tela do app, como no iPhone; nada
// quando a linha faz a ação ali mesmo (baixa o arquivo, importa, apaga). A
// linha que sai do app (abre o navegador) também vai sem nada desde 21/12/2026
// (parte 111, "nenhum botão leva seta"): a seta pra fora saiu, e o "fora" só
// diz ao leitor de tela que ela é um link.
export type Indicador = 'tela' | 'fora' | 'nenhum';

// Título do grupo em DM Sans 700 18 px e caixa normal (nunca o rótulo miúdo em
// caixa alta). Com frase, ela diz em uma linha o que o grupo faz, como nos
// avisos do Craft (R56).
export function TituloDeGrupo({ titulo, frase }: { titulo: string; frase?: string }) {
  return (
    <View style={estilos.titulo}>
      <Text style={estilos.tituloTexto} accessibilityRole="header">
        {titulo}
      </Text>
      {frase ? <Text style={estilos.tituloFrase}>{semViuva(frase)}</Text> : null}
    </View>
  );
}

export function Grupo({ children }: { children: React.ReactNode }) {
  return <View style={estilos.grupo}>{children}</View>;
}

export function Linha({
  icone,
  titulo,
  frase,
  valor,
  destaque,
  aoTocar,
  primeira,
  perigo,
  indicador,
  aberta,
  expandida,
}: {
  icone?: React.ReactNode;
  titulo: string;
  frase?: string;
  valor?: string;
  // Quanto falta, em DM Sans, na ponta (a busca do Acervo, parte 156).
  destaque?: string;
  aoTocar?: () => void;
  primeira?: boolean;
  // Só "Apagar todos os dados": título em âmbar, nunca vermelho (seção 2).
  perigo?: boolean;
  // Sem dizer, a linha que se toca abre outra tela (a aba Acervo inteira).
  indicador?: Indicador;
  // No computador (D3), a linha do item aberto no painel da direita.
  aberta?: boolean;
  // A linha que abre e fecha o que vem embaixo dela, no mesmo grupo.
  expandida?: boolean;
}) {
  const ponta: Indicador = indicador ?? (aoTocar ? 'tela' : 'nenhum');
  const conteudo = (
    <>
      {icone}
      <View style={estilos.linhaTexto}>
        <Text style={[estilos.linhaTitulo, perigo && estilos.linhaTituloPerigo]}>{semViuva(titulo)}</Text>
        {frase ? <Text style={estilos.linhaFrase}>{semViuva(frase)}</Text> : null}
      </View>
      {valor ? <Text style={estilos.linhaValor}>{valor}</Text> : null}
      {destaque ? <Text style={estilos.linhaDestaque}>{destaque}</Text> : null}
      {ponta === 'tela' ? <Text style={estilos.linhaSeta}>›</Text> : null}
    </>
  );
  const fio = !primeira && estilos.linhaComFio;
  return aoTocar ? (
    <Pressable
      accessibilityRole={ponta === 'fora' ? 'link' : 'button'}
      {...marcaAberta(aberta)}
      {...(expandida === undefined ? null : { 'aria-expanded': expandida })}
      style={({ pressed }) => [estilos.linha, fio, pressed && estilos.linhaApertada, aberta && estilos.linhaAberta]}
      onPress={aoTocar}
    >
      {conteudo}
    </Pressable>
  ) : (
    <View style={[estilos.linha, fio]}>{conteudo}</View>
  );
}

// Uma resposta já dada, com o nome dela à esquerda e o que foi respondido à direita (proposta 49, parte 170). Comprida, a
// resposta desce pra linha de baixo.
export function LinhaDeResposta({ rotulo, valor, aoTocar, primeira }: { rotulo: string; valor: string; aoTocar: () => void; primeira?: boolean }) {
  const comprida = valor.length > 24;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${rotulo}: ${valor}`}
      style={({ pressed }) => [estilos.linha, !primeira && estilos.linhaComFio, pressed && estilos.linhaApertada]}
      onPress={aoTocar}
    >
      <View style={[estilos.resposta, comprida && estilos.respostaEmDuas]}>
        <Text style={estilos.respostaRotulo}>{rotulo}</Text>
        <Text style={[estilos.respostaValor, comprida && estilos.respostaComprida]}>{semViuva(valor)}</Text>
      </View>
      <Text style={estilos.linhaSeta} aria-hidden>
        ›
      </Text>
    </Pressable>
  );
}

// Passos dentro do grupo, logo depois da linha que os abre (23/12/2026): número
// na bolinha azul e o que tocar em negrito (trecho entre **).
export function PassosNumerados({ passos }: { passos: string[] }) {
  return (
    <View style={estilos.passos}>
      {passos.map((passo, i) => (
        <View key={passo} style={estilos.passo}>
          <Text style={estilos.passoNumero}>{i + 1}</Text>
          <Text style={estilos.passoTexto}>
            {semViuva(passo)
              .split('**')
              .map((trecho, j) =>
                j % 2 ? (
                  <Text key={j} style={estilos.passoForte}>
                    {trecho}
                  </Text>
                ) : (
                  trecho
                )
              )}
          </Text>
        </View>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  passos: { gap: 14, paddingLeft: 16, paddingRight: 16, paddingTop: 4, paddingBottom: 18 },
  passo: { flexDirection: 'row', gap: 14 },
  passoNumero: {
    width: 26,
    height: 26,
    borderRadius: 13,
    lineHeight: 26,
    textAlign: 'center',
    overflow: 'hidden',
    fontSize: 13,
    fontFamily: fonte.negrito,
    fontVariant: ['tabular-nums'],
    color: cor.papel,
    backgroundColor: cor.no,
  },
  passoTexto: { flex: 1, paddingTop: 2, fontSize: 15, lineHeight: 22, fontFamily: fonte.regular, color: cor.tinta },
  passoForte: { fontFamily: fonte.semiNegrito },
  titulo: { paddingHorizontal: 24, paddingTop: 28, paddingBottom: 10, gap: 2 },
  tituloTexto: { fontSize: 18, lineHeight: 22, fontFamily: fonte.titulo, color: cor.tinta },
  tituloFrase: { fontSize: 13.5, lineHeight: 19, fontFamily: fonte.regular, color: cor.fraco },
  grupo: {
    marginHorizontal: MARGEM_DO_BLOCO,
    borderRadius: 20,
    backgroundColor: cor.fosco,
    overflow: 'hidden',
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 56,
    paddingVertical: 11,
    paddingLeft: 14,
    paddingRight: 12,
  },
  // O fio branco abre a caixa como um rasgo de papel, em vez de riscar por cima.
  linhaComFio: { borderTopWidth: 1.5, borderTopColor: cor.papel },
  linhaApertada: { backgroundColor: cor.noClaro2 },
  linhaAberta: { backgroundColor: cor.blocoClaro },
  linhaTexto: { flex: 1, gap: 1 },
  linhaTitulo: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  linhaTituloPerigo: { color: cor.ambarTexto },
  linhaFrase: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco },
  linhaValor: { fontSize: 14, fontFamily: fonte.medio, color: cor.fraco, fontVariant: ['tabular-nums'] },
  resposta: { flex: 1, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 14 },
  respostaEmDuas: { flexDirection: 'column', gap: 1, alignItems: 'flex-start' },
  respostaRotulo: { fontSize: 15, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta2 },
  respostaValor: { flexShrink: 1, fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta, textAlign: 'right', fontVariant: ['tabular-nums'] },
  respostaComprida: { textAlign: 'left' },
  linhaDestaque: { fontSize: 17, lineHeight: 22, letterSpacing: -0.2, fontFamily: fonte.titulo, color: cor.tinta, fontVariant: ['tabular-nums'] },
  linhaSeta: { fontSize: 20, color: cor.fraco },
});
