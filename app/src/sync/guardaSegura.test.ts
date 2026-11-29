// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

const mockCofre = new Map<string, string>();
jest.mock('expo-secure-store', () => ({
  getItemAsync: async (k: string) => mockCofre.get(k) ?? null,
  setItemAsync: async (k: string, v: string) => void mockCofre.set(k, v),
  deleteItemAsync: async (k: string) => void mockCofre.delete(k),
}));

const { lerGuardado, guardar, apagarGuardado } = require('./guardaSegura');
const g = globalThis as any;

afterEach(() => {
  mockCofre.clear();
  delete g.document;
  delete g.localStorage;
});

describe('guardaSegura', () => {
  it('no app de loja usa o cofre do sistema', async () => {
    await guardar('k', 'v');
    expect(mockCofre.get('k')).toBe('v');
    expect(await lerGuardado('k')).toBe('v');
    await apagarGuardado('k');
    expect(await lerGuardado('k')).toBeNull();
  });

  it('no navegador usa o armazenamento do site (o cofre do sistema não existe lá)', async () => {
    const dados = new Map<string, string>();
    g.document = {};
    g.localStorage = {
      getItem: (k: string) => dados.get(k) ?? null,
      setItem: (k: string, v: string) => void dados.set(k, v),
      removeItem: (k: string) => void dados.delete(k),
    };
    await guardar('k', 'v');
    expect(dados.get('k')).toBe('v');
    expect(mockCofre.size).toBe(0);
    expect(await lerGuardado('k')).toBe('v');
    await apagarGuardado('k');
    expect(dados.size).toBe(0);
  });
});
