// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Conteúdo sensível (alergia, contato) numa notificação fixa que fica
// visível na tela de bloqueio: vale testar exatamente o que entra no corpo
// e as duas portas de saída (plataforma errada, permissão negada) que
// impedem a notificação de aparecer.
const mockPlatform = { OS: 'android' as 'android' | 'ios' };
jest.mock('react-native', () => ({ Platform: mockPlatform }));

const mockRequestPermissionsAsync = jest.fn();
const mockSetNotificationChannelAsync = jest.fn();
const mockScheduleNotificationAsync = jest.fn();
const mockDismissNotificationAsync = jest.fn();
const mockCancelScheduledNotificationAsync = jest.fn();
jest.mock('expo-notifications', () => ({
  AndroidImportance: { MAX: 5 },
  AndroidNotificationVisibility: { PUBLIC: 1 },
  requestPermissionsAsync: () => mockRequestPermissionsAsync(),
  setNotificationChannelAsync: (...args: unknown[]) => mockSetNotificationChannelAsync(...args),
  scheduleNotificationAsync: (...args: unknown[]) => mockScheduleNotificationAsync(...args),
  dismissNotificationAsync: (...args: unknown[]) => mockDismissNotificationAsync(...args),
  cancelScheduledNotificationAsync: (...args: unknown[]) => mockCancelScheduledNotificationAsync(...args),
}));

// Import tardio de propósito, não top-level: ver o mesmo achado documentado
// em app/src/logic/exportarDados.test.ts (jest.mock de pacote externo não
// surte efeito num import no topo do arquivo, nessa combinação de
// babel-preset-expo + TypeScript).
const { mostrarNotificacaoFichaEmergencia, removerNotificacaoFichaEmergencia } = require('./fichaEmergencia');

beforeEach(() => {
  mockPlatform.OS = 'android';
  mockRequestPermissionsAsync.mockReset().mockResolvedValue({ status: 'granted' });
  mockSetNotificationChannelAsync.mockReset();
  mockScheduleNotificationAsync.mockReset();
  mockDismissNotificationAsync.mockReset().mockResolvedValue(undefined);
  mockCancelScheduledNotificationAsync.mockReset().mockResolvedValue(undefined);
});

describe('mostrarNotificacaoFichaEmergencia', () => {
  it('no iOS não faz nada (widget cuida disso, ver fichaEmergenciaIOS.ts)', async () => {
    mockPlatform.OS = 'ios';

    await mostrarNotificacaoFichaEmergencia({ nome: 'Lavínia' });

    expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
  });

  it('sem permissão concedida, não agenda a notificação', async () => {
    mockRequestPermissionsAsync.mockResolvedValue({ status: 'denied' });

    await mostrarNotificacaoFichaEmergencia({ nome: 'Lavínia' });

    expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
  });

  it('o corpo mostra só os campos preenchidos, nessa ordem: tipo sanguíneo, alergias, contato', async () => {
    await mostrarNotificacaoFichaEmergencia({
      nome: 'Lavínia',
      tipoSanguineo: 'O+',
      alergias: 'dipirona',
      contatoNome: 'Fulana',
      contatoTelefone: '91999999999',
    });

    const corpo = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
    expect(corpo).toBe('Tipo sanguíneo: O+\nAlergias: dipirona\nContato: Fulana · 91999999999');
  });

  it('sem nenhum campo preenchido, mostra um convite genérico em vez de corpo vazio', async () => {
    await mostrarNotificacaoFichaEmergencia({});

    expect(mockScheduleNotificationAsync.mock.calls[0][0].content.body).toBe('Toque pra ver a ficha completa.');
  });

  it('sem nome, o título diz "sem nome" em vez de ficar com buraco', async () => {
    await mostrarNotificacaoFichaEmergencia({ tipoSanguineo: 'A-' });

    expect(mockScheduleNotificationAsync.mock.calls[0][0].content.title).toBe('Ficha de emergência · sem nome');
  });

  it('a notificação é fixa (sticky) e sem som', async () => {
    await mostrarNotificacaoFichaEmergencia({ nome: 'Lavínia' });

    expect(mockScheduleNotificationAsync.mock.calls[0][0].content).toMatchObject({
      sticky: true,
      autoDismiss: false,
      sound: false,
    });
  });
});

describe('removerNotificacaoFichaEmergencia', () => {
  it('no iOS não faz nada', async () => {
    mockPlatform.OS = 'ios';

    await removerNotificacaoFichaEmergencia();

    expect(mockDismissNotificationAsync).not.toHaveBeenCalled();
  });

  it('no android dispensa e cancela o agendamento', async () => {
    await removerNotificacaoFichaEmergencia();

    expect(mockDismissNotificationAsync).toHaveBeenCalledWith('ficha-emergencia');
    expect(mockCancelScheduledNotificationAsync).toHaveBeenCalledWith('ficha-emergencia');
  });
});
