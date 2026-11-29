// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

const mockPlatform = { OS: 'ios' as 'ios' | 'android' | 'web' };
jest.mock('react-native', () => ({ Platform: mockPlatform }));

const mockGetPermissionsAsync = jest.fn();
const mockRequestPermissionsAsync = jest.fn();
const mockSetNotificationChannelAsync = jest.fn();
const mockScheduleNotificationAsync = jest.fn();
const mockGetAllScheduledNotificationsAsync = jest.fn();
const mockCancelScheduledNotificationAsync = jest.fn();
jest.mock('expo-notifications', () => ({
  AndroidImportance: { HIGH: 4 },
  SchedulableTriggerInputTypes: { DATE: 'date' },
  getPermissionsAsync: () => mockGetPermissionsAsync(),
  requestPermissionsAsync: () => mockRequestPermissionsAsync(),
  setNotificationChannelAsync: (...a: unknown[]) => mockSetNotificationChannelAsync(...a),
  scheduleNotificationAsync: (...a: unknown[]) => mockScheduleNotificationAsync(...a),
  getAllScheduledNotificationsAsync: () => mockGetAllScheduledNotificationsAsync(),
  cancelScheduledNotificationAsync: (...a: unknown[]) => mockCancelScheduledNotificationAsync(...a),
}));

// Import tardio: mesmo achado de app/src/logic/exportarDados.test.ts.
const { reagendarAvisos, pedirPermissaoAvisos, cancelarTodosOsAvisos } = require('./agendarAvisos');

const agora = new Date(2026, 11, 1, 12, 0);
const pendencia = {
  id: 'filho-registro',
  titulo: 'Registro de nascimento',
  data_vencimento: new Date(2026, 11, 20).toISOString(),
  concluida_em: null,
};

beforeEach(() => {
  mockPlatform.OS = 'ios';
  mockGetPermissionsAsync.mockReset().mockResolvedValue({ status: 'granted', canAskAgain: true });
  mockRequestPermissionsAsync.mockReset().mockResolvedValue({ status: 'granted' });
  mockSetNotificationChannelAsync.mockReset();
  mockScheduleNotificationAsync.mockReset().mockResolvedValue('id');
  mockGetAllScheduledNotificationsAsync.mockReset().mockResolvedValue([]);
  mockCancelScheduledNotificationAsync.mockReset().mockResolvedValue(undefined);
});

describe('reagendarAvisos', () => {
  it('agenda os 3 avisos da pendência, com data e o id da pendência pra abrir no toque', async () => {
    const r = await reagendarAvisos([pendencia], agora);

    expect(r).toEqual({ agendados: 3, semPermissao: false });
    const primeiro = mockScheduleNotificationAsync.mock.calls[0][0];
    expect(primeiro.identifier).toBe('prazo:filho-registro:7');
    expect(primeiro.content.data).toEqual({ pendenciaId: 'filho-registro' });
    expect(primeiro.trigger.type).toBe('date');
    expect(primeiro.trigger.date).toEqual(new Date(2026, 11, 13, 9, 0));
  });

  it('cancela só os avisos de prazo antigos, nunca a notificação da ficha de emergência', async () => {
    mockGetAllScheduledNotificationsAsync.mockResolvedValue([
      { identifier: 'prazo:velha:7' },
      { identifier: 'ficha-emergencia' },
    ]);

    await reagendarAvisos([pendencia], agora);

    expect(mockCancelScheduledNotificationAsync).toHaveBeenCalledTimes(1);
    expect(mockCancelScheduledNotificationAsync).toHaveBeenCalledWith('prazo:velha:7');
  });

  it('sem permissão, não agenda nada e avisa que faltou permissão', async () => {
    mockGetPermissionsAsync.mockResolvedValue({ status: 'denied', canAskAgain: true });

    const r = await reagendarAvisos([pendencia], agora);

    expect(r).toEqual({ agendados: 0, semPermissao: true });
    expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
  });

  it('nunca pede permissão sozinho (isso é só na hora certa, em pedirPermissaoAvisos)', async () => {
    mockGetPermissionsAsync.mockResolvedValue({ status: 'undetermined', canAskAgain: true });

    await reagendarAvisos([pendencia], agora);

    expect(mockRequestPermissionsAsync).not.toHaveBeenCalled();
  });

  it('no Android cria o canal "Prazos" antes de agendar', async () => {
    mockPlatform.OS = 'android';

    await reagendarAvisos([pendencia], agora);

    expect(mockSetNotificationChannelAsync).toHaveBeenCalledWith('prazos', expect.objectContaining({ name: 'Prazos' }));
    expect(mockScheduleNotificationAsync.mock.calls[0][0].trigger.channelId).toBe('prazos');
  });

  it('no web app não faz nada (lá o caminho é o calendário)', async () => {
    mockPlatform.OS = 'web';

    const r = await reagendarAvisos([pendencia], agora);

    expect(r).toEqual({ agendados: 0, semPermissao: false });
    expect(mockGetPermissionsAsync).not.toHaveBeenCalled();
  });
});

describe('pedirPermissaoAvisos', () => {
  it('já concedida: não pergunta de novo', async () => {
    expect(await pedirPermissaoAvisos()).toBe(true);
    expect(mockRequestPermissionsAsync).not.toHaveBeenCalled();
  });

  it('recusada de vez no sistema: não insiste', async () => {
    mockGetPermissionsAsync.mockResolvedValue({ status: 'denied', canAskAgain: false });
    expect(await pedirPermissaoAvisos()).toBe(false);
    expect(mockRequestPermissionsAsync).not.toHaveBeenCalled();
  });

  it('ainda não decidida: pergunta uma vez', async () => {
    mockGetPermissionsAsync.mockResolvedValue({ status: 'undetermined', canAskAgain: true });
    expect(await pedirPermissaoAvisos()).toBe(true);
    expect(mockRequestPermissionsAsync).toHaveBeenCalledTimes(1);
  });
});

describe('cancelarTodosOsAvisos', () => {
  it('cancela todos os avisos de prazo (Apagar todos os dados)', async () => {
    mockGetAllScheduledNotificationsAsync.mockResolvedValue([
      { identifier: 'prazo:a:7' },
      { identifier: 'prazo:b:0' },
      { identifier: 'ficha-emergencia' },
    ]);

    await cancelarTodosOsAvisos();

    expect(mockCancelScheduledNotificationAsync.mock.calls.map((c) => c[0])).toEqual(['prazo:a:7', 'prazo:b:0']);
  });
});
