// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Pôr o Acervo na tela de início (23/12/2026, DECISOES parte 128; pedido nas
// "proteções do navegador" de docs/loja/lancamento.md, 29/11/2026). No iPhone
// não é só conforto: o Safari pode apagar o que um site guardou depois de 7
// dias sem uso, e o app na tela de início fica fora dessa regra.
//
// Onde o navegador deixa (Chrome, Edge e parecidos), o botão abre o pedido de
// instalar dele. No iPhone não existe pedido, só o caminho pelo Compartilhar.
import { Platform } from 'react-native';

type PedidoDeInstalar = { preventDefault: () => void; prompt: () => Promise<unknown> };
type Janela = {
  navigator?: { userAgent?: string; platform?: string; maxTouchPoints?: number; standalone?: boolean };
  matchMedia?: (regra: string) => { matches: boolean };
  addEventListener?: (evento: string, ouvinte: (e: PedidoDeInstalar) => void) => void;
};
const janela = () => globalThis as unknown as Janela;

let pedido: PedidoDeInstalar | null = null;
const ouvintes = new Set<() => void>();
const avisar = () => ouvintes.forEach((o) => o());

// O navegador manda o pedido cedo e uma vez só: quem ouve é o App, ao abrir.
export function ouvirPedidoDeInstalar(): void {
  if (Platform.OS !== 'web') return;
  janela().addEventListener?.('beforeinstallprompt', (e) => {
    e.preventDefault();
    pedido = e;
    avisar();
  });
  janela().addEventListener?.('appinstalled', () => {
    pedido = null;
    avisar();
  });
}

export function aoMudarInstalacao(ouvinte: () => void): () => void {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}

export type JeitoDeInstalar = 'pedido' | 'iphone' | 'menu' | 'nenhum';

// 'nenhum': já está na tela de início, é o app de loja, ou é um computador cujo
// navegador não instala.
export function jeitoDeInstalar(): JeitoDeInstalar {
  if (Platform.OS !== 'web') return 'nenhum';
  const { navigator: nav, matchMedia } = janela();
  if (nav?.standalone || matchMedia?.call(globalThis, '(display-mode: standalone)').matches) return 'nenhum';
  if (pedido) return 'pedido';
  // O iPad se apresenta como Mac; o toque conta quem ele é.
  const ipad = nav?.platform === 'MacIntel' && (nav.maxTouchPoints ?? 0) > 1;
  if (ipad || /iPhone|iPad|iPod/.test(nav?.userAgent ?? '')) return 'iphone';
  return /Android/.test(nav?.userAgent ?? '') ? 'menu' : 'nenhum';
}

export async function pedirInstalacao(): Promise<void> {
  const atual = pedido;
  if (!atual) return;
  // Cada pedido só vale uma vez; se a pessoa desistir, o navegador manda outro.
  pedido = null;
  try {
    await atual.prompt();
  } finally {
    avisar();
  }
}

export const NO_COMPUTADOR = 'Instalar no computador';

export function rotuloDeInstalar(jeito: JeitoDeInstalar): string {
  const noCelular = jeito !== 'pedido' || /Android/.test(janela().navigator?.userAgent ?? '');
  return noCelular ? 'Pôr na tela de início' : NO_COMPUTADOR;
}

export function textoDaTelaDeInicio(jeito: JeitoDeInstalar): string {
  if (jeito === 'iphone') {
    return (
      '1. No Safari, toque em Compartilhar.\n' +
      '2. Escolha "Adicionar à Tela de Início". Se aparecer "Abrir como app web", deixe ligado.\n\n' +
      'No iPhone e no iPad, o app da tela de início começa vazio. Já guardou algo aqui? Toque antes em "Fazer cópia agora" e, no app novo, em "Importar uma cópia".'
    );
  }
  return 'Abra o menu do navegador e toque em "Instalar app" ou "Adicionar à tela inicial". O que você já guardou aparece lá também.';
}
