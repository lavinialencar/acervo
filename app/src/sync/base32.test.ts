// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Sem teste direto até agora, só coberto de raspão pelos testes de
// pareamento/clienteSync. Esta codificação carrega a chave de cifra e o
// householdId (os dois ingredientes do pareamento), por isso merece teste
// próprio: um bug aqui corrompe silenciosamente o código de pareamento.
import { paraBase32, deBase32 } from './base32';

describe('paraBase32 / deBase32 (Crockford)', () => {
  it('ida e volta preserva os bytes, pra tamanhos usados de verdade no app (5 e 32 bytes)', () => {
    for (const tamanho of [5, 32]) {
      const bytes = new Uint8Array(tamanho);
      for (let i = 0; i < tamanho; i++) bytes[i] = (i * 37 + 11) % 256;

      expect(deBase32(paraBase32(bytes))).toEqual(bytes);
    }
  });

  it('nunca usa os caracteres ambíguos (0/O, 1/I/L) nem minúscula na saída', () => {
    const bytes = new Uint8Array(32).fill(255);
    const codigo = paraBase32(bytes);

    expect(codigo).not.toMatch(/[OIL]/);
    expect(codigo).toBe(codigo.toUpperCase());
  });

  it('aceita O no lugar de 0, e I ou L no lugar de 1, na entrada (erro de digitação comum)', () => {
    const bytes = new Uint8Array([0, 255, 128]);
    const codigo = paraBase32(bytes);
    const comErroDeDigitacao = codigo.replace(/0/g, 'O').replace(/1/g, 'I');

    expect(deBase32(comErroDeDigitacao)).toEqual(bytes);
  });

  it('aceita minúscula na entrada', () => {
    const bytes = new Uint8Array([10, 200, 7]);
    const codigo = paraBase32(bytes);

    expect(deBase32(codigo.toLowerCase())).toEqual(bytes);
  });

  it('ignora hífen e espaço na entrada (o jeito que o código é mostrado, "ACV-XXXX-YYYY")', () => {
    const bytes = new Uint8Array([1, 2, 3, 4, 5]);
    const codigo = paraBase32(bytes);
    const comSeparadores = `${codigo.slice(0, 4)}- ${codigo.slice(4)}`;

    expect(deBase32(comSeparadores)).toEqual(bytes);
  });

  it('rejeita caractere que não existe no alfabeto nem é um alias (ex: U)', () => {
    expect(() => deBase32('U')).toThrow(/inválido/);
  });
});
