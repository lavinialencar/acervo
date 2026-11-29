// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Crockford Base32: sem 0/O, 1/I/L confundíveis, bom pra código digitado à
// mão. https://www.crockford.com/base32.html
const ALFABETO = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

export function paraBase32(bytes: Uint8Array): string {
  let bits = '';
  for (const b of bytes) bits += b.toString(2).padStart(8, '0');
  let resultado = '';
  for (let i = 0; i < bits.length; i += 5) {
    const pedaco = bits.slice(i, i + 5).padEnd(5, '0');
    resultado += ALFABETO[parseInt(pedaco, 2)];
  }
  return resultado;
}

export function deBase32(texto: string): Uint8Array {
  const normalizado = texto.toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1').replace(/[^0-9A-Z]/g, '');
  let bits = '';
  for (const c of normalizado) {
    const valor = ALFABETO.indexOf(c);
    if (valor === -1) throw new Error(`Caractere inválido no código: ${c}`);
    bits += valor.toString(2).padStart(5, '0');
  }
  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    bytes.push(parseInt(bits.slice(i, i + 8), 2));
  }
  return new Uint8Array(bytes);
}
