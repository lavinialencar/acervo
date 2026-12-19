// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import {
  ehComputador,
  itemAtivoDaBarra,
  larguraDaLista,
  paineisDaPilha,
  telasQueFicam,
  LARGURA_COMPUTADOR,
  LARGURA_BARRA,
  LARGURA_MINIMA_DO_ITEM,
} from './computador';

describe('ehComputador', () => {
  it('vira computador a partir de 1178 px', () => {
    expect(ehComputador(1177)).toBe(false);
    expect(ehComputador(1178)).toBe(true);
  });
});

describe('paineisDaPilha', () => {
  it('só a lista, sem nada aberto', () => {
    expect(paineisDaPilha(['CentralInicio'], 0)).toEqual({ lista: 0, detalhe: null });
  });

  it('a pendência abre à direita da Central', () => {
    expect(paineisDaPilha(['CentralInicio', 'PendenciaDetalhe'], 1)).toEqual({ lista: 0, detalhe: 1 });
  });

  it('documento aberto da pendência fica à direita, a Central segue no meio', () => {
    expect(paineisDaPilha(['CentralInicio', 'PendenciaDetalhe', 'Documento'], 2)).toEqual({ lista: 0, detalhe: 2 });
  });

  it('uma família de documentos troca a lista do meio', () => {
    expect(paineisDaPilha(['AcervoInicio', 'Documentos', 'Documento'], 2)).toEqual({ lista: 1, detalhe: 2 });
    expect(paineisDaPilha(['AcervoInicio', 'Documentos'], 1)).toEqual({ lista: 1, detalhe: null });
  });
});

describe('telasQueFicam', () => {
  it('outro item da lista troca o que está aberto, sem empilhar', () => {
    expect(telasQueFicam(['CentralInicio', 'PendenciaDetalhe'], 1, 'PendenciaDetalhe', 0)).toBe(1);
  });

  it('de dentro de um item, o próximo empilha (tem voltar)', () => {
    expect(telasQueFicam(['CentralInicio', 'PendenciaDetalhe'], 1, 'Documento', 1)).toBe(2);
  });

  it('a lista que abre outra lista fica embaixo dela', () => {
    expect(telasQueFicam(['AcervoInicio'], 0, 'Documentos', 0)).toBe(1);
  });

  it('a barra lateral troca a lista do meio a partir do começo da aba', () => {
    expect(telasQueFicam(['AcervoInicio', 'Documentos', 'Documento'], 2, 'Documentos', null)).toBe(1);
    expect(telasQueFicam(['AcervoInicio', 'Documentos', 'Documento'], 2, 'AcervoInicio', null)).toBe(1);
  });

  it('um aviso abre a pendência ao lado da lista que já está no meio', () => {
    expect(telasQueFicam(['CentralInicio', 'PendenciaDetalhe', 'Documento'], 2, 'PendenciaDetalhe', null)).toBe(1);
    expect(telasQueFicam(['AcervoInicio', 'Documentos', 'Documento'], 2, 'PendenciaDetalhe', null)).toBe(2);
  });
});

describe('larguraDaLista', () => {
  it('fica entre 390, a largura do celular, e 420', () => {
    expect(larguraDaLista(1178)).toBe(390);
    expect(larguraDaLista(1440)).toBe(420);
    expect(larguraDaLista(2560)).toBe(420);
  });

  it('deixa sempre 540 pro item aberto, onde as ações da pendência cabem numa linha', () => {
    for (let w = LARGURA_COMPUTADOR; w <= 3840; w++) {
      expect(w - LARGURA_BARRA - larguraDaLista(w)).toBeGreaterThanOrEqual(LARGURA_MINIMA_DO_ITEM);
    }
  });
});

describe('itemAtivoDaBarra', () => {
  const pilha = (nomes: string[], params: (Record<string, unknown> | undefined)[] = []) => ({
    nomes,
    indice: nomes.length - 1,
    params,
  });

  it('fora da aba Acervo, a própria aba', () => {
    expect(itemAtivoDaBarra('Central')).toBe('aba:Central');
    expect(itemAtivoDaBarra('Guias', pilha(['GuiasInicio', 'GuiaDetalhe']))).toBe('aba:Guias');
  });

  it('na aba Acervo, a família ou o bloco que está no meio', () => {
    expect(itemAtivoDaBarra('Acervo')).toBe('aba:Acervo');
    expect(itemAtivoDaBarra('Acervo', pilha(['AcervoInicio']))).toBe('aba:Acervo');
    expect(
      itemAtivoDaBarra('Acervo', pilha(['AcervoInicio', 'Documentos', 'Documento'], [undefined, { familia: 'identidade' }, { id: 'x' }]))
    ).toBe('familia:identidade');
    expect(itemAtivoDaBarra('Acervo', pilha(['AcervoInicio', 'Documentos'], [undefined, { vencendo: true }]))).toBe('vence');
    expect(itemAtivoDaBarra('Acervo', pilha(['AcervoInicio', 'Documentos']))).toBe('documentos');
    expect(itemAtivoDaBarra('Acervo', pilha(['AcervoInicio', 'Prazos'], [undefined, { filtro: 'legal' }]))).toBe('prazos');
  });
});
