// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { nomeDaFoto, separarAceitos } from './escolherArquivo';

jest.mock('react-native', () => ({ Platform: { OS: 'web' } }));
jest.mock('expo-document-picker', () => ({}));
jest.mock('expo-file-system', () => ({}));

const arquivo = (nome: string, mime = 'image/jpeg', tamanho = 3) => ({ nome, mime, bytes: new Uint8Array(tamanho) });
const separar = (lista: ReturnType<typeof arquivo>[]) => separarAceitos(lista, ['image/jpeg', 'application/pdf'], 10);

describe('nomeDaFoto', () => {
  it('numera as fotos, sem repetir depois de tirar uma da lista', () => {
    expect(nomeDaFoto([], 'image.jpg')).toBe('Foto 1.jpg');
    expect(nomeDaFoto(['Foto 1.jpg', 'rg.pdf'], 'image.JPG')).toBe('Foto 2.jpg');
    expect(nomeDaFoto(['Foto 3.jpg'], '1766.png')).toBe('Foto 4.png');
    expect(nomeDaFoto([], 'semextensao')).toBe('Foto 1.jpg');
  });
});

describe('separarAceitos', () => {
  it('tudo certo: entra tudo, sem aviso', () => {
    const r = separar([arquivo('frente.jpg'), arquivo('verso.pdf', 'application/pdf')]);
    expect(r.aceitos).toHaveLength(2);
    expect(r.aviso).toBeNull();
    expect(separar([])).toEqual({ aceitos: [], aviso: null });
  });

  it('um arquivo só: o motivo, sem repetir o nome', () => {
    expect(separar([arquivo('a.zip', 'application/zip')]).aviso).toEqual({
      titulo: 'Esse tipo de arquivo não entra',
      frase: 'Use foto (JPG, PNG, HEIC) ou PDF.',
    });
    expect(separar([arquivo('g.jpg', 'image/jpeg', 11)]).aviso?.titulo).toBe('Arquivo grande demais');
  });

  it('vários: guarda os que servem e diz quais ficaram de fora', () => {
    const r = separar([arquivo('ok.jpg'), arquivo('a.zip', 'application/zip'), arquivo('g.jpg', 'image/jpeg', 11)]);
    expect(r.aceitos.map((a) => a.nome)).toEqual(['ok.jpg']);
    expect(r.aviso?.titulo).toBe('2 arquivos não entraram');
    expect(r.aviso?.frase).toMatch(/Não entrou: a\.zip, g\.jpg\.$/);
  });
});
