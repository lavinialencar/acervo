// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

const mockPlatform = { OS: 'web' as 'web' | 'ios' };
const mockAlert = jest.fn();
jest.mock('react-native', () => ({ Platform: mockPlatform, Alert: { alert: (...a: unknown[]) => mockAlert(...a) } }));

// Import tardio: mesmo achado de app/src/logic/exportarDados.test.ts.
const { alerta } = require('./alerta');

const janela = globalThis as any;

beforeEach(() => {
  mockPlatform.OS = 'web';
  mockAlert.mockReset();
  janela.alert = jest.fn();
  janela.confirm = jest.fn();
});

describe('alerta', () => {
  it('no app de loja usa o Alert do sistema, sem mudar nada', () => {
    mockPlatform.OS = 'ios';
    const botoes = [{ text: 'OK' }];
    alerta('Salvo', 'Fica só neste aparelho.', botoes);
    expect(mockAlert).toHaveBeenCalledWith('Salvo', 'Fica só neste aparelho.', botoes);
  });

  it('no navegador, aviso simples vira window.alert', () => {
    alerta('Salvo', 'Fica só neste aparelho.');
    expect(janela.alert).toHaveBeenCalledWith('Salvo\n\nFica só neste aparelho.');
  });

  it('confirmação com Cancelar: só apaga se a pessoa confirmar', () => {
    const apagar = jest.fn();
    const botoes = [
      { text: 'Cancelar', style: 'cancel' as const },
      { text: 'Apagar tudo', style: 'destructive' as const, onPress: apagar },
    ];

    janela.confirm.mockReturnValue(false);
    alerta('Apagar todos os dados?', 'Não dá pra desfazer.', botoes);
    expect(apagar).not.toHaveBeenCalled();

    janela.confirm.mockReturnValue(true);
    alerta('Apagar todos os dados?', 'Não dá pra desfazer.', botoes);
    expect(apagar).toHaveBeenCalledTimes(1);
    expect(janela.confirm).toHaveBeenLastCalledWith('Apagar todos os dados?\n\nNão dá pra desfazer.');
  });

  it('botão único com ação vira pergunta com o nome da ação', () => {
    const verCentral = jest.fn();
    janela.confirm.mockReturnValue(true);
    alerta('Pendências criadas', '3 pendências na central.', [{ text: 'Ver central', onPress: verCentral }]);
    expect(janela.confirm).toHaveBeenCalledWith('Pendências criadas\n\n3 pendências na central.\n\nVer central?');
    expect(verCentral).toHaveBeenCalled();
  });
});
