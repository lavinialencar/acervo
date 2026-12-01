// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { resumoCopia, textoCopiaImportada, textoCopiaPronta } from './resumoCopia';

describe('resumo da cópia (auditoria de 30/11/2026, P30)', () => {
  it('diz os números com plural e singular certos, sem "(s)"', () => {
    expect(resumoCopia({ prazos: 3, documentos: 2 })).toBe('3 prazos e 2 documentos');
    expect(resumoCopia({ prazos: 1, documentos: 1 })).toBe('1 prazo e 1 documento');
    expect(resumoCopia({ prazos: 0, documentos: 0 })).toBe('nenhum prazo e nenhum documento');
  });

  it('depois de exportar, conta os arquivos e avisa o que fica de fora', () => {
    expect(textoCopiaPronta({ prazos: 14, documentos: 3, arquivos: 4 })).toBe(
      'Na cópia: 14 prazos e 3 documentos, com 4 arquivos. A ficha de emergência fica de fora de propósito: ela nunca sai deste aparelho.'
    );
    expect(textoCopiaPronta({ prazos: 2, documentos: 1, arquivos: 1 })).toContain('com 1 arquivo.');
    expect(textoCopiaPronta({ prazos: 2, documentos: 0, arquivos: 0 })).toContain('2 prazos e nenhum documento. A ficha');
  });

  it('depois de importar, diz o que entrou', () => {
    expect(textoCopiaImportada({ prazos: 3, documentos: 1 })).toBe(
      'Entraram 3 prazos e 1 documento. O que já estava aqui e era mais novo ficou como estava.'
    );
  });
});
