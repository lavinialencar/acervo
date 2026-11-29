// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

let mockCasa: string | null = null;
const mockParear = jest.fn(async () => {
  mockCasa = 'CASA1';
  return { codigoParaCompartilhar: 'X' };
});
jest.mock('../sync/clienteSync', () => ({
  casaAtual: async () => mockCasa,
  parearComoPrimeiroAparelho: () => mockParear(),
}));
const mockPreparar = jest.fn();
const mockComprar = jest.fn();
const mockRestaurar = jest.fn();
jest.mock('./compras', () => ({
  prepararCompras: (...a: unknown[]) => mockPreparar(...a),
  comprar: (...a: unknown[]) => mockComprar(...a),
  restaurarCompras: () => mockRestaurar(),
}));

const { assinarSync, restaurarSync } = require('./assinar');
const opcao = { tipo: 'vitalicio', preco: 'R$ 149,00', pacote: {} };

beforeEach(() => {
  mockCasa = null;
  [mockParear, mockPreparar, mockComprar, mockRestaurar].forEach((f) => f.mockClear());
  mockComprar.mockResolvedValue('liberado');
});

describe('assinarSync', () => {
  it('quem ainda não pareou vira o primeiro aparelho da casa e compra como casa', async () => {
    expect(await assinarSync(opcao)).toBe('liberado');
    expect(mockParear).toHaveBeenCalledTimes(1);
    expect(mockPreparar).toHaveBeenCalledWith('CASA1');
    expect(mockComprar).toHaveBeenCalledWith(opcao);
  });

  it('quem já pareou não pareia de novo', async () => {
    mockCasa = 'CASA9';
    await assinarSync(opcao);
    expect(mockParear).not.toHaveBeenCalled();
    expect(mockPreparar).toHaveBeenCalledWith('CASA9');
  });
});

describe('restaurarSync', () => {
  it('sem casa pareada não há o que restaurar', async () => {
    expect(await restaurarSync()).toBe(false);
    expect(mockRestaurar).not.toHaveBeenCalled();
  });

  it('com casa, restaura como casa', async () => {
    mockCasa = 'CASA1';
    mockRestaurar.mockResolvedValue(true);
    expect(await restaurarSync()).toBe(true);
    expect(mockPreparar).toHaveBeenCalledWith('CASA1');
  });
});
