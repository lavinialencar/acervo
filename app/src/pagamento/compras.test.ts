// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

const mockPlatform = { OS: 'ios' as 'ios' | 'android' | 'web' };
jest.mock('react-native', () => ({ Platform: mockPlatform }));

const mockChaves = { ios: 'appl_x', android: 'goog_x', web: '' };
jest.mock('./chaves', () => ({ CHAVES_REVENUECAT: mockChaves, ACESSO_SYNC: 'sync' }));

const mockRc = {
  configure: jest.fn(),
  logIn: jest.fn(),
  getOfferings: jest.fn(),
  purchasePackage: jest.fn(),
  restorePurchases: jest.fn(),
};
jest.mock('react-native-purchases', () => ({
  __esModule: true,
  default: mockRc,
  PACKAGE_TYPE: { MONTHLY: 'MONTHLY', LIFETIME: 'LIFETIME', ANNUAL: 'ANNUAL' },
  PURCHASES_ERROR_CODE: { PURCHASE_CANCELLED_ERROR: '1' },
}));

let compras: typeof import('./compras');
beforeEach(() => {
  jest.resetModules();
  Object.values(mockRc).forEach((f) => f.mockReset());
  mockPlatform.OS = 'ios';
  compras = require('./compras');
});

const pacote = (packageType: string, priceString: string) => ({ packageType, product: { priceString } });
const acesso = (ativo: boolean) => ({ entitlements: { active: ativo ? { sync: {} } : {} } });

describe('compras do sync', () => {
  it('sem chave da plataforma, a assinatura fica "em breve" (não tenta comprar)', async () => {
    mockPlatform.OS = 'web';
    expect(compras.comprasDisponiveis()).toBe(false);
    await expect(compras.prepararCompras('CASA1')).rejects.toThrow('ainda não abriu');
    expect(mockRc.configure).not.toHaveBeenCalled();
  });

  it('a compra é da casa: configura com o código da casa, e troca de casa com logIn', async () => {
    await compras.prepararCompras('CASA1');
    expect(mockRc.configure).toHaveBeenCalledWith({ apiKey: 'appl_x', appUserID: 'CASA1' });
    await compras.prepararCompras('CASA1');
    expect(mockRc.logIn).not.toHaveBeenCalled();
    await compras.prepararCompras('CASA2');
    expect(mockRc.logIn).toHaveBeenCalledWith('CASA2');
  });

  it('sem casa ainda: configura anônimo só pra mostrar o preço; ao comprar, faz logIn da casa', async () => {
    await compras.prepararCompras();
    expect(mockRc.configure).toHaveBeenCalledWith({ apiKey: 'appl_x', appUserID: null });
    await compras.prepararCompras('CASA1');
    expect(mockRc.logIn).toHaveBeenCalledWith('CASA1');
  });

  it('oferta: mensal, anual e vitalício, nessa ordem, com o preço da loja; ignora outros pacotes', async () => {
    mockRc.getOfferings.mockResolvedValue({
      current: {
        availablePackages: [
          pacote('LIFETIME', 'R$ 297,00'),
          pacote('WEEKLY', 'R$ 3,00'),
          pacote('ANNUAL', 'R$ 129,00'),
          pacote('MONTHLY', 'R$ 12,97'),
        ],
      },
    });
    const opcoes = await compras.opcoesDoSync();
    expect(opcoes.map((o) => [o.tipo, o.preco])).toEqual([
      ['mensal', 'R$ 12,97'],
      ['anual', 'R$ 129,00'],
      ['vitalicio', 'R$ 297,00'],
    ]);
  });

  it('comprar: liberado, desistiu ou pendente', async () => {
    const opcao = { tipo: 'mensal' as const, preco: 'R$ 10,00', pacote: {} as any };
    mockRc.purchasePackage.mockResolvedValueOnce({ customerInfo: acesso(true) });
    expect(await compras.comprar(opcao)).toBe('liberado');
    mockRc.purchasePackage.mockRejectedValueOnce({ userCancelled: true });
    expect(await compras.comprar(opcao)).toBe('desistiu');
    mockRc.purchasePackage.mockResolvedValueOnce({ customerInfo: acesso(false) });
    expect(await compras.comprar(opcao)).toBe('pendente');
  });

  it('erro na compra vira mensagem clara, que aponta pro Restaurar compras', async () => {
    mockRc.purchasePackage.mockRejectedValueOnce({ code: '2' });
    await expect(compras.comprar({ tipo: 'vitalicio', preco: 'R$ 149,00', pacote: {} as any })).rejects.toThrow('Restaurar compras');
  });

  it('restaurar compras diz se a casa voltou a ter o sync', async () => {
    mockRc.restorePurchases.mockResolvedValueOnce(acesso(true));
    expect(await compras.restaurarCompras()).toBe(true);
    mockRc.restorePurchases.mockResolvedValueOnce(acesso(false));
    expect(await compras.restaurarCompras()).toBe(false);
  });
});
