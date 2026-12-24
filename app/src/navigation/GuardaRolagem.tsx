// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { StyleSheet, View } from 'react-native';

// Deitar o celular troca a barra de baixo pela barra lateral, e a biblioteca põe
// a barra lateral antes das telas: o navegador tira as telas do lugar e põe de
// volta, e tudo o que estava rolado volta pro alto (24/12/2026, parte 134). As
// telas são as mesmas, então basta anotar, logo antes da troca, o primeiro texto
// ou desenho à vista em cada lista, e pôr ele de volta no mesmo ponto logo depois.
// Anotar o número da rolagem não serve: a largura muda, os cartões mudam de
// altura, e o mesmo número mostra outro trecho. Quando `arranjo` não muda, não
// faz nada. É uma classe porque só classe tem getSnapshotBeforeUpdate, o momento
// antes de a página mudar.

type Props = { arranjo: string; children: React.ReactNode };
type Rolado = { lista: Element; marco: Element | null; distancia: number; topo: number; esquerda: number };

const distanciaDoTopo = (lista: Element, e: Element) => e.getBoundingClientRect().top - lista.getBoundingClientRect().top;

function anotar(lista: Element): Rolado {
  const marco =
    Array.from(lista.querySelectorAll('*')).find(
      (e) => e.childElementCount === 0 && e.getClientRects().length > 0 && distanciaDoTopo(lista, e) >= 0
    ) ?? null;
  const distancia = marco ? distanciaDoTopo(lista, marco) : 0;
  return { lista, marco, distancia, topo: lista.scrollTop, esquerda: lista.scrollLeft };
}

export class GuardaRolagem extends React.Component<Props> {
  private caixa = React.createRef<React.ComponentRef<typeof View>>();

  getSnapshotBeforeUpdate(antes: Props): Rolado[] | null {
    const caixa = this.caixa.current as unknown as HTMLElement | null;
    if (antes.arranjo === this.props.arranjo || typeof caixa?.querySelectorAll !== 'function') return null;
    return Array.from(caixa.querySelectorAll('*'))
      .filter((e) => e.scrollTop > 0 || e.scrollLeft > 0)
      .map(anotar);
  }

  componentDidUpdate(_antes: Props, _estado: unknown, rolados: Rolado[] | null) {
    rolados?.forEach(({ lista, marco, distancia, topo, esquerda }) => {
      lista.scrollTop = topo;
      lista.scrollLeft = esquerda;
      if (marco?.isConnected) lista.scrollTop += distanciaDoTopo(lista, marco) - distancia;
    });
  }

  render() {
    return (
      <View ref={this.caixa} style={estilos.caixa}>
        {this.props.children}
      </View>
    );
  }
}

const estilos = StyleSheet.create({ caixa: { flex: 1 } });
