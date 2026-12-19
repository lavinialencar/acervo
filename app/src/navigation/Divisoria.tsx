// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { cor } from '../theme/tokens';

// A divisória que a pessoa arrasta pra mudar a largura da coluna à esquerda
// (19/12/2026, pedido dela). Ocupa o lugar da linha de 1 px da borda direita da
// coluna, com 10 px de área de pegar (5 de cada lado). Com o mouse em cima, ao
// arrastar e com o foco do teclado, a linha vira azul de 2 px. Clique duplo
// volta à largura padrão, como na barra do VS Code e do Finder.
// Teclado, no padrão de divisória de janela do WAI-ARIA (role separator): setas
// andam 16 px, Home e End vão ao mínimo e ao máximo, Enter volta ao padrão.
// Só existe no computador, no navegador: os eventos são os do DOM.

type Props = {
  rotulo: string;
  valor: number;
  minimo: number;
  maximo: number;
  // Durante o arrasto, sem gravar.
  aoArrastar: (valor: number) => void;
  // Ao soltar e no teclado: grava a escolha.
  aoSoltar: (valor: number) => void;
  aoPadrao: () => void;
};

const PASSO_DO_TECLADO = 16;

export function Divisoria(props: Props) {
  const ref = useRef<React.ComponentRef<typeof View>>(null);
  const atual = useRef(props);
  atual.current = props;
  const [sobre, setSobre] = useState(false);
  const [arrastando, setArrastando] = useState(false);

  useEffect(() => {
    const el = ref.current as unknown as HTMLElement | null;
    if (!el || typeof el.addEventListener !== 'function') return;
    el.setAttribute('role', 'separator');
    el.setAttribute('aria-orientation', 'vertical');
    el.setAttribute('tabindex', '0');
    // O destaque do foco é a própria linha azul; o cursor de redimensionar não
    // existe no tipo do React Native, por isso vai direto no elemento.
    el.style.outline = 'none';
    el.style.cursor = 'col-resize';

    let inicioX = 0;
    let inicioValor = 0;
    let ultimo = 0;
    let ponteiro: number | null = null;
    const limitar = (v: number) => Math.min(atual.current.maximo, Math.max(atual.current.minimo, Math.round(v)));

    const descer = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      ponteiro = e.pointerId;
      el.setPointerCapture(ponteiro);
      inicioX = e.clientX;
      inicioValor = atual.current.valor;
      ultimo = inicioValor;
      setArrastando(true);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    };
    const mover = (e: PointerEvent) => {
      if (ponteiro === null || e.pointerId !== ponteiro) return;
      ultimo = limitar(inicioValor + e.clientX - inicioX);
      atual.current.aoArrastar(ultimo);
    };
    const soltar = (e: PointerEvent) => {
      if (ponteiro === null || e.pointerId !== ponteiro) return;
      try {
        el.releasePointerCapture(ponteiro);
      } catch {
        // já solto
      }
      ponteiro = null;
      setArrastando(false);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      if (ultimo !== inicioValor) atual.current.aoSoltar(ultimo);
    };
    const duplo = () => atual.current.aoPadrao();
    const tecla = (e: KeyboardEvent) => {
      const p = atual.current;
      if (e.key === 'Enter') {
        e.preventDefault();
        p.aoPadrao();
        return;
      }
      const novo =
        e.key === 'ArrowLeft'
          ? p.valor - PASSO_DO_TECLADO
          : e.key === 'ArrowRight'
            ? p.valor + PASSO_DO_TECLADO
            : e.key === 'Home'
              ? p.minimo
              : e.key === 'End'
                ? p.maximo
                : null;
      if (novo === null) return;
      e.preventDefault();
      p.aoSoltar(limitar(novo));
    };
    const entrar = () => setSobre(true);
    const sair = () => setSobre(false);

    const ouvir: [string, EventListener][] = [
      ['pointerdown', descer as EventListener],
      ['pointermove', mover as EventListener],
      ['pointerup', soltar as EventListener],
      ['pointercancel', soltar as EventListener],
      ['dblclick', duplo],
      ['keydown', tecla as EventListener],
      ['pointerenter', entrar],
      ['pointerleave', sair],
      ['focus', entrar],
      ['blur', sair],
    ];
    ouvir.forEach(([tipo, f]) => el.addEventListener(tipo, f));
    return () => ouvir.forEach(([tipo, f]) => el.removeEventListener(tipo, f));
  }, []);

  useEffect(() => {
    const el = ref.current as unknown as HTMLElement | null;
    if (!el || typeof el.setAttribute !== 'function') return;
    el.setAttribute('aria-label', props.rotulo);
    el.setAttribute('aria-valuenow', String(props.valor));
    el.setAttribute('aria-valuemin', String(props.minimo));
    el.setAttribute('aria-valuemax', String(props.maximo));
  }, [props.rotulo, props.valor, props.minimo, props.maximo]);

  const acesa = sobre || arrastando;
  return (
    <View ref={ref} style={estilos.pega}>
      <View style={[estilos.linha, acesa && estilos.linhaAcesa]} />
    </View>
  );
}

const estilos = StyleSheet.create({
  // A linha fica exatamente onde era a borda da coluna (o último pixel dela).
  pega: { position: 'absolute', top: 0, bottom: 0, right: -5, width: 10, zIndex: 2 },
  linha: { position: 'absolute', top: 0, bottom: 0, left: 4, width: 1, backgroundColor: cor.linha },
  linhaAcesa: { width: 2, backgroundColor: cor.no },
});
