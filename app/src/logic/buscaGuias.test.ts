// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { guias } from '../data/guias';
import { buscarGuias, guiaMaisPerto, prepararBusca, semAcento, TERMOS_POR_GUIA } from './buscaGuias';

const indexados = prepararBusca(guias);
const ids = (texto: string) => buscarGuias(indexados, texto).map((g) => g.id);

describe('buscarGuias: as palavras que a auditoria de 30/11/2026 testou', () => {
  it('"casei", o exemplo do próprio campo, acha o casamento civil', () => {
    expect(ids('casei')).toContain('casamento-civil');
  });

  it('"bebê", com e sem acento, e "nasceu" acham o guia do filho', () => {
    expect(ids('bebê')).toContain('filho');
    expect(ids('bebe')).toContain('filho');
    expect(ids('nasceu')).toContain('filho');
  });

  it('"separação" acha o divórcio', () => {
    expect(ids('separação')).toContain('divorcio-extrajudicial');
  });

  it('"morreu" acha "Faleceu um familiar"', () => {
    expect(ids('morreu')).toContain('pensao-morte-inventario');
  });

  it('sem acento acha com acento: "rescisao" acha a rescisão', () => {
    expect(ids('rescisao')).toContain('rescisao');
  });

  it('"golpe pix" acha o guia de golpe, mesmo sem o "do" do meio', () => {
    expect(ids('golpe pix')[0]).toBe('perda-documentos-golpe');
  });
});

describe('buscarGuias: como a busca se comporta', () => {
  it('campo vazio mostra todos os guias, na ordem de sempre', () => {
    expect(ids('')).toEqual(guias.map((g) => g.id));
    expect(ids('   ')).toEqual(guias.map((g) => g.id));
  });

  it('o começo da palavra já acha, pra quem ainda está digitando', () => {
    expect(ids('rescis')).toContain('rescisao');
  });

  it('palavra de ligação e palavra que não acha nada não derrubam a busca', () => {
    expect(ids('tive um bebê ontem')).toContain('filho');
    expect(ids('me mandaram embora')).toEqual(expect.arrayContaining(['rescisao', 'seguro-desemprego']));
  });

  it('com duas palavras, fica o guia que bate com as duas', () => {
    const casaPropria = ids('casa própria');
    expect(casaPropria).toContain('financiamento-consorcio-imovel');
    expect(casaPropria).not.toContain('casamento-civil');
  });

  it('o guia com a palavra no título vem primeiro', () => {
    expect(ids('passaporte')[0]).toBe('passaporte');
  });

  it('o que não existe em guia nenhum volta vazio, pra mostrar o pedido de guia', () => {
    expect(ids('xyzw')).toEqual([]);
  });
});

describe('lista de palavras por guia', () => {
  it('todo id da lista existe nos guias (um guia renomeado não pode sumir da busca calado)', () => {
    const existentes = new Set(guias.map((g) => g.id));
    for (const id of Object.keys(TERMOS_POR_GUIA)) {
      expect(existentes.has(id)).toBe(true);
    }
  });

  it('todo guia tem palavras próprias de busca', () => {
    for (const guia of guias) {
      expect(TERMOS_POR_GUIA[guia.id]?.length ?? 0).toBeGreaterThan(0);
    }
  });

  it('semAcento tira acento, maiúscula e o º do 13º', () => {
    expect(semAcento('Separação ÓBITO 13º')).toBe('separacao obito 13');
  });
});

describe('guiaMaisPerto (busca sem resultado, X4)', () => {
  it('acha o guia mais perto quando a palavra vem escrita torta', () => {
    expect(ids('aposentaduria')).toEqual([]);
    expect(guiaMaisPerto(indexados, 'aposentaduria')?.id).toBe('aposentadoria');
  });

  it('não inventa vizinho pra coisa sem relação', () => {
    expect(guiaMaisPerto(indexados, 'xyzw')).toBeNull();
    expect(guiaMaisPerto(indexados, '')).toBeNull();
  });
});

