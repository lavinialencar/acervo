// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

const mockPlataforma = { OS: 'web' };
jest.mock('react-native', () => ({ Platform: mockPlataforma }));

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1';
const ANDROID = 'Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Chrome/148 Mobile Safari/537.36';
const MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/148 Safari/537.36';

function abrir(nav: object, { standalone = false, os = 'web' } = {}) {
  jest.resetModules();
  mockPlataforma.OS = os;
  const ouvintes: Record<string, (e: any) => void> = {};
  Object.defineProperty(globalThis, 'navigator', { value: nav, configurable: true });
  (globalThis as any).matchMedia = () => ({ matches: standalone });
  (globalThis as any).addEventListener = (n: string, f: any) => (ouvintes[n] = f);
  const m = require('./telaDeInicio') as typeof import('./telaDeInicio');
  m.ouvirPedidoDeInstalar();
  return { m, ouvintes };
}

describe('pôr na tela de início', () => {
  it('iPhone e iPad: o caminho pelo Compartilhar; quem já guardou algo leva pela cópia', () => {
    const { m } = abrir({ userAgent: IPHONE });
    expect(m.jeitoDeInstalar()).toBe('iphone');
    expect(m.passosDaTelaDeInicio('iphone', false)).toHaveLength(3);
    const comDados = m.passosDaTelaDeInicio('iphone', true);
    expect(comDados[0]).toMatch(/Fazer cópia agora.*começa vazio/);
    expect(comDados[3]).toMatch(/Importar uma cópia/);
    expect(abrir({ userAgent: MAC, platform: 'MacIntel', maxTouchPoints: 5 }).m.jeitoDeInstalar()).toBe('iphone');
  });

  it('já na tela de início, no app de loja ou no computador que não instala: a linha não aparece', () => {
    expect(abrir({ userAgent: IPHONE, standalone: true }).m.jeitoDeInstalar()).toBe('nenhum');
    expect(abrir({ userAgent: ANDROID }, { standalone: true }).m.jeitoDeInstalar()).toBe('nenhum');
    expect(abrir({ userAgent: IPHONE }, { os: 'ios' }).m.jeitoDeInstalar()).toBe('nenhum');
    expect(abrir({ userAgent: MAC, platform: 'MacIntel', maxTouchPoints: 0 }).m.jeitoDeInstalar()).toBe('nenhum');
  });

  it('com o pedido do navegador, o botão abre o pedido uma vez só', async () => {
    const { m, ouvintes } = abrir({ userAgent: ANDROID });
    expect(m.jeitoDeInstalar()).toBe('menu');
    expect(m.passosDaTelaDeInicio('menu', true)).toHaveLength(2);
    const mudou = jest.fn();
    m.aoMudarInstalacao(mudou);
    const pedido = { preventDefault: jest.fn(), prompt: jest.fn(async () => ({})) };
    ouvintes.beforeinstallprompt(pedido);
    expect(m.jeitoDeInstalar()).toBe('pedido');
    expect(m.rotuloDeInstalar('pedido')).toBe('Pôr na tela de início');
    await m.pedirInstalacao();
    await m.pedirInstalacao();
    expect(pedido.prompt).toHaveBeenCalledTimes(1);
    expect(m.jeitoDeInstalar()).toBe('menu');
    expect(mudou).toHaveBeenCalledTimes(2);
  });

  it('no computador, o nome é outro', () => {
    expect(abrir({ userAgent: MAC }).m.rotuloDeInstalar('pedido')).toBe('Instalar no computador');
  });
});
