// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import { COR_DO_FORMULARIO, type CorDeBloco } from '../logic/cores';
import { hifenQueNaoQuebra, semViuva, tituloQueCabe } from '../logic/texto';
import { useBarraLateral, useLarguraDaTela } from '../navigation/PilhaDividida';
import { cor, fonte } from '../theme/tokens';
import { Cena } from './Desenhos';

// Formulário em cartão (parte 144, proposta 22): em cima o bloco de cor com o nome do
// que está sendo preenchido e alguém sentado na borda; embaixo, o cartão branco com a
// pergunta. Na primeira pergunta o bloco é alto; da segunda em diante ele encolhe, pra
// o campo e o botão ficarem à vista com o teclado aberto.
//
// Gente só enquanto se preenche: com o que já foi guardado na tela, `arte` troca a cena
// por um desenho ou pelo rosto do perfil.

const SOBE = 28; // quanto o cartão entra no bloco

export function FormularioEmCartao({
  titulo,
  frase,
  fundo = COR_DO_FORMULARIO,
  cena = 'sentada',
  arte,
  naBorda = !arte,
  alto,
  semCabecalho,
  children,
}: {
  titulo: string;
  frase?: string;
  fundo?: CorDeBloco;
  cena?: React.ComponentProps<typeof Cena>['nome'];
  arte?: (altura: number) => React.ReactNode;
  // Encostada no cartão, como quem está sentado nele.
  naBorda?: boolean;
  // A primeira pergunta de quem está começando.
  alto?: boolean;
  // Tela sem a volta em cima (a aba Ficha): o bloco cobre também o alto do aparelho.
  semCabecalho?: boolean;
  children: React.ReactNode;
}) {
  const lateral = useBarraLateral();
  // Ao lado da barra lateral o topo é um bloco solto, com respiro dos lados.
  const largura = useLarguraDaTela() - (lateral ? 2 * MARGEM_DO_BLOCO : 0);
  const { height: janela } = useWindowDimensions();
  const seguro = useSafeAreaInsets().top;
  const grande = Boolean(alto) && janela >= 640;
  const altura = grande ? Math.round(Math.min(176, janela * 0.19)) : largura < 350 ? 84 : 98;
  const daCena = Math.round(altura * 1.12);
  const livre = largura - 24 - 16 - daCena;
  // Grande, o título passa por cima da cabeça da cena; pequeno, fica ao lado dela.
  const doTitulo = grande ? largura - 48 : livre;
  const { texto, letra } = tituloQueCabe(hifenQueNaoQuebra(titulo), doTitulo, grande ? (largura < 350 ? 32 : 36) : largura < 350 ? 23 : 27, 16);
  const topo = lateral ? 26 : semCabecalho ? seguro + 24 : 4;
  return (
    <View style={[estilos.tudo, lateral && estilos.solto, lateral && semCabecalho && estilos.soltoNoAlto]}>
      <View style={[estilos.topo, lateral && estilos.topoSolto, { backgroundColor: cor[fundo], paddingTop: topo, minHeight: topo + SOBE + altura + (grande ? letra * 2.3 : 8) }]}>
        <View style={[estilos.arte, naBorda && { right: 14, bottom: SOBE - 2 }]} aria-hidden pointerEvents="none">
          {arte ? arte(altura) : <Cena nome={cena} largura={daCena} altura={altura} corNo={cor.amarelo} />}
        </View>
        <Text style={[estilos.titulo, { fontSize: letra, lineHeight: Math.round(letra * 1.14), maxWidth: grande ? '84%' : doTitulo }]} accessibilityRole="header">
          {texto}
        </Text>
        {frase ? <Text style={[estilos.frase, { maxWidth: grande ? livre + daCena * 0.3 : livre }]}>{semViuva(frase)}</Text> : null}
      </View>
      <View style={estilos.cartao}>{children}</View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tudo: { flexGrow: 1 },
  solto: { marginHorizontal: MARGEM_DO_BLOCO },
  soltoNoAlto: { marginTop: 24 },
  topoSolto: { borderTopLeftRadius: 32, borderTopRightRadius: 32 },
  topo: { paddingHorizontal: 24, paddingBottom: SOBE + 14 },
  arte: { position: 'absolute', right: 22, bottom: SOBE + 14 },
  titulo: { fontFamily: fonte.titulo, letterSpacing: -0.7, color: cor.tinta },
  frase: { fontSize: 15, lineHeight: 21, fontFamily: fonte.regular, color: cor.tinta, marginTop: 6 },
  cartao: {
    flexGrow: 1,
    marginTop: -SOBE,
    paddingHorizontal: 24,
    paddingTop: 14,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: cor.papel,
  },
});
