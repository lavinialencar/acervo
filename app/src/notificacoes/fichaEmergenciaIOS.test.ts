// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

const mockPlatform = { OS: 'ios' as 'android' | 'ios' };
jest.mock('react-native', () => ({ Platform: mockPlatform }));

const mockSet = jest.fn();
const mockReloadWidget = jest.fn();
class MockExtensionStorage {
  constructor(public grupo: string) {}
  set(chave: string, valor: unknown) {
    mockSet(chave, valor);
  }
  static reloadWidget() {
    mockReloadWidget();
  }
}
jest.mock('@bacons/apple-targets', () => ({ ExtensionStorage: MockExtensionStorage }));

// Import tardio de propósito, mesmo achado de fichaEmergencia.test.ts.
const { atualizarWidgetFichaEmergencia } = require('./fichaEmergenciaIOS');

beforeEach(() => {
  mockPlatform.OS = 'ios';
  mockSet.mockReset();
  mockReloadWidget.mockReset();
});

describe('atualizarWidgetFichaEmergencia', () => {
  it('no Android não faz nada (usa notificação fixa, ver fichaEmergencia.ts)', () => {
    mockPlatform.OS = 'android';

    atualizarWidgetFichaEmergencia({ ativa: true, nome: 'Lavínia' });

    expect(mockSet).not.toHaveBeenCalled();
    expect(mockReloadWidget).not.toHaveBeenCalled();
  });

  it('grava os campos preenchidos e manda recarregar o widget', () => {
    atualizarWidgetFichaEmergencia({
      ativa: true,
      nome: 'Lavínia',
      tipoSanguineo: 'O+',
      contatoNome: 'Fulana',
      contatoTelefone: '91999999999',
    });

    expect(mockSet).toHaveBeenCalledWith('fichaAtiva', 1);
    expect(mockSet).toHaveBeenCalledWith('fichaNome', 'Lavínia');
    expect(mockSet).toHaveBeenCalledWith('fichaTipoSanguineo', 'O+');
    expect(mockSet).toHaveBeenCalledWith('fichaContatoNome', 'Fulana');
    expect(mockSet).toHaveBeenCalledWith('fichaContatoTelefone', '91999999999');
    expect(mockReloadWidget).toHaveBeenCalledTimes(1);
  });

  it('campo ausente grava string vazia, nunca undefined (o widget em Swift não lida bem com isso)', () => {
    atualizarWidgetFichaEmergencia({ ativa: false });

    expect(mockSet).toHaveBeenCalledWith('fichaAtiva', 0);
    expect(mockSet).toHaveBeenCalledWith('fichaNome', '');
    expect(mockSet).toHaveBeenCalledWith('fichaTipoSanguineo', '');
    expect(mockSet).toHaveBeenCalledWith('fichaContatoNome', '');
    expect(mockSet).toHaveBeenCalledWith('fichaContatoTelefone', '');
  });
});
