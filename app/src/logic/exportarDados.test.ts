// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

const mockPlatform = { OS: 'ios' as 'ios' | 'web' };
jest.mock('react-native', () => ({ Platform: mockPlatform }));
jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));

const mockEscritas: { destino: unknown; nome: string; conteudo?: string }[] = [];

class MockFileFalso {
  uri: string;
  private nome: string;

  constructor(destino: unknown, nome: string) {
    this.nome = nome;
    this.uri = `file://falso/${nome}`;
    mockEscritas.push({ destino, nome });
  }

  async write(conteudo: string): Promise<void> {
    const registro = mockEscritas.find((e) => e.nome === this.nome);
    if (registro) registro.conteudo = conteudo;
  }
}

jest.mock('expo-file-system', () => ({
  File: MockFileFalso,
  Paths: { cache: 'CACHE_DIR_FALSO' },
}));

const mockIsAvailableAsync = jest.fn();
const mockShareAsync = jest.fn();
jest.mock('expo-sharing', () => ({
  isAvailableAsync: () => mockIsAvailableAsync(),
  shareAsync: (...args: unknown[]) => mockShareAsync(...args),
}));

const mockContarSaude = jest.fn(async (_id?: string) => 0);
jest.mock('../db/saude', () => ({ contarSaude: (id?: string) => mockContarSaude(id) }));

const mockMontarCopia = jest.fn();
jest.mock('./copia', () => ({
  montarCopia: (...a: unknown[]) => mockMontarCopia(...a),
  lerBase64: async () => 'AAEC',
}));

// Import tardio de propósito (não top-level): com import no topo, o require
// de 'expo-file-system' que o próprio exportarDados.ts faz roda antes do
// jest.mock acima surtir efeito nesta combinação de babel-preset-expo + ts,
// e o teste pega o File nativo de verdade em vez do falso.
const { exportarDados } = require('./exportarDados');
const { abrirCopia, fonteDeTexto } = require('./leituraDaCopia');

const PENDENCIA = {
  id: 'p1',
  titulo: 'Pendência de teste',
  descricao: null,
  data_vencimento: '2026-12-01T00:00:00.000Z',
  tipo_prazo: 'legal',
  origem_no_id: null,
  concluida_em: null,
  criado_em: '2026-11-01T00:00:00.000Z',
  atualizado_em: '2026-11-01T00:00:00.000Z',
};

beforeEach(() => {
  mockPlatform.OS = 'ios';
  mockEscritas.length = 0;
  mockIsAvailableAsync.mockReset();
  mockShareAsync.mockReset();
  mockMontarCopia.mockReset();
  mockMontarCopia.mockResolvedValue({ formato: 'acervo-copia', versao: 4, exportadoEm: '2026-11-29T12:00:00.000Z', pessoas: [], pendencias: [PENDENCIA], documentos: [], passosFeitos: [] });
});

describe('exportarDados', () => {
  it('escreve a cópia completa montada por copia.ts (pendências e documentos)', async () => {
    mockIsAvailableAsync.mockResolvedValue(false);

    await exportarDados();

    expect(mockEscritas).toHaveLength(1);
    const conteudo = (await abrirCopia(fonteDeTexto(mockEscritas[0].conteudo!))).dados;
    expect(conteudo.formato).toBe('acervo-copia');
    expect(conteudo.pendencias).toEqual([PENDENCIA]);
  });

  it('salva o arquivo em Paths.cache, com nome acervo-copia-<dia>.html', async () => {
    mockIsAvailableAsync.mockResolvedValue(false);

    await exportarDados(new Date('2026-11-29T12:00:00.000Z'));

    expect(mockEscritas[0].destino).toBe('CACHE_DIR_FALSO');
    expect(mockEscritas[0].nome).toBe('acervo-copia-2026-11-29.html');
  });

  it('o dia do nome do arquivo é o local, mesmo às 23h30, quando em UTC já é amanhã', async () => {
    mockIsAvailableAsync.mockResolvedValue(false);

    await exportarDados(new Date(2026, 10, 29, 23, 30));

    expect(mockEscritas[0].nome).toBe('acervo-copia-2026-11-29.html');
  });

  it('devolve o que entrou na cópia, pra tela dizer em números', async () => {
    mockIsAvailableAsync.mockResolvedValue(false);
    mockMontarCopia.mockResolvedValue({
      formato: 'acervo-copia',
      versao: 2,
      exportadoEm: '2026-11-29T12:00:00.000Z',
      passosFeitos: [],
      pessoas: [{ id: 'a', nome: 'Ana', perfil: 'filho', criado_em: 'x', foto: null }],
      pendencias: [PENDENCIA, { ...PENDENCIA, id: 'p2' }],
      documentos: [
        { id: 'd1', nome: 'RG', arquivos: ['a1', 'a2'].map((id) => ({ id, nome: 'f.jpg', mime: 'image/jpeg', base64: 'AAEC' })) },
        { id: 'd2', nome: 'CNH', arquivos: [] },
      ],
    });

    await expect(exportarDados()).resolves.toEqual({ pessoas: 1, prazos: 2, documentos: 2, arquivos: 2, saudeDeFora: 0 });
  });

  it('de uma pessoa só: pede a cópia dela e põe o nome dela no arquivo, sem acento', async () => {
    mockIsAvailableAsync.mockResolvedValue(false);

    await exportarDados(new Date(2026, 11, 24), { id: 'v1', nome: 'Vó Ângela / 2' });

    expect(mockMontarCopia).toHaveBeenCalledWith(expect.any(Date), 'v1', { semBytes: true });
    expect(mockEscritas[0].nome).toBe('acervo-vo-angela-2-2026-12-24.html');
  });

  it('chama Sharing.shareAsync quando a partilha está disponível (nativo)', async () => {
    mockIsAvailableAsync.mockResolvedValue(true);

    await exportarDados();

    expect(mockShareAsync).toHaveBeenCalledTimes(1);
    const [uri, opts] = mockShareAsync.mock.calls[0];
    expect(uri).toBe(mockEscritas[0] && `file://falso/${mockEscritas[0].nome}`);
    expect(opts).toMatchObject({ mimeType: 'text/html' });
  });

  it('não chama Sharing.shareAsync quando a partilha não está disponível (web)', async () => {
    mockIsAvailableAsync.mockResolvedValue(false);

    await exportarDados();

    expect(mockShareAsync).not.toHaveBeenCalled();
  });
  it('no web app baixa o arquivo pelo navegador, sem passar pelo sistema de arquivos', async () => {
    mockPlatform.OS = 'web';
    const cliques: string[] = [];
    const link: any = { click: () => cliques.push(link.download), remove: () => {} };
    (globalThis as any).document = {
      createElement: () => link,
      body: { appendChild: () => {} },
    };

    await exportarDados();

    expect(cliques).toHaveLength(1);
    expect(cliques[0]).toMatch(/^acervo-copia-\d{4}-\d{2}-\d{2}\.html$/);
    expect(link.href).toMatch(/^blob:/);
    expect(mockEscritas).toHaveLength(0);
    delete (globalThis as any).document;
  });
});
