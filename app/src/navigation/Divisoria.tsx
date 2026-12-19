// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { cor } from '../theme/tokens';

// A divisória que a pessoa arrasta pra mudar a largura da coluna à esquerda
// (19/12/2026, partes 96 e 98). A linha de 1 px continua sendo a borda da
// coluna. A área de pegar tem 10 px e começa nessa linha, pra fora, sobre a
// margem da coluna seguinte, pra não cobrir a barra de rolagem da própria
// coluna; em tela de toque, 24 px centrados na linha, do tamanho de um dedo.
// A linha vira azul de 2 px no arrasto, no foco do teclado e com o mouse
// parado em cima por 300 ms (como o VS Code: o mouse que só passa pela borda
// não pisca a linha). Clique duplo volta à largura padrão.
// Teclado, no padrão de divisória de janela do WAI-ARIA (role separator): setas
// andam 16 px, Home e End vão ao mínimo e ao máximo, Enter volta ao padrão.
// Só existe no computador, no navegador: os eventos são os do DOM.

type Props = {
  rotulo: string;
  valor: number;
  minimo: number;
  maximo: number;
  // Falso quando a aba dela não está na frente: sai do Tab e não ouve tecla.
  ativa?: boolean;
  // Durante o arrasto, sem gravar.
  aoArrastar: (valor: number) => void;
  // Ao soltar e no teclado: grava a escolha.
  aoSoltar: (valor: number) => void;
  aoPadrao: () => void;
};

const PASSO_DO_TECLADO = 16;
const ESPERA_DO_MOUSE = 300;

// O dedo é o ponteiro principal (iPad deitado): área de pegar maior. O notebook
// com tela de toque usa mouse ou trackpad como principal e fica com os 10 px,
// que não cobrem a barra de rolagem clássica da coluna.
const TEM_TOQUE =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(pointer: coarse)').matches
    : false;

// O cursor mostra pra que lado ainda dá: nos limites, só a seta de um lado.
function cursorDa(valor: number, minimo: number, maximo: number): string {
  if (minimo >= maximo) return 'default';
  if (valor <= minimo) return 'e-resize';
  if (valor >= maximo) return 'w-resize';
  return 'col-resize';
}

export function Divisoria(props: Props) {
  const ativa = props.ativa !== false;
  const ref = useRef<React.ComponentRef<typeof View>>(null);
  const atual = useRef(props);
  atual.current = props;
  const [sobre, setSobre] = useState(false);
  const [focada, setFocada] = useState(false);
  const [arrastando, setArrastando] = useState(false);

  useEffect(() => {
    const el = ref.current as unknown as HTMLElement | null;
    if (!el || typeof el.addEventListener !== 'function') return;
    el.setAttribute('role', 'separator');
    el.setAttribute('aria-orientation', 'vertical');
    // O destaque do foco é a própria linha azul. O cursor e o touch-action não
    // existem no tipo do React Native, por isso vão direto no elemento; sem
    // touch-action o navegador rola a página em vez de arrastar no toque.
    el.style.outline = 'none';
    el.style.touchAction = 'none';

    let inicioX = 0;
    let inicioValor = 0;
    let ultimo = 0;
    let ponteiro: number | null = null;
    let espera: ReturnType<typeof setTimeout> | null = null;
    const limitar = (v: number) => Math.min(atual.current.maximo, Math.max(atual.current.minimo, Math.round(v)));
    const pararEspera = () => {
      if (espera !== null) clearTimeout(espera);
      espera = null;
    };

    const descer = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      pararEspera();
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
      if (p.ativa === false) return;
      setFocada(true);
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
    const entrar = (e: PointerEvent) => {
      // O dedo não "passa por cima": no toque, só o arrasto acende a linha.
      if (e.pointerType !== 'mouse') return;
      pararEspera();
      espera = setTimeout(() => setSobre(true), ESPERA_DO_MOUSE);
    };
    const sair = () => {
      pararEspera();
      setSobre(false);
    };
    // Só o foco que veio do teclado acende a linha; o do clique, não, senão a
    // linha ficava azul depois de soltar o arrasto.
    const focar = () => setFocada(el.matches(':focus-visible'));
    const desfocar = () => setFocada(false);

    const ouvir: [string, EventListener][] = [
      ['pointerdown', descer as EventListener],
      ['pointermove', mover as EventListener],
      ['pointerup', soltar as EventListener],
      ['pointercancel', soltar as EventListener],
      ['dblclick', duplo],
      ['keydown', tecla as EventListener],
      ['pointerenter', entrar as EventListener],
      ['pointerleave', sair],
      ['focus', focar],
      ['blur', desfocar],
    ];
    ouvir.forEach(([tipo, f]) => el.addEventListener(tipo, f));
    return () => {
      pararEspera();
      ouvir.forEach(([tipo, f]) => el.removeEventListener(tipo, f));
    };
  }, []);

  useEffect(() => {
    const el = ref.current as unknown as HTMLElement | null;
    if (!el || typeof el.setAttribute !== 'function') return;
    el.setAttribute('tabindex', ativa ? '0' : '-1');
    if (!ativa && document.activeElement === el) el.blur();
  }, [ativa]);

  useEffect(() => {
    const el = ref.current as unknown as HTMLElement | null;
    if (!el || typeof el.setAttribute !== 'function') return;
    el.setAttribute('aria-label', props.rotulo);
    el.setAttribute('aria-valuenow', String(props.valor));
    el.setAttribute('aria-valuetext', `${props.valor} pixels`);
    el.setAttribute('aria-valuemin', String(props.minimo));
    el.setAttribute('aria-valuemax', String(props.maximo));
    el.style.cursor = cursorDa(props.valor, props.minimo, props.maximo);
  }, [props.rotulo, props.valor, props.minimo, props.maximo]);

  const acesa = sobre || focada || arrastando;
  return (
    <View ref={ref} style={TEM_TOQUE ? estilos.pegaDeToque : estilos.pega}>
      <View style={[estilos.linha, TEM_TOQUE && estilos.linhaDeToque, acesa && estilos.linhaAcesa]} />
    </View>
  );
}

const estilos = StyleSheet.create({
  // De cima a baixo da coluna: começa no pixel da borda (right -9, largura 10)
  // e avança 9 px sobre a coluna seguinte.
  pega: { position: 'absolute', top: 0, bottom: 0, right: -9, width: 10, zIndex: 2 },
  // No toque: 24 px, 12 de cada lado da borda.
  pegaDeToque: { position: 'absolute', top: 0, bottom: 0, right: -12, width: 24, zIndex: 2 },
  // Apagada, a linha é a própria borda da coluna; acesa, cobre a borda e o
  // pixel seguinte.
  linha: { position: 'absolute', top: 0, bottom: 0, left: 0, width: 2 },
  linhaDeToque: { left: 11 },
  linhaAcesa: { backgroundColor: cor.no },
});
