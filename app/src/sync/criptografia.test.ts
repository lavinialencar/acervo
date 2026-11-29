// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-crypto', () => ({
  getRandomBytesAsync: async (n: number) => new Uint8Array(require('crypto').randomBytes(n)),
}));

import { gerarChave, cifrar, decifrar, TAMANHO_CHAVE_BYTES } from './criptografia';

describe('criptografia do sync', () => {
  it('gera chave do tamanho certo (AES-256)', async () => {
    const chave = await gerarChave();
    expect(chave.length).toBe(TAMANHO_CHAVE_BYTES);
    expect(chave.length).toBe(32);
  });

  it('cifra e decifra de volta pro texto original', async () => {
    const chave = await gerarChave();
    const original = JSON.stringify({ pendencias: [{ id: 'filho-1', titulo: 'Registro de nascimento' }] });

    const blob = await cifrar(original, chave);
    const decifrado = decifrar(blob, chave);

    expect(decifrado).toBe(original);
  });

  it('duas cifragens do mesmo texto nunca ficam iguais (nonce aleatório)', async () => {
    const chave = await gerarChave();
    const blob1 = await cifrar('mesmo texto', chave);
    const blob2 = await cifrar('mesmo texto', chave);

    expect(blob1).not.toEqual(blob2);
  });

  it('não decifra com a chave errada', async () => {
    const chaveCerta = await gerarChave();
    const chaveErrada = await gerarChave();
    const blob = await cifrar('segredo', chaveCerta);

    expect(() => decifrar(blob, chaveErrada)).toThrow();
  });

  it('detecta blob adulterado (autenticação do GCM)', async () => {
    const chave = await gerarChave();
    const blob = await cifrar('não mexer nisso', chave);
    const adulterado = new Uint8Array(blob);
    adulterado[adulterado.length - 1] ^= 0xff; // vira um byte do fim (parte cifrada)

    expect(() => decifrar(adulterado, chave)).toThrow();
  });
});
