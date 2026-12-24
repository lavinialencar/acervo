// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

/// <reference types="node" />
import { base64ParaBytes, bytesParaBase64 } from './base64';

describe('base64', () => {
  it('bate com o Base64 padrão do Node em tamanhos que pedem 0, 1 e 2 sinais de "="', () => {
    for (const tamanho of [0, 1, 2, 3, 4, 5, 255, 256, 1000, 24_576, 100_001]) {
      const bytes = new Uint8Array(tamanho).map((_, i) => (i * 37 + 11) % 256);
      const esperado = Buffer.from(bytes).toString('base64');
      expect(bytesParaBase64(bytes)).toBe(esperado);
      expect(Array.from(base64ParaBytes(esperado))).toEqual(Array.from(bytes));
    }
  });

  it('ignora quebra de linha no meio do texto', () => {
    expect(Array.from(base64ParaBytes('AQID\nBA=='))).toEqual([1, 2, 3, 4]);
  });
});
