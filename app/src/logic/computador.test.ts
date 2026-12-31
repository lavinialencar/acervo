// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import {
  arranjoDaPilha,
  ehComputador,
  itemAtivoDaBarra,
  larguraDaLista,
  larguraDaTela,
  limitarLarguras,
  limitesDasLarguras,
  paineisDaPilha,
  telasAoAbrir,
  telasQueFicam,
  temBarraLateral,
  BARRA_MAXIMA,
  BARRA_MINIMA,
  LARGURA_COMPUTADOR,
  LARGURA_BARRA,
  LARGURA_BARRA_LATERAL,
  LARGURA_MINIMA_DO_ITEM,
  LISTA_MAXIMA_ARRASTADA,
} from './computador';

describe('limitarLarguras (divisórias arrastadas)', () => {
  it('sem escolha, fica como antes: barra 248 e a lista pela conta', () => {
    expect(limitarLarguras({}, 1440)).toEqual({ barra: LARGURA_BARRA, lista: larguraDaLista(1440) });
    expect(limitarLarguras({}, 1178)).toEqual({ barra: 248, lista: 390 });
  });

  it('respeita a escolha dentro dos limites de cada coluna', () => {
    expect(limitarLarguras({ barra: 300, lista: 500 }, 1600)).toEqual({ barra: 300, lista: 500 });
    expect(limitarLarguras({ barra: 100, lista: 100 }, 1600)).toEqual({ barra: BARRA_MINIMA, lista: 390 });
    expect(limitarLarguras({ barra: 900, lista: 900 }, 2560)).toEqual({ barra: BARRA_MAXIMA, lista: LISTA_MAXIMA_ARRASTADA });
  });

  it('com a janela estreitando, a lista cede antes da barra, e o item nunca fica abaixo de 540', () => {
    expect(limitarLarguras({ barra: 360, lista: 640 }, 1300)).toEqual({ barra: 360, lista: 400 });
    expect(limitarLarguras({ barra: 360, lista: 640 }, 1178)).toEqual({ barra: 248, lista: 390 });
    for (let w = LARGURA_COMPUTADOR; w <= 2560; w += 7) {
      for (const escolha of [{}, { barra: 360 }, { lista: 640 }, { barra: 360, lista: 640 }, { barra: 232, lista: 390 }]) {
        const l = limitarLarguras(escolha, w);
        expect(w - l.barra - l.lista).toBeGreaterThanOrEqual(LARGURA_MINIMA_DO_ITEM);
        expect(l.lista).toBeGreaterThanOrEqual(390);
        expect(l.barra).toBeGreaterThanOrEqual(BARRA_MINIMA);
      }
    }
  });
});

describe('limitesDasLarguras', () => {
  it('cada divisória só vai até onde o item aberto ainda tem 540', () => {
    const l = limitesDasLarguras({ barra: 248, lista: 420 }, 1440);
    expect(l.barra).toEqual({ minimo: BARRA_MINIMA, maximo: BARRA_MAXIMA });
    expect(l.lista).toEqual({ minimo: 390, maximo: LISTA_MAXIMA_ARRASTADA });
    const larga = limitesDasLarguras({ barra: 360, lista: 420 }, 1440);
    expect(larga.lista.maximo).toBe(1440 - 540 - 360);
    expect(limitesDasLarguras({ barra: 248, lista: 480 }, 1300).barra.maximo).toBe(1300 - 540 - 480);
  });

  it('na menor janela de computador, nenhuma das duas cresce', () => {
    const l = limitesDasLarguras({ barra: 248, lista: 390 }, 1178);
    expect(l.barra.maximo).toBe(248);
    expect(l.lista.maximo).toBe(390);
  });
});

describe('ehComputador', () => {
  it('vira computador a partir de 1178 px', () => {
    expect(ehComputador(1177)).toBe(false);
    expect(ehComputador(1178)).toBe(true);
  });
});

describe('temBarraLateral (21/12/2026, parte 111)', () => {
  it('a barra lateral aparece a partir de 800 px', () => {
    expect(LARGURA_BARRA_LATERAL).toBe(800);
    expect(temBarraLateral(799)).toBe(false);
    expect(temBarraLateral(800)).toBe(true);
    expect(temBarraLateral(1177)).toBe(true);
  });

  it('os dois painéis continuam começando em 1178, com a barra já ali', () => {
    expect(LARGURA_COMPUTADOR).toBe(1178);
    for (let w = 360; w <= 2560; w++) {
      if (ehComputador(w)) expect(temBarraLateral(w)).toBe(true);
      expect(temBarraLateral(w) && !ehComputador(w)).toBe(w >= 800 && w <= 1177);
    }
  });

  it('na faixa sem os dois painéis, a barra mínima e uma tela de pelo menos 390', () => {
    expect(BARRA_MINIMA).toBe(232);
    expect(LARGURA_BARRA_LATERAL - BARRA_MINIMA).toBeGreaterThanOrEqual(390);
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

  it('a pasta aberta fica em cima da tela das pastas, e o documento do lado sai (parte 154)', () => {
    expect(telasQueFicam(['AcervoInicio', 'Documentos', 'Documento'], 2, 'Documentos', 1)).toBe(2);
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

describe('telasAoAbrir (24/12/2026, parte 134: uma pilha só no navegador)', () => {
  const nomes = ['CentralInicio', 'PendenciaDetalhe', 'Documento'];

  it('abaixo de 800 não corta nada, seja quem for que pediu: é a pilha comum', () => {
    for (const largura of [320, 390, 768, 799]) {
      for (const origem of [null, 0, 1, 2]) {
        for (const alvo of ['PendenciaDetalhe', 'Documento', 'CentralInicio']) {
          expect(telasAoAbrir(largura, nomes, 2, alvo, origem)).toBe(nomes.length);
        }
      }
    }
  });

  it('de 800 pra cima corta como antes', () => {
    for (const largura of [800, 844, 1177, 1178, 1920]) {
      for (const origem of [null, 0, 1, 2]) {
        expect(telasAoAbrir(largura, nomes, 2, 'PendenciaDetalhe', origem)).toBe(
          telasQueFicam(nomes, 2, 'PendenciaDetalhe', origem)
        );
      }
    }
  });
});

describe('arranjoDaPilha', () => {
  it('muda o arranjo em 800 e em 1178, sem mudar quem é a lista e quem é o item', () => {
    const nomes = ['AcervoInicio', 'Documentos', 'Documento'];
    const em = (largura: number) => arranjoDaPilha(largura, nomes, 2);
    const quem = { lista: 1, detalhe: 2, inteira: false };
    expect(em(799)).toEqual({ arranjo: 'celular', ...quem });
    expect(em(800)).toEqual({ arranjo: 'coluna', ...quem });
    expect(em(LARGURA_COMPUTADOR - 1)).toEqual({ arranjo: 'coluna', ...quem });
    expect(em(LARGURA_COMPUTADOR)).toEqual({ arranjo: 'dois', ...quem });
  });

  it('lista em blocos fica inteira no computador até alguém tocar num bloco', () => {
    expect(arranjoDaPilha(1440, ['CentralInicio'], 0).inteira).toBe(true);
    expect(arranjoDaPilha(1440, ['CentralInicio', 'PendenciaDetalhe'], 1).inteira).toBe(false);
    expect(arranjoDaPilha(1440, ['AcervoInicio', 'Prazos'], 1).inteira).toBe(true);
    // Documentos, Pessoas e Guias continuam com o primeiro aberto ao lado.
    expect(arranjoDaPilha(1440, ['AcervoInicio', 'Documentos'], 1).inteira).toBe(false);
    // Sem os dois painéis não há o que dividir.
    expect(arranjoDaPilha(1000, ['CentralInicio'], 0).inteira).toBe(false);
  });
});

describe('larguraDaTela', () => {
  const l = { barra: 248, lista: 420 };
  it('desconta a barra e a outra metade', () => {
    expect(larguraDaTela(390, l, 'celular', 'lista', false)).toBe(390);
    expect(larguraDaTela(820, l, 'coluna', 'lista', false)).toBe(820 - BARRA_MINIMA);
    expect(larguraDaTela(1100, l, 'coluna', 'lista', false)).toBe(760);
    expect(larguraDaTela(1440, l, 'dois', 'lista', true)).toBe(1440 - 248);
    expect(larguraDaTela(1440, l, 'dois', 'lista', false)).toBe(420);
    expect(larguraDaTela(1440, l, 'dois', 'detalhe', false)).toBe(760);
    expect(larguraDaTela(1200, l, 'dois', 'detalhe', false)).toBe(1200 - 248 - 420);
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
